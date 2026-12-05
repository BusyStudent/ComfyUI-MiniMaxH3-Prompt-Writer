import assert from "node:assert/strict";
import test from "node:test";
import { listComfyImages, pastedImageFiles, readComfyImage } from "../web/comfy_images.js";

const picture = new File(["image bytes"], "clipboard.png", { type: "image/png" });
const text = new File(["text"], "clipboard.txt", { type: "text/plain" });

test("image paste takes files once and leaves text-only events alone", () => {
  const item = { kind: "file", type: "image/png", getAsFile: () => picture };
  assert.deepEqual(pastedImageFiles({ files: [text, picture], items: [item] }), [picture]);
  assert.deepEqual(pastedImageFiles({ items: [item] }), [picture]);
  assert.deepEqual(pastedImageFiles({ files: [new File(["image"], "clipboard.webp")] }).map(file => file.name), ["clipboard.webp"]);
  assert.deepEqual(pastedImageFiles({ files: [text], items: [{ kind: "string", type: "text/html" }] }), []);
});

test("ComfyUI source picker merges the asset library and workflow loaders", async () => {
  const calls = [];
  const hash = "blake3:" + "a".repeat(64);
  const graph = { _nodes: [
    { comfyClass: "LoadImage", title: "Source", widgets: [{ name: "image", value: hash }] },
    { type: "LoadImageMask", title: "Mask", widgets: [{ name: "image", value: "portraits/source image.png [output]" }] },
    { type: "SaveImage", widgets: [{ name: "image", value: "unrelated.png" }] },
  ] };
  const pages = [
    { assets: [{ id: "1", loader_path: hash, name: "base.png", mime_type: "image/png" }], has_more: true },
    { assets: [{ id: "2", name: "new.png", mime_type: "image/png" }, { id: "3", name: "movie.mp4", mime_type: "video/mp4" }] },
  ];
  const api = { fetchApi: async path => { calls.push(path); return Response.json(pages.shift()); } };

  const { workflow, library } = await listComfyImages(api, graph);
  assert.equal(workflow[0].label, "Source · base.png");
  assert.equal(workflow[0].path, "/assets/1/content");
  assert.equal(workflow[1].path, "/view?filename=source+image.png&type=output&subfolder=portraits");
  assert.deepEqual(library.map(image => image.filename), ["new.png"]);
  assert.deepEqual(calls.map(path => new URL(path, "http://pi:7777").searchParams.get("offset")), ["0", "1"]);
});

test("older ComfyUI can reuse input files through the standard Load Image list", async () => {
  const api = { fetchApi: async path => path.startsWith("/assets?")
    ? new Response(null, { status: 503 })
    : Response.json({ LoadImage: { input: { required: { image: [["old.webp", "nested/photo.png", "../other.png", "readme.txt"]] } } } }) };
  const { workflow, library } = await listComfyImages(api);
  assert.deepEqual(workflow, []);
  assert.deepEqual(library.map(image => image.path), [
    "/view?filename=old.webp&type=input", "/view?filename=photo.png&type=input&subfolder=nested",
  ]);

  const image = await readComfyImage({ fetchApi: async () => new Response(picture) }, library[1]);
  assert.equal(image.name, "photo.png");
  assert.equal(image.type, "image/png");
  assert.equal(await image.text(), "image bytes");
  await assert.rejects(readComfyImage({ fetchApi: async () => new Response("not an image") }, library[1]), /not a supported image/);
});
