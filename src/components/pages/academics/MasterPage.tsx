import { useState } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

// Course data (MK names stay in Indonesian per dept standard)
const MANDATORY_GENERAL = [
  { code: "GD5101", name: "Metode Penelitian dan Penulisan Ilmiah", credits: 3 },
  { code: "GD5102", name: "Komputasi Geodesi", credits: 3 },
  { code: "GD5103", name: "Statistika Geodesi Lanjutan", credits: 3 },
];

const CONCENTRATIONS = [
  {
    id: "srig",
    abbr: "SRIG",
    name: "Sains Rekayasa & Inovasi Geodesi",
    semesters: [
      [
        { code: "GD5111", name: "Geodesi Satelit Lanjutan", credits: 3 },
        { code: "GD5112", name: "Pemodelan Medan Gravitasi", credits: 3 },
        { code: "GD5113", name: "Geodinamika", credits: 3 },
      ],
      [
        { code: "GD6111", name: "Jaringan GNSS Kontinu", credits: 3 },
        { code: "GD6112", name: "Deformasi Kerak Bumi Lanjutan", credits: 3 },
        { code: "GD6113", name: "Tesis I", credits: 3 },
      ],
      [
        { code: "GD7111", name: "Tesis II", credits: 6 },
      ],
      [
        { code: "GD8111", name: "Tesis III (Sidang)", credits: 6 },
      ],
    ],
  },
  {
    id: "stig",
    abbr: "STIG",
    name: "Sains & Teknologi Informasi Geografis",
    semesters: [
      [
        { code: "GD5121", name: "Fotogrametri UAV Lanjutan", credits: 3 },
        { code: "GD5122", name: "Digital Twin & Pemodelan 3D", credits: 3 },
        { code: "GD5123", name: "Machine Learning untuk Penginderaan Jauh", credits: 3 },
      ],
      [
        { code: "GD6121", name: "WebGIS Lanjutan", credits: 3 },
        { code: "GD6122", name: "Basis Data Spasial Skala Besar", credits: 3 },
        { code: "GD6123", name: "Tesis I", credits: 3 },
      ],
      [
        { code: "GD7121", name: "Tesis II", credits: 6 },
      ],
      [
        { code: "GD8121", name: "Tesis III (Sidang)", credits: 6 },
      ],
    ],
  },
  {
    id: "hidro",
    abbr: "HIDRO",
    name: "Hidrografi",
    semesters: [
      [
        { code: "GD5131", name: "Survei Batimetri Lanjutan", credits: 3 },
        { code: "GD5132", name: "Analisis Pasang Surut Lanjutan", credits: 3 },
        { code: "GD5133", name: "Batas Maritim Internasional", credits: 3 },
      ],
      [
        { code: "GD6131", name: "Pemetaan Dasar Laut", credits: 3 },
        { code: "GD6132", name: "Oseanografi Fisik", credits: 3 },
        { code: "GD6133", name: "Tesis I", credits: 3 },
      ],
      [
        { code: "GD7131", name: "Tesis II", credits: 6 },
      ],
      [
        { code: "GD8131", name: "Tesis III (Sidang)", credits: 6 },
      ],
    ],
  },
  {
    id: "siska",
    abbr: "SISKA",
    name: "Sistem Spasial & Kadaster",
    semesters: [
      [
        { code: "GD5141", name: "Kadaster 3D Lanjutan", credits: 3 },
        { code: "GD5142", name: "Administrasi Pertanahan Lanjutan", credits: 3 },
        { code: "GD5143", name: "Geospasial Perkotaan", credits: 3 },
      ],
      [
        { code: "GD6141", name: "Pemantauan Bencana & Mitigasi", credits: 3 },
        { code: "GD6142", name: "Survei Jalan & Infrastruktur", credits: 3 },
        { code: "GD6143", name: "Tesis I", credits: 3 },
      ],
      [
        { code: "GD7141", name: "Tesis II", credits: 6 },
      ],
      [
        { code: "GD8141", name: "Tesis III (Sidang)", credits: 6 },
      ],
    ],
  },
];

const ELECTIVES = [
  { code: "GD5201", name: "Topik Khusus dalam Geodesi I", credits: 3 },
  { code: "GD5202", name: "Topik Khusus dalam Geomatika I", credits: 3 },
  { code: "GD5203", name: "Seminar Internasional", credits: 2 },
  { code: "GD5204", name: "Kolaborasi Riset", credits: 2 },
  { code: "GD5205", name: "Topik Khusus dalam Geodesi II", credits: 3 },
  { code: "GD5206", name: "Topik Khusus dalam Geomatika II", credits: 3 },
];

