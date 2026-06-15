import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

// ─── Curriculum data (course codes/names stay in Indonesian per department standard) ───
const MANDATORY_COURSES = [
  // Sem 1 (TPB)
  [
    { code: "MA1101", name: "Matematika I", credits: 4 },
    { code: "FI1101", name: "Fisika Dasar I A", credits: 4 },
    { code: "KI1101", name: "Kimia Dasar I A", credits: 2 },
    { code: "KU1001", name: "Pengenalan Rekayasa & Desain I", credits: 2 },
    { code: "KU1011", name: "Tata Tulis Karya Ilmiah", credits: 2 },
    { code: "KU1163", name: "Pendidikan Agama Islam", credits: 2 },
    { code: "KU1102", name: "Bahasa Indonesia", credits: 2 },
  ],
  // Sem 2 (TPB)
  [
    { code: "MA1202", name: "Matematika II", credits: 4 },
    { code: "FI1202", name: "Fisika Dasar II A", credits: 4 },
    { code: "KU1001", name: "Pengenalan Rekayasa & Desain II", credits: 2 },
    { code: "KU1010", name: "Komputasi", credits: 2 },
    { code: "KU1271", name: "Olah Raga", credits: 2 },
    { code: "KU1201", name: "Bahasa Inggris", credits: 2 },
  ],
  // Sem 3
  [
    { code: "GD3001", name: "Matematika Geodesi", credits: 3 },
    { code: "GD3002", name: "Survei & Pemetaan", credits: 3 },
    { code: "GD3003", name: "Fisika Geodesi", credits: 3 },
    { code: "GD3004", name: "Ilmu Ukur Tanah", credits: 3 },
    { code: "GD3005", name: "Kartografi", credits: 3 },
    { code: "GD3006", name: "Sistem Referensi Geodetik", credits: 3 },
  ],
  // Sem 4
  [
    { code: "GD4001", name: "Geodesi Fisis", credits: 3 },
    { code: "GD4002", name: "Fotogrametri", credits: 3 },
    { code: "GD4003", name: "Penginderaan Jauh", credits: 3 },
    { code: "GD4004", name: "SIG", credits: 3 },
    { code: "GD4005", name: "GNSS", credits: 3 },
    { code: "GD4006", name: "Metodologi Penelitian", credits: 2 },
  ],
  // Sem 5
  [
    { code: "GD5001", name: "Kadaster", credits: 3 },
    { code: "GD5002", name: "Hidrografi", credits: 3 },
    { code: "GD5003", name: "Survei Inertial", credits: 2 },
    { code: "GD5004", name: "Kemah Kerja", credits: 3 },
    { code: "GD5005", name: "Ekskursi Geospasial", credits: 1 },
  ],
  // Sem 6
  [
    { code: "GD6001", name: "Deformasi Kerak Bumi", credits: 3 },
    { code: "GD6002", name: "Administrasi Pertanahan", credits: 3 },
    { code: "GD6003", name: "Pengolahan Citra Digital", credits: 3 },
    { code: "GD6004", name: "Kerja Praktik", credits: 3 },
  ],
  // Sem 7
  [
    { code: "GD7001", name: "Mata Kuliah Pilihan I", credits: 3 },
    { code: "GD7002", name: "Mata Kuliah Pilihan II", credits: 3 },
    { code: "GD7003", name: "Mata Kuliah Pilihan III", credits: 3 },
    { code: "GD7004", name: "Mata Kuliah Pilihan IV", credits: 3 },
    { code: "GD7005", name: "Seminar", credits: 1 },
  ],
  // Sem 8
  [
    { code: "GD8001", name: "Tugas Akhir", credits: 6 },
    { code: "GD8002", name: "Mata Kuliah Pilihan V", credits: 3 },
  ],
];

