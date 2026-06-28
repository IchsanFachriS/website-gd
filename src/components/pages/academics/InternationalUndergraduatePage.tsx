import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { imgUrl } from "../../../utils/basePath";
import { useLanguage } from "../../../i18n";

// ── Curriculum data types ──────────────────────────────────────
interface Course { name: string; }
interface Semester { sem: number; courses: Course[]; }

// ── Partner universities — visual-only data (logo/accent); text from translations ──
const PARTNERS_VISUAL = [
  { abbr: "TUM",  logo: "img/partner/tum-germany.svg",   accent: "var(--navy)" },
  { abbr: "TUHH", logo: "img/partner/tuhh-germany.png",  accent: "var(--blue)" },
  { abbr: "HCU",  logo: "img/partner/hcu-germany.svg",   accent: "#0e7490" },
  { abbr: "UTM",  logo: "img/partner/utm-malaysia.png",  accent: "#4a7c59" },
];

// ── Highlights — visual-only data (color/icon); text from translations ──
const HIGHLIGHTS_VISUAL = [
  {
    color: "var(--orange)",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" /></svg>),
  },
  {
    color: "var(--blue)",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>),
  },
  {
    color: "#4a7c59",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>),
  },
  {
    color: "var(--orange)",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>),
  },
];

// ── Semester accordion ────────────────────────────────────────
function SemesterRow({ semester }: { semester: Semester }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(semester.sem === 1);
  const isTpb = semester.sem <= 1;

  return (
    <div style={{
      border: "1px solid var(--gray-200)",
      borderLeft: `3px solid ${isTpb ? "var(--navy)" : "var(--orange)"}`,
      marginBottom: "2px",
      background: "var(--white)",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", width: "100%", alignItems: "center",
          padding: "14px 16px",
          background: open ? "var(--off-white)" : "var(--white)",
          cursor: "pointer", gap: "12px", border: "none",
          transition: "background 0.2s",
        }}
      >
        <div style={{
          flexShrink: 0, width: "32px", height: "32px",
          background: isTpb ? "var(--navy)" : "var(--orange)",
          color: "var(--white)", fontFamily: "Inter, sans-serif",
          fontSize: "13px", fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {semester.sem}
        </div>
        <div style={{ flex: 1, textAlign: "left" as const, display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)", whiteSpace: "nowrap" as const }}>
            {t("academics.tableLabels.semester")} {semester.sem}
          </span>
          {isTpb && (
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.1em", background: "var(--navy)", color: "var(--white)",
              padding: "2px 6px", textTransform: "uppercase" as const, flexShrink: 0,
            }}>{t("academics.tableLabels.tpb")}</span>
          )}
        </div>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: isTpb ? "var(--navy)" : "var(--orange)", marginRight: "8px", flexShrink: 0 }}>
          {semester.courses.length} {t("academics.iup.curriculum.coursesLabel")}
        </span>
        <svg viewBox="0 0 12 8" fill="none" style={{
          width: "11px", height: "8px", color: "var(--gray-400)",
          transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0,
        }}>
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div style={{ borderTop: "1px solid var(--gray-200)" }}>
          {semester.courses.map((c, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", padding: "10px 16px 10px 60px",
              borderBottom: i < semester.courses.length - 1 ? "1px solid var(--gray-100)" : "none",
              background: i % 2 === 0 ? "var(--white)" : "var(--off-white)", gap: "10px",
            }}>
              <div style={{ flexShrink: 0, width: "6px", height: "6px", borderRadius: "50%", background: isTpb ? "var(--navy)" : "var(--orange)", opacity: 0.5 }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 500 }}>{c.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Partner Logo ──────────────────────────────────────────────
interface PartnerItem {
  abbr: string; name: string; country: string; program: string; desc: string;
  tuition: string; living: string; sample: string[]; social: string[]; cost: string;
  logo: string; accent: string;
}

function PartnerLogo({ partner }: { partner: PartnerItem }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div style={{
      width: "72px", height: "48px",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--white)", border: "1px solid var(--gray-200)",
      borderRadius: "2px", overflow: "hidden", flexShrink: 0,
    }}>
      {!imgError ? (
        <img src={imgUrl(partner.logo)} alt={`${partner.abbr} logo`}
          onError={() => setImgError(true)}
          style={{ maxWidth: "60px", maxHeight: "38px", objectFit: "contain" }} />
      ) : (
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 800, color: partner.accent, letterSpacing: "0.04em", textAlign: "center" as const, lineHeight: 1.2, padding: "4px" }}>{partner.abbr}</span>
      )}
    </div>
  );
}

