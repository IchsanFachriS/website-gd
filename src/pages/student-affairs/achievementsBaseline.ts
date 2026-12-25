// Prestasi bawaan untuk halaman Student Achievements, dari berita resmi ITB dan FITB yang ditautkan.
// Setelah daftarnya diubah di admin, versi admin yang tampil. Urutan: terbaru dulu.

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  studentName: string;
  category: string;
  /** Kosong = sumbernya tidak menyebut tingkat lomba */
  level: string;
  date: string;
  /** Tanggal lombanya tidak disebut, yang dipakai tanggal terbit beritanya */
  datePublished: boolean;
  image: string;
  url: string;
}

interface Baseline {
  id: string;
  title: { en: string; id: string };
  description: { en: string; id: string };
  studentName: string;
  category: string;
  level: string | null;
  achievementDate: string;
  datePublished?: boolean;
  imageUrl: string | null;
  sourceUrl: string;
}

const ACHIEVEMENTS: Baseline[] = [
  {
    id: "webgis-mapid-2026",
    title: { en: "2nd place, MAPID WebGIS Competition 2026", id: "Juara 2 WebGIS Competition 2026 MAPID" },
    description: {
      en: "Titik Temu, a WebGIS that analyzes the vitality and potential of areas around public transport.",
      id: "Titik Temu, WebGIS untuk menganalisis vitalitas dan potensi kawasan berbasis transportasi massal.",
    },
    studentName: "Firzatullah Al Ghiffari, Syahrul Muharam, Gilang Wijaya, Dimyati, Shafina Moktika Khairani",
    category: "Competition",
    level: null,
    achievementDate: "2026-10-19", datePublished: true,
    imageUrl: "img/achievements/webgis-mapid-2026.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2026/10/19/selamat-atas-juara-2-dalam-lomba-webgis-competition-2026/",
  },
  {
    id: "mahasiswa-berprestasi-2026",
    title: { en: "Outstanding Student of Geodesy and Geomatics Engineering 2026", id: "Mahasiswa Berprestasi Teknik Geodesi dan Geomatika 2026" },
    description: {
      en: "Selected to represent the study program in the faculty-level selection.",
      id: "Terpilih mewakili program studi ke seleksi tingkat fakultas.",
    },
    studentName: "Rianti Rahmadani",
    category: "Award",
    level: "Institutional",
    achievementDate: "2026-03-16", datePublished: true,
    imageUrl: "img/achievements/mahasiswa-berprestasi-2026.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2026/03/16/selamat-dan-sukses-sebagai-mahasiswa-berprestasi/",
  },
  {
    id: "vortex-2026",
    title: { en: "1st place, VORTEX Case Study Competition", id: "Juara 1 Case Study Competition VORTEX" },
    description: {
      en: "Organized by IATMI SM ITB. The team joined Geodesy students with a Geological Engineering student.",
      id: "Diselenggarakan IATMI SM ITB. Timnya gabungan mahasiswa Geodesi dan Teknik Geologi.",
    },
    studentName: "Muhammad Farrel Anugerah P S, Fauzi Rabbani Mu’afa, Mohamad Alfi Mobarak Zaidan",
    category: "Competition",
    level: null,
    achievementDate: "2026-03-07",
    imageUrl: "img/achievements/vortex-2026.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2026/03/11/selamat-dan-sukses-juara-1-dalam-case-study-competition-vortex/",
  },
  {
    id: "big-2025",
    title: { en: "1st place, Geospatial Competition at the BIG Open House 2025", id: "Juara 1 Kompetisi Geospasial Open House BIG 2025" },
    description: {
      en: "“Berlayar Lebih Aman dengan Data” (Safer Sailing with Data), at the Geospatial Information Agency.",
      id: "Karya “Berlayar Lebih Aman dengan Data”, di Badan Informasi Geospasial.",
    },
    studentName: "Wafi Haidi, Rasya Intishar, Alena Cansery, Rafsan Abdillah, Hanif Halim Wicaksono",
    category: "Competition",
    level: null,
    achievementDate: "2026-01-19", datePublished: true,
    imageUrl: "img/achievements/big-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2026/01/19/selamat-dan-sukses-juara-1-kompetisi-geospasial-pada-kompetisi-open-house-badan-informasi-geospasial-2025/",
  },
  {
    id: "siif-2025",
    title: { en: "Bronze Medal, Seoul International Invention Fair", id: "Medali Perunggu Seoul International Invention Fair" },
    description: {
      en: "Won by team Farmora at the fair organized by the Korea Invention Promotion Association.",
      id: "Diraih tim Farmora di ajang yang diselenggarakan Korea Invention Promotion Association.",
    },
    studentName: "Luthfi Aulia Hakim, Wildan Febryan, Putu Wahyu Tegar Suryananda, Ichsan Fachri Siroj, Aldy Rafi Fernaldy, Muhammad Ar Rayyan Ramadhani, Muhammad Dzaky Al Faadhilah",
    category: "Competition",
    level: "International",
    achievementDate: "2025-12-06",
    imageUrl: "img/achievements/siif-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2026/01/19/selamat-dan-sukses-telah-meraih-bronze-medal-dalam-seoul-international-invention-fair/",
  },
  {
    id: "geography-days-2025",
    title: { en: "2nd place, National Geography Essay, The 17th Geography Days UI", id: "Juara 2 Esai Nasional Geografi, The 17th Geography Days UI" },
    description: {
      en: "GAPAI, a spatial approach to fairer food distribution in East Nusa Tenggara. With an Agricultural Engineering student.",
      id: "GAPAI, pemerataan pangan berbasis spasial di Nusa Tenggara Timur. Bersama mahasiswa Rekayasa Pertanian.",
    },
    studentName: "Ega Mutia Asyifa, Ranny Fitria Mustika Saimuri, Muhammad Nabil Razhin",
    category: "Competition",
    level: "National",
    achievementDate: "2025-11-23",
    imageUrl: "img/achievements/geography-days-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/12/03/selamat-atas-juara-2-esai-nasional-geografi-lensa-geo/",
  },
  {
    id: "geodetic-expo-2025",
    title: { en: "1st place and Best Presentation, Geodetic Expo 2025", id: "Juara 1 dan Presenter Terbaik Geodetic Expo 2025" },
    description: {
      en: "Peatland fire risk modeling in Riau with remote sensing and machine learning, at Diponegoro University.",
      id: "Pemodelan risiko kebakaran hutan di Riau dengan penginderaan jauh dan machine learning, di Universitas Diponegoro.",
    },
    studentName: "Rianti Rahmadani, Fikri Maulana Yusup, Dyesz Tiara Shafira",
    category: "Competition",
    level: "National",
    achievementDate: "2025-11-03",
    imageUrl: "img/achievements/geodetic-expo-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/12/08/selamat-juara-1-kti-nasional-presenter-terbaik-geodetic-expo-undip-2025/",
  },
  {
    id: "icares-2025",
    title: { en: "Best Paper, IEEE ICARES 2025", id: "Best Paper IEEE ICARES 2025" },
    description: {
      en: "Master’s research on forest degradation in Sumatra and its biomass carbon model.",
      id: "Riset mahasiswa magister tentang degradasi hutan di Sumatra dan model karbon biomassanya.",
    },
    studentName: "Dhia Zalfa Zahira",
    category: "Publication",
    level: "International",
    achievementDate: "2025-10-27", datePublished: true,
    imageUrl: "img/achievements/icares-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/10/27/selamat-dan-sukses-atas-keberhasilannya-best-paper-ieee-2025-international-conference-on-aerospace-electronics-and-remote-sensing-technology/",
  },
  {
    id: "bim-a-2025",
    title: { en: "3rd place, The BIM‑A Contest 2025", id: "Juara 3 The BIM‑A Contest 2025" },
    description: {
      en: "A scan-to-BIM proposal to revitalize the Teras Cihampelas skywalk in Bandung.",
      id: "Usulan revitalisasi Skywalk Teras Cihampelas Bandung dengan teknologi scanning to BIM.",
    },
    studentName: "Nabila Nurhaliza Ramdhan, Wildan Febryan, Izzati Noori Hasan, Wulan Larisa Olivia",
    category: "Competition",
    level: "National",
    achievementDate: "2025-09-14",
    imageUrl: "img/achievements/bim-a-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/10/30/14367-2/",
  },
  {
    id: "greenbase-2025",
    title: { en: "1st place, Problem Solving Essay, 17th Greenbase The Festival", id: "Juara 1 Problem Solving Essay 17th Greenbase The Festival" },
    description: {
      en: "ENERFLORE-X, an agrivoltaic and biobattery idea for West Manggarai, at IPB. With a Meteorology student.",
      id: "ENERFLORE-X, gagasan agrovoltaic dan biobattery untuk Manggarai Barat, di IPB. Bersama mahasiswa Meteorologi.",
    },
    studentName: "Fikri Dwi Novianto, Rachelya Ardhifannisa Islamy Nasution, Fareel Is’ad Hammam",
    category: "Competition",
    level: null,
    achievementDate: "2025-09-06",
    imageUrl: "img/achievements/greenbase-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/09/30/selamat-mendapatkan-juara-1-dalam-lomba-problem-solving-essay-17th-greenbase-the-festival-2025/",
  },
  {
    id: "igsc-2025",
    title: { en: "Honorable Mention 1, International Green Scientific Competition 2025", id: "Honorable Mention 1 International Green Scientific Competition 2025" },
    description: {
      en: "Geospatial analysis of geothermal potential in West Halmahera, at Semarang State University.",
      id: "Analisis geospasial potensi panas bumi di Halmahera Barat, di Universitas Negeri Semarang.",
    },
    studentName: "Wildan Febryan, Ichsan Fachri Siroj, Muhammad Ariq Billah",
    category: "Competition",
    level: "International",
    achievementDate: "2025-08-23",
    imageUrl: "img/achievements/igsc-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/08/28/selamat-dan-sukses-tim-ascella/",
  },
  {
    id: "wyie-2025",
    title: { en: "Gold Medal and Best Young Inventor, World Young Inventors Exhibition", id: "Medali Emas dan Best Young Inventor World Young Inventors Exhibition" },
    description: {
      en: "ENVIROMIX, eco-friendly concrete from coconut shell, fly ash, and pineapple leaf fiber. Organized by MINDS, Malaysia.",
      id: "ENVIROMIX, beton ramah lingkungan dari tempurung kelapa, fly ash, dan serat daun nanas. Diselenggarakan MINDS, Malaysia.",
    },
    studentName: "Putu Wahyu Tegar Suryananda, Aldy Rafi Fernaldy, Muhammad Ariq Billah, Wildan Febryan, Ichsan Fachri Siroj, Enjelly Florecyta Asthavelia, Anuraga Bagaskara Putra Prayoga",
    category: "Competition",
    level: "International",
    achievementDate: "2025-05-31",
    imageUrl: "img/achievements/wyie-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/06/10/fakultas-ilmu-dan-teknologi-kebumian-mengucapkan-selamat-kepada-tim-enviromix/",
  },
  {
    id: "vosico-2025",
    title: { en: "3rd place, Volcano Scientific Competition 2025", id: "Juara 3 Volcano Scientific Competition 2025" },
    description: {
      en: "GIS analysis of distribution routes for the free nutritious meals program in Sumedang, at Malang State University.",
      id: "Analisis jalur distribusi Makan Bergizi Gratis di Sumedang dengan SIG, di Universitas Negeri Malang.",
    },
    studentName: "Anugrah Arya Muhajir, Wulan Larisa Olivia, Firzatullah Al Ghiffari",
    category: "Competition",
    level: "National",
    achievementDate: "2025-05-31",
    imageUrl: "img/achievements/vosico-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/06/10/fakultas-ilmu-dan-teknologi-kebumian-mengucapkan-selamat-kepada-mahasiswa-teknik-geodesi-dan-geomatika-yang-tergabung-dalam-tim-lumba/",
  },
  {
    id: "login-2025",
    title: { en: "3rd place, LOGIN 2025 Scientific Paper Competition", id: "Juara 3 Lomba Karya Tulis Ilmiah Nasional LOGIN 2025" },
    description: {
      en: "FIRE, a machine learning model of peatland fire hazard and carbon emissions, at Universitas Gadjah Mada.",
      id: "FIRE, model machine learning bahaya kebakaran gambut dan emisi karbon, di Universitas Gadjah Mada.",
    },
    studentName: "Muhammad Kahlil Gibran, Wildan Febryan, Putri Alanawati",
    category: "Competition",
    level: "National",
    achievementDate: "2025-05-16",
    imageUrl: "img/achievements/login-2025.jpg",
    sourceUrl: "https://fitb.itb.ac.id/2025/06/05/selamat-juara-3-dalam-lomba-karya-tulis-ilmiah-nasional-login-2025-yang-diselenggarakan-oleh-kmtg-ugm/",
  },
  {
    id: "sigma-2025-east",
    title: { en: "3rd place, SIGMA 2025", id: "Juara 3 SIGMA 2025" },
    description: {
      en: "MAGIS, a WebGIS to monitor the free nutritious meals program with machine learning, at Padjadjaran University.",
      id: "MAGIS, WebGIS pemantauan Makan Bergizi Gratis dengan machine learning, di Universitas Padjadjaran.",
    },
    studentName: "Mentari Khoerunnisa Azzahra, Aldi Firdiansyah, Ghozi Dhiya Ulhaq",
    category: "Competition",
    level: "National",
    achievementDate: "2025-03-17", datePublished: true,
    imageUrl: "img/achievements/sigma-2025-east.jpg",
    sourceUrl: "https://itb.ac.id/berita/tim-east-itb-juara-3-di-sigma-2025-inovasi-geospasial-untuk-monitoring-gizi-nasional/62158",
  },
  {
    id: "sigma-2025-green",
    title: { en: "2nd place, SIGMA 2025", id: "Juara 2 SIGMA 2025" },
    description: {
      en: "Remote sensing to find green spaces in Bandung that can help reduce student stress.",
      id: "Penginderaan jauh untuk menemukan ruang hijau di Bandung yang membantu menurunkan stres mahasiswa.",
    },
    studentName: "Alfrida Insani Shabira, Muhammad Arsyad Nawawi, Reza Akbar Ramadhan",
    category: "Competition",
    level: "National",
    achievementDate: "2025-02-22",
    imageUrl: "img/achievements/sigma-2025-green.jpg",
    sourceUrl: "https://itb.ac.id/berita/mahasiswa-teknik-geodesi-dan-geomatika-itb-raih-juara-2-dalam-kompetisi-geospasial-nasional-dengan-inovasi-green-healing-zone/62179",
  },
  {
    id: "geo-smart-2025",
    title: { en: "3rd place, ASEAN Geo-Smart Competition 2025", id: "Juara 3 ASEAN Geo-Smart Competition 2025" },
    description: {
      en: "Spatial modeling of air pollution risk and pneumonia in West Java, at Indonesia University of Education.",
      id: "Pemodelan spasial risiko polusi udara dan pneumonia di Jawa Barat, di Universitas Pendidikan Indonesia.",
    },
    studentName: "Mentari Khoerunnisa Azzahra, Aldi Firdiansyah",
    category: "Competition",
    level: "National",
    achievementDate: "2025-02-20", datePublished: true,
    imageUrl: "img/achievements/geo-smart-2025.jpg",
    sourceUrl: "https://itb.ac.id/berita/tim-east-itb-juara-3-asean-geo-smart-competition-2025-dengan-inovasi-webgis-polusi-udara/62068",
  },
  {
    id: "geography-days-2024",
    title: { en: "1st place, Scientific Paper Competition, Geography Days UI", id: "Juara 1 Lomba Karya Tulis Ilmiah Nasional Geography Days UI" },
    description: {
      en: "A model of malaria vulnerability in Papua toward 2030, at Universitas Indonesia.",
      id: "Model kerentanan malaria di Papua menuju 2030, di Universitas Indonesia.",
    },
    studentName: "Mentari Khoerunnisa Azzahra, Aldi Firdiansyah, Fadila As-Syifa Febriana",
    category: "Competition",
    level: "National",
    achievementDate: "2025-01-24", datePublished: true,
    imageUrl: "img/achievements/geography-days-2024.jpg",
    sourceUrl: "https://itb.ac.id/berita/aplikasi-data-geospasial-untuk-hadapi-tantangan-malaria-tim-east-itb-juara-1-kompetisi-lkti-n-gdays-universitas-indonesia/61982",
  },
  {
    id: "geodetic-expo-2024",
    title: { en: "2nd place, Geodetic Expo Scientific Paper Competition", id: "Juara 2 Lomba Karya Tulis Ilmiah Nasional Geodetic Expo" },
    description: {
      en: "A WebGIS that analyzes the effects of unemployment across Indonesia, at Diponegoro University.",
      id: "WebGIS analisis pengaruh tingkat pengangguran di Indonesia, di Universitas Diponegoro.",
    },
    studentName: "Aldi Firdiansyah, Mentari Khoerunnisa Azzahra, Fadila As-Syifa Febriana",
    category: "Competition",
    level: "National",
    achievementDate: "2025-01-13", datePublished: true,
    imageUrl: "img/achievements/geodetic-expo-2024.jpg",
    sourceUrl: "https://itb.ac.id/berita/ciptakan-webgis-untuk-analisis-pengaruh-tingkat-pengangguran-di-indonesia-tim-east-juara-2-geodetic-expo/61924",
  },
  {
    id: "cardeco-2024",
    title: { en: "2nd place, Cartography Design Competition (CARDECO) 2024", id: "Juara 2 Cartography Design Competition (CARDECO) 2024" },
    description: {
      en: "A map of heat, air pollution, and water balance across Sumatra, at Yogyakarta State University.",
      id: "Peta suhu, polusi udara, dan keseimbangan air di Sumatra, di Universitas Negeri Yogyakarta.",
    },
    studentName: "Mentari Khoerunnisa Azzahra, Aldi Firdiansyah, Fadila As-Syifa Febriana",
    category: "Competition",
    level: "National",
    achievementDate: "2024-12-25",
    imageUrl: "img/achievements/cardeco-2024.jpg",
    sourceUrl: "https://itb.ac.id/berita/usung-inovasi-peta-kerentanan-lingkungan-di-pulau-sumatra-mahasiswa-itb-juara-2-cardeco-nasional/61965",
  },
  {
    id: "gis-thematic-2024",
    title: { en: "1st place, GIS Thematic Competition 2024", id: "Juara 1 GIS Thematic Competition 2024" },
    description: {
      en: "GIS for tropical cyclone mitigation in Rote Ndao. With Mechanical Engineering and Oceanography students.",
      id: "SIG untuk mitigasi siklon tropis di Rote Ndao. Bersama mahasiswa Teknik Mesin dan Oseanografi.",
    },
    studentName: "Andrew Ringgas Naoki Hutasoit, Abraham Sitorus, Reynaldi Vergia",
    category: "Competition",
    level: "National",
    achievementDate: "2024-12-12",
    imageUrl: "img/achievements/gis-thematic-2024.jpg",
    sourceUrl: "https://itb.ac.id/berita/dari-kos-kosan-menuju-panggung-prestasi-kisah-tim-rargis-itb-raih-juara-1-dalam-gis-thematic-competition/62370",
  },
  {
    id: "agc-2024",
    title: { en: "Gold Medal, ASEAN Geospatial Challenge National Level 2024", id: "Medali Emas ASEAN Geospatial Challenge National Level 2024" },
    description: {
      en: "Jaga Gajah, on Asian elephant conservation. The team went on to represent Indonesia at the ASEAN level.",
      id: "Jaga Gajah, tentang konservasi gajah Asia. Tim ini kemudian mewakili Indonesia di tingkat ASEAN.",
    },
    studentName: "Muhammad Abdurrachman Rizqi, Resy Meilani, Afif Yulma Putra",
    category: "Competition",
    level: "National",
    achievementDate: "2024-05-11", datePublished: true,
    imageUrl: "img/achievements/agc-2024.jpg",
    sourceUrl: "https://itb.ac.id/berita/tim-mahasiswa-itb-raih-medali-emas-asean-geospatial-challenge-2024-angkat-isu-konservasi-gajah/60615",
  },
  {
    id: "unram-2022",
    title: { en: "Honorable Mention (Harapan 1), National Scientific Paper Competition, University of Mataram", id: "Juara Harapan 1 Lomba Karya Tulis Ilmiah Nasional Universitas Mataram" },
    description: {
      en: "Spatial modeling of air pollution and land types with remote sensing data.",
      id: "Pemodelan spasial polusi udara dan tipe lahan dengan data penginderaan jauh.",
    },
    studentName: "Cokro Santoso, Fahmi Mahardika, Ifandra Kusuma Cahya Reynaldi",
    category: "Competition",
    level: "National",
    achievementDate: "2022-05-29",
    imageUrl: "img/achievements/unram-2022.jpg",
    sourceUrl: "https://itb.ac.id/berita/mahasiswa-itb-berhasil-raih-prestasi-dalam-lomba-tulis-karya-ilmiah-nasional-di-lombok/58770",
  },
  {
    id: "supermap-2021",
    title: { en: "2nd place, Mapping Category, The 19th SuperMap GIS Contest", id: "Juara 2 Kategori Pemetaan The 19th SuperMap GIS Contest" },
    description: {
      en: "A map for early detection of accident locations in Jakarta using CCTV and nearest-hospital data.",
      id: "Peta deteksi dini lokasi kecelakaan di Jakarta dari data CCTV dan rumah sakit terdekat.",
    },
    studentName: "Arya Bima Makmunar Syamsi, Hazel Yordan Komara, Bagaskoro Pamungkas, Cokro Santoso",
    category: "Competition",
    level: "International",
    achievementDate: "2021-12-17",
    imageUrl: "img/achievements/supermap-2021.jpg",
    sourceUrl: "https://itb.ac.id/berita/mahasiswa-teknik-geodesi-dan-geomatika-itb-juara-di-kompetisi-pemetaan-internasional/58341",
  },
];

export function achievementsFor(lang: "en" | "id"): AchievementItem[] {
  return ACHIEVEMENTS.map((a) => ({
    id: a.id,
    title: a.title[lang],
    description: a.description[lang],
    studentName: a.studentName,
    category: a.category,
    level: a.level ?? "",
    date: a.achievementDate,
    datePublished: !!a.datePublished,
    image: a.imageUrl ?? "",
    url: a.sourceUrl,
  }));
}
