// ============================================================
// academics/DoctoralPage.tsx
// Program Doktoral (S3) — 3 sub-nav tabs:
//   Overview | Visi, Misi & Tujuan | Kurikulum
// ============================================================
import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";

// ── Sub-nav tabs ──────────────────────────────────────────────
const SUB_TABS = [
  { id: "overview",   label: "Overview" },
  { id: "vmt",        label: "Visi, Misi & Tujuan" },
  { id: "curriculum", label: "Kurikulum" },
];

// ── Types ─────────────────────────────────────────────────────
interface Course {
  kode: string;
  nama: string;
  sks: number;
  semester: number;
}

// ── Course data ───────────────────────────────────────────────
const MK_WAJIB: Course[] = [
  { kode: "WI7001", nama: "Literasi Digital, AI, dan Etika Akademik", sks: 2, semester: 1 },
  { kode: "GD7101", nama: "Metodologi Penelitian",                    sks: 3, semester: 1 },
  { kode: "GD7012", nama: "Ujian Kualifikasi",                        sks: 3, semester: 1 },
  { kode: "WI7002", nama: "Filsafat Ilmu Pengetahuan",                sks: 2, semester: 2 },
  { kode: "GD7021", nama: "Penyusunan Proposal",                      sks: 5, semester: 2 },
  { kode: "GD8011", nama: "Penelitian Doktoral I",                    sks: 8, semester: 3 },
  { kode: "GD8012", nama: "Seminar Kemajuan I",                       sks: 2, semester: 3 },
  { kode: "GD8021", nama: "Penelitian Doktoral II",                   sks: 8, semester: 4 },
  { kode: "GD8022", nama: "Seminar Kemajuan II",                      sks: 2, semester: 4 },
  { kode: "GD8031", nama: "Penelitian Doktoral III",                  sks: 8, semester: 5 },
  { kode: "GD8032", nama: "Seminar Kemajuan III",                     sks: 2, semester: 5 },
  { kode: "GD8041", nama: "Penelitian Doktoral IV",                   sks: 8, semester: 6 },
  { kode: "GD8091", nama: "Penulisan Disertasi",                      sks: 2, semester: 6 },
  { kode: "GD8099", nama: "Sidang Doktor",                            sks: 3, semester: 6 },
];

const MK_PILIHAN: Course[] = [
  { kode: "GD7000", nama: "Topik Khusus Geodesi",                  sks: 2, semester: 1 },
  { kode: "GD7001", nama: "Topik Khusus Geomatika",                sks: 2, semester: 1 },
  { kode: "GD7002", nama: "Studi Mandiri",                         sks: 3, semester: 1 },
  { kode: "GD7202", nama: "Ilmu Sistem Bumi",                      sks: 4, semester: 4 },
  { kode: "GD7203", nama: "Telaah Hidrografi",                     sks: 4, semester: 4 },
  { kode: "GD7204", nama: "Sains Pengamatan Bumi",                 sks: 4, semester: 4 },
  { kode: "GD7205", nama: "Survei Rekayasa dan Infrastruktur",     sks: 4, semester: 4 },
  { kode: "GD8102", nama: "Sains Informasi Geografis",             sks: 4, semester: 5 },
  { kode: "GD8103", nama: "Sistem Kadaster Modern",                sks: 4, semester: 5 },
  { kode: "GD8104", nama: "Akta Sains Maritim",                    sks: 4, semester: 5 },
  { kode: "GD8105", nama: "Pemodelan Geodesi",                     sks: 4, semester: 5 },
];

// ── Visi Misi Tujuan (from Excel) ────────────────────────────
const S3_VISI =
  "Menjadi program studi yang terdepan dalam pengembangan dasar keilmuan yang berdampak di bidang rekayasa geospasial, serta menghasilkan lulusan yang berdaya saing, berkualitas, memiliki inisiatif dan berkontribusi terhadap kebutuhan bangsa dan negara.";

