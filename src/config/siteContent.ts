/**
 * Isi situs selain teks terjemahan: foto, tautan, angka, dan daftar.
 * Digabungkan ke kamus en.ts / id.ts supaya semuanya dibaca lewat t() dan tr(),
 * dan semuanya bisa diubah dari admin. Yang di sini adalah isi bawaannya.
 */
type Dict = Record<string, unknown>;
type Item = Record<string, unknown>;

const unsplash = (id: string, size = "w=1400&q=90") => `https://images.unsplash.com/photo-${id}?${size}`;

const HOME_TABS = [
  { image: "img/what-is/what-is-1.jpg", alt: "Geodetic survey instrument on mountain" },
  { image: "img/what-is/what-is-2.JPG", alt: "Satellite imagery of Earth from orbit" },
  { image: "", alt: "Alumni career showcase" },
  { image: "img/what-is/what-is-4.jpg", alt: "Drone survey over landscape" },
  { image: "img/banner/banner-iup-2.jpg", alt: "International Undergraduate Program IUP ITB" },
];

const APPLICATIONS = [
  { image: "img/what-is/what-is-6.jpg" },
  { image: unsplash("1477959858617-67f85cf4f1df", "w=900&q=85") },
  { image: "img/what-is/what-is-5.jpg" },
  { image: "img/what-is/what-is-3.JPG" },
  { image: "img/what-is/what-is-7.jpg" },
  { image: "img/banner/banner-5.jpg" },
];

const SPECIALIZATIONS = [
  "1614730321146-b6fa6a46bcb4", "1614850523459-c2f4c699c52e", "1524661135-423995f22d0b",
  "1454165804606-c3d57bc86b40", "1505118380757-91f5f5632de0", "1508193638397-1c4234db14d8",
].map((id) => ({ image: unsplash(id, "w=900&q=85") }));

const DOWNLOADS = [
  { url: "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/Geodesy-Handbook.pdf" },
  { url: "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/flyer-iup-2025.pdf" },
];

/** Foto mitra IUP. Teks fotonya di terjemahan (academics.iup.partners.photoCaptions). */
const PARTNERS: Record<string, { logo: string; photoShape: string; files: string[] }> = {
  TUM: {
    logo: "img/partner/tum-germany.svg", photoShape: "3:4",
    files: ["lecture-hall", "campus-sign", "arcisstrasse", "munich", "students-lake"],
  },
  TUHH: {
    logo: "img/partner/tuhh-germany.png", photoShape: "4:3",
    files: ["luebeck-group", "main-building", "hamburg-city-hall", "holstentor"],
  },
  HCU: {
    logo: "img/partner/hcu-germany.svg", photoShape: "3:2",
    files: ["group", "drone-takeoff", "ground-station", "survey-computers", "drone-check", "boat-team"],
  },
  UTM: {
    logo: "img/partner/utm-malaysia.png", photoShape: "2:1",
    files: ["photogrammetry-lab", "industrial-survey", "melaka", "negeri-sembilan-museum"],
  },
};

const RESEARCH_GROUPS = [
  { id: "srig", name: "Sains Rekayasa dan Inovasi Geodesi", shortName: "Geodesy Science & Innovation", image: "img/kk/srig.png", stat: "12" },
  { id: "stig", name: "Sains dan Teknologi Informasi Geografis", shortName: "Geographic Information Science & Technology", image: "img/kk/stig.png", stat: "8" },
  { id: "hidro", name: "Hidrografi", shortName: "Hydrography", image: "img/kk/hidro.png", stat: "9" },
  { id: "siska", name: "Sistem Spasial dan Kadaster", shortName: "Spatial Systems & Cadastre", image: "img/kk/siska.png", stat: "9" },
];

const alumni = (name: string, year: number, perusahaan: string, jabatan: string, photo: number) =>
  ({ name, angkatan: `Angkatan ${year}`, perusahaan, jabatan, photo: `img/alumni/alumni-${photo}.jpeg` });