// ── Partner card ──────────────────────────────────────────────
function PartnerCard({ partner }: { partner: PartnerItem }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid var(--gray-200)", borderTop: `3px solid ${partner.accent}`, background: "var(--white)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ display: "flex", width: "100%", alignItems: "flex-start", padding: "20px", background: "none", border: "none", cursor: "pointer", gap: "14px", textAlign: "left" as const }}
      >
        <PartnerLogo partner={partner} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "3px" }}>
            {partner.country} — {partner.program}
          </div>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", fontWeight: 700, color: "var(--navy)", lineHeight: 1.3, marginBottom: "6px" }}>
            {partner.name}
          </div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.65, color: "var(--gray-400)", margin: 0 }}>{partner.desc}</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column" as const, gap: "4px", alignItems: "flex-end", minWidth: "70px" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, color: "var(--gray-400)", whiteSpace: "nowrap" as const }}>
            {t("academics.iup.partners.tuitionLabel")} <span style={{ color: partner.accent }}>{partner.tuition}</span>
          </span>
          <svg viewBox="0 0 12 8" fill="none" style={{ width: "11px", height: "8px", color: "var(--gray-400)", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", marginTop: "4px" }}>
            <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="partner-detail-grid" style={{
          borderTop: "1px solid var(--gray-200)",
          padding: "20px", background: "var(--off-white)",
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px",
        }}>
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>{t("academics.iup.partners.sampleCourses")}</p>
            {partner.sample.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: partner.accent, marginTop: "6px" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>{t("academics.iup.partners.lifeKicker")}</p>
            {partner.social.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: "var(--gray-400)", marginTop: "6px" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--gray-600)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>{t("academics.iup.partners.costKicker")}</p>
            <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderLeft: `3px solid ${partner.accent}`, padding: "12px 14px", marginBottom: "10px" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 700, marginBottom: "4px" }}>{t("academics.iup.partners.estimated")} {partner.living}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--gray-600)", lineHeight: 1.5 }}>{partner.cost}</p>
            </div>
            <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderLeft: `3px solid ${partner.accent}`, padding: "12px 14px" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", marginBottom: "4px" }}>{t("academics.iup.partners.exchangeTiming")}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 600 }}>{t("academics.iup.partners.semester78")}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Admission Timeline ────────────────────────────────────────
