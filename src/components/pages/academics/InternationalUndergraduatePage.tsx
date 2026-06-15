import { useState } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

// ─── Static data (same in both languages per dept) ──────────────────────────
const SELECTION_STEPS = [
  "Online Account Registration & Form Submission",
  "ITB-AQ Test (Optional)",
  "ITB-ELQ Test (Optional)",
  "Drawing Test for Architecture, Arts & Design",
  "Announcement of Selection Results",
  "Re-registration",
];

const BATCH2_SCHEDULE = [
  { activity: "Registration Period",       date: "April 13 – May 15, 2026" },
  { activity: "ITB AQ & ELQ Simulation",   date: "TBA" },
  { activity: "ITB ELQ Exam",              date: "May 19, 2026" },
  { activity: "Drawing Test (Architecture)", date: "May 20, 2026" },
  { activity: "Drawing Test (Arts & Design)", date: "May 20, 2026" },
  { activity: "ITB AQ Exam",               date: "May 21, 2026" },
  { activity: "Announcement of Results",   date: "June 9, 2026" },
  { activity: "Re-registration",           date: "June 10–19, 2026" },
];

const TUITION_TABLE = [
  { program: "Geodesy & Geomatics Engineering", concentration: "Geoinformatics", ukt: "Rp30.000.000,-", ipi: "Rp50.000.000,-" },
];

const ADMISSION_REQS = [
  { key: "EDUCATION",         value: "High school graduate (max. 3 years before application)" },
  { key: "AGE LIMIT",         value: "Maximum 22 years at time of registration" },
  { key: "ENGLISH PROFICIENCY", value: "IELTS 5.5 or TOEFL iBT 61 (minimum)" },
  { key: "SELECTION TEST",    value: "Pass ITB Academic Qualification Exam (English & Science)" },
  { key: "INTERVIEW",         value: "Conducted in English" },
  { key: "INTERNATIONAL APPLICANTS", value: "Additional document verification by ITB International Office" },
];

const PARTNER_UNIVERSITIES = [
  {
    country: "Germany",
    flag: "🇩🇪",
    abbr: "TUM",
    name: "Technische Universität München",
    field: "Geodesy & Geoinformation",
    tuition: "€350",
    ranking: "QS #22 (Engineering #19)",
    courses: ["Satellite Altimetry & Physical Oceanography", "Integrated Land & Water Management", "Hydrogeodesy: Monitoring Surface Waters from Space", "Advanced GIS for Environmental Engineering", "Entrepreneurship"],
    culture: ["English widely spoken; basic German helpful for daily life", "Munich is highly international — English works in most urban areas", "Punctuality (Pünktlichkeit) is an important cultural value", "Easy weekend trips to Austria, Switzerland & Northern Italy"],
    cost: "€950–1,000 / month",
    food: "Canteen ~€4–5; halal Döner widely available; Asian markets accessible",
    semester: "Semester 7 or 8",
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    abbr: "TUHH",
    name: "Technische Universität Hamburg",
    field: "Geo-Hydroinformatics",
    tuition: "€350",
    ranking: "Dynamic young tech university focused on climate research",
    courses: ["Current Trends in Environmental Engineering", "Introduction to Climate-Based Engineering", "Geospatial Information Systems in Water Management", "Advanced Topics in HR Management"],
    culture: ["Germans may seem reserved but are polite when approached respectfully", "Punctuality is important in social settings", "Halal restaurants widely available; Turkish/Arab grocery stores"],
    cost: "€950–1,000 / month",
    food: "Groceries €10–30; Halal restaurants €4–10; Canteen €2–5",
    semester: "Semester 7 or 8",
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    abbr: "HCU",
    name: "HafenCity University Hamburg",
    field: "Geodesy & Geoinformatics",
    tuition: "€350",
    ranking: "Specialized state university — architecture, civil engineering & urban development",
    courses: ["Core Geodesy & Geoinformatics courses", "Urban Development & Infrastructure", "BIM & Digital Construction", "Spatial Analysis"],
    culture: ["Hamburg is an international port city with rich cultural life", "ESN connects students across universities", "Regular international events build global networks"],
    cost: "€950–1,000 / month",
    food: "Similar to TUHH; canteen on campus",
    semester: "Semester 7 or 8",
  },
  {
    country: "Malaysia",
    flag: "🇲🇾",
    abbr: "UTM",
    name: "Universiti Teknologi Malaysia",
    field: "Geoinformation",
    tuition: "RM 5,500",
    ranking: "QS #153 globally, #25 in Asia (2026)",
    courses: ["Industrial Survey", "Terrestrial Laser Scanning (TLS)", "Tidal Processing & Analysis", "Digital Photogrammetry", "Satellite Positioning II"],
    culture: ["Malay is similar to Indonesian — communication is smooth", "Lecturers & classmates show strong interest in Indonesian students", "Pre-university system means many local students are older"],
    cost: "Rp 5,000,000–10,000,000 / month",
    food: "Canteen RM 4.5 (~Rp 18,000); Restaurants RM 8–15",
    semester: "Semester 7 or 8",
  },
];

