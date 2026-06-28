import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

interface Course {
  kode: string;
  nama: string;
  sks: number;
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
            key={c.kode}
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
              {c.kode}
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
              {c.nama}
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
              {c.sks}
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
            {courses.reduce((s, c) => s + c.sks, 0)}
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
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    color: "var(--gray-400)",
                  }}
                >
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
  const MK_WAJIB = tr<Course[]>("academics.doctoral.mandatoryCoursesData", []);
  const MK_PILIHAN = tr<Course[]>("academics.doctoral.electiveCoursesData", []);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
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

      {/* ── Wajib ── */}
      <section className="gd-page-section">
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

      {/* ── Pilihan ── */}
      <section className="gd-page-section" style={{ background: "var(--off-white)" }}>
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