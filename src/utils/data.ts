// ============================================================
// utils/data.ts
//
// CLEANED: NAV_ITEMS, SLIDES, WHAT_IS_TABS, HISTORY_TIMELINE
// have been removed — they now live in en.ts / id.ts (single
// source of truth). Only truly static, non-translatable data
// lives here.
// ============================================================

// ── Instagram posts (no translation needed) ──────────────────
export const INSTAGRAM_POSTS = [
  {
    id: "1",
    imageUrl: "img/instagram/post1.jpg",
    caption: "Kemah Kerja 2024 — survey terpadu di wilayah Bandung Selatan.",
    likes: 142,
    url: "https://www.instagram.com/geodesiitb/",
  },
  {
    id: "2",
    imageUrl: "img/instagram/post2.jpg",
    caption: "Mahasiswa IUP mengikuti kuliah lapangan hidrografi di Selat Sunda.",
    likes: 218,
    url: "https://www.instagram.com/geodesiitb/",
  },
  {
    id: "3",
    imageUrl: "img/instagram/post3.jpg",
    caption: "Wisuda Program Sarjana Geodesi & Geomatika ITB — Semester Ganjil 2024/2025.",
    likes: 387,
    url: "https://www.instagram.com/geodesiitb/",
  },
  {
    id: "4",
    imageUrl: "img/instagram/post4.jpg",
    caption: "Tim riset SRIG melakukan pengamatan GNSS kontinu di stasiun pemantauan.",
    likes: 95,
    url: "https://www.instagram.com/geodesiitb/",
  },
  {
    id: "5",
    imageUrl: "img/instagram/post5.jpg",
    caption: "Mahasiswa Exchange IUP angkatan 1 di TU München, Jerman.",
    likes: 261,
    url: "https://www.instagram.com/geodesiitb/",
  },
  {
    id: "6",
    imageUrl: "img/instagram/post6.jpg",
    caption: "Workshop pengolahan data LiDAR bersama Kelompok Keahlian STIG.",
    likes: 134,
    url: "https://www.instagram.com/geodesiitb/",
  },
];

// ── External link URLs (environment-agnostic) ────────────────
export const EXTERNAL_URLS = {
  itbMain:      "https://www.itb.ac.id",
  fitbMain:     "https://www.fitb.itb.ac.id",
  admission:    "https://admission.itb.ac.id",
  snpmb:        "https://snpmb.bppp.kemdikbud.go.id",
  instagram:    "https://www.instagram.com/geodesiitb/",
  youtube:      "https://www.youtube.com/@geodesiitb",
  emailJs: {
    serviceId:  "service_92zc5jm",
    templateId: "template_bniplac",
    publicKey:  "lKVPK-HKvvLkSP3JW",
  },
} as const;