export function MasterPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeConc, setActiveConc] = useState(0);
  const [activeSem, setActiveSem] = useState(0);

  const mp = t("academics.master") as unknown as Record<string, string>;
  const common = t("common") as unknown as Record<string, string>;

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("academics.overview.title") as string, page: "academics" },
          { label: mp.title, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .mp-hero { background:var(--navy); padding:72px 80px 56px; position:relative; overflow:hidden; }
        .mp-hero::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px); background-size:48px 48px; pointer-events:none; }
        .mp-hero-inner { max-width:1200px; margin:0 auto; position:relative; z-index:1; }
        .mp-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--orange); margin-bottom:10px; }
        .mp-title { font-family:var(--font-display); font-size:clamp(26px,4vw,50px); font-weight:800; color:#fff; line-height:1.1; letter-spacing:-.025em; margin-bottom:12px; }
        .mp-subtitle { font-size:15px; color:rgba(255,255,255,.5); }
        .mp-body { max-width:1200px; margin:0 auto; padding:64px 80px; }
        .mp-section-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--orange); margin-bottom:8px; }
        .mp-section-title { font-family:var(--font-display); font-size:clamp(18px,2.5vw,26px); font-weight:800; color:var(--navy); margin-bottom:8px; }
        .mp-section-desc { font-size:14px; color:#666; line-height:1.7; margin-bottom:24px; max-width:600px; }
        .mp-course-table { width:100%; border-collapse:collapse; margin-bottom:40px; }
        .mp-course-table th { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#999; text-align:left; padding:10px 12px; border-bottom:2px solid #e8e8e8; background:#f8f6f2; }
        .mp-course-table td { font-size:13px; color:#444; padding:10px 12px; border-bottom:1px solid #f0f0f0; }
        .mp-course-table tr:last-child td { border-bottom:none; }
        .mp-course-code { font-family:monospace; font-size:11px; color:#888; }
        .mp-conc-tabs { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:20px; }
        .mp-conc-btn { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.06em; padding:10px 18px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .mp-conc-btn.active { background:var(--navy); color:#fff; }
        .mp-sem-tabs { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:20px; }
        .mp-sem-btn { font-family:var(--font-display); font-size:12px; font-weight:700; padding:8px 16px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .mp-sem-btn.active { background:var(--orange); color:#fff; }
        .mp-back { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--navy); background:none; border:2px solid var(--navy); padding:12px 24px; cursor:pointer; transition:background .2s,color .2s; margin-top:40px; }
        .mp-back:hover { background:var(--navy); color:#fff; }
        @media (max-width:1024px) { .mp-hero{padding:56px 40px 48px} .mp-body{padding:48px 40px} }
        @media (max-width:640px) { .mp-hero{padding:48px 20px 40px} .mp-body{padding:36px 20px} }
      `}</style>

      <section className="mp-hero">
        <div className="mp-hero-inner">
          <p className="mp-kicker">{mp.kicker}</p>
          <h1 className="mp-title">{mp.title}</h1>
          <p className="mp-subtitle">{mp.subtitle}</p>
        </div>
      </section>

      <div className="mp-body">
        {/* Mandatory general */}
        <div style={{ marginBottom: "56px" }}>
          <p className="mp-section-kicker">{mp.mandatoryKicker}</p>
          <h2 className="mp-section-title">{mp.mandatoryTitle}</h2>
          <p className="mp-section-desc">{mp.mandatoryDesc}</p>
          <table className="mp-course-table">
            <thead>
              <tr><th>{common.code}</th><th>{common.course}</th><th style={{ textAlign: "right" }}>{common.credits}</th></tr>
            </thead>
            <tbody>
              {MANDATORY_GENERAL.map((c, i) => (
                <tr key={i}>
                  <td className="mp-course-code">{c.code}</td>
                  <td>{c.name}</td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                </tr>
              ))}
              <tr style={{ background: "#f8f6f2" }}>
                <td colSpan={2} style={{ fontWeight: 700, fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "#999" }}>{common.total}</td>
                <td style={{ textAlign: "right", fontWeight: 800, color: "var(--orange)" }}>
                  {MANDATORY_GENERAL.reduce((s, c) => s + c.credits, 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Concentrations */}
        <div style={{ marginBottom: "56px" }}>
          <p className="mp-section-kicker">{mp.concentrationKicker}</p>
          <h2 className="mp-section-title">{mp.concentrationTitle}</h2>
          <p className="mp-section-desc">{mp.concentrationDesc}</p>

          <div className="mp-conc-tabs">
            {CONCENTRATIONS.map((c, i) => (
              <button key={c.id} className={`mp-conc-btn${activeConc === i ? " active" : ""}`} onClick={() => { setActiveConc(i); setActiveSem(0); }}>
                {c.abbr} — {c.name}
              </button>
            ))}
          </div>

          <div className="mp-sem-tabs">
            {CONCENTRATIONS[activeConc].semesters.map((_, i) => (
              <button key={i} className={`mp-sem-btn${activeSem === i ? " active" : ""}`} onClick={() => setActiveSem(i)}>
                {common.semester} {i + 1}
              </button>
            ))}
          </div>

          <table className="mp-course-table">
            <thead>
              <tr><th>{common.code}</th><th>{common.course}</th><th style={{ textAlign: "right" }}>{common.credits}</th></tr>
            </thead>
            <tbody>
              {CONCENTRATIONS[activeConc].semesters[activeSem].map((c, i) => (
                <tr key={i}>
                  <td className="mp-course-code">{c.code}</td>
                  <td>{c.name}</td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Electives */}
        <div>
          <p className="mp-section-kicker">{mp.electivesKicker}</p>
          <h2 className="mp-section-title">{mp.electivesTitle}</h2>
          <p className="mp-section-desc">{mp.electivesDesc}</p>
          <table className="mp-course-table">
            <thead>
              <tr><th>{common.code}</th><th>{common.course}</th><th style={{ textAlign: "right" }}>{common.credits}</th></tr>
            </thead>
            <tbody>
              {ELECTIVES.map((c, i) => (
                <tr key={i}>
                  <td className="mp-course-code">{c.code}</td>
                  <td>{c.name}</td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="mp-back" onClick={() => onNavigate("academics")}>{mp.backBtn}</button>
      </div>
    </div>
  );
}