// IUP semester curriculum (English medium)
const IUP_SEMESTERS = [
  [
    { code: "MA1101", name: "Mathematics I", credits: 4 },
    { code: "FI1101", name: "Basic Physics IA", credits: 4 },
    { code: "KI1101", name: "Basic Chemistry IA", credits: 2 },
    { code: "KU1001", name: "Introduction to Engineering & Design I", credits: 2 },
    { code: "KU1011", name: "Academic Writing", credits: 2 },
    { code: "KU1163", name: "Religious Education", credits: 2 },
    { code: "KU1102", name: "Indonesian Language", credits: 2 },
  ],
  [
    { code: "MA1202", name: "Mathematics II", credits: 4 },
    { code: "FI1202", name: "Basic Physics IIA", credits: 4 },
    { code: "KU1002", name: "Introduction to Engineering & Design II", credits: 2 },
    { code: "KU1010", name: "Computation", credits: 2 },
    { code: "KU1271", name: "Sports", credits: 2 },
    { code: "KU1201", name: "English Language", credits: 2 },
  ],
  [
    { code: "GD3001", name: "Geodetic Mathematics", credits: 3 },
    { code: "GD3002", name: "Surveying & Mapping", credits: 3 },
    { code: "GD3003", name: "Physical Geodesy I", credits: 3 },
    { code: "GD3004", name: "Land Measurement", credits: 3 },
    { code: "GD3005", name: "Cartography", credits: 3 },
    { code: "GD3006", name: "Geodetic Reference System", credits: 3 },
  ],
  [
    { code: "GD4001", name: "Physical Geodesy II", credits: 3 },
    { code: "GD4002", name: "Photogrammetry", credits: 3 },
    { code: "GD4003", name: "Remote Sensing", credits: 3 },
    { code: "GD4004", name: "Geographic Information Systems", credits: 3 },
    { code: "GD4005", name: "GNSS Technology", credits: 3 },
    { code: "GD4006", name: "Research Methodology", credits: 2 },
  ],
  [
    { code: "GD5001", name: "Cadastral Systems", credits: 3 },
    { code: "GD5002", name: "Hydrography", credits: 3 },
    { code: "GD5003", name: "Inertial Survey", credits: 2 },
    { code: "GD5004", name: "Field Camp (Kemah Kerja)", credits: 3 },
    { code: "GD5005", name: "Geospatial Expedition", credits: 1 },
  ],
  [
    { code: "GD6001", name: "Earth Crust Deformation", credits: 3 },
    { code: "GD6002", name: "Land Administration", credits: 3 },
    { code: "GD6003", name: "Digital Image Processing", credits: 3 },
    { code: "GD6004", name: "Industrial Attachment", credits: 3 },
  ],
  [
    { code: "GD7001", name: "International Exchange / Elective I", credits: 3 },
    { code: "GD7002", name: "International Exchange / Elective II", credits: 3 },
    { code: "GD7003", name: "International Exchange / Elective III", credits: 3 },
    { code: "GD7004", name: "International Exchange / Elective IV", credits: 3 },
    { code: "GD7005", name: "Seminar", credits: 1 },
  ],
  [
    { code: "GD8001", name: "Capstone Design Project", credits: 6 },
    { code: "GD8002", name: "Elective V", credits: 3 },
  ],
];

