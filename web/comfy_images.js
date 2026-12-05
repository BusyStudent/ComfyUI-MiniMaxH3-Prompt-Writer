const IMAGE_EXTENSIONS = new Map([
  ["image/jpeg", ".jpg"], ["image/png", ".png"], ["image/webp", ".webp"],
  ["image/bmp", ".bmp"], ["image/tiff", ".tiff"],
]);
const IMAGE_FILENAME = /\.(jpe?g|png|webp|bmp|tiff?)$/i;

export function pastedImageFiles(clipboard) {
  const files = Array.from(clipboard?.files || []).filter(file => file.type.startsWith("image/") || (!file.type && IMAGE_FILENAME.test(file.name)));
  if (files.length) return files;
  return Array.from(clipboard?.items || [])
    .filter(item => item.kind === "file" && item.type.startsWith("image/"))
    .map(item => item.getAsFile()).filter(Boolean);
}

function viewImage(value) {
  if (typeof value !== "string" || !value) return null;
  const annotation = value.match(/ \[(input|output|temp)\]$/);
  const name = annotation ? value.slice(0, -annotation[0].length) : value;
  const parts = name.replaceAll("\\", "/").split("/");
  if (parts.some(part => !part || part === "." || part === "..")) return null;
  const filename = parts.pop();
  const query = new URLSearchParams({ filename, type: annotation?.[1] || "input" });
  if (parts.length) query.set("subfolder", parts.join("/"));
  const path = `/view?${query}`;
  return { key: path, path, filename };
}

async function importedImages(api, signal) {
  const images = [];
  let offset = 0;
  for (;;) {
    const response = await api.fetchApi(`/assets?include_tags=input&limit=100&offset=${offset}`, { signal });
    if (!response.ok) break;
    const { assets, has_more: more } = await response.json();
    if (!Array.isArray(assets)) break;
    for (const asset of assets) {
      const filename = (asset.display_name || asset.name || "").split(/[/\\]/).pop();
      if (!asset.id || !(IMAGE_FILENAME.test(filename) || IMAGE_EXTENSIONS.has(asset.mime_type))) continue;
      const path = `/assets/${encodeURIComponent(asset.id)}/content`;
      images.push({ key: viewImage(asset.loader_path)?.key || path, path, filename });
    }
    if (!more || !assets.length) {
      if (images.length) return images;
      break;
    }
    offset += assets.length;
  }

  // ComfyUI's asset library is optional. The standard Load Image widget provides the older file list.
  const response = await api.fetchApi("/object_info/LoadImage", { signal });
  if (!response.ok) throw new Error("Could not list ComfyUI images.");
  const data = await response.json();
  const names = data.LoadImage?.input?.required?.image?.[0];
  return Array.isArray(names) ? names.map(viewImage).filter(image => image && IMAGE_FILENAME.test(image.filename)) : [];
}

export async function listComfyImages(api, graph, signal) {
  const loaders = new Map();
  for (const node of graph?._nodes || []) {
    const type = node.comfyClass || node.type;
    if (type !== "LoadImage" && type !== "LoadImageMask") continue;
    const image = viewImage(node.widgets?.find(widget => widget.name === "image")?.value);
    if (image && !loaders.has(image.key)) loaders.set(image.key, { image, title: node.title || "Load Image" });
  }
  const imported = await importedImages(api, signal).catch(error => {
    if (signal?.aborted || !loaders.size) throw error;
    return [];
  });
  const library = new Map(imported.map(image => [image.key, image]));
  const workflow = [];
  for (const { image, title } of loaders.values()) {
    const source = library.get(image.key) || image;
    workflow.push({ ...source, label: `${title} · ${source.filename}` });
    library.delete(image.key);
  }
  return { workflow, library: [...library.values()] };
}

export async function readComfyImage(api, image, signal) {
  const response = await api.fetchApi(image.path, { signal });
  if (!response.ok) throw new Error("Could not read the selected ComfyUI image.");
  const blob = await response.blob();
  const extension = IMAGE_EXTENSIONS.get(blob.type);
  const validName = IMAGE_FILENAME.test(image.filename);
  const validType = !blob.type || blob.type.startsWith("image/") || blob.type === "application/octet-stream";
  if (!blob.size || !validType || (!extension && !validName)) {
    throw new Error("The selected file is not a supported image.");
  }
  const filename = validName ? image.filename : `comfyui-image${extension}`;
  return new File([blob], filename, { type: blob.type });
}

export function bindComfyImagePicker(picker, { api, getGraph, canImport, upload }) {
  const select = picker.querySelector("select");
  const button = picker.querySelector("button");
  const status = picker.querySelector("[role=status]");
  const preview = picker.querySelector("img");
  const doc = picker.ownerDocument;
  let images = [];
  let request = null;

  function showSelection() {
    const image = images[select.selectedIndex];
    button.disabled = !image;
    preview.hidden = !image;
    if (image) preview.src = api.apiURL(image.path);
    else preview.removeAttribute("src");
  }

  function appendGroup(label, entries) {
    if (!entries.length) return;
    const group = doc.createElement("optgroup");
    group.label = label;
    for (const image of entries) {
      const option = doc.createElement("option");
      option.textContent = image.label || image.filename;
      group.append(option);
    }
    select.append(group);
  }

  picker.addEventListener("toggle", async () => {
    request?.abort();
    request = null;
    if (!picker.open) return;
    request = new AbortController();
    const { signal } = request;
    images = [];
    select.replaceChildren();
    select.disabled = true;
    showSelection();
    status.textContent = "Loading ComfyUI images…";
    try {
      const { workflow, library } = await listComfyImages(api, getGraph(), signal);
      if (signal.aborted || !picker.open) return;
      images = [...workflow, ...library];
      appendGroup("Current workflow", workflow);
      appendGroup("Imported images", library);
      select.disabled = !images.length;
      showSelection();
      status.textContent = images.length ? "" : "No imported ComfyUI images found.";
    } catch (error) {
      if (!signal.aborted) status.textContent = error.message;
    }
  });

  select.addEventListener("change", showSelection);
  button.addEventListener("click", async () => {
    const image = images[select.selectedIndex];
    const signal = request?.signal;
    if (!image || !signal || !canImport()) return;
    select.disabled = button.disabled = true;
    status.textContent = "Reading ComfyUI image…";
    try {
      const file = await readComfyImage(api, image, signal);
      if (!signal.aborted && picker.open && canImport()) await upload([file]);
      if (!signal.aborted) status.textContent = "";
    } catch (error) {
      if (!signal.aborted) status.textContent = error.message;
    } finally {
      if (!signal.aborted) select.disabled = button.disabled = false;
    }
  });
}
