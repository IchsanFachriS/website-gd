// Dijalankan sesudah "vite build". Menulis satu file HTML per halaman (judul, deskripsi, dan isi
// lengkap) plus sitemap.xml, supaya mesin pencari tidak menerima HTML yang sama di semua alamat.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const out = path.resolve(process.argv[2] ?? "dist");
const ssr = path.resolve(process.argv[3] ?? "dist-ssr");
const { render, getHeadHtml, getSitemap, PRERENDER_PAGES } =
  await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

const template = await readFile(path.join(out, "index.html"), "utf8");
const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error("Penanda di index.html tidak ditemukan");

for (const { key, path: url } of PRERENDER_PAGES) {
  const body = await render(url);
  if (!body.includes("<h1")) throw new Error(`Halaman ${url} tidak punya <h1>`);
  const html = template
    .replace(HEAD, () => getHeadHtml(key))
    .replace(ROOT, () => `<div id="root" data-page="${key}">${body}</div>`);
  const dir = path.join(out, url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}
await writeFile(path.join(out, "sitemap.xml"), getSitemap());
await rm(ssr, { recursive: true, force: true });
console.log(`${PRERENDER_PAGES.length} halaman HTML dan sitemap.xml selesai ditulis`);
