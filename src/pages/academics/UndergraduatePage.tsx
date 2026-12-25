import { useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

interface CourseItem { code: string; name: string; credits: number; semester?: number }
interface PackageItem { id: string; abbr: string; name: string; description: string; accent: string; courses: CourseItem[] }

function SemesterRow({
  semester,
  courses,
}: {
  semester: number;
  courses: { code: string; name: string; credits: number }[];
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const total = courses.reduce((s, c) => s + c.credits, 0);
  const isTpb = semester <= 1;

  return (
    <div style={{
      border: "1px solid var(--gray-200)",
      borderLeft: `3px solid ${isTpb ? "var(--navy)" : "var(--blue)"}`,
      marginBottom: "2px",
      background: "var(--white)",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          padding: "14px 16px",
          background: open ? "var(--off-white)" : "var(--white)",
          cursor: "pointer",
          gap: "12px",
          border: "none",
          transition: "background 0.2s",
        }}
      >
        <div style={{
          flexShrink: 0,
          width: "32px",
          height: "32px",
          background: isTpb ? "var(--navy)" : "var(--blue)",
          color: "var(--white)",
          fontFamily: "Inter, sans-serif",
          fontSize: "13px",
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          {semester}
        </div>
        <div style={{ flex: 1, textAlign: "left", display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
          <span style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--navy)",
            whiteSpace: "nowrap",
          }}>
            {t("academics.tableLabels.semester")} {semester}
          </span>
          {isTpb && (
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              background: "var(--navy)",
              color: "var(--white)",
              padding: "2px 6px",
              textTransform: "uppercase" as const,
              flexShrink: 0,
            }}>
              {t("academics.tableLabels.tpb")}
            </span>
          )}
        </div>
        <span style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "12px",
          fontWeight: 700,
          color: "var(--blue)",
          marginRight: "8px",
          letterSpacing: "0.04em",
          flexShrink: 0,
        }}>
          {total} {t("academics.tableLabels.credits")}
        </span>
        <svg
          viewBox="0 0 12 8"
          fill="none"
          style={{
            width: "11px",
            height: "8px",
            color: "var(--gray-400)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
            flexShrink: 0,
          }}
        >
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div style={{ borderTop: "1px solid var(--gray-200)", overflowX: "auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "72px 1fr 48px",
            padding: "8px 16px 4px 60px",
            borderBottom: "1px solid var(--gray-100)",
            minWidth: "280px",
          }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{t("academics.tableLabels.code")}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{t("academics.tableLabels.course")}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)", textAlign: "right" as const }}>{t("academics.tableLabels.credits")}</span>
          </div>
          {courses.map((c, i) => (
            <div
              key={c.code}
              style={{
                display: "grid",
                gridTemplateColumns: "72px 1fr 48px",
                alignItems: "center",
                padding: "10px 16px",
                paddingLeft: "60px",
                borderBottom: i < courses.length - 1 ? "1px solid var(--gray-100)" : "none",
                background: i % 2 === 0 ? "var(--white)" : "var(--off-white)",
                minWidth: "280px",
              }}
            >
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "var(--orange)",
              }}>
                {c.code}
              </span>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                color: "var(--navy)",
                fontWeight: 500,
              }}>
                {c.name}
              </span>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--gray-400)",
                textAlign: "right" as const,
              }}>
                {c.credits}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SpecializationCard({ pkg }: { pkg: PackageItem }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      border: "1px solid var(--gray-200)",
      borderTop: `3px solid ${pkg.accent}`,
      background: "var(--white)",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "flex-start",
          padding: "18px 20px",
          background: "none",
          border: "none",
          cursor: "pointer",
          gap: "14px",
          textAlign: "left" as const,
        }}
      >
        <div style={{
          flexShrink: 0,
          width: "36px",
          height: "36px",
          background: pkg.accent,
          color: "var(--white)",
          fontFamily: "Inter, sans-serif",
          fontSize: "9px",
          fontWeight: 800,
          letterSpacing: "0.04em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center" as const,
          lineHeight: 1.2,
          padding: "4px",
        }}>
          {pkg.abbr.length > 5 ? pkg.abbr.slice(0, 4) : pkg.abbr}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase" as const,
            color: pkg.accent,
            marginBottom: "3px",
          }}>
            {t("academics.undergraduate.overview.choosable")}
          </div>
          <div style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--navy)",
            lineHeight: 1.25,
            marginBottom: "6px",
          }}>
            {pkg.name}
          </div>
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            lineHeight: 1.6,
            color: "var(--gray-400)",
            margin: 0,
          }}>
            {pkg.description}
          </p>
        </div>
        <svg
          viewBox="0 0 12 8"
          fill="none"
          style={{
            width: "12px",
            height: "8px",
            color: "var(--gray-400)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
            flexShrink: 0,
            marginTop: "4px",
          }}
        >
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div style={{ borderTop: "1px solid var(--gray-200)", overflowX: "auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "72px 1fr 48px",
            padding: "8px 20px 4px",
            borderBottom: "1px solid var(--gray-100)",
            background: "var(--off-white)",
            minWidth: "280px",
          }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{t("academics.tableLabels.code")}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>{t("academics.tableLabels.course")}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)", textAlign: "right" as const }}>{t("academics.tableLabels.credits")}</span>
          </div>
          {pkg.courses.map((c, i) => (
            <div
              key={c.code}
              style={{
                display: "grid",
                gridTemplateColumns: "72px 1fr 48px",
                alignItems: "center",
                padding: "10px 20px",
                borderBottom: i < pkg.courses.length - 1 ? "1px solid var(--gray-100)" : "none",
                background: i % 2 === 0 ? "var(--white)" : "var(--off-white)",
                minWidth: "280px",
              }}
            >
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em", color: pkg.accent }}>{c.code}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 500 }}>{c.name}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--gray-400)", textAlign: "right" as const }}>{c.credits}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────
export function UndergraduatePage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const SUB_TABS = [
    { id: "overview",   label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission",  label: t("academics.undergraduate.tabs.admission") },
  ];

  const mandatoryCourses = tr<CourseItem[]>("academics.undergraduate.overview.mandatoryCoursesData", []);
  const specializationPackages = tr<PackageItem[]>("academics.undergraduate.overview.packages", []);
  const generalElectives = tr<CourseItem[]>("academics.undergraduate.overview.generalElectivesData", []);

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`s1-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  const bySemester = Array.from({ length: 8 }, (_, i) =>
    mandatoryCourses.filter((c) => c.semester === i + 1)
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>

      {/* Responsive style overrides */}
      <style>{`
        @media (max-width: 900px) {
          .s1-two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 768px) {
          .s1-spec-packages { grid-template-columns: 1fr !important; }
          .s1-stats-5col { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .s1-stats-5col { grid-template-columns: 1fr 1fr !important; }
          .s1-subnav-btn { padding: 13px 12px !important; font-size: 11px !important; }
        }
        @media (max-width: 640px) {
          .s1-gen-electives-header { grid-template-columns: 60px 1fr 44px !important; }
          .s1-gen-electives-row    { grid-template-columns: 60px 1fr 44px !important; }
        }
      `}</style>

      {/* ── Breadcrumb ── */}
      <Breadcrumb
        items={[
          { label: t("academics.undergraduate.kicker"), page: "academics" },
          { label: t("academics.undergraduate.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.undergraduate.kicker")}
        title={t("academics.undergraduate.title")}
        subtitle={t("academics.undergraduate.subtitle")}
      />

      {/* ── Sticky sub-nav ── */}
      <div style={{
        position: "sticky",
        top: "var(--header-h)",
        zIndex: 50,
        background: "var(--navy)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div className="gd-container">
          <div style={{ display: "flex", overflowX: "auto" as const, scrollbarWidth: "none" as const }}>
            {SUB_TABS.map((tab) => (
              <button
                key={tab.id}
                className="s1-subnav-btn"
                onClick={() => scrollTo(tab.id)}
                style={{
                  flexShrink: 0,
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase" as const,
                  color: activeTab === tab.id ? "var(--white)" : "rgba(255,255,255,0.55)",
                  padding: "16px 24px",
                  background: "none",
                  border: "none",
                  borderBottom: activeTab === tab.id ? "3px solid var(--orange)" : "3px solid transparent",
                  cursor: "pointer",
                  transition: "color 0.2s, border-color 0.2s",
                  whiteSpace: "nowrap" as const,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════
          OVERVIEW
      ════════════════════════════════════════════ */}
      <section id="s1-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.undergraduate.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.overview.title")}</h2>
          <div className="gd-section-divider" />

          {/* Stats strip */}
          <div className="s1-stats-5col" style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "1px",
            background: "var(--gray-200)",
            border: "1px solid var(--gray-200)",
            marginBottom: "48px",
          }}>
            {[
              { label: t("academics.undergraduate.overview.stats.degree"),    value: t("academics.undergraduate.overview.stats.degreeVal") },
              { label: t("academics.undergraduate.overview.stats.duration"),  value: t("academics.undergraduate.overview.stats.durationVal") },
              { label: t("academics.undergraduate.overview.stats.total"),     value: t("academics.undergraduate.overview.stats.totalVal") },
              { label: t("academics.undergraduate.overview.stats.mandatory"), value: t("academics.undergraduate.overview.stats.mandatoryVal") },
              { label: t("academics.undergraduate.overview.stats.elective"),  value: t("academics.undergraduate.overview.stats.electiveVal") },
            ].map((item) => (
              <div key={item.label} style={{
                background: "var(--white)",
                padding: "20px 12px",
                textAlign: "center" as const,
              }}>
                <span style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "clamp(14px, 2vw, 18px)",
                  fontWeight: 700,
                  color: "var(--blue)",
                  display: "block",
                  marginBottom: "5px",
                  letterSpacing: "-0.01em",
                }}>
                  {item.value}
                </span>
                <span style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase" as const,
                  color: "var(--gray-400)",
                }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Two-column description */}
          <div className="s1-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.undergraduate.overview.desc1")}
              </p>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", fontFamily: "Inter, sans-serif" }}>
                {t("academics.undergraduate.overview.desc2")}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column" as const, gap: "0" }}>
              {(tr<{ title: string; desc: string }[]>("academics.undergraduate.overview.highlights", [])).map((item, i, arr) => (
                <div
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                    padding: "18px 0",
                    borderBottom: i < arr.length - 1 ? "1px solid var(--gray-200)" : "none",
                  }}
                >
                  <div style={{ flexShrink: 0, width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)", marginTop: "8px" }} />
                  <div>
                    <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "4px" }}>
                      {item.title}
                    </strong>
                    <p style={{ fontSize: "13px", lineHeight: 1.65, color: "var(--gray-600)", fontFamily: "Inter, sans-serif" }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CURRICULUM
      ════════════════════════════════════════════ */}
      <section id="s1-curriculum" className="gd-page-section-alt">
        <div className="gd-container">

          {/* ── Mandatory ── */}
          <p className="gd-section-kicker">{t("academics.undergraduate.overview.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.overview.curriculumTitle")}</h2>
          <div className="gd-section-divider" />

          <div style={{ display: "flex", flexDirection: "column" as const, marginBottom: "60px" }}>
            {bySemester.map((courses, si) =>
              courses.length === 0 ? null : (
                <SemesterRow key={si} semester={si + 1} courses={courses} />
              )
            )}
          </div>

          {/* ── Elective header ── */}
          <p className="gd-section-kicker">{t("academics.undergraduate.overview.electiveCourses")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.overview.electiveCourses")}</h2>
          <div className="gd-section-divider" />
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            lineHeight: 1.8,
            color: "var(--gray-600)",
            marginBottom: "32px",
            maxWidth: "700px",
          }}>
            {t("academics.undergraduate.overview.electiveDesc")}
          </p>

          {/* ── Specialization packages ── */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--navy)" }}>
                {t("academics.undergraduate.overview.choosable")}
              </div>
              <div style={{ flex: 1, height: "1px", background: "var(--gray-200)" }} />
            </div>
            <div className="s1-spec-packages" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", background: "var(--gray-200)" }}>
              {specializationPackages.map((pkg) => (
                <SpecializationCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>

          {/* ── General electives ── */}
          <div style={{ marginTop: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--navy)" }}>
                {t("academics.undergraduate.overview.generalElectives")}
              </div>
              <div style={{ flex: 1, height: "1px", background: "var(--gray-200)" }} />
            </div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.65, color: "var(--gray-600)", marginBottom: "12px" }}>
              {t("academics.undergraduate.overview.generalDesc")}
            </p>
            <div style={{ border: "1px solid var(--gray-200)", overflowX: "auto" as const }}>
              <div className="s1-gen-electives-header" style={{
                display: "grid",
                gridTemplateColumns: "72px 1fr 52px",
                padding: "8px 16px",
                background: "var(--navy)",
                minWidth: "280px",
              }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.45)" }}>{t("academics.tableLabels.code")}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.45)" }}>{t("academics.tableLabels.course")}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.45)", textAlign: "right" as const }}>{t("academics.tableLabels.credits")}</span>
              </div>
              {generalElectives.map((c, i) => (
                <div
                  key={c.code}
                  className="s1-gen-electives-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr 52px",
                    alignItems: "center",
                    padding: "12px 16px",
                    background: i % 2 === 0 ? "var(--white)" : "var(--off-white)",
                    borderBottom: i < generalElectives.length - 1 ? "1px solid var(--gray-100)" : "none",
                    minWidth: "280px",
                  }}
                >
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em", color: "var(--orange)" }}>{c.code}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500, color: "var(--navy)" }}>{c.name}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--gray-400)", textAlign: "right" as const }}>{c.credits}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          ADMISSION
      ════════════════════════════════════════════ */}
      <section id="s1-admission" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.undergraduate.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.admission.title")}</h2>
          <div className="gd-section-divider" />

          <div className="s1-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "28px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.undergraduate.admission.bodyPre")} <strong>Institut Teknologi Bandung</strong> {t("academics.undergraduate.admission.bodyPost")}
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
                {(tr<{ jalur: string; full: string; desc: string; color: string }[]>("academics.undergraduate.admission.routes", [])).map((item) => (
                  <div key={item.jalur} style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderLeft: `3px solid ${item.color}`, padding: "14px 16px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{ flexShrink: 0, background: item.color, color: "var(--white)", fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 800, letterSpacing: "0.06em", padding: "3px 7px", whiteSpace: "nowrap" as const }}>{item.jalur}</div>
                    <div>
                      <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "3px" }}>{item.full}</strong>
                      <p style={{ fontSize: "13px", lineHeight: 1.6, color: "var(--gray-600)", fontFamily: "Inter, sans-serif" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ background: "var(--navy)", padding: "36px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "12px" }}>{t("academics.undergraduate.admission.portalKicker")}</div>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "12px" }}>{t("academics.undergraduate.admission.portalTitle")}</h3>
                  <p style={{ fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", marginBottom: "24px", fontFamily: "Inter, sans-serif" }}>
                    {t("academics.undergraduate.admission.portalBody")}
                  </p>
                  <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary" style={{ display: "inline-flex", width: "100%", justifyContent: "center" }}>
                    {t("academics.undergraduate.admission.portalBtn")}
                  </a>
                </div>
              </div>
              <div style={{ marginTop: "14px", background: "var(--off-white)", border: "1px solid var(--gray-200)", borderLeft: "3px solid var(--blue)", padding: "16px 18px" }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--blue)", marginBottom: "6px" }}>{t("academics.undergraduate.admission.accredKicker")}</div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.65, color: "var(--gray-600)" }}>
                  {t("academics.undergraduate.admission.accredBodyPre")} <strong>Unggul</strong> {t("academics.undergraduate.admission.accredBodyMid")} <strong>ASIIN</strong> {t("academics.undergraduate.admission.accredBodyPost")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back button */}
      <div className="gd-page-section" style={{ paddingTop: "24px", paddingBottom: "48px" }}>
        <div className="gd-container">
          <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
            {t("academics.tableLabels.backToAcademics")}
          </button>
        </div>
      </div>
    </div>
  );
}