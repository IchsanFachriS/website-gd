// ============================================================
// academics/MasterPage.tsx
// Program Magister (S2) — 3 sub-nav tabs:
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
interface Concentration {
  id: string;
  label: string;
  color: string;
  wajib: Course[];
}

// ── Curriculum data ───────────────────────────────────────────
const MK_WAJIB_UMUM: Course[] = [
  { kode: "WI7001", nama: "Literasi Digital, AI, & Etika Akademik", sks: 2, semester: 1 },
  { kode: "GD5103", nama: "Metodologi Penelitian",                   sks: 3, semester: 1 },
  { kode: "GD5101", nama: "Sistem Referensi Geospasial",             sks: 3, semester: 1 },
  { kode: "GD5110", nama: "Metodologi Pemetaan",                     sks: 4, semester: 1 },
  { kode: "GD5000", nama: "Kolokium",                                sks: 4, semester: 1 },
];

const CONCENTRATIONS: Concentration[] = [
  {
    id: "pertanahan", label: "Administrasi Pertanahan", color: "var(--orange)",
    wajib: [
      { kode: "GD5101", nama: "Hukum dan Kebijakan Pertanahan",        sks: 3, semester: 1 },
      { kode: "GD5102", nama: "Administrasi dan Manajemen Pertanahan", sks: 3, semester: 1 },
      { kode: "GD5103", nama: "Kadaster dan Registrasi Tanah",         sks: 3, semester: 2 },
      { kode: "GD5104", nama: "Penilaian Tanah dan Properti",          sks: 3, semester: 2 },
      { kode: "GD5105", nama: "Pengelolaan Sumber Daya Agraria",       sks: 3, semester: 3 },
    ],
  },
  {
    id: "hidrografi", label: "Hidrografi", color: "var(--blue)",
    wajib: [
      { kode: "GD5201", nama: "Survei Hidrografi Lanjut",            sks: 3, semester: 1 },
      { kode: "GD5202", nama: "Sistem Navigasi dan Penentuan Posisi", sks: 3, semester: 1 },
      { kode: "GD5203", nama: "Pemodelan Dasar Laut",                 sks: 3, semester: 2 },
      { kode: "GD5204", nama: "Oseanografi Fisika",                   sks: 3, semester: 2 },
      { kode: "GD5205", nama: "Manajemen Data Hidrografi",            sks: 3, semester: 3 },
    ],
  },
  {
    id: "kebencanaan", label: "Kebencanaan", color: "#16a34a",
    wajib: [
      { kode: "GD5301", nama: "Mitigasi dan Manajemen Bencana",  sks: 3, semester: 1 },
      { kode: "GD5302", nama: "Pemantauan Deformasi Geodetik",   sks: 3, semester: 1 },
      { kode: "GD5303", nama: "Penginderaan Jauh untuk Bencana", sks: 3, semester: 2 },
      { kode: "GD5304", nama: "Analisis Risiko Geospasial",      sks: 3, semester: 2 },
      { kode: "GD5305", nama: "Sistem Peringatan Dini",          sks: 3, semester: 3 },
    ],
  },
  {
    id: "geodesi", label: "Teknik Geodesi dan Geomatika", color: "var(--navy)",
    wajib: [
      { kode: "GD5401", nama: "Geodesi Satelit Lanjut",         sks: 3, semester: 1 },
      { kode: "GD5402", nama: "Pemetaan dan Kartografi Lanjut", sks: 3, semester: 1 },
      { kode: "GD5403", nama: "Jaringan Geodetik",              sks: 3, semester: 2 },
      { kode: "GD5404", nama: "Geomatika Terestris Lanjut",     sks: 3, semester: 2 },
      { kode: "GD5405", nama: "Komputasi Geodetik",             sks: 3, semester: 3 },
    ],
  },
];

const MK_PILIHAN: Course[] = [
  { kode: "GD6001", nama: "Topik Khusus Geodesi I",                    sks: 3, semester: 1 },
  { kode: "GD6002", nama: "Topik Khusus Geodesi II",                   sks: 3, semester: 2 },
  { kode: "GD6003", nama: "Pemrosesan Data Spasial Lanjut",            sks: 3, semester: 1 },
  { kode: "GD6004", nama: "Sistem Informasi Geografis Lanjut",         sks: 3, semester: 2 },
  { kode: "GD6005", nama: "Fotogrametri dan Penginderaan Jauh Lanjut", sks: 3, semester: 1 },
  { kode: "GD6006", nama: "Geodesi Fisis Lanjut",                      sks: 3, semester: 2 },
];

// ── Visi Misi Tujuan (from Excel) ────────────────────────────
const S2_VISI =
  "Menjadi pusat pendidikan magister yang unggul dan bereputasi nasional-internasional dalam rekayasa geospasial, yang menghasilkan lulusan berkemampuan sintesis, inovatif, dan beretika, mampu mengembangkan solusi non-rutin dan kompleks secara lintas disiplin untuk menjawab tantangan nasional dan global.";