const S3_MISI = [
  "Menyelenggarakan pendidikan tinggi berkualitas di bidang rekayasa geospasial yang berbasis pada perkembangan ilmu pengetahuan dan teknologi terkini.",
  "Mengembangkan penelitian inovatif dan aplikatif yang bereputasi internasional dan memberikan dampak nyata bagi kemajuan ilmu pengetahuan dan pemecahan masalah di tingkat nasional maupun global.",
  "Membangun jejaring kerja sama dengan lembaga pemerintah, industri, dan institusi pendidikan dalam dan luar negeri untuk memperkuat kompetensi lulusan dan daya saing program studi.",
  "Mendorong budaya akademik yang proaktif, berintegritas, dan kolaboratif guna menghasilkan lulusan yang berinisiatif tinggi, beretika, serta berkontribusi pada bangsa dan negara.",
];

const S3_TUJUAN = [
  "Menghasilkan lulusan yang mampu menyampaikan gagasan dan pengetahuannya secara formal dalam bentuk tulisan maupun lisan untuk mendeskripsikan pendekatan, metode, dan teknologi penyelesaian permasalahan terbuka (non-rutin) dalam bidang rekayasa geospasial dengan wawasan lintas disiplin. Pada tingkat doktor, lulusan diharapkan memiliki kemampuan komunikasi yang sangat baik untuk menyampaikan temuan riset dan kontribusi ilmiahnya, serta mampu mengintegrasikan pengetahuan dari berbagai disiplin ilmu untuk memberikan solusi yang inovatif dan efektif.",
  "Menghasilkan lulusan yang menunjukkan kemampuan melakukan sintesis dalam mendefinisikan permasalahan dan merumuskan penyelesaian permasalahan tersebut berikut tindakan teknologinya pada suatu fenomena geospasial yang dikaji. Lulusan program doktor harus memiliki kemampuan analitis yang mendalam untuk mengidentifikasi dan merumuskan masalah geospasial yang kompleks, merancang solusi teknologi yang tepat, serta menerapkan metode riset maju melalui sintesis informasi dari berbagai sumber.",
];

