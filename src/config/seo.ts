// ============================================================
// config/seo.ts
// Judul, deskripsi, dan data terstruktur tiap halaman.
// Dipakai dua kali: saat build (ditulis ke HTML) dan di browser (saat pindah halaman).
// ============================================================

interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  type?: "website" | "article" | "profile";
  image?: string;
}

import { type KnownGroup, findGroupPage, GROUP_PREFIX, groupKey, knownGroups, lecturerKey, plainName } from "@/config/researchGroups";
import { getUrlForPage, resolvePageFromPathname } from "@/config/routes";
import type { Lang } from "@/utils/currentPath";

const SITE_NAME: Record<Lang, string> = {
  en: "Geodesy & Geomatics Engineering | FITB ITB",
  id: "Teknik Geodesi & Geomatika | FITB ITB",
};
const BASE_URL = "https://gd.fitb.itb.ac.id";
const DEFAULT_IMAGE = `${BASE_URL}/img/og-image.jpeg`;

// ── Judul dan deskripsi tiap halaman: bahasa Indonesia (/id/...) di sini, bahasa Inggris di PAGE_SEO_EN ────────────────────────────────────────
const PAGE_SEO: Record<string, SEOData> = {
  home: {
    title: "Teknik Geodesi & Geomatika | FITB — Institut Teknologi Bandung",
    description:
      "Departemen Teknik Geodesi dan Geomatika, Fakultas Ilmu dan Teknologi Kebumian, Institut Teknologi Bandung. Program studi unggulan di bidang geodesi, geomatika, dan teknologi geospasial sejak 1950.",
    keywords:
      "Geodesi, Geomatika, ITB, FITB, Bandung, GIS, Remote Sensing, GNSS, Fotogrametri, Kartografi, Teknik Geodesi ITB",
    path: "/",
  },
  "what-is-geodesy": {
    title: "Apa itu Geodesi & Geomatika? | Teknik Geodesi ITB",
    description:
      "Pelajari tentang ilmu Geodesi dan Geomatika — dua disiplin ilmu yang mengukur, memodelkan, dan memahami bentuk Bumi, sistem navigasi, dan data geospasial.",
    keywords:
      "apa itu geodesi, geomatika, ilmu ukur tanah, GIS, remote sensing, GNSS, pemetaan, survei",
    path: "/what-is-geodesy",
  },
  "our-history": {
    title: "Sejarah Departemen | Teknik Geodesi & Geomatika ITB",
    description:
      "75+ tahun sejarah pendidikan geodesi di Indonesia. Didirikan tahun 1950, Teknik Geodesi ITB adalah program geodesi tertua dan paling prestisius di Indonesia.",
    keywords:
      "sejarah geodesi ITB, teknik geodesi bandung, pendidikan geodesi Indonesia, FITB ITB",
    path: "/our-history",
  },
  "vision-mission": {
    title: "Visi & Misi | Teknik Geodesi & Geomatika ITB",
    description:
      "Visi dan misi Departemen Teknik Geodesi dan Geomatika ITB — menjadi pusat pendidikan dan teknologi tinggi yang unggul di bidang survei, pemetaan, dan informasi geografis.",
    path: "/vision-mission",
  },
  academics: {
    title: "Program Akademik | Teknik Geodesi & Geomatika ITB",
    description:
      "Program sarjana (S1), magister (S2), doktoral (S3), dan International Undergraduate Program (IUP) di bidang Geodesi dan Geomatika ITB. Terakreditasi ASIIN dan Unggul BAN-PT.",
    keywords:
      "kuliah geodesi, program studi geodesi ITB, S1 geodesi, S2 geodesi, S3 geodesi, IUP ITB, akreditasi ASIIN",
    path: "/academics",
  },
  "undergraduate-s1": {
    title: "Program Sarjana (S1) Teknik Geodesi & Geomatika ITB",
    description:
      "Program sarjana 4 tahun (144 SKS) di bidang Teknik Geodesi dan Geomatika ITB. Kurikulum lengkap, spesialisasi hidrografi, GIS, kadaster, dan geodesi fisis.",
    keywords:
      "S1 geodesi ITB, program sarjana geodesi, kurikulum geodesi, kuliah geodesi bandung",
    path: "/academics/undergraduate-s1",
  },
  "master-s2": {
    title: "Program Magister (S2) Teknik Geodesi & Geomatika ITB",
    description:
      "Program magister geodesi ITB dengan 4 konsentrasi: Administrasi Pertanahan, Hidrografi, Kebencanaan, dan Teknik Geodesi. Riset dan pendidikan geospasial kelas dunia.",
    keywords:
      "S2 geodesi ITB, magister geodesi, pascasarjana geodesi, master geodesi bandung",
    path: "/academics/master-s2",
  },
  "doctoral-s3": {
    title: "Program Doktoral (S3) Teknik Geodesi & Geomatika ITB",
    description:
      "Program doktoral geodesi ITB — program riset intensif menghasilkan peneliti yang berkontribusi pada pengetahuan geodesi dan geomatika di tingkat nasional dan internasional.",
    keywords: "S3 geodesi ITB, doktoral geodesi, PhD geodesi, disertasi geodesi",
    path: "/academics/doctoral-s3",
  },
  iup: {
    title: "IUP Geodesi ITB — International Undergraduate Program Geodesy & Geomatics",
    description:
      "IUP GD ITB: International Undergraduate Program Teknik Geodesi dan Geomatika ITB. Program sarjana internasional berbahasa Inggris, ASIIN-accredited, dengan wajib satu semester exchange ke universitas mitra di Jerman dan Malaysia.",
    keywords:
      "IUP geodesi ITB, IUP GD ITB, IUP geomatics ITB, international undergraduate program geodesi, IUP FITB ITB, kuliah internasional geodesi ITB, geodesy international program ITB, program sarjana internasional geodesi, IUP teknik geodesi, IUP geomatika ITB, english program geodesi bandung, exchange geodesi ITB, TUM geodesi, TUHH geodesi, UTM Malaysia geodesi, ASIIN geodesi ITB, daftar IUP geodesi ITB, admission IUP geodesi, biaya IUP geodesi ITB, UKT IUP geodesi",
    path: "/academics/iup",
  },
  research: {
    title: "Riset & Inovasi | Teknik Geodesi & Geomatika ITB",
    description:
      "4 kelompok keahlian, 4 laboratorium, dan 40+ peneliti aktif. Riset geodesi, hidrografi, GIS, kadaster, dan teknologi geospasial kelas dunia.",
    keywords:
      "riset geodesi ITB, penelitian geospasial, laboratorium geodesi, kelompok keahlian geodesi",
    path: "/research",
  },
  "research-groups": {
    title: "Dosen & Kelompok Keahlian | Teknik Geodesi & Geomatika ITB",
    description:
      "Daftar dosen Teknik Geodesi dan Geomatika ITB menurut kelompok keahlian: Geodesi, Informasi Geografis, Hidrografi, serta Sistem Spasial dan Kadaster.",
    keywords:
      "kelompok keahlian geodesi ITB, informasi geografis, hidrografi, kadaster, dosen geodesi ITB",
    path: "/research/research-groups",
  },
  "student-affairs": {
    title: "Kemahasiswaan | Teknik Geodesi & Geomatika ITB",
    description:
      "Informasi beasiswa, organisasi mahasiswa, karier alumni, dan fasilitas mahasiswa di Teknik Geodesi dan Geomatika ITB.",
    keywords:
      "mahasiswa geodesi ITB, beasiswa geodesi, alumni geodesi ITB, organisasi mahasiswa",
    path: "/student-affairs",
  },
  "contact-us": {
    title: "Hubungi Kami | Teknik Geodesi & Geomatika ITB",
    description:
      "Hubungi Departemen Teknik Geodesi dan Geomatika ITB — Labtek IX-C, Jl. Ganesha No. 10, Bandung 40132. Telepon, email, dan peta lokasi.",
    keywords: "kontak geodesi ITB, alamat geodesi ITB, labtek IX-C, telepon geodesi ITB",
    path: "/contact-us",
  },
  "professional": {
    title: "Program Profesi Insinyur | Teknik Geodesi & Geomatika ITB",
    description: "Program Profesi Insinyur ITB: enam mata kuliah dengan total 24 SKS, dari etika profesi dan K3L sampai praktik keinsinyuran.",
    path: "/academics/professional",
  },
  "community-services": {
    title: "Pengabdian Masyarakat | Teknik Geodesi & Geomatika ITB",
    description: "Pengabdian masyarakat Teknik Geodesi dan Geomatika ITB: kesiapsiagaan bencana, pemetaan desa, serta kegiatan di wilayah pesisir dan kepulauan.",
    path: "/research/community-services",
  },
  "publications": {
    title: "Publikasi | Teknik Geodesi & Geomatika ITB",
    description: "Publikasi — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/research/publications",
  },
  "laboratories": {
    title: "Laboratorium | Teknik Geodesi & Geomatika ITB",
    description: "Empat laboratorium Teknik Geodesi dan Geomatika ITB: Geodesi, Survei dan Pemetaan, Hidrografi, serta Informasi Geospasial, lengkap dengan peralatannya.",
    path: "/research/laboratories",
  },
  "collaboration": {
    title: "Kolaborasi | Teknik Geodesi & Geomatika ITB",
    description: "Kolaborasi — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/research/collaboration",
  },
  "student-organizations": {
    title: "Organisasi Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Organisasi Mahasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/student-organizations",
  },
  "scholarships": {
    title: "Beasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Beasiswa untuk mahasiswa Teknik Geodesi dan Geomatika ITB: KIP Kuliah, bantuan UKT, GTA, LPDP, dan kerja sama BIG, beserta cara mendaftar.",
    path: "/student-affairs/scholarships",
  },
  "student-achievements": {
    title: "Prestasi Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Prestasi mahasiswa Teknik Geodesi dan Geomatika ITB: juara WebGIS MAPID, Geography Days UI, SIGMA, CARDECO, IEEE ICARES, dan ajang invensi internasional, lengkap dengan nama mahasiswanya.",
    path: "/student-affairs/student-achievements",
  },
  "student-activities": {
    title: "Kegiatan Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Kegiatan Mahasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/student-activities",
  },
  "student-data": {
    title: "Data Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Data Mahasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/student-data",
  },
  "announcements": {
    title: "Pengumuman | Teknik Geodesi & Geomatika ITB",
    description: "Pengumuman — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/announcements",
  },
  "career-alumni": {
    title: "Karier & Alumni | Teknik Geodesi & Geomatika ITB",
    description: "Karier & Alumni — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/career-alumni",
  },
  "student-facilities": {
    title: "Fasilitas Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Fasilitas Mahasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/student-facilities",
  },
};