const SITE = {
  alumni: [
    alumni("Nabilah Ari Rizky", 2020, "McDermott International", "Dimensional Control Tech", 10),
    alumni("Aditya Kurnia Utama", 2018, "PT Freeport Indonesia", "Survey Underground Expansion Engineer", 1),
    alumni("Zulfia Tri Tungga Dewi", 2021, "Direktorat Pengendalian Kerusakan Lahan, Kementerian Lingkungan Hidup", "GIS Analyst", 2),
    alumni("Wanda Putri", 2020, "Java Offshore", "Offshore Surveyor", 3),
    alumni("Alqinthara Nuraghnia", 2016, "Kementerian PPN/Bappenas", "Perencana Ahli Pratama", 9),
    alumni("Rahmat Alqadri", 2021, "Xiaomi Indonesia", "Management Trainee", 4),
    alumni("Albert Kristiawan Lim", 2020, "Subsea 7", "Associate Surveyor", 6),
    alumni("Wilma Fitri", 2011, "Badan Informasi Geospasial (BIG)", "Ina-CORS Station Monitoring", 11),
    alumni("Arshel Rianggara Yavasena", 2020, "TSS Ocean", "Cable Surveyor / Cable Engineer", 5),
    alumni("Indira Classica Putri", 2021, "PT Pertamina Hulu Rokan", "GIS Engineer", 7),
    alumni("Muhammad Adrian Lubis", 2021, "DeepOcean APAC", "Hydrographic Surveyor", 8),
  ],

  // Foto dan caption diambil langsung dari Instagram. Urut dari yang terbaru.
  instagramPosts: ["De-2H8yye3G", "DeywNXbyVyR", "Deyu4OfyOZF", "DTEfgLjEp5h", "DQwJBKKEiEW", "DMZ6b8xvrXJ"]
    .map((code) => ({ url: `https://www.instagram.com/p/${code}/` })),

  contact: {
    phone1: "(022)-2530701",
    phone2: "(022)-2530702",
    email: "geodesigeomatikaitb@gmail.com",
    instagram: "https://www.instagram.com/geodesigeomatika.itb/",
    youtube: "https://youtube.com/@programstuditeknikgeodesid117?si=VusNGDwp9tpq1K61",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d993.5273325!2d107.6120229!3d-6.8903077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7c9e6514aa7%3A0xc410c08405a0eade!2sDepartment%20of%20Geodesy%20and%20Geomatics%20Engineering%20ITB!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  },

  links: {
    itb: "https://www.itb.ac.id",
    fitb: "https://fitb.itb.ac.id",
    library: "https://digilib.itb.ac.id",
    admission: "https://admission.itb.ac.id",
    admissionMaster: "https://admission.itb.ac.id/id/program/pascasarjana",
    admissionDoctoral: "https://usm.itb.ac.id",
    admissionIup: "https://admission.itb.ac.id/registration/international",
    scholarships: "https://finaid.itb.ac.id/id/beasiswa",
  },

  accreditations: [
    { name: "ASIIN", title: "ASIIN International Accreditation", alt: "ASIIN Accredited", image: "img/accreditation/asiin.png", url: "https://www.asiin.de" },
    { name: "LAM TEKNIK", title: "LAM TEKNIK Terakreditasi Unggul", alt: "LAM TEKNIK Terakreditasi Unggul", image: "img/accreditation/lam-teknik.png", url: "https://lamteknik.or.id" },
  ],

  /** Foto di belakang judul halaman, menurut bagian terakhir alamatnya. */
  hero: {
    default: "img/what-is/what-is-1.jpg",
    "undergraduate-s1": "img/what-is/what-is-4.jpg",
    "master-s2": "img/what-is/what-is-3.JPG",
    "doctoral-s3": "img/banner/banner-iup-3.jpg",
    iup: "img/banner/banner-iup-1.jpg",
    "research-groups": "img/banner/banner-4.jpg",
    laboratories: "img/banner/banner-3.png",
    "our-history": "img/banner/banner-2.jpeg",
    "vision-mission": "img/what-is/what-is-5.jpg",
    "student-affairs": "img/banner/banner-5.jpg",
    "student-achievements": "img/banner/banner-1.png",
  },

  /** Isi halaman yang masih "segera hadir". Begitu ada isinya, tulisan "segera hadir" hilang. */
  pages: {
    publications: [], collaboration: [], "student-organizations": [], "student-activities": [],
    "student-data": [], announcements: [], "career-alumni": [], "student-facilities": [],
  },
};

