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

const GALLERY_PAGE_SIZE = 48;

export function createComfyImagePicker(dialog, { api, getGraph, onOpenChange }) {
  const doc = dialog.ownerDocument;
  const search = dialog.querySelector("[data-image-picker-search]");
  const gallery = dialog.querySelector("[data-image-picker-gallery]");
  const more = dialog.querySelector("[data-image-picker-more]");
  const figure = dialog.querySelector("figure");
  const preview = figure.querySelector("img");
  const filename = figure.querySelector("strong");
  const dimensions = figure.querySelector("small");
  const status = dialog.querySelector("[role=status]");
  const count = dialog.querySelector("[data-image-picker-count]");
  const add = dialog.querySelector("[data-image-picker-add]");
  const dismiss = dialog.querySelector("[data-image-picker-close]");
  let session = null;

  function showPreview(image) {
    figure.hidden = !image;
    filename.textContent = image?.label || image?.filename || "";
    preview.alt = image?.filename || "";
    const url = image ? api.apiURL(image.path) : null;
    if (preview.getAttribute("src") === url) return;
    dimensions.textContent = "";
    if (url) preview.src = url;
    else preview.removeAttribute("src");
  }

  function syncSelection(job) {
    const capacity = job.getCapacity();
    count.textContent = `${job.selected.size} / ${capacity}`;
    add.disabled = job.busy || !job.selected.size || job.selected.size > capacity;
    gallery.querySelectorAll("[data-image-key]").forEach(card => {
      card.setAttribute("aria-pressed", String(job.selected.has(card.dataset.imageKey)));
    });
  }

  function selectImage(job, image) {
    if (job.busy) return;
    const capacity = job.getCapacity();
    showPreview(image);
    if (job.selected.delete(image.key)) status.textContent = "";
    else if (!capacity || (capacity > 1 && job.selected.size >= capacity)) {
      status.textContent = "Image limit reached";
    } else {
      if (capacity === 1) job.selected.clear();
      job.selected.set(image.key, image);
      status.textContent = "";
    }
    syncSelection(job);
  }

  function renderCatalog(job) {
    const filter = search.value.trim().toLocaleLowerCase();
    gallery.replaceChildren();
    let matched = 0;
    let shown = 0;
    for (const [label, images] of job.groups) {
      const results = images.filter(image => (image.label || image.filename).toLocaleLowerCase().includes(filter));
      matched += results.length;
      const visible = results.slice(0, job.visible - shown);
      if (!visible.length) continue;
      const group = doc.createElement("section");
      const heading = doc.createElement("h3");
      const cards = doc.createElement("div");
      heading.textContent = label;
      cards.className = "h3ps-image-picker-cards";
      group.append(heading, cards);
      for (const image of visible) {
        const card = doc.createElement("button");
        const thumbnail = doc.createElement("img");
        const name = doc.createElement("span");
        card.type = "button";
        card.dataset.imageKey = image.key;
        name.textContent = card.title = image.label || image.filename;
        thumbnail.loading = "lazy";
        thumbnail.decoding = "async";
        thumbnail.alt = "";
        thumbnail.src = api.apiURL(image.path);
        card.append(thumbnail, name);
        card.addEventListener("click", () => selectImage(job, image));
        cards.append(card);
      }
      shown += visible.length;
      gallery.append(group);
    }
    more.hidden = shown >= matched;
    status.textContent = matched ? (job.getCapacity() ? "" : "Image limit reached") : "No matching images.";
    syncSelection(job);
  }

  async function open({ trigger, getCapacity, upload }) {
    if (session) return;
    const job = { abort: new AbortController(), groups: [], selected: new Map(), visible: GALLERY_PAGE_SIZE, getCapacity, upload, trigger };
    session = job;
    search.value = "";
    search.disabled = true;
    gallery.replaceChildren();
    more.hidden = true;
    showPreview(null);
    status.textContent = "Loading ComfyUI images…";
    syncSelection(job);
    dialog.showModal();
    onOpenChange(true);
    try {
      const { workflow, library } = await listComfyImages(api, getGraph(), job.abort.signal);
      if (job.abort.signal.aborted) return;
      job.groups = [["Current workflow", workflow], ["Imported images", library]];
      search.disabled = false;
      if (doc.activeElement === dismiss) search.focus();
      renderCatalog(job);
      if (!workflow.length && !library.length) status.textContent = "No imported ComfyUI images found.";
      showPreview(workflow[0] || library[0]);
    } catch (error) {
      if (!job.abort.signal.aborted) status.textContent = error.message;
    }
  }

  function close() {
    if (session?.uploading) return false;
    if (dialog.open) dialog.close();
    return true;
  }

  preview.addEventListener("load", () => {
    if (preview.naturalWidth) dimensions.textContent = `${preview.naturalWidth} × ${preview.naturalHeight}`;
  });
  dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
  dialog.addEventListener("close", () => {
    const job = session;
    session = null;
    job?.abort.abort();
    showPreview(null);
    gallery.replaceChildren();
    onOpenChange(false);
    job?.trigger?.focus({ preventScroll: true });
  });
  dismiss.addEventListener("click", close);
  search.addEventListener("input", () => {
    if (!session || session.busy) return;
    session.visible = GALLERY_PAGE_SIZE;
    renderCatalog(session);
  });
  more.addEventListener("click", () => {
    if (!session || session.busy) return;
    session.visible += GALLERY_PAGE_SIZE;
    renderCatalog(session);
  });
  add.addEventListener("click", async () => {
    const job = session;
    if (!job || job.busy || add.disabled) return;
    job.busy = true;
    status.textContent = "Reading ComfyUI images…";
    syncSelection(job);
    try {
      const files = await Promise.all([...job.selected.values()].map(image => readComfyImage(api, image, job.abort.signal)));
      if (job.abort.signal.aborted) return;
      job.uploading = dismiss.disabled = true;
      let failureReported = false;
      const added = await job.upload(files, (_title, message) => {
        failureReported = true;
        status.textContent = message;
      });
      job.uploading = dismiss.disabled = false;
      if (added) close();
      else if (!failureReported) status.textContent = "Could not add the selected images.";
    } catch (error) {
      if (!job.abort.signal.aborted) status.textContent = error.message;
    } finally {
      if (!job.abort.signal.aborted) {
        job.busy = job.uploading = dismiss.disabled = false;
        syncSelection(job);
      }
    }
  });
  return { get isOpen() { return dialog.open; }, open, close };
}
