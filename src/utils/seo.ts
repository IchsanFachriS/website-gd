// ── SEO helper — updates document title & meta description ───

const PAGE_TITLES: Record<string, string> = {
  home:                    "Teknik Geodesi dan Geomatika — FITB ITB",
  profile:                 "Profil — Teknik Geodesi dan Geomatika ITB",
  "what-is-geodesy":       "Apa itu Geodesi & Geomatika? — ITB",
  "our-history":           "Sejarah Kami — Teknik Geodesi dan Geomatika ITB",
  "vision-mission":        "Visi & Misi — Teknik Geodesi dan Geomatika ITB",
  academics:               "Program Akademik — Teknik Geodesi dan Geomatika ITB",
  "undergraduate-s1":      "Program Sarjana S1 — Teknik Geodesi dan Geomatika ITB",
  "master-s2":             "Program Magister S2 — Teknik Geodesi dan Geomatika ITB",
  "doctoral-s3":           "Program Doktoral S3 — Teknik Geodesi dan Geomatika ITB",
  iup:                     "International Undergraduate Program — Geodesy & Geomatics ITB",
  research:                "Riset & Inovasi — Teknik Geodesi dan Geomatika ITB",
  "research-groups":       "Kelompok Keahlian — Teknik Geodesi dan Geomatika ITB",
  "student-affairs":       "Kemahasiswaan — Teknik Geodesi dan Geomatika ITB",
  "contact-us":            "Hubungi Kami — Teknik Geodesi dan Geomatika ITB",
};

const DEFAULT_TITLE = "Teknik Geodesi dan Geomatika — FITB ITB";

export function updateSEO(page: string): void {
  document.title = PAGE_TITLES[page] ?? DEFAULT_TITLE;
}
