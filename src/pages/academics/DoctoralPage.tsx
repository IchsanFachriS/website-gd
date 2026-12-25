import { useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

interface Course {
  code: string;
  name: string;
  credits: number;
  semester: number;
}

function groupBySemester(courses: Course[]): [number, Course[]][] {
  const map = new Map<number, Course[]>();
  for (const c of courses) {
    if (!map.has(c.semester)) map.set(c.semester, []);
    map.get(c.semester)!.push(c);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a - b);
}

function Chevron({ open, color }: { open: boolean; color: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      style={{
        width: "15px",
        height: "15px",
        flexShrink: 0,
        color,
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s",
      }}
    >
      <path
        fillRule="evenodd"
        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CourseRows({ courses }: { courses: Course[] }) {
  const { t } = useLanguage();
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
      <thead>
        <tr style={{ borderBottom: "1px solid var(--gray-200)" }}>
          {([t("academics.tableLabels.code"), t("academics.tableLabels.course"), t("academics.tableLabels.credits")] as const).map((h, hi) => (
            <th
              key={hi}
              style={{
                textAlign: hi === 1 ? "left" : ("center" as const),
                fontFamily: "Inter, sans-serif",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase" as const,
                color: "var(--gray-400)",
                padding: "8px 16px",
                whiteSpace: "nowrap" as const,
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {courses.map((c, i) => (
          <tr
            key={`${c.code}-${i}`}
            style={{
              borderBottom: i < courses.length - 1 ? "1px solid var(--gray-200)" : "none",
              background: i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.015)",
            }}
          >
            <td
              style={{
                fontFamily: "Inter Mono, 'Courier New', monospace",
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--gray-400)",
                padding: "11px 16px",
                whiteSpace: "nowrap" as const,
              }}
            >
              {c.code}
            </td>
            <td
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "var(--navy)",
                padding: "11px 16px",
                lineHeight: 1.5,
              }}
            >
              {c.name}
            </td>
            <td
              style={{
                textAlign: "center" as const,
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--navy)",
                padding: "11px 16px",
              }}
            >
              {c.credits}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr style={{ borderTop: "2px solid var(--gray-200)" }}>
          <td
            colSpan={2}
            style={{
              padding: "9px 16px",
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              color: "var(--gray-400)",
            }}
          >
            {t("academics.tableLabels.total")}
          </td>
          <td
            style={{
              textAlign: "center" as const,
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--navy)",
              padding: "9px 16px",
            }}
          >
            {courses.reduce((s, c) => s + c.credits, 0)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

function SemesterAccordion({
  courses,
  accentColor,
  defaultOpen,
}: {
  courses: Course[];
  accentColor: string;
  defaultOpen?: boolean;
}) {
  const { t } = useLanguage();
  const grouped = groupBySemester(courses);
  const [openSems, setOpenSems] = useState<Set<number>>(
    () => new Set(defaultOpen ? grouped.map(([s]) => s) : [grouped[0]?.[0]])
  );

  const toggle = (sem: number) =>
    setOpenSems((prev) => {
      const next = new Set(prev);
      next.has(sem) ? next.delete(sem) : next.add(sem);
      return next;
    });

  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
      {grouped.map(([sem, list]) => {
        const isOpen = openSems.has(sem);
        const totalCredits = list.reduce((s, c) => s + c.credits, 0);
        return (
          <div
            key={sem}
            style={{
              border: "1px solid var(--gray-200)",
              borderLeft: `3px solid ${accentColor}`,
              overflow: "hidden",
              background: "var(--white, #fff)",
            }}
          >
            <button
              onClick={() => toggle(sem)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "13px 16px",
                background: isOpen ? "var(--off-white)" : "transparent",
                border: "none",
                cursor: "pointer",
                textAlign: "left" as const,
                gap: "12px",
                transition: "background 0.15s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: isOpen ? accentColor : "var(--navy)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {t("academics.tableLabels.semester")} {sem}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: isOpen ? accentColor : "var(--gray-400)",
                    background: "var(--gray-100, #f3f4f6)",
                    padding: "2px 9px",
                    borderRadius: "2px",
                  }}
                >
                  {totalCredits} {t("academics.tableLabels.credits")}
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

export function DoctoralPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const MK_WAJIB = tr<Course[]>("academics.doctoral.mandatoryCoursesData", []);
  const MK_PILIHAN = tr<Course[]>("academics.doctoral.electiveCoursesData", []);
  const OVERVIEW_STATS = tr<{ label: string; value: string }[]>("academics.doctoral.overview.stats", []);
  const ADMISSION_REQS = tr<{ label: string; value: string }[]>("academics.doctoral.admission.reqs", []);

  const SUB_TABS = [
    { id: "overview", label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission", label: t("academics.undergraduate.tabs.admission") },
  ];

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`s3-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @media (max-width: 480px) {
          .s3-subnav-btn { padding: 13px 12px !important; font-size: 11px !important; }
        }
        @media (max-width: 800px) {
          .s3-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .s3-two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>

      <Breadcrumb
        items={[
          { label: t("academics.doctoral.kicker"), page: "academics" },
          { label: t("academics.doctoral.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.doctoral.kicker")}
        title={t("academics.doctoral.title")}
        subtitle={t("academics.doctoral.subtitle")}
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
                className="s3-subnav-btn"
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
      <section id="s3-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.doctoral.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.overview.title")}</h2>
          <div className="gd-section-divider" />

          <div className="s3-stats-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            background: "var(--gray-200)",
            border: "1px solid var(--gray-200)",
            marginBottom: "32px",
          }}>
            {OVERVIEW_STATS.map((item) => (
              <div key={item.label} style={{ background: "var(--white)", padding: "20px 12px", textAlign: "center" as const }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(14px, 2vw, 18px)", fontWeight: 700, color: "var(--blue)", display: "block", marginBottom: "5px", letterSpacing: "-0.01em" }}>
                  {item.value}
                </span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)" }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", maxWidth: "780px" }}>
            {t("academics.doctoral.overview.body")}
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CURRICULUM
      ════════════════════════════════════════════ */}
      <section id="s3-curriculum" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.tableLabels.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.mandatoryTitle")}</h2>
          <div className="gd-section-divider" />
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "var(--gray-600)",
              lineHeight: 1.75,
              marginBottom: "28px",
              maxWidth: "680px",
            }}
          >
            {t("academics.doctoral.mandatoryDesc")}
          </p>
          <SemesterAccordion courses={MK_WAJIB} accentColor="var(--navy)" defaultOpen />
        </div>
      </section>

      <section className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.tableLabels.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.electivesTitle")}</h2>
          <div className="gd-section-divider" />
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "var(--gray-600)",
              lineHeight: 1.75,
              marginBottom: "28px",
              maxWidth: "680px",
            }}
          >
            {t("academics.doctoral.electivesDesc")}
          </p>
          <SemesterAccordion courses={MK_PILIHAN} accentColor="var(--orange)" />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          ADMISSION
      ════════════════════════════════════════════ */}
      <section id="s3-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.doctoral.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.admission.title")}</h2>
          <div className="gd-section-divider" />

          <div className="s3-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "24px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.doctoral.admission.body")}
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
                {ADMISSION_REQS.map((item) => (
                  <div key={item.label} style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderLeft: "3px solid var(--navy)", padding: "12px 16px" }}>
                    <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "3px" }}>{item.label}</strong>
                    <p style={{ fontSize: "13px", lineHeight: 1.6, color: "var(--gray-600)", fontFamily: "Inter, sans-serif" }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ background: "var(--navy)", padding: "36px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "12px" }}>{t("academics.doctoral.admission.portalKicker")}</div>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "12px" }}>{t("academics.doctoral.admission.portalTitle")}</h3>
                  <p style={{ fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", marginBottom: "24px", fontFamily: "Inter, sans-serif" }}>
                    {t("academics.doctoral.admission.portalBody")}
                  </p>
                  <a href="https://usm.itb.ac.id" target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary" style={{ display: "inline-flex", width: "100%", justifyContent: "center" }}>
                    {t("academics.doctoral.admission.portalBtn")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back */}
      <div className="gd-page-section" style={{ paddingTop: "32px", paddingBottom: "40px" }}>
        <div className="gd-container">
          <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
            {t("academics.tableLabels.backToAcademics")}
          </button>
        </div>
      </div>
    </div>
  );
}