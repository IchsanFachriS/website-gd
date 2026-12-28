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

import { findGroupPage, GROUP_PREFIX, groupKey, knownGroups, lecturerKey, plainName } from "@/config/researchGroups";
import { getUrlForPage, resolvePageFromPathname } from "@/config/routes";

const SITE_NAME = "Teknik Geodesi & Geomatika | FITB ITB";
const BASE_URL = "https://gd.fitb.itb.ac.id";
const DEFAULT_IMAGE = `${BASE_URL}/img/og-image.jpeg`;

// ── Per-page SEO data ────────────────────────────────────────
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

/**
 * Halaman yang isinya masih "coming soon". Tidak dimasukkan ke Google dan sitemap dulu.
 * Kalau isinya sudah ada, hapus kuncinya dari daftar ini.
 */
const COMING_SOON = new Set([
  "publications", "collaboration",
  "student-organizations", "student-activities", "student-data",
  "announcements", "career-alumni", "student-facilities",
]);

/** Judul dan deskripsi halaman kelompok keahlian atau dosen. null = kuncinya tidak dikenal. */
function getGroupSeo(key: string): SEOData | null {
  const found = findGroupPage(key, knownGroups());
  if (!found) return null;
  const { group, lecturer } = found;
  const path = `/research/${key}`;
  if (lecturer) {
    const image = (lecturer as { imagePath: string | null }).imagePath;
    return {
      title: `${lecturer.name} | Dosen Geodesi ITB`,
      description: `${lecturer.name}, dosen Teknik Geodesi dan Geomatika Institut Teknologi Bandung (ITB), anggota Kelompok Keahlian ${group.nameId}.`,
      keywords: `${plainName(lecturer.name)}, ${plainName(lecturer.name)} ITB, dosen geodesi ITB, ${group.nameId}`,
      path, type: "profile",
      image: image ? (/^https?:/.test(image) ? image : `${BASE_URL}/${encodeURI(image)}`) : undefined,
    };
  }
  return {
    title: `Kelompok Keahlian ${group.nameId} | Geodesi ITB`,
    description: `Kelompok Keahlian ${group.nameId}, Teknik Geodesi dan Geomatika ITB. Dosen: ${group.lecturers.map((l) => plainName(l.name)).join(", ")}.`,
    keywords: `kelompok keahlian ${group.nameId}, KK ${group.nameId} ITB, riset ${group.nameId}, dosen geodesi ITB`,
    path,
  };
}

const getSeo = (key: string): SEOData => PAGE_SEO[key] ?? getGroupSeo(key) ?? PAGE_SEO.home;

/** Semua halaman yang ditulis menjadi file HTML saat build, termasuk satu per kelompok keahlian dan dosen. */
export function getPrerenderPages(): { key: string; path: string }[] {
  const groupPages = knownGroups().flatMap((g) => [groupKey(g), ...g.lecturers.map((l) => lecturerKey(g, l.name))]);
  return [...new Set([...Object.keys(PAGE_SEO), ...groupPages])].map((key) => ({ key, path: getSeo(key).path }));
}