const SPECIALIZATION_PACKAGES = [
  {
    abbr: "SRIG",
    name: "Geodesy Science & Innovation",
    courses: [
      { code: "GD-S1", name: "Geodesi Satelit Lanjutan", credits: 3 },
      { code: "GD-S2", name: "Pemodelan Medan Gravitasi", credits: 3 },
      { code: "GD-S3", name: "Geodinamika", credits: 3 },
      { code: "GD-S4", name: "Jaringan GNSS Kontinu", credits: 3 },
    ],
  },
  {
    abbr: "STIG",
    name: "Geographic Information Science & Technology",
    courses: [
      { code: "GD-T1", name: "Fotogrametri UAV Lanjutan", credits: 3 },
      { code: "GD-T2", name: "Digital Twin Kota", credits: 3 },
      { code: "GD-T3", name: "WebGIS & Basis Data Spasial", credits: 3 },
      { code: "GD-T4", name: "Machine Learning untuk Citra", credits: 3 },
    ],
  },
  {
    abbr: "HIDRO",
    name: "Hydrography",
    courses: [
      { code: "GD-H1", name: "Survei Batimetri Lanjutan", credits: 3 },
      { code: "GD-H2", name: "Analisis Pasang Surut", credits: 3 },
      { code: "GD-H3", name: "Batas Maritim", credits: 3 },
      { code: "GD-H4", name: "Pemetaan Dasar Laut", credits: 3 },
    ],
  },
  {
    abbr: "SISKA",
    name: "Spatial Systems & Cadastre",
    courses: [
      { code: "GD-K1", name: "Kadaster 3D", credits: 3 },
      { code: "GD-K2", name: "Sistem Informasi Pertanahan", credits: 3 },
      { code: "GD-K3", name: "Pemantauan Bencana", credits: 3 },
      { code: "GD-K4", name: "Survei Jalan & Infrastruktur", credits: 3 },
    ],
  },
];

