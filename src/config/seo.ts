// ============================================================
// utils/seo.ts
// Dynamic meta tags & JSON-LD structured data per page
// ============================================================

interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  type?: "website" | "article";
}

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
      "Pelajari tentang ilmu Geodesi dan Geomatika — dua disiplin ilmu yang mengukur, memodelkan, dan memahami bentuk bumi, sistem navigasi, dan data geospasial.",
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
      "IUP GD ITB: International Undergraduate Program Teknik Geodesi dan Geomatika ITB. Program sarjana internasional berbahasa Inggris, ASIIN-accredited, dengan wajib satu semester exchange ke universitas mitra di Jerman dan Malaysia. Pendaftaran Batch 2 dibuka April–Mei 2026.",
    keywords:
      "IUP geodesi ITB, IUP GD ITB, IUP geomatics ITB, international undergraduate program geodesi, IUP FITB ITB, kuliah internasional geodesi ITB, geodesy international program ITB, program sarjana internasional geodesi, IUP teknik geodesi, IUP geomatika ITB, english program geodesi bandung, exchange geodesi ITB, TUM geodesi, TUHH geodesi, UTM Malaysia geodesi, ASIIN geodesi ITB, IUP batch 2 geodesi 2026, daftar IUP geodesi ITB, admission IUP geodesi, biaya IUP geodesi ITB, UKT IUP geodesi",
    path: "/academics/iup",
  },
  research: {
    title: "Riset & Inovasi | Teknik Geodesi & Geomatika ITB",
    description:
      "4 kelompok keahlian, 5 laboratorium, dan 40+ peneliti aktif. Riset geodesi, hidrografi, GIS, kadaster, dan teknologi geospasial kelas dunia.",
    keywords:
      "riset geodesi ITB, penelitian geospasial, laboratorium geodesi, kelompok keahlian geodesi",
    path: "/research",
  },
  "research-groups": {
    title: "Kelompok Keahlian | Teknik Geodesi & Geomatika ITB",
    description:
      "SRIG, STIG, Hidrografi, dan SISKA — empat kelompok keahlian yang mendorong riset geospasial kelas dunia di Teknik Geodesi ITB.",
    keywords:
      "kelompok keahlian geodesi ITB, SRIG, STIG, hidrografi, SISKA, dosen geodesi ITB",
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
    title: "Program Profesi | Teknik Geodesi & Geomatika ITB",
    description: "Program Profesi — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/academics/professional",
  },
  "community-services": {
    title: "Pengabdian Masyarakat | Teknik Geodesi & Geomatika ITB",
    description: "Pengabdian Masyarakat — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/research/community-services",
  },
  "publications": {
    title: "Publikasi | Teknik Geodesi & Geomatika ITB",
    description: "Publikasi — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/research/publications",
  },
  "laboratories": {
    title: "Laboratorium | Teknik Geodesi & Geomatika ITB",
    description: "Laboratorium — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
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
    description: "Beasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
    path: "/student-affairs/scholarships",
  },
  "student-achievements": {
    title: "Prestasi Mahasiswa | Teknik Geodesi & Geomatika ITB",
    description: "Prestasi Mahasiswa — Departemen Teknik Geodesi dan Geomatika, FITB, Institut Teknologi Bandung.",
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

// ── Update document meta tags ────────────────────────────────
export function updateSEO(pageKey: string): void {
  const seo = PAGE_SEO[pageKey] || PAGE_SEO.home;
  const url = `${BASE_URL}${seo.path}`;

  // Title
  document.title = seo.title;

  // Meta description
  setMeta("description", seo.description);

  // Meta keywords
  setMeta("keywords", seo.keywords || PAGE_SEO.home.keywords || "");

  // Canonical URL
  setLink("canonical", url);

  // Open Graph
  setMeta("og:title", seo.title, "property");
  setMeta("og:description", seo.description, "property");
  setMeta("og:url", url, "property");
  setMeta("og:type", seo.type || "website", "property");
  setMeta("og:site_name", SITE_NAME, "property");
  setMeta("og:image", DEFAULT_IMAGE, "property");
  setMeta("og:locale", "id_ID", "property");

  // Twitter Card
  setMeta("twitter:card", "summary_large_image", "name");
  setMeta("twitter:title", seo.title, "name");
  setMeta("twitter:description", seo.description, "name");
  setMeta("twitter:image", DEFAULT_IMAGE, "name");

  // JSON-LD Structured Data
  updateJsonLd(pageKey, seo);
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
function updateJsonLd(pageKey: string, seo: SEOData): void {
  // Remove existing
  const existing = document.querySelector('script[data-seo="jsonld"]');
  if (existing) existing.remove();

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
      email: "info@gd.fitb.itb.ac.id",
      contactType: "general inquiry",
    },
    sameAs: [
      "https://www.instagram.com/geodesigeomatika.itb/",
      "https://www.youtube.com/@geodesigeomatika",
      "https://www.linkedin.com/school/geodesy-and-geomatics-engineering-itb/",
    ],
  });

  // WebSite schema (home only)
  if (pageKey === "home") {
    schemas.push({
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${BASE_URL}/?s={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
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

  // Course schema for academic pages
  if (["undergraduate-s1", "master-s2", "doctoral-s3", "iup"].includes(pageKey)) {
    schemas.push(getCourseSchema(pageKey));
  }

  // Create script tag
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-seo", "jsonld");
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": schemas,
  });
  document.head.appendChild(script);
}

// ── Breadcrumb helper ────────────────────────────────────────
function getBreadcrumbs(
  pageKey: string,
  seo: SEOData
): { name: string; url: string }[] {
  const crumbs: { name: string; url: string }[] = [
    { name: "Home", url: BASE_URL },
  ];

  const parts = seo.path.split("/").filter(Boolean);

  if (parts.length === 1) {
    crumbs.push({ name: seo.title.split("|")[0].trim(), url: `${BASE_URL}${seo.path}` });
  } else if (parts.length === 2) {
    // Parent
    const parentMap: Record<string, string> = {
      academics: "Program Akademik",
      research: "Riset",
      "student-affairs": "Kemahasiswaan",
    };
    crumbs.push({
      name: parentMap[parts[0]] || parts[0],
      url: `${BASE_URL}/${parts[0]}`,
    });
    crumbs.push({
      name: seo.title.split("|")[0].trim(),
      url: `${BASE_URL}${seo.path}`,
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
      url: `${BASE_URL}/academics/iup`,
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