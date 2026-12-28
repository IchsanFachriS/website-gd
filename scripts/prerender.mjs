// Dijalankan sesudah "vite build". Menulis satu file HTML per halaman (judul, deskripsi, dan isi
// lengkap) plus sitemap.xml, supaya mesin pencari tidak menerima HTML yang sama di semua alamat.
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const out = path.resolve(process.argv[2] ?? "dist");
const ssr = path.resolve(process.argv[3] ?? "dist-ssr");
const { render, getContentDefaults, getHeadHtml, getSitemap, getPrerenderPages } =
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

// Halaman Indonesia butuh teks Indonesia sejak awal: diunduh bersamaan dengan JavaScript situs
const idChunks = (await readdir(path.join(out, "assets"))).filter((f) => /^id-[\w-]+\.js$/.test(f));
const base = template.match(/src="([^"]*)assets\/index-/)?.[1] ?? "/";
const ID_PRELOAD = idChunks.length === 1 ? `<link rel="modulepreload" crossorigin href="${base}assets/${idChunks[0]}" />\n  ` : "";

// Isi dari admin ({"data":{"en":{},"id":{}}}), diunduh workflow sebelum build. Ditanam ke HTML
// supaya pengunjung dan Google langsung menerima teks terbaru. Tanpa file ini dipakai isi bawaan.
let content = null, builtAt = 0;
if (process.env.CONTENT_JSON) {
  try {
    content = JSON.parse(await readFile(process.env.CONTENT_JSON, "utf8")).data;
    builtAt = Math.round((await stat(process.env.CONTENT_JSON)).mtimeMs);
  } catch (e) { console.warn(`Isi admin tidak terbaca, dipakai isi bawaan: ${e.message}`); }
}

// Kelompok keahlian dan dosen dari admin ({"data":[...]}): satu halaman per kelompok dan per dosen.
if (process.env.GROUPS_JSON) {
  try {
    const groups = JSON.parse(await readFile(process.env.GROUPS_JSON, "utf8")).data;
    const text = (v) => typeof v === "string" && v.trim() !== "";
    const valid = Array.isArray(groups) && groups.length > 0 && groups.every((g) =>
      text(g.slug) && text(g.nameId) && text(g.fullName?.en) && typeof g.intro?.en === "string" &&
      Array.isArray(g.focusAreas) && Array.isArray(g.lecturers) && g.lecturers.every((l) => text(l.name)));
    if (!valid) throw new Error("bentuk datanya tidak dikenal");
    globalThis.gdGroups = groups;
  } catch (e) { console.warn(`::warning::Kelompok keahlian dipakai yang bawaan: ${e.message}`); }
}
const groupsScript = () => `<script>window.gdGroups = ${JSON.stringify(globalThis.gdGroups).replace(/</g, "\\u003c")};</script>
  </head>`;

// Kalau browser menyimpan isi admin yang lebih baru dari HTML ini, HTML lama disembunyikan
// sebentar dan halaman digambar langsung dengan isi baru (src/main.tsx).
const contentScript = (used) => `<script>
      window.gdContent = ${JSON.stringify(used).replace(/</g, "\\u003c")};
      try {
        var c = JSON.parse(localStorage.getItem("gd-content"));
        if (c && c.t > ${used ? builtAt : 0} && c.data && JSON.stringify(c.data) !== JSON.stringify(window.gdContent || { en: {}, id: {} })) {
          window.gdContent = c.data;
          window.gdNewer = true;
          document.documentElement.classList.add("gd-newer");
          setTimeout(function () { document.documentElement.classList.remove("gd-newer"); }, 4000);
        }
      } catch (e) {}
    </script>
    <style>.gd-newer #root { visibility: hidden; }</style>
  </head>`;

async function renderPage(url, used) {
  globalThis.gdContent = used;
  const body = await render(url);
  if (!body.includes("<h1")) throw new Error(`Halaman ${url} tidak punya <h1>`);
  return body;
}

const pages = getPrerenderPages();
for (const { key, lang, path: url } of pages) {
  let used = content, body;
  try {
    body = await renderPage(url, used);
  } catch (e) {
    if (!used) throw e;
    // Isi admin yang bermasalah tidak boleh menghentikan deploy
    console.warn(`::warning::${url || "/"} dibuat dengan isi bawaan: ${e.message}`);
    body = await renderPage(url, used = null);
  }
  const html = template
    .replace(HEAD, () => getHeadHtml(key, lang))
    .replace(ROOT, () => `<div id="root" data-page="${key}" data-lang="${lang}">${body}</div>`)
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace("</head>", () => (lang === "id" ? ID_PRELOAD : "") + "</head>");
  let withContent = html.replace("</head>", () => contentScript(used));
  if (globalThis.gdGroups && key.startsWith("research-groups")) withContent = withContent.replace("</head>", groupsScript);
  const page = key === "home" ? withContent.replace("</head>", () => EARLY_BANNERS) : withContent;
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
console.log(`${pages.length} halaman HTML dan sitemap.xml selesai ditulis`);