export function UndergraduatePage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum" | "admission">("overview");
  const [activeSem, setActiveSem] = useState(0);
  const [activeSpec, setActiveSpec] = useState(0);

  const ug = t("academics.undergraduate") as unknown as Record<string, unknown>;
  const tabs = ug.tabs as Record<string, string>;
  const ov = ug.overview as Record<string, unknown>;
  const cu = ug.curriculum as Record<string, string>;
  const ad = ug.admission as Record<string, unknown>;
  const overviewStats = (ov.stats as Array<{ label: string; value: string }>) || [];
  const highlights = (ov.highlights as Array<{ title: string; desc: string }>) || [];
  const routes = (ad.routes as Array<{ jalur: string; full: string; desc: string; color: string }>) || [];
  const common = t("common") as unknown as Record<string, string>;

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("academics.overview.title") as string, page: "academics" },
          { label: ug.title as string, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .ugp-hero { background: var(--navy); padding: 72px 80px 56px; position: relative; overflow: hidden; }
        .ugp-hero::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px); background-size:48px 48px; pointer-events:none; }
        .ugp-hero-inner { max-width:1200px; margin:0 auto; position:relative; z-index:1; }
        .ugp-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--orange); margin-bottom:10px; }
        .ugp-title { font-family:var(--font-display); font-size:clamp(26px,4vw,50px); font-weight:800; color:#fff; line-height:1.1; letter-spacing:-.025em; margin-bottom:12px; }
        .ugp-subtitle { font-size:15px; color:rgba(255,255,255,.5); }
        .ugp-tabnav { display:flex; background:#0d1a35; border-bottom:1px solid rgba(255,255,255,.07); overflow-x:auto; scrollbar-width:none; }
        .ugp-tabnav::-webkit-scrollbar { display:none; }
        .ugp-tab { flex-shrink:0; font-family:var(--font-display); font-size:13px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; background:none; border:none; border-bottom:3px solid transparent; padding:18px 32px 15px; color:rgba(255,255,255,.4); cursor:pointer; transition:color .2s,border-color .2s; }
        .ugp-tab:hover { color:rgba(255,255,255,.75); }
        .ugp-tab.active { color:#fff; border-bottom-color:var(--orange); }
        .ugp-body { max-width:1200px; margin:0 auto; padding:64px 80px; }
        .ugp-ov-grid { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:start; }
        .ugp-stats-row { display:flex; flex-wrap:wrap; gap:16px; margin-bottom:32px; }
        .ugp-stat { background:#f5f4f1; padding:16px 20px; border-left:3px solid var(--orange); flex:1 1 calc(50% - 8px); }
        .ugp-stat-val { font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--navy); }
        .ugp-stat-lbl { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:#999; margin-top:3px; }
        .ugp-body-text { font-size:15px; line-height:1.85; color:#555; margin-bottom:16px; }
        .ugp-highlights { display:flex; flex-direction:column; gap:16px; margin-top:8px; }
        .ugp-highlight { display:flex; gap:14px; align-items:flex-start; padding:16px; background:#f8f6f2; border-left:3px solid var(--orange); }
        .ugp-highlight-icon { color:var(--orange); flex-shrink:0; margin-top:2px; }
        .ugp-highlight-title { font-family:var(--font-display); font-size:14px; font-weight:700; color:var(--navy); margin-bottom:3px; }
        .ugp-highlight-desc { font-size:13px; color:#666; line-height:1.6; }
        .ugp-sem-nav { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:28px; }
        .ugp-sem-btn { font-family:var(--font-display); font-size:12px; font-weight:700; padding:8px 16px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .ugp-sem-btn.active { background:var(--navy); color:#fff; }
        .ugp-course-table { width:100%; border-collapse:collapse; margin-bottom:32px; }
        .ugp-course-table th { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#999; text-align:left; padding:10px 12px; border-bottom:2px solid #e8e8e8; background:#f8f6f2; }
        .ugp-course-table td { font-size:13px; color:#444; padding:10px 12px; border-bottom:1px solid #f0f0f0; vertical-align:top; }
        .ugp-course-table tr:last-child td { border-bottom:none; }
        .ugp-course-code { font-family:monospace; font-size:11px; color:#888; }
        .ugp-spec-tabs { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:24px; }
        .ugp-spec-btn { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.06em; padding:10px 18px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .ugp-spec-btn.active { background:var(--orange); color:#fff; }
        .ugp-route-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:32px; }
        .ugp-route { padding:24px; border-top:4px solid; }
        .ugp-route-jalur { font-family:var(--font-display); font-size:18px; font-weight:800; margin-bottom:4px; }
        .ugp-route-full { font-family:var(--font-display); font-size:13px; font-weight:700; margin-bottom:8px; color:var(--navy); }
        .ugp-route-desc { font-size:13px; line-height:1.65; color:#666; }
        .ugp-back { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--navy); background:none; border:2px solid var(--navy); padding:12px 24px; cursor:pointer; transition:background .2s,color .2s; margin-top:40px; }
        .ugp-back:hover { background:var(--navy); color:#fff; }
        @media (max-width:1024px) {
          .ugp-hero{padding:56px 40px 48px} .ugp-body{padding:48px 40px}
          .ugp-ov-grid{grid-template-columns:1fr;gap:40px} .ugp-route-grid{grid-template-columns:1fr}
          .ugp-tab{padding:16px 20px 13px}
        }
        @media (max-width:640px) {
          .ugp-hero{padding:48px 20px 40px} .ugp-body{padding:36px 20px}
          .ugp-stats-row{gap:10px} .ugp-stat{flex:1 1 100%}
        }
      `}</style>

      {/* Hero */}
      <section className="ugp-hero">
        <div className="ugp-hero-inner">
          <p className="ugp-kicker">{ug.kicker as string}</p>
          <h1 className="ugp-title">{ug.title as string}</h1>
          <p className="ugp-subtitle">{ug.subtitle as string}</p>
        </div>
      </section>

      {/* Tab nav */}
      <div className="ugp-tabnav">
        {(["overview", "curriculum", "admission"] as const).map(key => (
          <button key={key} className={`ugp-tab${activeTab === key ? " active" : ""}`} onClick={() => setActiveTab(key)}>
            {tabs[key]}
          </button>
        ))}
      </div>

      <div className="ugp-body">
        {/* ── OVERVIEW ── */}
        {activeTab === "overview" && (
          <div className="ugp-ov-grid">
            <div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{ov.kicker as string}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px,2.5vw,30px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.15, marginBottom: "20px" }}>{ov.title as string}</h2>
              <div className="ugp-stats-row">
                {overviewStats.map((s, i) => (
                  <div key={i} className="ugp-stat">
                    <div className="ugp-stat-val">{s.value}</div>
                    <div className="ugp-stat-lbl">{s.label}</div>
                  </div>
                ))}
              </div>
              <p className="ugp-body-text">{ov.desc1 as string}</p>
              <p className="ugp-body-text">{ov.desc2 as string}</p>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 700, color: "var(--navy)", marginBottom: "16px", letterSpacing: ".02em" }}>Highlights</h3>
              <div className="ugp-highlights">
                {highlights.map((h, i) => (
                  <div key={i} className="ugp-highlight">
                    <svg className="ugp-highlight-icon" viewBox="0 0 20 20" fill="currentColor" style={{ width: 18, height: 18 }}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    <div>
                      <div className="ugp-highlight-title">{h.title}</div>
                      <div className="ugp-highlight-desc">{h.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── CURRICULUM ── */}
        {activeTab === "curriculum" && (
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{cu.mandatoryKicker}</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px,2.5vw,28px)", fontWeight: 800, color: "var(--navy)", marginBottom: "24px" }}>{cu.mandatoryTitle}</h2>

            {/* Semester nav */}
            <div className="ugp-sem-nav">
              {MANDATORY_COURSES.map((_, i) => (
                <button key={i} className={`ugp-sem-btn${activeSem === i ? " active" : ""}`} onClick={() => setActiveSem(i)}>
                  {common.semester} {i + 1}
                </button>
              ))}
            </div>

            {/* Course table */}
            <table className="ugp-course-table">
              <thead>
                <tr>
                  <th>{common.code}</th>
                  <th>{common.course}</th>
                  <th style={{ textAlign: "right" }}>{common.credits}</th>
                </tr>
              </thead>
              <tbody>
                {MANDATORY_COURSES[activeSem].map((c, i) => (
                  <tr key={i}>
                    <td className="ugp-course-code">{c.code}</td>
                    <td>{c.name}</td>
                    <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f8f6f2" }}>
                  <td colSpan={2} style={{ fontWeight: 700, fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "#999" }}>{common.total}</td>
                  <td style={{ textAlign: "right", fontWeight: 800, color: "var(--orange)" }}>
                    {MANDATORY_COURSES[activeSem].reduce((s, c) => s + c.credits, 0)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Specializations */}
            <div style={{ marginTop: "48px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{cu.specializationKicker}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, color: "var(--navy)", marginBottom: "20px" }}>{cu.electiveTitle}</h2>
              <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.7, marginBottom: "20px" }}>{cu.electiveDesc}</p>
              <div className="ugp-spec-tabs">
                {SPECIALIZATION_PACKAGES.map((sp, i) => (
                  <button key={i} className={`ugp-spec-btn${activeSpec === i ? " active" : ""}`} onClick={() => setActiveSpec(i)}>
                    {sp.abbr} — {sp.name}
                  </button>
                ))}
              </div>
              <table className="ugp-course-table">
                <thead>
                  <tr>
                    <th>{common.code}</th>
                    <th>{common.course}</th>
                    <th style={{ textAlign: "right" }}>{common.credits}</th>
                  </tr>
                </thead>
                <tbody>
                  {SPECIALIZATION_PACKAGES[activeSpec].courses.map((c, i) => (
                    <tr key={i}>
                      <td className="ugp-course-code">{c.code}</td>
                      <td>{c.name}</td>
                      <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── ADMISSION ── */}
        {activeTab === "admission" && (
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{ad.kicker as string}</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px,2.5vw,30px)", fontWeight: 800, color: "var(--navy)", marginBottom: "16px" }}>{ad.title as string}</h2>
            <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, marginBottom: "36px", maxWidth: "600px" }}>{ad.body as string}</p>

            <div className="ugp-route-grid">
              {routes.map((r, i) => (
                <div key={i} className="ugp-route" style={{ background: "#f8f6f2", borderTopColor: r.color }}>
                  <div className="ugp-route-jalur" style={{ color: r.color }}>{r.jalur}</div>
                  <div className="ugp-route-full">{r.full}</div>
                  <div className="ugp-route-desc">{r.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--navy)", padding: "36px", marginBottom: "24px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{ad.portalKicker as string}</p>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 800, color: "#fff", marginBottom: "12px" }}>{ad.portalTitle as string}</h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,.55)", lineHeight: 1.7, marginBottom: "20px" }}>{ad.portalBody as string}</p>
              <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" style={{ display: "inline-block", fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", background: "var(--orange)", color: "#fff", padding: "12px 24px", textDecoration: "none" }}>
                {ad.portalBtn as string}
              </a>
            </div>

            <div style={{ background: "#f0f7f0", borderLeft: "4px solid #22c55e", padding: "20px 24px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#16a34a", marginBottom: "8px" }}>{ad.accredKicker as string}</p>
              <p style={{ fontSize: "14px", color: "#444", lineHeight: 1.7 }}>{ad.accredBody as string}</p>
            </div>
          </div>
        )}

        <button className="ugp-back" onClick={() => onNavigate("academics")}>
          {ug.backBtn as string}
        </button>
      </div>
    </div>
  );
}