/** Panel IUP di beranda */
const HOME_IUP = {
  stats: [
    { value: "144", label: "Credits" },
    { value: "100%", label: "English" },
    { value: "ASIIN", label: "Accredited" },
    { value: "4", label: "Partner Univ." },
  ],
  highlights: [
    { text: "Min. 1 semester international exchange" },
    { text: "ASIIN internationally accredited" },
    { text: "Fast-track to Master's via IBMP" },
  ],
  batchLabel: "Batch 2: Now Open",
  batchTitle: "Registration: Apr 13 – May 15, 2026",
  apply: "Apply Now",
  partnersCaption: "Partner universities for exchange",
};

function get(dict: Dict, path: string): unknown {
  return path.split(".").reduce<unknown>((cur, key) => (cur as Dict | undefined)?.[key], dict);
}

/** Mengganti satu nilai tanpa mengubah kamus aslinya. */
export function setPath(dict: Dict, path: string, value: unknown): Dict {
  const [key, ...rest] = path.split(".");
  if (!rest.length) return { ...dict, [key]: value };
  const child = dict[key];
  return { ...dict, [key]: setPath(child && typeof child === "object" && !Array.isArray(child) ? (child as Dict) : {}, rest.join("."), value) };
}

export function withSiteContent(dict: Dict, lang: "en" | "id"): Dict {
  let out = dict;
  const set = (path: string, value: unknown) => { out = setPath(out, path, value); };
  /** Menambah foto/tautan ke daftar teks, berpasangan menurut urutan */
  const pair = (path: string, extra: Item[]) =>
    set(path, (get(out, path) as Item[]).map((item, i) => ({ ...item, ...extra[i] })));

  pair("home.whatIs.tabs", HOME_TABS);
  set("home.iup", HOME_IUP);
  pair("profile.whatIsGeodesy.applications.items", APPLICATIONS);
  set("profile.whatIsGeodesy.disciplines.geodesy.image", unsplash("1446776811953-b23d57bd21aa"));
  set("profile.whatIsGeodesy.disciplines.geomatics.image", unsplash("1614730321146-b6fa6a46bcb4"));
  const thousands = lang === "id" ? "3.000+" : "3,000+";
  set("profile.whatIsGeodesy.statValues", { established: "1950", alumni: thousands, groups: "4", accred: "ASIIN" });
  set("profile.ourHistory.statValues", { founded: "1950", years: "75+", alumni: thousands, groups: "4" });

  set("academics.programs.s1.image", unsplash("1620121692029-d088224ddc74"));
  set("academics.programs.s2.image", unsplash("1451187580459-43490279c0fa"));
  set("academics.programs.s3.image", unsplash("1446776811953-b23d57bd21aa"));
  pair("academics.specializations.items", SPECIALIZATIONS);
  pair("academics.iup.admission.downloads", DOWNLOADS);
  const partners = get(out, "academics.iup.partners.list") as Item[];
  set("academics.iup.partners.list", partners.map((p) => {
    const abbr = String(p.abbr);
    const { files, ...visual } = PARTNERS[abbr];
    const captions = get(out, `academics.iup.partners.photoCaptions.${abbr}`) as string[];
    const photos = files.map((file, i) => ({ image: `img/iup/${abbr.toLowerCase()}/${file}.jpg`, caption: captions[i] }));
    return { ...p, ...visual, photos };
  }));

  set("research.hero.statValues", { groups: "4", labs: "4", researchers: "40+", publications: "200+" });
  set("research.groups.items", RESEARCH_GROUPS.map((g) => ({ ...g, focus: get(out, `research.groups.descriptions.${g.id}`) })));

  set("site", SITE);
  return out;
}