/** Alamat resmi: selalu diakhiri "/", karena tiap halaman adalah folder berisi index.html. */
const canonicalUrl = (path: string) => `${BASE_URL}${path}`.replace(/\/*$/, "/");

/** Kunci alias (misalnya "students-data") disamakan dengan kunci utamanya. */
function resolveKey(pageKey: string): string {
  if (PAGE_SEO[pageKey]) return pageKey;
  if (pageKey.startsWith(GROUP_PREFIX)) return getGroupSeo(pageKey) ? pageKey : "research-groups";
  const main = resolvePageFromPathname(getUrlForPage(pageKey));
  return PAGE_SEO[main] ? main : "home";
}

interface HeadTag { attr: "name" | "property"; key: string; value: string }

function getHead(pageKey: string) {
  const key = resolveKey(pageKey);
  const seo = getSeo(key);
  const image = seo.image ?? DEFAULT_IMAGE;
  const url = canonicalUrl(seo.path);
  const name = (k: string, value: string): HeadTag => ({ attr: "name", key: k, value });
  const property = (k: string, value: string): HeadTag => ({ attr: "property", key: k, value });

  return {
    title: seo.title,
    canonical: url,
    tags: [
      name("description", seo.description),
      name("keywords", seo.keywords || PAGE_SEO.home.keywords || ""),
      name("robots", COMING_SOON.has(key)
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
      property("og:type", seo.type || "website"),
      property("og:site_name", SITE_NAME),
      property("og:title", seo.title),
      property("og:description", seo.description),
      property("og:url", url),
      property("og:image", image),
      ...(seo.image ? [] : [property("og:image:width", "1024"), property("og:image:height", "576")]),
      property("og:locale", "id_ID"),
      name("twitter:card", seo.image ? "summary" : "summary_large_image"),
      name("twitter:title", seo.title),
      name("twitter:description", seo.description),
      name("twitter:image", image),
    ],
    jsonLd: getJsonLd(key, seo),
  };
}

// ── Saat build: ditulis ke file HTML ─────────────────────────
const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function getHeadHtml(pageKey: string): string {
  const head = getHead(pageKey);
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    `<link rel="canonical" href="${head.canonical}" />`,
    ...head.tags.map((t) => `<meta ${t.attr}="${t.key}" content="${escapeHtml(t.value)}" />`),
    `<script type="application/ld+json" data-seo="jsonld">${head.jsonLd.replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

export function getSitemap(): string {
  const urls = getPrerenderPages()
    .filter(({ key }) => !COMING_SOON.has(key))
    .map(({ path }) => `  <url><loc>${canonicalUrl(path)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

// ── Di browser: diperbarui saat pindah halaman ───────────────
export function updateSEO(pageKey: string): void {
  const head = getHead(pageKey);
  document.title = head.title;
  setLink("canonical", head.canonical);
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
function getJsonLd(pageKey: string, seo: SEOData): string {
  const schemas: object[] = [];

  // Organization schema (always)
  schemas.push({
    "@type": "EducationalOrganization",
    "@id": `${BASE_URL}/#organization`,
    name: "Departemen Teknik Geodesi dan Geomatika ITB",
    alternateName: "Department of Geodesy and Geomatics Engineering ITB",
    url: BASE_URL,
    logo: `${BASE_URL}/img/logo.png`,
    description: "Departemen Teknik Geodesi dan Geomatika, Fakultas Ilmu dan Teknologi Kebumian, Institut Teknologi Bandung",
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
      name: SITE_NAME,
      url: BASE_URL,
    });
  }

  // BreadcrumbList for non-home pages
  if (pageKey !== "home") {
    const breadcrumbs = getBreadcrumbs(pageKey, seo);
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
  if (found) schemas.push(getGroupSchema(found, seo));
  if (pageKey === "research-groups") {
    schemas.push({
      "@type": "ItemList",
      name: "Dosen Teknik Geodesi dan Geomatika ITB",
      itemListElement: knownGroups().flatMap((g) => g.lecturers.map((l) => ({ name: l.name, url: canonicalUrl(`/research/${lecturerKey(g, l.name)}`) })))
        .map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
    });
  }

  // Course schema for academic pages
  if (["undergraduate-s1", "master-s2", "doctoral-s3", "iup"].includes(pageKey)) {
    schemas.push(getCourseSchema(pageKey));
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": schemas });
}

// ── Kelompok keahlian dan dosen ──────────────────────────────
function getGroupSchema({ group, lecturer }: NonNullable<ReturnType<typeof findGroupPage>>, seo: SEOData): object {
  const groupUrl = canonicalUrl(`/research/${groupKey(group)}`);
  const organization = {
    "@type": "ResearchOrganization",
    "@id": `${groupUrl}#group`,
    name: `Kelompok Keahlian ${group.nameId}`,
    url: groupUrl,
    parentOrganization: { "@id": `${BASE_URL}/#organization` },
  };
  if (!lecturer) {
    return {
      ...organization,
      member: group.lecturers.map((l) => ({
        "@type": "Person", name: plainName(l.name), url: canonicalUrl(`/research/${lecturerKey(group, l.name)}`),
      })),
    };
  }
  return {
    "@type": "ProfilePage",
    url: canonicalUrl(seo.path),
    mainEntity: {
      "@type": "Person",
      "@id": `${canonicalUrl(seo.path)}#person`,
      name: plainName(lecturer.name),
      alternateName: lecturer.name,
      jobTitle: "Dosen",
      url: canonicalUrl(seo.path),
      ...(seo.image && { image: seo.image }),
      worksFor: { "@id": `${BASE_URL}/#organization` },
      memberOf: organization,
    },
  };
}

// ── Breadcrumb helper ────────────────────────────────────────
function getBreadcrumbs(
  pageKey: string,
  seo: SEOData
): { name: string; url: string }[] {
  const crumbs: { name: string; url: string }[] = [
    { name: "Home", url: canonicalUrl("/") },
  ];

  const found = findGroupPage(pageKey, knownGroups());
  if (found) {
    crumbs.push(
      { name: "Riset", url: canonicalUrl("/research") },
      { name: "Kelompok Keahlian", url: canonicalUrl("/research/research-groups") },
      { name: found.group.nameId, url: canonicalUrl(`/research/${groupKey(found.group)}`) },
    );
    if (found.lecturer) crumbs.push({ name: found.lecturer.name, url: canonicalUrl(seo.path) });
    return crumbs;
  }

  const parts = seo.path.split("/").filter(Boolean);

  if (parts.length === 1) {
    crumbs.push({ name: seo.title.split("|")[0].trim(), url: canonicalUrl(seo.path) });
  } else if (parts.length === 2) {
    // Parent
    const parentMap: Record<string, string> = {
      academics: "Program Akademik",
      research: "Riset",
      "student-affairs": "Kemahasiswaan",
    };
    crumbs.push({
      name: parentMap[parts[0]] || parts[0],
      url: canonicalUrl(`/${parts[0]}`),
    });
    crumbs.push({
      name: seo.title.split("|")[0].trim(),
      url: canonicalUrl(seo.path),
    });
  }

  return crumbs;
}

// ── Course schema for academic programs ──────────────────────
function getCourseSchema(pageKey: string): object {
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
      url: canonicalUrl("/academics/iup"),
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
        description: "UKT per semester — IUP Geodesi dan Geomatika ITB",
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

  return courses[pageKey] || {};
}