// ── Component ────────────────────────────────────────────────────────────────
export function InternationalUndergraduatePage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("overview");
  const [activePartner, setActivePartner] = useState(0);
  const [activeSem, setActiveSem] = useState(0);

  const iup = t("academics.iup") as unknown as Record<string, unknown>;
  const subNav = iup.subNav as Record<string, string>;
  const ov     = iup.overview as Record<string, unknown>;
  const tl     = iup.timeline as Record<string, string>;
  const tu     = iup.tuition  as Record<string, unknown>;
  const ad     = iup.admission as Record<string, unknown>;
  const pt     = iup.partners as Record<string, string>;
  const lm     = iup.learning as Record<string, unknown>;
  const cu     = iup.curriculum as Record<string, unknown>;
  const common = t("common") as unknown as Record<string, string>;

  const ovHighlights = (ov.highlights as Array<{ title: string; desc: string }>) || [];
  const ovStats      = (ov.stats as Array<{ label: string; value: string }>) || [];
  const methods      = (lm.methods as Array<{ title: string; desc: string }>) || [];
  const fieldCourses = (lm.fieldCourses as Array<{ title: string; items: string[] }>) || [];
  const tuHeaders    = (tu.headers as string[]) || [];
  const cuCredits    = (cu.credits as Array<{ label: string; value: string }>) || [];

  const SUB_SECTIONS = [
    { id: "overview",   label: subNav.overview },
    { id: "timeline",   label: subNav.timeline },
    { id: "tuition",    label: subNav.tuition },
    { id: "admission",  label: subNav.admission },
    { id: "partners",   label: subNav.partners },
    { id: "learning",   label: subNav.learning },
    { id: "curriculum", label: subNav.curriculum },
  ];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("academics.overview.title") as string, page: "academics" },
          { label: iup.title as string, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .iup-hero { background:var(--navy); padding:72px 80px 56px; position:relative; overflow:hidden; }
        .iup-hero::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px); background-size:48px 48px; pointer-events:none; }
        .iup-hero-inner { max-width:1200px; margin:0 auto; position:relative; z-index:1; }
        .iup-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--orange); margin-bottom:10px; }
        .iup-title { font-family:var(--font-display); font-size:clamp(26px,4vw,50px); font-weight:800; color:#fff; line-height:1.1; letter-spacing:-.025em; margin-bottom:12px; }
        .iup-subtitle { font-size:15px; color:rgba(255,255,255,.5); }
        .iup-subnav { display:flex; background:#0d1a35; border-bottom:1px solid rgba(255,255,255,.07); overflow-x:auto; scrollbar-width:none; }
        .iup-subnav::-webkit-scrollbar { display:none; }
        .iup-subnav-btn { flex-shrink:0; font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; background:none; border:none; border-bottom:3px solid transparent; padding:16px 24px 13px; color:rgba(255,255,255,.4); cursor:pointer; transition:color .2s,border-color .2s; white-space:nowrap; }
        .iup-subnav-btn:hover { color:rgba(255,255,255,.75); }
        .iup-subnav-btn.active { color:#fff; border-bottom-color:var(--orange); }
        .iup-body { max-width:1200px; margin:0 auto; padding:60px 80px; }
        .iup-sec-kicker { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--orange); margin-bottom:8px; }
        .iup-sec-title { font-family:var(--font-display); font-size:clamp(20px,2.5vw,32px); font-weight:800; color:var(--navy); line-height:1.15; margin-bottom:16px; }
        .iup-batch-badge { display:inline-flex; align-items:center; gap:8px; background:var(--orange); color:#fff; font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; padding:8px 16px; margin-bottom:12px; }
        .iup-batch-date { font-size:13px; color:#888; margin-bottom:28px; }
        .iup-ov-grid { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:start; }
        .iup-highlights { display:flex; flex-direction:column; gap:14px; margin-bottom:28px; }
        .iup-highlight { display:flex; gap:12px; align-items:flex-start; padding:14px; background:#f8f6f2; border-left:3px solid var(--orange); }
        .iup-highlight-title { font-family:var(--font-display); font-size:13px; font-weight:700; color:var(--navy); margin-bottom:3px; }
        .iup-highlight-desc { font-size:13px; color:#666; line-height:1.6; }
        .iup-stats-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
        .iup-stat { background:#f5f4f1; padding:16px; border-left:3px solid var(--orange); }
        .iup-stat-val { font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--navy); }
        .iup-stat-lbl { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:#999; margin-top:3px; }
        .iup-body-text { font-size:15px; line-height:1.85; color:#555; margin-bottom:16px; }
        .iup-apply-btn { display:inline-block; font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; background:var(--orange); color:#fff; border:none; padding:13px 28px; cursor:pointer; transition:background .2s; }
        .iup-apply-btn:hover { background:#e04500; }
        .iup-step-list { display:flex; flex-direction:column; gap:12px; margin-bottom:28px; }
        .iup-step { display:flex; gap:14px; align-items:flex-start; }
        .iup-step-num { width:28px; height:28px; border-radius:50%; background:var(--navy); color:#fff; font-family:var(--font-display); font-size:12px; font-weight:700; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .iup-step-text { font-size:14px; color:#444; line-height:1.5; padding-top:4px; }
        .iup-table { width:100%; border-collapse:collapse; }
        .iup-table th { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#999; text-align:left; padding:10px 12px; border-bottom:2px solid #e8e8e8; background:#f8f6f2; }
        .iup-table td { font-size:13px; color:#444; padding:10px 12px; border-bottom:1px solid #f0f0f0; }
        .iup-table tr:last-child td { border-bottom:none; }
        .iup-partner-tabs { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:28px; }
        .iup-partner-tab { font-family:var(--font-display); font-size:13px; font-weight:700; padding:10px 20px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .iup-partner-tab.active { background:var(--navy); color:#fff; }
        .iup-partner-panel { display:grid; grid-template-columns:1fr 1fr; gap:48px; }
        .iup-partner-left { }
        .iup-partner-flag-row { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
        .iup-partner-flag { font-size:32px; }
        .iup-partner-abbr { font-family:var(--font-display); font-size:16px; font-weight:800; color:var(--navy); }
        .iup-partner-country { font-family:var(--font-display); font-size:11px; font-weight:600; letter-spacing:.1em; text-transform:uppercase; color:#999; }
        .iup-partner-name { font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--navy); line-height:1.2; margin-bottom:4px; }
        .iup-partner-field { font-size:14px; color:#888; font-style:italic; margin-bottom:12px; }
        .iup-partner-ranking { font-size:13px; color:#555; line-height:1.6; margin-bottom:20px; }
        .iup-partner-tuition { display:inline-block; background:var(--orange); color:#fff; font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.08em; padding:6px 14px; margin-bottom:20px; }
        .iup-partner-subsection-kicker { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:var(--orange); margin-bottom:10px; margin-top:20px; }
        .iup-partner-list { display:flex; flex-direction:column; gap:6px; padding:0; margin:0; }
        .iup-partner-list li { font-size:13px; color:#444; line-height:1.5; display:flex; gap:8px; align-items:flex-start; list-style:none; }
        .iup-partner-list li::before { content:"•"; color:var(--orange); flex-shrink:0; }
        .iup-partner-cost-box { background:#f5f4f1; padding:16px; border-left:3px solid var(--orange); margin-top:16px; }
        .iup-partner-cost-lbl { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:#999; margin-bottom:4px; }
        .iup-partner-cost-val { font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--navy); }
        .iup-partner-cost-detail { font-size:12px; color:#888; margin-top:4px; line-height:1.5; }
        .iup-methods-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:16px; margin-bottom:40px; }
        .iup-method { background:#f8f6f2; padding:20px; border-top:3px solid var(--orange); }
        .iup-method-num { font-family:var(--font-display); font-size:11px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--orange); margin-bottom:8px; }
        .iup-method-title { font-family:var(--font-display); font-size:15px; font-weight:700; color:var(--navy); margin-bottom:8px; }
        .iup-method-desc { font-size:13px; color:#666; line-height:1.65; }
        .iup-field-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
        .iup-field-card { background:var(--navy); padding:20px; }
        .iup-field-title { font-family:var(--font-display); font-size:13px; font-weight:700; color:var(--orange); margin-bottom:12px; }
        .iup-field-list { display:flex; flex-direction:column; gap:6px; }
        .iup-field-item { font-size:12px; color:rgba(255,255,255,.65); line-height:1.5; display:flex; gap:6px; }
        .iup-field-item::before { content:"→"; color:var(--orange); flex-shrink:0; }
        .iup-cu-credits { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-bottom:32px; }
        .iup-cu-credit { background:var(--navy); padding:16px; text-align:center; }
        .iup-cu-credit-val { font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--orange); }
        .iup-cu-credit-lbl { font-size:11px; color:rgba(255,255,255,.5); margin-top:4px; }
        .iup-sem-nav { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:20px; }
        .iup-sem-btn { font-family:var(--font-display); font-size:12px; font-weight:700; padding:8px 14px; background:#f0f0f0; border:none; cursor:pointer; transition:background .2s,color .2s; color:#666; }
        .iup-sem-btn.active { background:var(--navy); color:#fff; }
        .iup-tpb { background:var(--orange); color:#fff; font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.1em; padding:2px 7px; margin-left:8px; vertical-align:middle; }
        .iup-back { font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--navy); background:none; border:2px solid var(--navy); padding:12px 24px; cursor:pointer; transition:background .2s,color .2s; margin-top:40px; }
        .iup-back:hover { background:var(--navy); color:#fff; }
        @media (max-width:1024px) {
          .iup-hero{padding:56px 40px 48px} .iup-body{padding:48px 40px}
          .iup-ov-grid{grid-template-columns:1fr;gap:36px} .iup-partner-panel{grid-template-columns:1fr;gap:32px}
          .iup-methods-grid{grid-template-columns:1fr} .iup-field-grid{grid-template-columns:1fr} .iup-cu-credits{grid-template-columns:repeat(2,1fr)}
        }
        @media (max-width:640px) {
          .iup-hero{padding:48px 20px 40px} .iup-body{padding:36px 20px}
          .iup-cu-credits{grid-template-columns:repeat(2,1fr)} .iup-subnav-btn{padding:14px 16px 11px;font-size:11px}
        }
      `}</style>

      {/* Hero */}
      <section className="iup-hero">
        <div className="iup-hero-inner">
          <p className="iup-kicker">{iup.kicker as string}</p>
          <h1 className="iup-title">{iup.title as string}</h1>
          <p className="iup-subtitle">{iup.subtitle as string}</p>
        </div>
      </section>

      {/* Sub-nav */}
      <div className="iup-subnav">
        {SUB_SECTIONS.map(s => (
          <button key={s.id} className={`iup-subnav-btn${activeSection === s.id ? " active" : ""}`} onClick={() => setActiveSection(s.id)}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="iup-body">

        {/* ── OVERVIEW ── */}
        {activeSection === "overview" && (
          <div>
            <div className="iup-ov-grid">
              <div>
                <p className="iup-sec-kicker">{ov.kicker as string}</p>
                <h2 className="iup-sec-title">{ov.title as string}</h2>
                <div className="iup-batch-badge">{ov.batchLabel as string}</div>
                <p className="iup-batch-date">{ov.batchDate as string}</p>
                <p className="iup-body-text">{ov.body1 as string}</p>
                <p className="iup-body-text">{ov.body2 as string}</p>
                <div className="iup-highlights">
                  {ovHighlights.map((h, i) => (
                    <div key={i} className="iup-highlight">
                      <div>
                        <div className="iup-highlight-title">{h.title}</div>
                        <div className="iup-highlight-desc">{h.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="iup-apply-btn" onClick={() => window.open("https://admission.itb.ac.id", "_blank")}>
                  {ov.applyBtn as string}
                </button>
              </div>
              <div>
                <div className="iup-stats-grid">
                  {ovStats.map((s, i) => (
                    <div key={i} className="iup-stat">
                      <div className="iup-stat-val">{s.value}</div>
                      <div className="iup-stat-lbl">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TIMELINE ── */}
        {activeSection === "timeline" && (
          <div>
            <p className="iup-sec-kicker">{tl.kicker}</p>
            <h2 className="iup-sec-title">{tl.title}</h2>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#888", margin: "28px 0 16px" }}>{tl.selectionKicker}</h3>
            <div className="iup-step-list">
              {SELECTION_STEPS.map((step, i) => (
                <div key={i} className="iup-step">
                  <div className="iup-step-num">{i + 1}</div>
                  <div className="iup-step-text">{step}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#888", margin: "36px 0 16px" }}>{tl.batchKicker}</h3>
            <table className="iup-table">
              <thead><tr><th>{tl.batchLabel}</th><th>{tl.activityHeader}</th><th>{tl.dateHeader}</th></tr></thead>
              <tbody>
                {BATCH2_SCHEDULE.map((row, i) => (
                  <tr key={i}>
                    {i === 0 && <td rowSpan={BATCH2_SCHEDULE.length} style={{ fontWeight: 700, color: "var(--orange)", fontFamily: "var(--font-display)", fontSize: "20px", verticalAlign: "top", paddingTop: "14px" }}>2</td>}
                    <td>{row.activity}</td>
                    <td style={{ fontWeight: 600, color: "var(--navy)" }}>{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: "12px", color: "#999", marginTop: "12px", fontStyle: "italic" }}>{tl.note}</p>
          </div>
        )}

        {/* ── TUITION ── */}
        {activeSection === "tuition" && (
          <div>
            <p className="iup-sec-kicker">{tu.kicker as string}</p>
            <h2 className="iup-sec-title">{tu.title as string}</h2>
            <table className="iup-table" style={{ marginTop: "24px" }}>
              <thead>
                <tr>{tuHeaders.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {TUITION_TABLE.map((row, i) => (
                  <tr key={i}>
                    <td>{row.program}</td>
                    <td>{row.concentration}</td>
                    <td style={{ fontWeight: 700, color: "var(--navy)" }}>{row.ukt}</td>
                    <td style={{ fontWeight: 700, color: "var(--orange)" }}>{row.ipi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: "12px", color: "#999", marginTop: "12px", fontStyle: "italic" }}>{tu.note as string}</p>
          </div>
        )}

        {/* ── ADMISSION ── */}
        {activeSection === "admission" && (
          <div>
            <p className="iup-sec-kicker">{ad.kicker as string}</p>
            <h2 className="iup-sec-title">{ad.title as string}</h2>
            <p className="iup-body-text" style={{ maxWidth: "600px" }}>{ad.body as string}</p>

            <div style={{ marginTop: "28px", marginBottom: "40px" }}>
              {ADMISSION_REQS.map((req, i) => (
                <div key={i} style={{ display: "flex", gap: "20px", padding: "14px 0", borderBottom: "1px solid #f0f0f0" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--orange)", minWidth: "160px", flexShrink: 0, paddingTop: "1px" }}>{req.key}</div>
                  <div style={{ fontSize: "14px", color: "#444", lineHeight: 1.6 }}>{req.value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--navy)", padding: "32px", marginBottom: "20px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "8px" }}>{ad.ctaKicker as string}</p>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 800, color: "#fff", marginBottom: "10px" }}>{ad.ctaTitle as string}</h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,.55)", lineHeight: 1.7, marginBottom: "20px" }}>{ad.ctaBody as string}</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" style={{ display: "inline-block", fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", background: "var(--orange)", color: "#fff", padding: "12px 24px", textDecoration: "none" }}>{ad.ctaBtn as string}</a>
                <a href="#" style={{ display: "inline-block", fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", border: "1px solid rgba(255,255,255,.3)", color: "rgba(255,255,255,.7)", padding: "12px 24px", textDecoration: "none" }}>{ad.downloadHandbook as string}</a>
              </div>
            </div>
          </div>
        )}

        {/* ── PARTNERS ── */}
        {activeSection === "partners" && (
          <div>
            <p className="iup-sec-kicker">{pt.kicker}</p>
            <h2 className="iup-sec-title">{pt.title}</h2>
            <p className="iup-body-text" style={{ maxWidth: "700px", marginBottom: "32px" }}>{pt.body}</p>

            <div className="iup-partner-tabs">
              {PARTNER_UNIVERSITIES.map((p, i) => (
                <button key={i} className={`iup-partner-tab${activePartner === i ? " active" : ""}`} onClick={() => setActivePartner(i)}>
                  {p.flag} {p.abbr}
                </button>
              ))}
            </div>

            {PARTNER_UNIVERSITIES[activePartner] && (() => {
              const p = PARTNER_UNIVERSITIES[activePartner];
              return (
                <div className="iup-partner-panel">
                  <div className="iup-partner-left">
                    <div className="iup-partner-flag-row">
                      <span className="iup-partner-flag">{p.flag}</span>
                      <div>
                        <div className="iup-partner-abbr">{p.abbr}</div>
                        <div className="iup-partner-country">{p.country} — {p.field}</div>
                      </div>
                    </div>
                    <h3 className="iup-partner-name">{p.name}</h3>
                    <p className="iup-partner-field">{p.field}</p>
                    <p className="iup-partner-ranking">{p.ranking}</p>
                    <div className="iup-partner-tuition">{pt.tuitionLabel} {p.tuition}</div>

                    <div className="iup-partner-cost-box">
                      <div className="iup-partner-cost-lbl">{pt.costKicker}</div>
                      <div className="iup-partner-cost-val">{p.cost}</div>
                      <div className="iup-partner-cost-detail">{p.food}</div>
                    </div>

                    <p style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--orange)", margin: "16px 0 6px" }}>{pt.exchangeTiming}</p>
                    <p style={{ fontSize: "14px", color: "#555" }}>{p.semester}</p>
                  </div>

                  <div>
                    <p className="iup-partner-subsection-kicker">{pt.sampleCourses}</p>
                    <ul className="iup-partner-list">{p.courses.map((c, i) => <li key={i}>{c}</li>)}</ul>

                    <p className="iup-partner-subsection-kicker">{pt.lifeKicker}</p>
                    <ul className="iup-partner-list">{p.culture.map((c, i) => <li key={i}>{c}</li>)}</ul>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── LEARNING ── */}
        {activeSection === "learning" && (
          <div>
            <p className="iup-sec-kicker">{lm.kicker as string}</p>
            <h2 className="iup-sec-title">{lm.title as string}</h2>
            <p className="iup-body-text" style={{ maxWidth: "640px", marginBottom: "32px" }}>{lm.body as string}</p>

            <div className="iup-methods-grid">
              {methods.map((m, i) => (
                <div key={i} className="iup-method">
                  <div className="iup-method-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="iup-method-title">{m.title}</div>
                  <div className="iup-method-desc">{m.desc}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#666", marginBottom: "20px" }}>{lm.fieldCoursesKicker as string}</h3>
            <div className="iup-field-grid">
              {fieldCourses.map((fc, i) => (
                <div key={i} className="iup-field-card">
                  <div className="iup-field-title">{fc.title}</div>
                  <div className="iup-field-list">
                    {fc.items.map((item, j) => (
                      <div key={j} className="iup-field-item">{item}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CURRICULUM ── */}
        {activeSection === "curriculum" && (
          <div>
            <p className="iup-sec-kicker">{cu.kicker as string}</p>
            <h2 className="iup-sec-title">{cu.title as string}</h2>
            <p className="iup-body-text" style={{ maxWidth: "600px", marginBottom: "28px" }}>{cu.body as string}</p>

            <div className="iup-cu-credits">
              {cuCredits.map((cr, i) => (
                <div key={i} className="iup-cu-credit">
                  <div className="iup-cu-credit-val">{cr.value}</div>
                  <div className="iup-cu-credit-lbl">{cr.label}</div>
                </div>
              ))}
            </div>

            <div className="iup-sem-nav">
              {IUP_SEMESTERS.map((_, i) => (
                <button key={i} className={`iup-sem-btn${activeSem === i ? " active" : ""}`} onClick={() => setActiveSem(i)}>
                  {common.semester} {i + 1}
                  {i < 2 && <span className="iup-tpb">{cu.tpbBadge as string}</span>}
                </button>
              ))}
            </div>

            <table className="iup-table">
              <thead>
                <tr><th>{common.code}</th><th>{common.course}</th><th style={{ textAlign: "right" }}>{common.credits}</th></tr>
              </thead>
              <tbody>
                {IUP_SEMESTERS[activeSem].map((c, i) => (
                  <tr key={i}>
                    <td style={{ fontFamily: "monospace", fontSize: "11px", color: "#888" }}>{c.code}</td>
                    <td>{c.name}</td>
                    <td style={{ textAlign: "right", fontWeight: 600, color: "var(--navy)" }}>{c.credits}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f8f6f2" }}>
                  <td colSpan={2} style={{ fontWeight: 700, fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "#999" }}>{common.total}</td>
                  <td style={{ textAlign: "right", fontWeight: 800, color: "var(--orange)" }}>
                    {IUP_SEMESTERS[activeSem].reduce((s, c) => s + c.credits, 0)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <button className="iup-back" onClick={() => onNavigate("academics")}>{iup.backBtn as string}</button>
      </div>
    </div>
  );
}