function AdmissionTimeline() {
  const { t, tr } = useLanguage();
  const ADMISSION_STEPS = tr<{ step: string; label: string }[]>("academics.iup.timeline.steps", []);
  const BATCH2_SCHEDULE = tr<{ activity: string; date: string }[]>("academics.iup.timeline.schedule", []);
  return (
    <div className="iup-timeline-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
      {/* Left: steps */}
      <div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "24px" }}>
          {t("academics.iup.timeline.selectionKicker")}
        </p>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: "52px", top: "8px", bottom: "8px", width: "1px", background: "linear-gradient(to bottom, var(--blue) 0%, var(--gray-200) 100%)" }} />
          {ADMISSION_STEPS.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
              <div style={{ flexShrink: 0, width: "52px", fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, color: "var(--blue)", letterSpacing: "0.06em", paddingTop: "14px", paddingBottom: "14px", lineHeight: 1.2 }}>
                {item.step.split(" ")[0]}<br />{item.step.split(" ")[1]}
              </div>
              <div style={{ flexShrink: 0, width: "9px", height: "9px", borderRadius: "50%", background: "var(--white)", border: "2px solid var(--blue)", marginTop: "17px", marginLeft: "-4px", position: "relative", zIndex: 1 }} />
              <div style={{ flex: 1, paddingLeft: "14px", paddingTop: "12px", paddingBottom: "12px", borderBottom: i < ADMISSION_STEPS.length - 1 ? "1px solid var(--gray-200)" : "none" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--navy)", fontWeight: 500, lineHeight: 1.5 }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: batch schedule */}
      <div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "16px" }}>
          {t("academics.iup.timeline.batchKicker")}
        </p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--navy)", padding: "6px 14px", marginBottom: "16px" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)" }}>{t("academics.iup.timeline.batchLabel")}</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 800, color: "var(--white)" }}>2 — 2026</span>
        </div>
        <div style={{ border: "1px solid var(--gray-200)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", background: "var(--navy)", padding: "10px 14px", borderBottom: "2px solid var(--blue)" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.55)" }}>{t("academics.iup.timeline.activityHeader")}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.55)", textAlign: "right" as const }}>{t("academics.iup.timeline.dateHeader")}</span>
          </div>
          {BATCH2_SCHEDULE.map((row, i) => {
            const isLast = i === BATCH2_SCHEDULE.length - 1;
            const isSecondLast = i === BATCH2_SCHEDULE.length - 2;
            const isHighlighted = isLast || isSecondLast;
            return (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1fr auto",
                padding: "10px 14px",
                background: isHighlighted ? "rgba(253,83,8,0.04)" : i % 2 === 0 ? "var(--white)" : "var(--off-white)",
                borderBottom: i < BATCH2_SCHEDULE.length - 1 ? "1px solid var(--gray-200)" : "none",
                borderLeft: isHighlighted ? "3px solid var(--orange)" : "3px solid transparent",
                gap: "10px", alignItems: "center",
              }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: isHighlighted ? "var(--navy)" : "var(--gray-600)", fontWeight: isHighlighted ? 600 : 400, lineHeight: 1.4 }}>{row.activity}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: isHighlighted ? "var(--orange)" : "var(--navy)", whiteSpace: "nowrap" as const, textAlign: "right" as const }}>{row.date}</span>
              </div>
            );
          })}
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "var(--gray-400)", fontStyle: "italic" as const, marginTop: "10px", lineHeight: 1.6 }}>
          {t("academics.iup.timeline.note")}
        </p>
      </div>
    </div>
  );
}