const PAGE_SEO_EN: Record<string, { title: string; description: string }> = {
  "home": {
    title: "Geodesy & Geomatics Engineering | FITB, Institut Teknologi Bandung",
    description:
      "Department of Geodesy and Geomatics Engineering, Faculty of Earth Sciences and Technology, Institut Teknologi Bandung (ITB). Education and research in geodesy, geomatics, and geospatial technology since 1950.",
  },
  "what-is-geodesy": {
    title: "What Is Geodesy & Geomatics? | Geodesy ITB",
    description:
      "Learn about geodesy and geomatics, the disciplines that measure, model, and explain the shape of the Earth, navigation systems, and geospatial data.",
  },
  "our-history": {
    title: "Our History | Geodesy & Geomatics Engineering ITB",
    description:
      "More than 75 years of geodesy education in Indonesia. Founded in 1950, Geodesy ITB is the oldest geodesy program in the country.",
  },
  "vision-mission": {
    title: "Vision & Mission | Geodesy & Geomatics Engineering ITB",
    description:
      "Vision and mission of the Department of Geodesy and Geomatics Engineering ITB in surveying, mapping, and geographic information.",
  },
  "academics": {
    title: "Academic Programs | Geodesy & Geomatics Engineering ITB",
    description:
      "Undergraduate, master's, doctoral, and International Undergraduate Program (IUP) in Geodesy and Geomatics at ITB. Accredited by ASIIN and rated Unggul by BAN-PT.",
  },
  "undergraduate-s1": {
    title: "Undergraduate Program (S1) in Geodesy & Geomatics | ITB",
    description:
      "Four-year undergraduate program (144 credits) in Geodesy and Geomatics Engineering at ITB: curriculum, specializations, and admission.",
  },
  "master-s2": {
    title: "Master's Program (S2) in Geodesy & Geomatics | ITB",
    description:
      "Master's program in Geodesy at ITB with four concentrations: Land Administration, Hydrography, Disaster Studies, and Geodetic Engineering.",
  },
  "doctoral-s3": {
    title: "Doctoral Program (S3) in Geodesy & Geomatics | ITB",
    description:
      "Research-based doctoral program in Geodesy and Geomatics at ITB: curriculum, elective courses, and admission.",
  },
  "iup": {
    title: "IUP Geodesy ITB: International Undergraduate Program in Geodesy & Geomatics",
    description:
      "International Undergraduate Program (IUP) in Geodesy and Geomatics Engineering at ITB. ASIIN-accredited, with one exchange semester at a partner university in Germany or Malaysia. See admission, tuition, and curriculum.",
  },
  "research": {
    title: "Research & Innovation | Geodesy & Geomatics Engineering ITB",
    description:
      "Four research groups and four laboratories at Geodesy ITB working on geodesy, hydrography, GIS, cadastre, and geospatial technology.",
  },
  "research-groups": {
    title: "Lecturers & Research Groups | Geodesy & Geomatics ITB",
    description:
      "Lecturers of Geodesy and Geomatics Engineering ITB by research group: Geodesy, Geographic Information, Hydrography, and Spatial Systems and Cadastre.",
  },
  "student-affairs": {
    title: "Student Affairs | Geodesy & Geomatics Engineering ITB",
    description:
      "Scholarships, student achievements, and student life at Geodesy and Geomatics Engineering ITB.",
  },
  "contact-us": {
    title: "Contact Us | Geodesy & Geomatics Engineering ITB",
    description:
      "Contact the Department of Geodesy and Geomatics Engineering ITB: Labtek IX-C, Jl. Ganesha No. 10, Bandung 40132. Phone, email, and map.",
  },
  "professional": {
    title: "Professional Engineer Program | Geodesy & Geomatics ITB",
    description:
      "Professional Engineer Program at ITB: six courses totaling 24 credits, from professional ethics and safety to engineering practice.",
  },
  "community-services": {
    title: "Community Services | Geodesy & Geomatics Engineering ITB",
    description:
      "Community service by Geodesy and Geomatics Engineering ITB: disaster preparedness, village mapping, and work in coastal areas and islands.",
  },
  "publications": {
    title: "Publications | Geodesy & Geomatics Engineering ITB",
    description:
      "Publications of the Department of Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "laboratories": {
    title: "Laboratories | Geodesy & Geomatics Engineering ITB",
    description:
      "Four laboratories at Geodesy and Geomatics Engineering ITB: Geodesy, Survey and Mapping, Hydrography, and Geospatial Information, with their instruments.",
  },
  "collaboration": {
    title: "Collaboration | Geodesy & Geomatics Engineering ITB",
    description:
      "Collaboration at the Department of Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "student-organizations": {
    title: "Student Organizations | Geodesy & Geomatics Engineering ITB",
    description:
      "Student organizations at Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "scholarships": {
    title: "Scholarships | Geodesy & Geomatics Engineering ITB",
    description:
      "Scholarships for Geodesy and Geomatics Engineering students at ITB: KIP Kuliah, tuition assistance, GTA, LPDP, and the BIG partnership, with how to apply.",
  },
  "student-achievements": {
    title: "Student Achievements | Geodesy & Geomatics Engineering ITB",
    description:
      "Awards won by Geodesy and Geomatics Engineering ITB students: MAPID WebGIS, Geography Days UI, SIGMA, CARDECO, IEEE ICARES, and international invention fairs.",
  },
  "student-activities": {
    title: "Student Activities | Geodesy & Geomatics Engineering ITB",
    description:
      "Student activities at Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "student-data": {
    title: "Student Data | Geodesy & Geomatics Engineering ITB",
    description:
      "Student data of Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "announcements": {
    title: "Announcements | Geodesy & Geomatics Engineering ITB",
    description:
      "Announcements from Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "career-alumni": {
    title: "Career & Alumni | Geodesy & Geomatics Engineering ITB",
    description:
      "Careers and alumni of Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
  "student-facilities": {
    title: "Student Facilities | Geodesy & Geomatics Engineering ITB",
    description:
      "Student facilities at Geodesy and Geomatics Engineering, FITB, Institut Teknologi Bandung.",
  },
};

/**
 * Halaman yang isinya masih "coming soon". Tidak dimasukkan ke Google dan sitemap dulu.
 * Kalau isinya sudah ada, hapus kuncinya dari daftar ini.
 */
const COMING_SOON = new Set([
  "publications", "collaboration",
  "student-organizations", "student-activities", "student-data",
  "announcements", "career-alumni", "student-facilities",
]);

const groupName = (group: KnownGroup, lang: Lang) =>
  lang === "en" ? group.fullName?.en || group.nameId : `Kelompok Keahlian ${group.nameId}`;

/** Judul dan deskripsi halaman kelompok keahlian atau dosen. null = kuncinya tidak dikenal. */
function getGroupSeo(key: string, lang: Lang): SEOData | null {
  const found = findGroupPage(key, knownGroups());
  if (!found) return null;
  const { group, lecturer } = found;
  const path = `/research/${key}`;
  const en = lang === "en";
  if (lecturer) {
    const image = (lecturer as { imagePath: string | null }).imagePath;
    const plain = plainName(lecturer.name);
    return {
      title: `${lecturer.name} | ${en ? "Lecturer, Geodesy ITB" : "Dosen Geodesi ITB"}`,
      description: en
        ? `${lecturer.name} is a lecturer in Geodesy and Geomatics Engineering at Institut Teknologi Bandung (ITB), ${groupName(group, lang)}.`
        : `${lecturer.name}, dosen Teknik Geodesi dan Geomatika Institut Teknologi Bandung (ITB), anggota ${groupName(group, lang)}.`,
      keywords: en ? `${plain}, ${plain} ITB, geodesy lecturer ITB` : `${plain}, ${plain} ITB, dosen geodesi ITB, ${group.nameId}`,
      path, type: "profile",
      image: image ? (/^https?:/.test(image) ? image : `${BASE_URL}/${encodeURI(image)}`) : undefined,
    };
  }
  const names = group.lecturers.map((l) => plainName(l.name)).join(", ");
  return {
    title: `${groupName(group, lang)} | ${en ? "Geodesy ITB" : "Geodesi ITB"}`,
    description: en
      ? `${groupName(group, lang)}, Geodesy and Geomatics Engineering ITB. Lecturers: ${names}.`
      : `${groupName(group, lang)}, Teknik Geodesi dan Geomatika ITB. Dosen: ${names}.`,
    keywords: en ? `${groupName(group, lang)}, geodesy research ITB` : `kelompok keahlian ${group.nameId}, KK ${group.nameId} ITB, riset ${group.nameId}, dosen geodesi ITB`,
    path,
  };
}

const EN_KEYWORDS = "geodesy, geomatics, ITB, FITB, Bandung, GIS, remote sensing, GNSS, photogrammetry, hydrography, geodesy ITB";

function getSeo(key: string, lang: Lang): SEOData {
  const page = PAGE_SEO[key];
  if (!page) return getGroupSeo(key, lang) ?? getSeo("home", lang);
  return lang === "id" ? page : { ...page, ...PAGE_SEO_EN[key], keywords: EN_KEYWORDS };
}

const LANGS: Lang[] = ["en", "id"];
const getPageKeys = () => {
  const groupPages = knownGroups().flatMap((g) => [groupKey(g), ...g.lecturers.map((l) => lecturerKey(g, l.name))]);
  return [...new Set([...Object.keys(PAGE_SEO), ...groupPages])];
};

/** Semua halaman yang ditulis menjadi file HTML saat build, dalam dua bahasa, termasuk satu per kelompok keahlian dan dosen. */
export function getPrerenderPages(): { key: string; lang: Lang; path: string }[] {
  return LANGS.flatMap((lang) => getPageKeys().map((key) => ({ key, lang, path: langPath(getSeo(key, lang).path, lang) })));
}

const langPath = (path: string, lang: Lang) => (lang === "id" ? `/id${path}` : path);

/** Alamat resmi: selalu diakhiri "/", karena tiap halaman adalah folder berisi index.html. */
const canonicalUrl = (path: string, lang: Lang = "en") => `${BASE_URL}${langPath(path, lang)}`.replace(/\/*$/, "/");

/** Alamat halaman yang sama dalam tiap bahasa. Pengunjung berbahasa lain diarahkan Google ke versi Inggris. */
const getAlternates = (path: string) => [
  ...LANGS.map((lang) => ({ hreflang: lang as string, href: canonicalUrl(path, lang) })),
  { hreflang: "x-default", href: canonicalUrl(path) },
];

/** Kunci alias (misalnya "students-data") disamakan dengan kunci utamanya. */
function resolveKey(pageKey: string): string {
  if (PAGE_SEO[pageKey]) return pageKey;
  if (pageKey.startsWith(GROUP_PREFIX)) return findGroupPage(pageKey, knownGroups()) ? pageKey : "research-groups";
  const main = resolvePageFromPathname(getUrlForPage(pageKey));
  return PAGE_SEO[main] ? main : "home";
}

interface HeadTag { attr: "name" | "property"; key: string; value: string }

function getHead(pageKey: string, lang: Lang) {
  const key = resolveKey(pageKey);
  const seo = getSeo(key, lang);
  const image = seo.image ?? DEFAULT_IMAGE;
  const url = canonicalUrl(seo.path, lang);
  const name = (k: string, value: string): HeadTag => ({ attr: "name", key: k, value });
  const property = (k: string, value: string): HeadTag => ({ attr: "property", key: k, value });

  return {
    title: seo.title,
    canonical: url,
    alternates: getAlternates(seo.path),
    tags: [
      name("description", seo.description),
      name("keywords", seo.keywords || getSeo("home", lang).keywords || ""),
      name("robots", COMING_SOON.has(key)
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
      property("og:type", seo.type || "website"),
      property("og:site_name", SITE_NAME[lang]),
      property("og:title", seo.title),
      property("og:description", seo.description),
      property("og:url", url),
      property("og:image", image),
      ...(seo.image ? [] : [property("og:image:width", "1024"), property("og:image:height", "576")]),
      property("og:locale", lang === "id" ? "id_ID" : "en_US"),
      property("og:locale:alternate", lang === "id" ? "en_US" : "id_ID"),
      name("twitter:card", seo.image ? "summary" : "summary_large_image"),
      name("twitter:title", seo.title),
      name("twitter:description", seo.description),
      name("twitter:image", image),
    ],
    jsonLd: getJsonLd(key, seo, lang),
  };
}

// ── Saat build: ditulis ke file HTML ─────────────────────────
const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function getHeadHtml(pageKey: string, lang: Lang): string {
  const head = getHead(pageKey, lang);
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    `<link rel="canonical" href="${head.canonical}" />`,
    ...head.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...head.tags.map((t) => `<meta ${t.attr}="${t.key}" content="${escapeHtml(t.value)}" />`),
    `<script type="application/ld+json" data-seo="jsonld">${head.jsonLd.replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

export function getSitemap(): string {
  const urls = getPageKeys().filter((key) => !COMING_SOON.has(key)).flatMap((key) => {
    const { path } = getSeo(key, "en");
    const links = getAlternates(path).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("");
    return LANGS.map((lang) => `  <url><loc>${canonicalUrl(path, lang)}</loc>${links}</url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

// ── Di browser: diperbarui saat pindah halaman ───────────────
export function updateSEO(pageKey: string, lang: Lang): void {
  const head = getHead(pageKey, lang);
  document.title = head.title;
  setLink("canonical", head.canonical);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  for (const a of head.alternates) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = a.hreflang;
    link.href = a.href;
    document.head.appendChild(link);
  }
  for (const t of head.tags) setMeta(t.key, t.value, t.attr);

  document.querySelector('script[data-seo="jsonld"]')?.remove();
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-seo", "jsonld");
  script.textContent = head.jsonLd;
  document.head.appendChild(script);
}

// ── Helper: set or create meta tag ───────────────────────────
function setMeta(
  key: string,
  value: string,
  attr: "name" | "property" = "name"
): void {
  let el = document.querySelector(
    `meta[${attr}="${key}"]`
  ) as HTMLMetaElement | null;

  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

// ── Helper: set or create link tag ───────────────────────────
function setLink(rel: string, href: string): void {
  let el = document.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null;

  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// ── JSON-LD Structured Data ──────────────────────────────────
function getJsonLd(pageKey: string, seo: SEOData, lang: Lang): string {
  const schemas: object[] = [];

  // Organization schema (always)
  schemas.push({
    "@type": "EducationalOrganization",
    "@id": `${BASE_URL}/#organization`,
    name: lang === "id" ? "Departemen Teknik Geodesi dan Geomatika ITB" : "Department of Geodesy and Geomatics Engineering ITB",
    alternateName: lang === "id" ? "Department of Geodesy and Geomatics Engineering ITB" : "Departemen Teknik Geodesi dan Geomatika ITB",
    url: BASE_URL,
    logo: `${BASE_URL}/img/logo.png`,
    description: lang === "id"
      ? "Departemen Teknik Geodesi dan Geomatika, Fakultas Ilmu dan Teknologi Kebumian, Institut Teknologi Bandung"
      : "Department of Geodesy and Geomatics Engineering, Faculty of Earth Sciences and Technology, Institut Teknologi Bandung",
    foundingDate: "1950",
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Institut Teknologi Bandung",
      url: "https://www.itb.ac.id",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Labtek IX-C, Jl. Ganesha No. 10",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      postalCode: "40132",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-22-2530701",
      email: "geodesigeomatikaitb@gmail.com",
      contactType: "general inquiry",
    },
    sameAs: [
      "https://www.instagram.com/geodesigeomatika.itb/",
      "https://www.youtube.com/@programstuditeknikgeodesid117",
      "https://www.linkedin.com/school/geodesy-and-geomatics-engineering-itb/",
    ],
  });

  // WebSite schema (home only)
  if (pageKey === "home") {
    schemas.push({
      "@type": "WebSite",
      name: SITE_NAME[lang],
      url: canonicalUrl("/", lang),
      inLanguage: lang,
    });
  }

  // BreadcrumbList for non-home pages
  if (pageKey !== "home") {
    const breadcrumbs = getBreadcrumbs(pageKey, seo, lang);
    if (breadcrumbs.length > 0) {
      schemas.push({
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          item: b.url,
        })),
      });
    }
  }

  const found = findGroupPage(pageKey, knownGroups());
  if (found) schemas.push(getGroupSchema(found, seo, lang));
  if (pageKey === "research-groups") {
    schemas.push({
      "@type": "ItemList",
      name: lang === "id" ? "Dosen Teknik Geodesi dan Geomatika ITB" : "Lecturers of Geodesy and Geomatics Engineering ITB",
      itemListElement: knownGroups().flatMap((g) => g.lecturers.map((l) => ({ name: l.name, url: canonicalUrl(`/research/${lecturerKey(g, l.name)}`, lang) })))
        .map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
    });
  }

  // Course schema for academic pages
  if (["undergraduate-s1", "master-s2", "doctoral-s3", "iup"].includes(pageKey)) {
    schemas.push(getCourseSchema(pageKey, lang));
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": schemas });
}

// ── Kelompok keahlian dan dosen ──────────────────────────────
function getGroupSchema({ group, lecturer }: { group: KnownGroup; lecturer: { name: string } | null }, seo: SEOData, lang: Lang): object {
  // "@id" sama di kedua bahasa, supaya Google tahu orang dan kelompoknya sama
  const groupPath = `/research/${groupKey(group)}`;
  const organization = {
    "@type": "ResearchOrganization",
    "@id": `${canonicalUrl(groupPath)}#group`,
    name: groupName(group, lang),
    url: canonicalUrl(groupPath, lang),
    parentOrganization: { "@id": `${BASE_URL}/#organization` },
  };
  if (!lecturer) {
    return {
      ...organization,
      member: group.lecturers.map((l) => ({
        "@type": "Person", name: plainName(l.name), url: canonicalUrl(`/research/${lecturerKey(group, l.name)}`, lang),
      })),
    };
  }
  return {
    "@type": "ProfilePage",
    url: canonicalUrl(seo.path, lang),
    mainEntity: {
      "@type": "Person",
      "@id": `${canonicalUrl(seo.path)}#person`,
      name: plainName(lecturer.name),
      alternateName: lecturer.name,
      jobTitle: lang === "id" ? "Dosen" : "Lecturer",
      url: canonicalUrl(seo.path, lang),
      ...(seo.image && { image: seo.image }),
      worksFor: { "@id": `${BASE_URL}/#organization` },
      memberOf: organization,
    },
  };
}

// ── Breadcrumb helper ────────────────────────────────────────
function getBreadcrumbs(
  pageKey: string,
  seo: SEOData,
  lang: Lang
): { name: string; url: string }[] {
  const id = lang === "id";
  const crumbs: { name: string; url: string }[] = [
    { name: id ? "Beranda" : "Home", url: canonicalUrl("/", lang) },
  ];

  const found = findGroupPage(pageKey, knownGroups());
  if (found) {
    crumbs.push(
      { name: id ? "Riset" : "Research", url: canonicalUrl("/research", lang) },
      { name: id ? "Kelompok Keahlian" : "Research Groups", url: canonicalUrl("/research/research-groups", lang) },
      { name: groupName(found.group, lang), url: canonicalUrl(`/research/${groupKey(found.group)}`, lang) },
    );
    if (found.lecturer) crumbs.push({ name: found.lecturer.name, url: canonicalUrl(seo.path, lang) });
    return crumbs;
  }

  const parts = seo.path.split("/").filter(Boolean);

  if (parts.length === 1) {
    crumbs.push({ name: seo.title.split("|")[0].trim(), url: canonicalUrl(seo.path, lang) });
  } else if (parts.length === 2) {
    // Parent
    const parentMap: Record<string, string> = {
      academics: id ? "Program Akademik" : "Academic Programs",
      research: id ? "Riset" : "Research",
      "student-affairs": id ? "Kemahasiswaan" : "Student Affairs",
    };
    crumbs.push({
      name: parentMap[parts[0]] || parts[0],
      url: canonicalUrl(`/${parts[0]}`, lang),
    });
    crumbs.push({
      name: seo.title.split("|")[0].trim(),
      url: canonicalUrl(seo.path, lang),
    });
  }

  return crumbs;
}

// ── Course schema for academic programs ──────────────────────
const COURSES_EN: Record<string, { name: string; description: string }> = {
  "undergraduate-s1": { name: "Undergraduate Program in Geodesy and Geomatics Engineering", description: "Four-year undergraduate program (144 credits) in Geodesy and Geomatics Engineering" },
  "master-s2": { name: "Master's Program in Geodesy and Geomatics Engineering", description: "Two-year master's program with four concentrations" },
  "doctoral-s3": { name: "Doctoral Program in Geodesy and Geomatics Engineering", description: "Research-based doctoral program in geodesy and geomatics" },
  iup: { name: "International Undergraduate Program in Geodesy and Geomatics Engineering (IUP GD ITB)", description: "International undergraduate program in Geodesy and Geomatics Engineering at ITB, open to Indonesian and international students, with one exchange semester at a partner university: TUM, TUHH, or HCU Hamburg in Germany, or UTM Malaysia. ASIIN-accredited." },
};

function getCourseSchema(pageKey: string, lang: Lang): object {
  const courses: Record<string, object> = {
    "undergraduate-s1": {
      "@type": "Course",
      name: "Program Sarjana Teknik Geodesi dan Geomatika",
      description: "Program sarjana 4 tahun (144 SKS) di bidang Teknik Geodesi dan Geomatika",
      provider: { "@id": `${BASE_URL}/#organization` },
      educationalLevel: "Bachelor",
      timeRequired: "P4Y",
      inLanguage: "id",
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: "PT40H",
      },
    },
    "master-s2": {
      "@type": "Course",
      name: "Program Magister Teknik Geodesi dan Geomatika",
      description: "Program magister 2 tahun dengan 4 konsentrasi spesialisasi",
      provider: { "@id": `${BASE_URL}/#organization` },
      educationalLevel: "Master",
      timeRequired: "P2Y",
      inLanguage: "id",
    },
    "doctoral-s3": {
      "@type": "Course",
      name: "Program Doktoral Teknik Geodesi dan Geomatika",
      description: "Program doktoral riset intensif di bidang geodesi dan geomatika",
      provider: { "@id": `${BASE_URL}/#organization` },
      educationalLevel: "Doctoral",
      timeRequired: "P3Y",
      inLanguage: "id",
    },
    iup: {
      "@type": "Course",
      name: "IUP Geodesi ITB — International Undergraduate Program Geodesy and Geomatics Engineering",
      alternateName: [
        "IUP GD ITB",
        "IUP Geodesi Geomatika ITB",
        "Program Sarjana Internasional Geodesi ITB",
        "International Undergraduate Program Geodesy ITB",
      ],
      description:
        "Program sarjana internasional berbahasa Inggris di Teknik Geodesi dan Geomatika ITB (IUP GD ITB). Terbuka untuk mahasiswa Indonesia dan internasional. Wajib satu semester exchange ke universitas mitra: TUM Jerman, TUHH Jerman, HCU Hamburg, atau UTM Malaysia. Terakreditasi ASIIN internasional.",
      provider: { "@id": `${BASE_URL}/#organization` },
      educationalLevel: "Bachelor",
      timeRequired: "P4Y",
      inLanguage: "en",
      availableLanguage: "en",
      url: canonicalUrl("/academics/iup", lang),
      courseCode: "IUP-GD-ITB",
      teaches: [
        "Geodesy",
        "Geomatics Engineering",
        "Remote Sensing",
        "Geographic Information Systems",
        "Hydrography",
        "GNSS Surveying",
        "Photogrammetry",
        "Cadastre",
      ],
      offers: {
        "@type": "Offer",
        price: "30000000",
        priceCurrency: "IDR",
        description: lang === "id" ? "UKT per semester, IUP Geodesi dan Geomatika ITB" : "Tuition per semester, IUP Geodesy and Geomatics ITB",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: "PT40H",
        location: {
          "@type": "Place",
          name: "Labtek IX-C, Institut Teknologi Bandung",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jl. Ganesha No. 10",
            addressLocality: "Bandung",
            addressRegion: "Jawa Barat",
            postalCode: "40132",
            addressCountry: "ID",
          },
        },
      },
    },
  };

  return { ...courses[pageKey], ...(lang === "en" && COURSES_EN[pageKey]) };
}