// ── Shared UI helpers ─────────────────────────────────────────
function Chevron({ open, color }: { open: boolean; color: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor"
      style={{ width: "15px", height: "15px", flexShrink: 0, color,
        transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
      <path fillRule="evenodd"
        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
        clipRule="evenodd" />
    </svg>
  );
}

function groupBySemester(courses: Course[]): [number, Course[]][] {
  const map = new Map<number, Course[]>();
  for (const c of courses) {
    if (!map.has(c.semester)) map.set(c.semester, []);
    map.get(c.semester)!.push(c);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a - b);
}

function CourseRows({ courses }: { courses: Course[] }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
      <thead>
        <tr style={{ borderBottom: "1px solid var(--gray-200)" }}>
          {(["Kode", "Nama Mata Kuliah", "SKS"] as const).map((h) => (
            <th key={h} style={{
              textAlign: h === "Nama Mata Kuliah" ? "left" : "center" as const,
              fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase" as const,
              color: "var(--gray-400)", padding: "8px 16px", whiteSpace: "nowrap" as const,
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {courses.map((c, i) => (
          <tr key={c.kode} style={{
            borderBottom: i < courses.length - 1 ? "1px solid var(--gray-200)" : "none",
            background: i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.015)",
          }}>
            <td style={{ fontFamily: "monospace", fontSize: "12px", fontWeight: 600,
              color: "var(--gray-400)", padding: "11px 16px", whiteSpace: "nowrap" as const }}>{c.kode}</td>
            <td style={{ fontFamily: "Inter, sans-serif", fontSize: "14px",
              color: "var(--navy)", padding: "11px 16px", lineHeight: 1.5 }}>{c.nama}</td>
            <td style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif",
              fontSize: "13px", fontWeight: 700, color: "var(--navy)", padding: "11px 16px" }}>{c.sks}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr style={{ borderTop: "2px solid var(--gray-200)" }}>
          <td colSpan={2} style={{ padding: "9px 16px", fontFamily: "Inter, sans-serif",
            fontSize: "12px", color: "var(--gray-400)" }}>Total</td>
          <td style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif",
            fontSize: "13px", fontWeight: 700, color: "var(--navy)", padding: "9px 16px" }}>
            {courses.reduce((s, c) => s + c.sks, 0)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

function SemesterAccordion({ courses, accentColor, defaultOpen }: {
  courses: Course[]; accentColor: string; defaultOpen?: boolean;
}) {
  const grouped = groupBySemester(courses);
  const [openSems, setOpenSems] = useState<Set<number>>(
    () => new Set(defaultOpen ? grouped.map(([s]) => s) : [grouped[0]?.[0]])
  );
  const toggle = (sem: number) => setOpenSems((prev) => {
    const next = new Set(prev);
    next.has(sem) ? next.delete(sem) : next.add(sem);
    return next;
  });
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
      {grouped.map(([sem, list]) => {
        const isOpen = openSems.has(sem);
        return (
          <div key={sem} style={{ border: "1px solid var(--gray-200)",
            borderLeft: `3px solid ${accentColor}`, overflow: "hidden", background: "#fff" }}>
            <button onClick={() => toggle(sem)} style={{
              width: "100%", display: "flex", alignItems: "center",
              justifyContent: "space-between", padding: "13px 16px",
              background: isOpen ? "var(--off-white)" : "transparent",
              border: "none", cursor: "pointer", textAlign: "left" as const,
              gap: "12px", transition: "background 0.15s",
            }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                fontWeight: 700, color: isOpen ? accentColor : "var(--navy)" }}>Semester {sem}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700,
                  color: isOpen ? accentColor : "var(--gray-400)",
                  background: "var(--gray-100,#f3f4f6)", padding: "2px 9px", borderRadius: "2px" }}>
                </span>
                <Chevron open={isOpen} color={isOpen ? accentColor : "var(--gray-400)"} />
              </div>
            </button>
            {isOpen && (
              <div style={{ borderTop: "1px solid var(--gray-200)" }}>
                <CourseRows courses={list} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB 1 — OVERVIEW
// ─────────────────────────────────────────────────────────────
function OverviewTab({ onNavigate }: { onNavigate: (page: string) => void }) {
  const highlights = [
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>),
      title: "Riset Orisinal Berdampak",
      body: "Program doktoral berfokus pada pengembangan pengetahuan baru melalui penelitian orisinal di bidang rekayasa geospasial. Mahasiswa berkontribusi pada kemajuan ilmu pengetahuan yang berdampak nyata di tingkat nasional maupun global.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" /></svg>),
      title: "Reputasi Internasional",
      body: "Penelitian dan publikasi mahasiswa doktoral ITB diakui secara internasional. Program ini aktif menjalin kerja sama riset dengan universitas dan lembaga penelitian terkemuka di seluruh dunia.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>),
      title: "Pembimbingan oleh Pakar",
      body: "Mahasiswa dibimbing secara langsung oleh profesor dan doktor ahli dalam bidang rekayasa geospasial. Rasio dosen-mahasiswa yang ideal memastikan perhatian penuh dan bimbingan riset yang berkualitas.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>),
      title: "Fasilitas Riset Mutakhir",
      body: "Akses ke 5 laboratorium riset geospasial yang lengkap, termasuk Laboratorium Geodesi, Hidrografi, Penginderaan Jauh & GIS, dan Komputasi Geodetik — mendukung penelitian dari survei lapangan hingga analisis data.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "64px" }}>

      {/* Stats + intro */}
      <div>
        <div className="s3-stats-strip" style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          gap: "1px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
          marginBottom: "48px",
        }}>
          {[
            { label: "Gelar",        value: "Dr." },
            { label: "Durasi",       value: "3–5 Tahun" },
            { label: "Total SKS",    value: "48 SKS" },
            { label: "Luaran Utama", value: "Disertasi" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", padding: "22px 12px", textAlign: "center" as const }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(15px,2.5vw,20px)",
                fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "5px" }}>{s.value}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600,
                letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="s3-overview-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start",
        }}>
          <div>
            <p className="gd-section-kicker">Tentang Program</p>
            <h2 className="gd-section-title">Program Doktoral S3</h2>
            <div className="gd-section-divider" />
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)", marginBottom: "16px" }}>
              Program Doktor Teknik Geodesi dan Geomatika ITB adalah program pendidikan tertinggi
              yang berfokus pada penelitian orisinal dan pengembangan dasar keilmuan di bidang
              rekayasa geospasial. Program ini mengarah ke gelar <strong>Doktor (Dr.)</strong>{" "}
              dengan total <strong>48 SKS</strong> dalam rentang waktu <strong>3–5 tahun</strong>.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)", marginBottom: "16px" }}>
              Mahasiswa melaksanakan penelitian mendalam yang berkontribusi pada kemajuan
              ilmu geodesi dan geomatika, dibimbing oleh para peneliti dan akademisi terkemuka
              dari Departemen Teknik Geodesi dan Geomatika ITB.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)" }}>
              Lulusan program ini dipersiapkan untuk berkarir sebagai akademisi, peneliti senior,
              inovator, serta pemimpin di lembaga pemerintah dan organisasi internasional yang
              bergerak di bidang geospasial.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
            {highlights.map((h) => (
              <div key={h.title} style={{
                display: "flex", gap: "14px", alignItems: "flex-start",
                background: "var(--off-white)", border: "1px solid var(--gray-200)",
                borderLeft: "4px solid var(--navy)", padding: "16px 18px",
              }}>
                <div style={{ flexShrink: 0, color: "var(--navy)", marginTop: "2px" }}>{h.icon}</div>
                <div>
                  <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700,
                    color: "var(--navy)", display: "block", marginBottom: "4px" }}>{h.title}</strong>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                    lineHeight: 1.65, color: "var(--gray-600)" }}>{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research areas */}
      <div>
        <p className="gd-section-kicker">Fokus Riset</p>
        <h2 className="gd-section-title">Bidang Penelitian Doktoral</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
          color: "var(--gray-600)", marginBottom: "32px", maxWidth: "680px" }}>
          Penelitian doktoral di Teknik Geodesi dan Geomatika ITB mencakup spektrum
          luas rekayasa geospasial, didukung oleh empat kelompok keahlian aktif.
        </p>
        <div className="s3-research-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(2,1fr)",
          gap: "2px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
        }}>
          {[
            {
              kk: "SRIG", name: "Sains Rekayasa & Inovasi Geodesi", color: "var(--navy)",
              topics: ["Sistem referensi geodetik & datum", "Medan gaya berat & GNSS", "Geokinematik & geodinamik", "Pemantauan deformasi spasiotemporal"],
            },
            {
              kk: "STIG", name: "Sains & Teknologi Informasi Geografis", color: "var(--blue)",
              topics: ["Fotogrametri UAV & LiDAR", "Klasifikasi citra satelit multispektral", "Digital twin & pemodelan kota 3D", "Infrastruktur data spasial"],
            },
            {
              kk: "HIDRO", name: "Hidrografi", color: "#0e7490",
              topics: ["Survei batimetri & pemetaan dasar laut", "Batas maritim & kadaster kelautan", "Pemodelan pesisir & oseanografi", "Navigasi & robotika kelautan"],
            },
            {
              kk: "SISKA", name: "Sistem Spasial & Kadaster", color: "#4a7c59",
              topics: ["Kadaster 3D & administrasi pertanahan", "Geodesi kebencanaan & mitigasi risiko", "Kota cerdas & infrastruktur geospasial", "Survei rekayasa presisi"],
            },
          ].map((item) => (
            <div key={item.kk} style={{
              background: "#fff", padding: "28px 24px",
              borderTop: `4px solid ${item.color}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{
                  background: item.color, color: "#fff", padding: "4px 10px",
                  fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 800,
                  letterSpacing: "0.06em",
                }}>{item.kk}</div>
                <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                  fontWeight: 700, color: "var(--navy)" }}>{item.name}</strong>
              </div>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
                {item.topics.map((t) => (
                  <div key={t} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                    <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%",
                      background: item.color, marginTop: "6px" }} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                      color: "var(--gray-600)", lineHeight: 1.5 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career paths */}
      <div>
        <p className="gd-section-kicker">Prospek Karir</p>
        <h2 className="gd-section-title">Peluang Lulusan</h2>
        <div className="gd-section-divider" />
        <div className="s3-career-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          gap: "2px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
        }}>
          {[
            { sector: "Akademisi & Dosen",       examples: "Perguruan tinggi negeri/swasta, peneliti muda, pengembang kurikulum geospasial", icon: "🎓" },
            { sector: "Lembaga Riset Nasional",  examples: "BRIN, Pusriskel, LIPI, lembaga penelitian sektoral pemerintah Indonesia", icon: "🔬" },
            { sector: "Instansi Pemerintah",     examples: "BIG, BPN, BMKG, Kementerian ATR/BPN, badan pengkajian nasional", icon: "🏛️" },
            { sector: "Lembaga Internasional",   examples: "IGS, IHO, UN-GGIM, organisasi PBB, lembaga penelitian geodesi global", icon: "🌐" },
            { sector: "Industri Strategis",      examples: "Sektor energi, pertambangan, infrastruktur, dan pertahanan nasional", icon: "⚙️" },
            { sector: "Inovasi & Technopreneurship", examples: "Startup deep-tech geospasial, pengembang solusi berbasis data bumi", icon: "🚀" },
          ].map((item) => (
            <div key={item.sector} style={{
              background: "#fff", padding: "24px 20px",
              borderLeft: "3px solid var(--navy)",
            }}>
              <div style={{ fontSize: "24px", marginBottom: "10px" }}>{item.icon}</div>
              <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "6px" }}>{item.sector}</strong>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px",
                lineHeight: 1.6, color: "var(--gray-600)" }}>{item.examples}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: "var(--navy)", padding: "40px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "32px", flexWrap: "wrap" as const, borderLeft: "5px solid var(--orange)",
      }}>
        <div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.16em", textTransform: "uppercase" as const,
            color: "var(--orange)", marginBottom: "6px" }}>Informasi Penerimaan</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "18px",
            fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>Daftar Program S3 Geodesi & Geomatika ITB</p>
        </div>
        <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          background: "var(--orange)", color: "#fff", fontFamily: "Inter, sans-serif",
          fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em",
          textTransform: "uppercase" as const, padding: "16px 28px",
          textDecoration: "none", flexShrink: 0, transition: "background 0.2s",
        }}
          onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#e04500"}
          onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--orange)"}
        >
          Portal Admisi ITB
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px" }}>
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB 2 — VISI, MISI & TUJUAN
// ─────────────────────────────────────────────────────────────
function VmtTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "64px" }}>

      {/* VISI */}
      <div>
        <p className="gd-section-kicker">Visi</p>
        <h2 className="gd-section-title">Visi Program Studi</h2>
        <div className="gd-section-divider" />
        <div style={{
          background: "var(--navy)", padding: "48px 52px",
          borderLeft: "6px solid var(--orange)", maxWidth: "900px", position: "relative",
        }}>
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
          <svg viewBox="0 0 40 32" fill="none" style={{ width: "40px", height: "32px",
            color: "var(--orange)", marginBottom: "20px", opacity: 0.55, position: "relative" as const }}>
            <path d="M0 32V20C0 14.667 1.333 10.333 4 7 6.667 3.667 10.667 1.333 16 0l2 4C14 5.333 12.333 7 11 9c-1.333 2-2 4.333-2 7h7v16H0zm22 0V20c0-5.333 1.333-9.667 4-13 2.667-3.333 6.667-5.667 12-7l2 4c-4 1.333-5.667 3-5 5-.667 2-1 4.333-1 7h7v16H22z" fill="currentColor" />
          </svg>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "17px", fontWeight: 500,
            lineHeight: 1.85, color: "rgba(255,255,255,0.9)", fontStyle: "italic",
            position: "relative" as const }}>
            {S3_VISI}
          </p>
        </div>
      </div>

      {/* MISI */}
      <div>
        <p className="gd-section-kicker">Misi</p>
        <h2 className="gd-section-title">Misi Program Studi</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
          color: "var(--gray-600)", marginBottom: "28px", maxWidth: "700px" }}>
          Program Studi Doktor Teknik Geodesi dan Geomatika mengemban misi sebagai berikut:
        </p>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px", maxWidth: "900px" }}>
          {S3_MISI.map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: "20px", alignItems: "flex-start",
              background: "var(--off-white)", border: "1px solid var(--gray-200)",
              borderLeft: "4px solid var(--blue)", padding: "20px 24px",
            }}>
              <div style={{
                flexShrink: 0, width: "32px", height: "32px",
                background: "var(--blue)", color: "#fff",
                fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{i + 1}</div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px",
                lineHeight: 1.75, color: "var(--gray-600)", paddingTop: "5px" }}>{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TUJUAN */}
      <div>
        <p className="gd-section-kicker">Tujuan Program</p>
        <h2 className="gd-section-title">Tujuan Program Studi</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
          color: "var(--gray-600)", marginBottom: "28px", maxWidth: "700px" }}>
          Program Studi Doktor Teknik Geodesi dan Geomatika bertujuan menghasilkan lulusan yang:
        </p>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px", maxWidth: "900px" }}>
          {S3_TUJUAN.map((obj, i) => (
            <div key={i} style={{
              display: "flex", gap: "20px", alignItems: "flex-start",
              background: "#fff", border: "1px solid var(--gray-200)", padding: "28px 24px",
            }}>
              <div style={{
                flexShrink: 0, width: "44px", height: "44px",
                background: "var(--orange)", color: "#fff",
                fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{i + 1}</div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px",
                lineHeight: 1.8, color: "var(--gray-600)", paddingTop: "10px" }}>{obj}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB 3 — KURIKULUM
// ─────────────────────────────────────────────────────────────
function CurriculumTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "60px" }}>

      {/* Wajib */}
      <div>
        <p className="gd-section-kicker">Kurikulum</p>
        <h2 className="gd-section-title">Mata Kuliah Wajib</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--gray-600)",
          lineHeight: 1.75, marginBottom: "28px", maxWidth: "680px" }}>
          Seluruh mahasiswa doktoral wajib menyelesaikan mata kuliah berikut sebagai
          fondasi akademik dan penyelesaian disertasi.
        </p>
        <SemesterAccordion courses={MK_WAJIB} accentColor="var(--navy)" defaultOpen />
      </div>

      {/* Pilihan */}
      <div>
        <p className="gd-section-kicker">Kurikulum</p>
        <h2 className="gd-section-title">Mata Kuliah Pilihan</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--gray-600)",
          lineHeight: 1.75, marginBottom: "28px", maxWidth: "680px" }}>
          Mahasiswa dapat memilih mata kuliah pilihan berikut untuk melengkapi
          kompetensi riset sesuai topik disertasi.
        </p>
        <SemesterAccordion courses={MK_PILIHAN} accentColor="var(--orange)" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────
export function DoctoralPage({ onNavigate }: PageProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`s3-section-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @media (max-width: 900px) {
          .s3-overview-grid  { grid-template-columns: 1fr !important; gap: 32px !important; }
          .s3-research-grid  { grid-template-columns: 1fr !important; }
          .s3-career-grid    { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .s3-stats-strip    { grid-template-columns: 1fr 1fr !important; }
          .s3-career-grid    { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .s3-subnav-btn { padding: 13px 14px !important; font-size: 11px !important; }
        }
      `}</style>

      <Breadcrumb
        items={[{ label: "Academics", page: "academics" }, { label: "Program Doktoral (S3)", page: "" }]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker="Academics"
        title="Program Doktoral (S3)"
        subtitle="Geodesi dan Geomatika — Jenjang S3 · Riset & Disertasi"
      />

      {/* Sticky sub-nav */}
      <div style={{
        position: "sticky", top: "var(--header-h)", zIndex: 50,
        background: "var(--navy)", borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div className="gd-container">
          <div style={{ display: "flex", overflowX: "auto" as const, scrollbarWidth: "none" as const }}>
            {SUB_TABS.map((tab) => (
              <button key={tab.id} className="s3-subnav-btn" onClick={() => scrollTo(tab.id)}
                style={{
                  flexShrink: 0, fontFamily: "Inter, sans-serif", fontSize: "13px",
                  fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const,
                  color: activeTab === tab.id ? "#fff" : "rgba(255,255,255,0.55)",
                  padding: "16px 24px", background: "none", border: "none",
                  borderBottom: activeTab === tab.id ? "3px solid var(--orange)" : "3px solid transparent",
                  cursor: "pointer", transition: "color 0.2s, border-color 0.2s",
                  whiteSpace: "nowrap" as const,
                }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Overview */}
      <section id="s3-section-overview" className="gd-page-section">
        <div className="gd-container"><OverviewTab onNavigate={onNavigate} /></div>
      </section>

      {/* Visi Misi Tujuan */}
      <section id="s3-section-vmt" className="gd-page-section-alt">
        <div className="gd-container"><VmtTab /></div>
      </section>

      {/* Kurikulum */}
      <section id="s3-section-curriculum" className="gd-page-section">
        <div className="gd-container"><CurriculumTab /></div>
      </section>

      {/* Back */}
      <div style={{ paddingTop: "32px", paddingBottom: "48px" }}>
        <div className="gd-container">
          <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
            Back to Academics
          </button>
        </div>
      </div>
    </div>
  );
}