// ── Partner logo strip inline component ──────────────────────
function PartnerLogoItem({ p }: { p: PartnerItem }) {
  const [logoError, setLogoError] = useState(false);
  return (
    <div style={{ background: "var(--white)", display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", gap: "10px", padding: "18px 12px" }}>
      <div style={{ width: "72px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {!logoError ? (
          <img src={imgUrl(p.logo)} alt={`${p.abbr} logo`} onError={() => setLogoError(true)} style={{ maxWidth: "72px", maxHeight: "48px", objectFit: "contain" }} />
        ) : (
          <div style={{ width: "72px", height: "48px", background: "var(--off-white)", border: "1px dashed var(--gray-200)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "2px" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 800, color: p.accent, letterSpacing: "0.04em" }}>{p.abbr}</span>
          </div>
        )}
      </div>
      <div style={{ textAlign: "center" as const }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, color: p.accent, display: "block", letterSpacing: "0.08em" }}>{p.abbr}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "var(--gray-400)", display: "block", marginTop: "2px" }}>{p.country}</span>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export function InternationalUndergraduatePage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const SUB_TABS = [
    { id: "overview",   label: t("academics.iup.subNav.overview") },
    { id: "timeline",   label: t("academics.iup.subNav.timeline") },
    { id: "tuition",    label: t("academics.iup.subNav.tuition") },
    { id: "admission",  label: t("academics.iup.subNav.admission") },
    { id: "partners",   label: t("academics.iup.subNav.partners") },
    { id: "learning",   label: t("academics.iup.subNav.learning") },
    { id: "curriculum", label: t("academics.iup.subNav.curriculum") },
  ];

  const HIGHLIGHTS = HIGHLIGHTS_VISUAL.map((v, i) => ({
    ...v,
    title: t(`academics.iup.overview.highlights.${i}.title`),
    desc: t(`academics.iup.overview.highlights.${i}.desc`),
  }));

  const rawSemesters = tr<{ sem: number; courses: string[] }[]>("academics.iup.curriculum.semesters", []);
  const SEMESTERS: Semester[] = rawSemesters.map((s) => ({ sem: s.sem, courses: s.courses.map((name) => ({ name })) }));

  const rawPartners = tr<{ abbr: string; name: string; country: string; program: string; desc: string; tuition: string; living: string; sample: string[]; social: string[]; cost: string }[]>("academics.iup.partners.list", []);
  const PARTNERS: PartnerItem[] = rawPartners.map((p, i) => ({ ...p, ...PARTNERS_VISUAL[i] }));

  const ADMISSION_REQS = tr<{ label: string; value: string }[]>("academics.iup.admission.reqs", []);
  const FIELD_COURSES = tr<{ title: string; items: string[] }[]>("academics.iup.learning.fieldCourses", []);

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`iup-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>

      {/* ── All responsive overrides via <style> ── */}
      <style>{`
        /* Two-col → single col at 900px */
        .iup-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .iup-two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }

        /* Stat strip 4-col → 2-col */
        .iup-stat-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--gray-200);
          border: 1px solid var(--gray-200);
          margin-bottom: 48px;
        }
        @media (max-width: 640px) {
          .iup-stat-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Partner logo strip 4-col → 2-col */
        .iup-partner-logo-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--gray-200);
          border: 1px solid var(--gray-200);
          margin-bottom: 28px;
        }
        @media (max-width: 640px) {
          .iup-partner-logo-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Partner detail 3-col → 1-col */
        .partner-detail-grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr 1fr !important;
          gap: 20px !important;
        }
        @media (max-width: 768px) {
          .partner-detail-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
        }

        /* Admission timeline 2-col → single col */
        .iup-timeline-grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          gap: 56px !important;
          align-items: start;
        }
        @media (max-width: 900px) {
          .iup-timeline-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }

        /* Curriculum credit strip 4-col → 2-col */
        .iup-credit-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--gray-200);
          border: 1px solid var(--gray-200);
          margin-bottom: 28px;
        }
        @media (max-width: 640px) {
          .iup-credit-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Admission req rows */
        .iup-req-row {
          display: flex;
          gap: 0;
          background: var(--white);
          border: 1px solid var(--gray-200);
          overflow: hidden;
        }
        .iup-req-label {
          flex-shrink: 0;
          background: var(--navy);
          color: var(--white);
          font-family: Inter, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 14px 14px;
          display: flex;
          align-items: center;
          min-width: 110px;
          justify-content: center;
          text-align: center;
          line-height: 1.4;
        }
        .iup-req-value {
          padding: 14px 16px;
          display: flex;
          align-items: center;
          font-family: Inter, sans-serif;
          font-size: 14px;
          color: var(--navy);
          font-weight: 500;
          line-height: 1.5;
        }
        @media (max-width: 480px) {
          .iup-req-label { min-width: 88px; font-size: 10px; padding: 10px 10px; }
          .iup-req-value { font-size: 13px; padding: 12px 12px; }
        }

        /* Batch schedule: wrap date on tiny screens */
        .iup-schedule-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 10px 14px;
          gap: 10px;
          align-items: center;
        }
        @media (max-width: 420px) {
          .iup-schedule-row { grid-template-columns: 1fr; gap: 3px; }
          .iup-schedule-date { text-align: left !important; font-size: 11px !important; }
        }

        /* Sub-nav scroll */
        .iup-subnav-inner {
          display: flex;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .iup-subnav-inner::-webkit-scrollbar { display: none; }
        .iup-subnav-btn {
          flex-shrink: 0;
          font-family: Inter, sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 16px 20px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .iup-subnav-btn { padding: 13px 12px; font-size: 11px; letter-spacing: 0.04em; }
        }
        @media (max-width: 480px) {
          .iup-subnav-btn { padding: 12px 10px; font-size: 10px; }
        }

        /* Tuition table overflow */
        .iup-tuition-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }

        /* Career grid */
        .iup-career-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          background: var(--gray-200);
          border: 1px solid var(--gray-200);
        }
        @media (max-width: 1024px) {
          .iup-career-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .iup-career-grid { grid-template-columns: 1fr; }
        }

        /* Download buttons wrap */
        .iup-downloads { display: flex; gap: 10px; flex-wrap: wrap; }

        /* CTA banner responsive */
        .iup-cta-banner { padding: 40px 48px; }
        @media (max-width: 768px) {
          .iup-cta-banner { padding: 24px 20px !important; }
          .iup-cta-banner-label { font-size: 11px !important; }
          .iup-cta-banner-title { font-size: 16px !important; }
          .iup-cta-banner-btn { font-size: 13px !important; padding: 13px 22px !important; }
        }
      `}</style>

      {/* ── Breadcrumb ── */}
      <Breadcrumb
        items={[
          { label: t("academics.iup.kicker"), page: "academics" },
          { label: t("academics.iup.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.iup.kicker")}
        title={t("academics.iup.title")}
        subtitle={t("academics.iup.subtitle")}
      />

      {/* ── Sticky sub-nav ── */}
      <div style={{ position: "sticky", top: "var(--header-h)", zIndex: 50, background: "var(--navy)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="gd-container">
          <div className="iup-subnav-inner">
            {SUB_TABS.map((tab) => (
              <button key={tab.id} className="iup-subnav-btn"
                onClick={() => scrollTo(tab.id)}
                style={{
                  color: activeTab === tab.id ? "var(--white)" : "rgba(255,255,255,0.55)",
                  borderBottom: activeTab === tab.id ? "3px solid var(--orange)" : "3px solid transparent",
                }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          1. OVERVIEW
      ════════════════════════════════ */}
      <section id="iup-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.overview.title")}</h2>
          <div className="gd-section-divider" />

          <div className="iup-stat-strip">
            {(tr<{ label: string; value: string }[]>("academics.iup.overview.stats", [])).map((item) => (
              <div key={item.label} style={{ background: "var(--white)", padding: "22px 12px", textAlign: "center" as const }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(14px, 2.5vw, 18px)", fontWeight: 700, color: "var(--orange)", display: "block", marginBottom: "5px" }}>{item.value}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{item.label}</span>
              </div>
            ))}
          </div>

          {/* ── Apply Now CTA banner — ENLARGED for desktop ── */}
          <div className="iup-cta-banner" style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            background: "var(--navy)",
            marginBottom: "40px",
            borderLeft: "5px solid var(--orange)",
            flexWrap: "wrap" as const,
          }}>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <p className="iup-cta-banner-label" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "6px" }}>
                {t("academics.iup.overview.batchBanner.label")}
              </p>
              <p className="iup-cta-banner-title" style={{ fontFamily: "Inter, sans-serif", fontSize: "20px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3 }}>
                {t("academics.iup.overview.batchBanner.title")}
              </p>
            </div>
            <button
              className="iup-cta-banner-btn"
              onClick={() => {
                window.open("https://admission.itb.ac.id/registration/international", "_blank", "noreferrer");
              }}

              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "var(--orange)",
                color: "var(--white)",
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase" as const,
                padding: "18px 36px",
                border: "none",
                cursor: "pointer",
                flexShrink: 0,
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "#e04500"}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "var(--orange)"}
            >
              {t("academics.iup.overview.batchBanner.btn")}
              <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "16px", height: "16px" }}>
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div className="iup-two-col">
            <div>
              <p style={{ fontSize: "16px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.iup.overview.bodyPre")}
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.iup.overview.bodyPost")}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
              {HIGHLIGHTS.map((h) => (
                <div key={h.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "var(--off-white)", border: "1px solid var(--gray-200)", borderLeft: `4px solid ${h.color}`, padding: "16px 18px" }}>
                  <div style={{ flexShrink: 0, color: h.color, marginTop: "2px" }}>{h.icon}</div>
                  <div>
                    <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "4px" }}>{h.title}</strong>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.65, color: "var(--gray-600)", margin: 0 }}>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          2. ADMISSION TIMELINE
      ════════════════════════════════ */}
      <section id="iup-timeline" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.timeline.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.timeline.title")}</h2>
          <div className="gd-section-divider" />
          <AdmissionTimeline />
        </div>
      </section>

      {/* ════════════════════════════════
          3. TUITION
      ════════════════════════════════ */}
      <section id="iup-tuition" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.tuition.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.tuition.title")}</h2>
          <div className="gd-section-divider" />


          <div className="iup-tuition-scroll" style={{ marginBottom: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" as const, minWidth: "460px" }}>
              <thead>
                <tr style={{ background: "var(--navy)" }}>
                  {(tr<string[]>("academics.iup.tuition.headers", [])).map((h) => (
                    <th key={h} style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.7)", padding: "14px 16px", textAlign: "left" as const, borderBottom: "2px solid var(--orange)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(tr<string[][]>("academics.iup.tuition.rows", [])).map((row, ri) => (
                  <tr key={ri} style={{ background: "var(--white)" }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{ fontFamily: "Inter, sans-serif", fontSize: ci < 2 ? "13px" : "14px", fontWeight: ci === 1 ? 400 : 700, color: ci === 1 ? "var(--gray-600)" : "var(--navy)", padding: "18px 16px", borderBottom: "1px solid var(--gray-200)" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-400)", fontStyle: "italic" as const, marginTop: "8px" }}>
            {t("academics.iup.tuition.note")}
          </p>
        </div>
      </section>

      {/* ════════════════════════════════
          4. ADMISSION
      ════════════════════════════════ */}
      <section id="iup-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.admission.title")}</h2>
          <div className="gd-section-divider" />

          <div className="iup-two-col">
            {/* Requirements list */}
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "24px" }}>
                {t("academics.iup.admission.body")}
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
                {ADMISSION_REQS.map((r, i) => (
                  <div key={i} className="iup-req-row">
                    <div className="iup-req-label">{r.label}</div>
                    <div className="iup-req-value">{r.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA box */}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "14px" }}>
              <div style={{ background: "var(--navy)", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url("data:Image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='400'%3E%3Cg stroke='rgba(255%2C255%2C255%2C0.065)' stroke-width='1' fill='none'%3E%3Cpath d='M-20%2C320 Q80%2C275 180%2C295 Q280%2C315 380%2C270 Q480%2C225 580%2C250 Q650%2C265 720%2C240'/%3E%3Cpath d='M-20%2C290 Q80%2C242 180%2C264 Q280%2C286 380%2C238 Q480%2C190 580%2C216 Q650%2C233 720%2C206'/%3E%3Cpath d='M-20%2C260 Q80%2C209 180%2C233 Q280%2C257 380%2C206 Q480%2C155 580%2C182 Q650%2C200 720%2C172'/%3E%3Cpath d='M-20%2C230 Q80%2C176 180%2C202 Q280%2C228 380%2C174 Q480%2C120 580%2C148 Q650%2C168 720%2C138'/%3E%3Cpath d='M-20%2C200 Q80%2C143 180%2C171 Q280%2C199 380%2C142 Q480%2C85 580%2C114 Q650%2C136 720%2C104'/%3E%3Cpath d='M-20%2C170 Q80%2C110 180%2C140 Q280%2C170 380%2C110 Q480%2C50 580%2C80 Q650%2C104 720%2C70'/%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: "700px 400px", pointerEvents: "none" }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "12px" }}>{t("academics.iup.admission.ctaKicker")}</p>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "12px" }}>{t("academics.iup.admission.ctaTitle")}</h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", marginBottom: "22px" }}>
                    {t("academics.iup.admission.ctaBody")}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px" }}>
                    <a href="https://admission.itb.ac.id/registration/international" target="_blank" rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--orange)", color: "#fff", fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "16px 18px", textDecoration: "none" }}>
                      {t("academics.iup.admission.ctaBtn")}
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px", flexShrink: 0, marginLeft: "8px" }}><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Downloads */}
              <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderLeft: "4px solid var(--blue)", padding: "18px" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--blue)", marginBottom: "10px" }}>{t("academics.iup.admission.downloadsKicker")}</p>
                <div className="iup-downloads">
                  {[
                    { href: "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/Geodesy-Handbook.pdf", label: t("academics.iup.admission.downloads.0.label") },
                    { href: "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/flyer-iup-2025.pdf", label: t("academics.iup.admission.downloads.1.label") },
                  ].map((dl) => (
                    <a key={dl.label} href={dl.href} target="_blank" rel="noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--navy)", background: "var(--off-white)", border: "1px solid var(--gray-200)", padding: "8px 12px", textDecoration: "none" }}>
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px" }}><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                      {dl.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          5. INTERNATIONAL PARTNERS
      ════════════════════════════════ */}
      <section id="iup-partners" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.partners.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.partners.title")}</h2>
          <div className="gd-section-divider" />

          <div className="iup-partner-logo-strip">
            {PARTNERS.map((p) => <PartnerLogoItem key={p.abbr} p={p} />)}
          </div>

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "8px", maxWidth: "720px" }}>
            {t("academics.iup.partners.body")}
          </p>

          <div style={{ display: "flex", flexDirection: "column" as const, gap: "8px" }}>
            {PARTNERS.map((p) => <PartnerCard key={p.abbr} partner={p} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          6. LEARNING EXPERIENCE
      ════════════════════════════════ */}
      <section id="iup-learning" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.learning.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.learning.title")}</h2>
          <div className="gd-section-divider" />

          <div className="iup-two-col">
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "24px" }}>
                {t("academics.iup.learning.body")}
              </p>
              {(tr<{ title: string; desc: string }[]>("academics.iup.learning.methods", [])).map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 0", borderBottom: i < 3 ? "1px solid var(--gray-200)" : "none" }}>
                  <div style={{ flexShrink: 0, width: "32px", height: "32px", background: "var(--orange)", color: "var(--white)", fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                  <div>
                    <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "4px" }}>{item.title}</strong>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.7, color: "var(--gray-600)" }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "14px" }}>{t("academics.iup.learning.fieldCoursesKicker")}</div>
              {FIELD_COURSES.map((fc, i) => (
                <div key={i} style={{ background: "var(--off-white)", border: "1px solid var(--gray-200)", borderLeft: "4px solid var(--navy)", padding: "16px 18px", marginBottom: "8px" }}>
                  <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "10px" }}>{fc.title}</strong>
                  {fc.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "6px" }}>
                      <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: "var(--orange)", marginTop: "6px" }} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--gray-600)", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          7. CURRICULUM
      ════════════════════════════════ */}
      <section id="iup-curriculum" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.iup.curriculum.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.iup.curriculum.title")}</h2>
          <div className="gd-section-divider" />

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "12px", maxWidth: "720px" }}>
            {t("academics.iup.curriculum.body")}
          </p>

          <div className="iup-credit-strip">
            {(tr<{ label: string; value: string }[]>("academics.iup.curriculum.credits", [])).map((item) => (
              <div key={item.label} style={{ background: "var(--white)", padding: "14px 10px", textAlign: "center" as const }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(14px, 2.5vw, 16px)", fontWeight: 700, color: "var(--orange)", display: "block", marginBottom: "4px" }}>{item.value}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "var(--gray-400)", letterSpacing: "0.06em", textTransform: "uppercase" as const }}>{item.label}</span>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-400)", fontStyle: "italic" as const, marginBottom: "20px", maxWidth: "720px" }}>
            {t("academics.iup.curriculum.note")}
          </p>

          <div style={{ display: "flex", flexDirection: "column" as const }}>
            {SEMESTERS.map((sem) => <SemesterRow key={sem.sem} semester={sem} />)}
          </div>
        </div>
      </section>

      {/* ── Back button ── */}
      <div className="gd-page-section" style={{ paddingTop: "24px", paddingBottom: "48px" }}>
        <div className="gd-container">
          <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
            ← {t("academics.tableLabels.backToAcademics")}
          </button>
        </div>
      </div>
    </div>
  );
}