const S2_MISI = [
  "Menyelenggarakan pendidikan magister yang bermutu dan berbasis rekayasa geospasial, dengan penekanan pada penguasaan sintesis keilmuan, pengembangan metode, dan inovasi untuk penyelesaian permasalahan non-rutin dan kompleks.",
  "Mengembangkan proses pembelajaran yang lintas disiplin dan berorientasi riset terapan, guna menghasilkan solusi rekayasa geospasial yang relevan bagi tantangan nasional dan global.",
  "Mendorong penguatan kapasitas analisis, perancangan, dan evaluasi solusi geospasial yang terintegrasi, dengan mempertimbangkan aspek teknis, sosial, ekonomi, budaya, lingkungan, dan bisnis.",
  "Menghasilkan lulusan yang adaptif, mandiri, dan berdaya saing nasional-internasional, serta siap berperan sebagai profesional tingkat lanjut, inovator, dan peneliti muda di bidang geodesi dan geomatika.",
];

const S2_TUJUAN = [
  "Menghasilkan lulusan yang mampu menyampaikan gagasan dan pengetahuannya secara formal dalam bentuk tulisan maupun lisan untuk mendeskripsikan pendekatan, metode, dan teknologi penyelesaian permasalahan terbuka (non-rutin) dalam bidang rekayasa geospasial dengan wawasan lintas disiplin.",
  "Menghasilkan lulusan yang menunjukkan kemampuan melakukan sintesis dalam mendefinisikan permasalahan dan merumuskan penyelesaian permasalahan tersebut berikut tindakan teknologinya (baik dalam rangka pendefinisian maupun penyelesaian masalah) pada suatu fenomena geospasial yang dikaji.",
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
            fontSize: "12px", color: "var(--gray-400)" }}>Total semester ini</td>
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
                  {list.reduce((s, c) => s + c.sks, 0)} SKS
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
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>),
      title: "Riset Terapan & Lintas Disiplin",
      body: "Kurikulum dirancang berbasis rekayasa geospasial dengan orientasi riset terapan. Mahasiswa berlatih menyelesaikan permasalahan nyata secara lintas disiplin, mulai dari aspek teknis hingga sosial-ekonomi dan lingkungan.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" /></svg>),
      title: "Reputasi Nasional & Internasional",
      body: "Program berorientasi pada standar pendidikan tinggi bermutu dengan penekanan pada inovasi dan sintesis keilmuan, menghasilkan lulusan yang berdaya saing di tingkat nasional maupun internasional.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" /></svg>),
      title: "4 Konsentrasi Keahlian",
      body: "Mahasiswa dapat memilih satu dari empat konsentrasi: Administrasi Pertanahan, Hidrografi, Kebencanaan, atau Teknik Geodesi & Geomatika — sesuai minat riset dan jalur karir.",
    },
    {
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }}><path strokeLinecap="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>),
      title: "Akreditasi ASIIN & Unggul BAN-PT",
      body: "Berada di bawah naungan departemen yang memegang akreditasi internasional ASIIN dari Jerman dan peringkat Unggul dari BAN-PT, menjamin standar mutu pendidikan tertinggi.",
    },
  ];

  const concentrations = [
    { abbr: "AP",  label: "Administrasi Pertanahan",    color: "var(--orange)", desc: "Kadaster, hukum pertanahan, penilaian lahan, dan registrasi tanah." },
    { abbr: "H",   label: "Hidrografi",                 color: "var(--blue)",   desc: "Survei batimetri, navigasi, pemodelan dasar laut, dan oseanografi fisis." },
    { abbr: "KB",  label: "Kebencanaan",                color: "#16a34a",       desc: "Mitigasi bencana, deformasi geodetik, dan analisis risiko geospasial." },
    { abbr: "TGG", label: "Teknik Geodesi & Geomatika", color: "var(--navy)",   desc: "Geodesi satelit lanjut, kartografi, jaringan geodetik, dan komputasi." },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "64px" }}>

      {/* Stats + intro */}
      <div>
        <div className="s2-stats-strip" style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          gap: "1px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
          marginBottom: "48px",
        }}>
          {[
            { label: "Gelar",       value: "M.T." },
            { label: "Durasi",      value: "2 Tahun" },
            { label: "Total SKS",   value: "36 SKS" },
            { label: "Konsentrasi", value: "4" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", padding: "22px 12px", textAlign: "center" as const }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(15px,2.5vw,20px)",
                fontWeight: 700, color: "var(--blue)", display: "block", marginBottom: "5px" }}>{s.value}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600,
                letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="s2-overview-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start",
        }}>
          <div>
            <p className="gd-section-kicker">Tentang Program</p>
            <h2 className="gd-section-title">Program Magister S2</h2>
            <div className="gd-section-divider" />
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)", marginBottom: "16px" }}>
              Program Magister Teknik Geodesi dan Geomatika ITB adalah program pendidikan lanjutan
              selama <strong>2 tahun (4 semester)</strong> yang mengarah ke gelar{" "}
              <strong>Magister Teknik (M.T.)</strong>. Program ini dirancang untuk menghasilkan
              lulusan yang unggul dalam rekayasa geospasial, dengan kemampuan sintesis keilmuan
              dan inovasi dalam menyelesaikan permasalahan non-rutin yang kompleks.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)", marginBottom: "16px" }}>
              Kurikulum mengintegrasikan mata kuliah wajib umum, mata kuliah wajib konsentrasi,
              dan mata kuliah pilihan yang fleksibel — memungkinkan mahasiswa mengembangkan
              keahlian mendalam sesuai jalur riset dan karir yang dipilih.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
              color: "var(--gray-600)" }}>
              Sebagai bagian dari departemen yang terakreditasi <strong>ASIIN</strong> (internasional)
              dan <strong>Unggul BAN-PT</strong>, program ini memastikan standar mutu yang diakui
              secara nasional maupun global.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
            {highlights.map((h) => (
              <div key={h.title} style={{
                display: "flex", gap: "14px", alignItems: "flex-start",
                background: "var(--off-white)", border: "1px solid var(--gray-200)",
                borderLeft: "4px solid var(--orange)", padding: "16px 18px",
              }}>
                <div style={{ flexShrink: 0, color: "var(--orange)", marginTop: "2px" }}>{h.icon}</div>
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

      {/* Concentrations */}
      <div>
        <p className="gd-section-kicker">Bidang Studi</p>
        <h2 className="gd-section-title">4 Konsentrasi Keahlian</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
          color: "var(--gray-600)", marginBottom: "32px", maxWidth: "680px" }}>
          Mahasiswa memilih satu konsentrasi sesuai minat riset dan tujuan karir.
          Setiap konsentrasi memiliki kurikulum khusus yang mendalam dan relevan dengan
          kebutuhan industri serta kebijakan nasional.
        </p>
        <div className="s2-conc-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(2,1fr)",
          gap: "2px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
        }}>
          {concentrations.map((c) => (
            <div key={c.abbr} style={{
              background: "#fff", padding: "28px 24px", borderTop: `4px solid ${c.color}`,
              display: "flex", flexDirection: "column" as const, gap: "10px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "36px", height: "36px", background: c.color, color: "#fff",
                  fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 800,
                  letterSpacing: "0.04em", display: "flex", alignItems: "center",
                  justifyContent: "center", flexShrink: 0,
                }}>{c.abbr}</div>
                <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px",
                  fontWeight: 700, color: "var(--navy)", lineHeight: 1.3 }}>{c.label}</strong>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px",
                lineHeight: 1.65, color: "var(--gray-600)" }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Career paths */}
      <div>
        <p className="gd-section-kicker">Prospek Karir</p>
        <h2 className="gd-section-title">Peluang Lulusan</h2>
        <div className="gd-section-divider" />
        <div className="s2-career-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          gap: "2px", background: "var(--gray-200)", border: "1px solid var(--gray-200)",
        }}>
          {[
            { sector: "Instansi Pemerintah",    examples: "BIG, BPN, BRIN, Kementerian ATR/BPN, Bakamla", icon: "🏛️" },
            { sector: "Industri Energi",         examples: "Pertamina, Total, Schlumberger, Subsea 7, McDermott", icon: "⚡" },
            { sector: "Konsultan Geospasial",    examples: "Esri Indonesia, WAINDO SpecTerra, konsultan SIG swasta", icon: "🗺️" },
            { sector: "Akademisi & Peneliti",    examples: "Dosen perguruan tinggi, BRIN, lembaga riset nasional & internasional", icon: "🔬" },
            { sector: "Teknologi & Startup",     examples: "Startup geospasial, perusahaan software pemetaan, digital twin kota", icon: "💻" },
            { sector: "Lembaga Internasional",   examples: "UN-GGIM, IHO, IGS, lembaga PBB dan organisasi geospasial global", icon: "🌐" },
          ].map((item) => (
            <div key={item.sector} style={{
              background: "#fff", padding: "24px 20px",
              borderLeft: "3px solid var(--blue)",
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
            fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>Daftar Program S2 Geodesi & Geomatika ITB</p>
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
            {S2_VISI}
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
          Program Studi Magister Teknik Geodesi dan Geomatika mengemban misi sebagai berikut:
        </p>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px", maxWidth: "900px" }}>
          {S2_MISI.map((item, i) => (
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
          Program Studi Magister Teknik Geodesi dan Geomatika bertujuan menghasilkan lulusan yang:
        </p>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px", maxWidth: "900px" }}>
          {S2_TUJUAN.map((obj, i) => (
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
  const [openConc, setOpenConc] = useState<string | null>(null);
  const toggle = (id: string) => setOpenConc((prev) => (prev === id ? null : id));

  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "60px" }}>

      {/* Wajib Umum */}
      <div>
        <p className="gd-section-kicker">Kurikulum</p>
        <h2 className="gd-section-title">Mata Kuliah Wajib Umum</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--gray-600)",
          lineHeight: 1.75, marginBottom: "28px", maxWidth: "680px" }}>
          Wajib ditempuh oleh seluruh mahasiswa S2, tidak bergantung pada konsentrasi yang dipilih.
        </p>
        <SemesterAccordion courses={MK_WAJIB_UMUM} accentColor="var(--navy)" defaultOpen />
      </div>

      {/* Konsentrasi */}
      <div>
        <p className="gd-section-kicker">Konsentrasi</p>
        <h2 className="gd-section-title">Mata Kuliah Wajib Konsentrasi</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--gray-600)",
          lineHeight: 1.75, marginBottom: "32px", maxWidth: "680px" }}>
          Klik konsentrasi untuk membuka daftar mata kuliah, lalu klik semester untuk melihat rinciannya.
        </p>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px" }}>
          {CONCENTRATIONS.map((c) => {
            const isOpen = openConc === c.id;
            return (
              <div key={c.id} style={{ background: "#fff", border: "1px solid var(--gray-200)",
                borderLeft: `4px solid ${c.color}`, overflow: "hidden" }}>
                <button onClick={() => toggle(c.id)} style={{
                  width: "100%", display: "flex", alignItems: "center",
                  justifyContent: "space-between", padding: "18px 20px",
                  background: isOpen ? "var(--off-white)" : "transparent",
                  border: "none", cursor: "pointer", textAlign: "left" as const,
                  gap: "16px", transition: "background 0.15s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%",
                      background: c.color, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px",
                        fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const,
                        color: c.color, marginBottom: "2px" }}>Konsentrasi</p>
                      <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "15px",
                        fontWeight: 700, color: "var(--navy)" }}>{c.label}</strong>
                    </div>
                  </div>
                  <Chevron open={isOpen} color={isOpen ? c.color : "var(--gray-400)"} />
                </button>
                {isOpen && (
                  <div style={{ borderTop: "1px solid var(--gray-200)",
                    padding: "16px 20px", background: "var(--off-white)" }}>
                    <SemesterAccordion courses={c.wajib} accentColor={c.color} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pilihan */}
      <div>
        <p className="gd-section-kicker">Kurikulum</p>
        <h2 className="gd-section-title">Mata Kuliah Pilihan</h2>
        <div className="gd-section-divider" />
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--gray-600)",
          lineHeight: 1.75, marginBottom: "28px", maxWidth: "680px" }}>
          Mahasiswa dapat memilih mata kuliah pilihan untuk melengkapi kurikulum sesuai
          minat dan kebutuhan penelitian.
        </p>
        <SemesterAccordion courses={MK_PILIHAN} accentColor="var(--gray-400)" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────
export function MasterPage({ onNavigate }: PageProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`s2-section-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @media (max-width: 900px) {
          .s2-overview-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .s2-conc-grid     { grid-template-columns: 1fr !important; }
          .s2-career-grid   { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .s2-stats-strip   { grid-template-columns: 1fr 1fr !important; }
          .s2-career-grid   { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .s2-subnav-btn { padding: 13px 14px !important; font-size: 11px !important; }
        }
      `}</style>

      <Breadcrumb
        items={[{ label: "Academics", page: "academics" }, { label: "Program Magister (S2)", page: "" }]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker="Academics"
        title="Program Magister (S2)"
        subtitle="Geodesi dan Geomatika — Jenjang S2 · 4 Konsentrasi"
      />

      {/* Sticky sub-nav */}
      <div style={{
        position: "sticky", top: "var(--header-h)", zIndex: 50,
        background: "var(--navy)", borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div className="gd-container">
          <div style={{ display: "flex", overflowX: "auto" as const, scrollbarWidth: "none" as const }}>
            {SUB_TABS.map((tab) => (
              <button key={tab.id} className="s2-subnav-btn" onClick={() => scrollTo(tab.id)}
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
      <section id="s2-section-overview" className="gd-page-section">
        <div className="gd-container"><OverviewTab onNavigate={onNavigate} /></div>
      </section>

      {/* Visi Misi Tujuan */}
      <section id="s2-section-vmt" className="gd-page-section-alt">
        <div className="gd-container"><VmtTab /></div>
      </section>

      {/* Kurikulum */}
      <section id="s2-section-curriculum" className="gd-page-section">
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