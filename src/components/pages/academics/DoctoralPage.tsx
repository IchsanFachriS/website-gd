import { useState } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

const MANDATORY_COURSES = [
  { code: "GD7001", name: "Metodologi Penelitian Doktoral", credits: 3 },
  { code: "GD7002", name: "Seminar Proposal Disertasi", credits: 2 },
  { code: "GD7003", name: "Topik Mutakhir dalam Geodesi & Geomatika", credits: 3 },
  { code: "GD7004", name: "Penelitian & Disertasi I", credits: 6 },
  { code: "GD8001", name: "Penelitian & Disertasi II", credits: 6 },
  { code: "GD8002", name: "Seminar Hasil Penelitian", credits: 2 },
  { code: "GD8003", name: "Ujian Kelayakan (Qualifying Exam)", credits: 3 },
  { code: "GD9001", name: "Penelitian & Disertasi III", credits: 6 },
  { code: "GD9002", name: "Sidang Terbuka Doktor", credits: 6 },
  { code: "GD9003", name: "Publikasi Internasional Bereputasi", credits: 3 },
  { code: "GD9004", name: "Kontribusi Pengetahuan Orisinal", credits: 4 },
];

const ELECTIVE_COURSES = [
  { code: "GD7101", name: "Topik Khusus Geodesi Lanjutan I", credits: 3 },
  { code: "GD7102", name: "Topik Khusus Geomatika Lanjutan I", credits: 3 },
  { code: "GD7103", name: "Kolaborasi Riset Internasional", credits: 3 },
  { code: "GD7104", name: "Seminar Internasional (Presentasi)", credits: 2 },
  { code: "GD7105", name: "Topik Khusus Geodesi Lanjutan II", credits: 3 },
  { code: "GD7106", name: "Topik Khusus Geomatika Lanjutan II", credits: 3 },
];

export function DoctoralPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [view, setView] = useState<"mandatory" | "elective">("mandatory");

  const dp = t("academics.doctoral") as unknown as Record<string, string>;
  const common = t("common") as unknown as Record<string, string>;

  const courses = view === "mandatory" ? MANDATORY_COURSES : ELECTIVE_COURSES;

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("academics.overview.title") as string, page: "academics" },
          { label: dp.title, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .dcp-hero { background:var(--navy); padding:72px 80px 56px; position:relative; overflow:hidden; }
        .dcp-hero::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px); background-size:48px 48px; pointer-events:none; }
        .dcp-hero-inner { max-width:1200px; margin:0 auto; position:relative; z-index:1; }
        .dcp-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--orange); margin-bottom:10px; }
        .dcp-title { font-family:var(--font-display); font-size:clamp(26px,4vw,50px); font-weight:800; color:#fff; line-height:1.1; letter-spacing:-.025em; margin-bottom:12px; }
        .dcp-subtitle { font-size:15px; color:rgba(255,255,255,.5); }
        .dcp-body { max-width:1200px; margin:0 auto; padding:64px 80px; }
        .dcp-view-toggle { display:flex; gap:4px; margin-bottom:28px; }
        .dcp-toggle-btn { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; padding:11px 22px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .dcp-toggle-btn.active { background:var(--navy); color:#fff; }
        .dcp-section-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--orange); margin-bottom:8px; }
        .dcp-section-title { font-family:var(--font-display); font-size:clamp(18px,2.5vw,26px); font-weight:800; color:var(--navy); margin-bottom:8px; }
        .dcp-section-desc { font-size:14px; color:#666; line-height:1.7; margin-bottom:24px; max-width:600px; }
        .dcp-course-table { width:100%; border-collapse:collapse; }
        .dcp-course-table th { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#999; text-align:left; padding:10px 12px; border-bottom:2px solid #e8e8e8; background:#f8f6f2; }
        .dcp-course-table td { font-size:13px; color:#444; padding:10px 12px; border-bottom:1px solid #f0f0f0; }
        .dcp-course-table tr:last-child td { border-bottom:none; }
        .dcp-course-code { font-family:monospace; font-size:11px; color:#888; }
        .dcp-back { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--navy); background:none; border:2px solid var(--navy); padding:12px 24px; cursor:pointer; transition:background .2s,color .2s; margin-top:40px; }
        .dcp-back:hover { background:var(--navy); color:#fff; }
        @media (max-width:1024px) { .dcp-hero{padding:56px 40px 48px} .dcp-body{padding:48px 40px} }
        @media (max-width:640px) { .dcp-hero{padding:48px 20px 40px} .dcp-body{padding:36px 20px} }
      `}</style>

      <section className="dcp-hero">
        <div className="dcp-hero-inner">
          <p className="dcp-kicker">{dp.kicker}</p>
          <h1 className="dcp-title">{dp.title}</h1>
          <p className="dcp-subtitle">{dp.subtitle}</p>
        </div>
      </section>

      <div className="dcp-body">
        <div className="dcp-view-toggle">
          <button className={`dcp-toggle-btn${view === "mandatory" ? " active" : ""}`} onClick={() => setView("mandatory")}>
            {dp.mandatoryTitle}
          </button>
          <button className={`dcp-toggle-btn${view === "elective" ? " active" : ""}`} onClick={() => setView("elective")}>
            {dp.electivesTitle}
          </button>
        </div>

        {view === "mandatory" ? (
          <>
            <p className="dcp-section-kicker">{dp.mandatoryKicker}</p>
            <h2 className="dcp-section-title">{dp.mandatoryTitle}</h2>
            <p className="dcp-section-desc">{dp.mandatoryDesc}</p>
          </>
        ) : (
          <>
            <p className="dcp-section-kicker">{dp.electivesKicker}</p>
            <h2 className="dcp-section-title">{dp.electivesTitle}</h2>
            <p className="dcp-section-desc">{dp.electivesDesc}</p>
          </>
        )}

        <table className="dcp-course-table">
          <thead>
            <tr>
              <th>{common.code}</th>
              <th>{common.course}</th>
              <th style={{ textAlign: "right" }}>{common.credits}</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr key={i}>
                <td className="dcp-course-code">{c.code}</td>
                <td>{c.name}</td>
                <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
              </tr>
            ))}
            <tr style={{ background: "#f8f6f2" }}>
              <td colSpan={2} style={{ fontWeight: 700, fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "#999" }}>{common.total}</td>
              <td style={{ textAlign: "right", fontWeight: 800, color: "var(--orange)" }}>
                {courses.reduce((s, c) => s + c.credits, 0)}
              </td>
            </tr>
          </tbody>
        </table>

        <button className="dcp-back" onClick={() => onNavigate("academics")}>{dp.backBtn}</button>
      </div>
    </div>
  );
}
