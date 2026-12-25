// Dijalankan sesudah "vite build". Menulis satu file HTML per halaman (judul, deskripsi, dan isi
// lengkap) plus sitemap.xml, supaya mesin pencari tidak menerima HTML yang sama di semua alamat.
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const out = path.resolve(process.argv[2] ?? "dist");
const ssr = path.resolve(process.argv[3] ?? "dist-ssr");
const { render, getContentDefaults, getHeadHtml, getSitemap, PRERENDER_PAGES } =
  await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

const template = await readFile(path.join(out, "index.html"), "utf8");
const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error("Penanda di index.html tidak ditemukan");

// Beranda: minta banner dan foto pertamanya sejak HTML dibaca, tanpa menunggu JavaScript situs
const EARLY_BANNERS = `<script>
      window.gdBanners = fetch("/server/api/banners.php", { credentials: "omit" })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var p = j && j.data && j.data[0] && j.data[0].imagePath;
          if (p) new Image().src = /^http/.test(p) ? p : "/" + p;
          return j;
        })
        .catch(function () { return null; });
    </script>
  </head>`;

for (const { key, path: url } of PRERENDER_PAGES) {
  const body = await render(url);
  if (!body.includes("<h1")) throw new Error(`Halaman ${url} tidak punya <h1>`);
  const html = template
    .replace(HEAD, () => getHeadHtml(key))
    .replace(ROOT, () => `<div id="root" data-page="${key}">${body}</div>`);
  const page = key === "home" ? html.replace("</head>", () => EARLY_BANNERS) : html;
  const dir = path.join(out, url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), page);
}
await writeFile(path.join(out, "sitemap.xml"), getSitemap());
// Isi bawaan dan daftar foto situs, dibaca panel admin
const images = (await readdir(path.join(out, "img"), { recursive: true }))
  .filter((f) => /\.(jpe?g|png|webp|svg)$/i.test(f))
  .map((f) => `img/${f.split(path.sep).join("/")}`).sort();
await writeFile(path.join(out, "content-defaults.json"), JSON.stringify({ ...getContentDefaults(), images }));
await rm(ssr, { recursive: true, force: true });
console.log(`${PRERENDER_PAGES.length} halaman HTML dan sitemap.xml selesai ditulis`);
