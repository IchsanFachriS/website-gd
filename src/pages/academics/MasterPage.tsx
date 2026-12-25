// ============================================================
// academics/MasterPage.tsx
// Program Magister (S2) — track selector + static 4-semester grid
// ============================================================
import { useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

// ── Types ────────────────────────────────────────────────────
interface Course {
  code: string;
  name: string;
  credits: number;
  notes?: number[];
}
interface SemesterData {
  sem: number;
  courses: Course[];
}
interface Track {
  id: string;
  label: string;
  color: string;
  semesters: SemesterData[];
}
interface CatalogItem {
  code: string;
  name: string;
  category: string;
  credits: number;
}

// ── Small calendar icon used in semester header bars ──────────
function CalendarIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" style={{ width: "14px", height: "14px", flexShrink: 0 }}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

// ── A single always-visible semester table (no accordion) ─────
function SemesterBlock({ sem, courses, accentColor }: { sem: number; courses: Course[]; accentColor: string }) {
  const { t } = useLanguage();
  const total = courses.reduce((s, c) => s + c.credits, 0);
  return (
    <div style={{ border: "1px solid var(--gray-200)", overflow: "hidden", background: "var(--white, #fff)" }}>
      {/* Header bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "10px", padding: "10px 16px",
        background: "var(--off-white)", borderBottom: `2px solid ${accentColor}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CalendarIcon color={accentColor} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "var(--navy)", letterSpacing: "0.02em" }}>
            {t("academics.tableLabels.semester")} {sem}
          </span>
        </div>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, color: accentColor }}>
          {total} {t("academics.tableLabels.credits")}
        </span>
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--gray-200)" }}>
            <th style={{ textAlign: "left" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", padding: "8px 14px", whiteSpace: "nowrap" as const }}>
              {t("academics.tableLabels.code")}
            </th>
            <th style={{ textAlign: "left" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", padding: "8px 14px" }}>
              {t("academics.tableLabels.course")}
            </th>
            <th style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", padding: "8px 14px", whiteSpace: "nowrap" as const }}>
              {t("academics.tableLabels.credits")}
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c, i) => (
            <tr key={`${c.code}-${i}`} style={{ borderBottom: i < courses.length - 1 ? "1px solid var(--gray-100)" : "none", background: i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.015)" }}>
              <td style={{ fontFamily: "Inter Mono, 'Courier New', monospace", fontSize: "11px", fontWeight: 600, color: accentColor, padding: "9px 14px", whiteSpace: "nowrap" as const }}>
                {c.code}
              </td>
              <td style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", padding: "9px 14px", lineHeight: 1.45 }}>
                {c.name}
                {c.notes && c.notes.length > 0 && (
                  <sup style={{ color: accentColor, fontWeight: 700, marginLeft: "2px", fontSize: "10px" }}>
                    {c.notes.map((n) => `[${n}]`).join("")}
                  </sup>
                )}
              </td>
              <td style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: "var(--navy)", padding: "9px 14px" }}>
                {c.credits}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Track selector (pill buttons) ──────────────────────────────
function TrackSelector({
  tracks,
  active,
  onSelect,
}: {
  tracks: Track[];
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px", marginBottom: "28px" }}>
      {tracks.map((tk) => {
        const isActive = tk.id === active;
        return (
          <button
            key={tk.id}
            onClick={() => onSelect(tk.id)}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700,
              padding: "10px 16px",
              border: `1.5px solid ${isActive ? tk.color : "var(--gray-200)"}`,
              background: isActive ? tk.color : "var(--white, #fff)",
              color: isActive ? "var(--white, #fff)" : "var(--navy)",
              cursor: "pointer",
              transition: "background 0.15s, border-color 0.15s, color 0.15s",
            }}
          >
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: isActive ? "var(--white, #fff)" : tk.color, flexShrink: 0 }} />
            {tk.label}
          </button>
        );
      })}
    </div>
  );
}

// ── Footnote legend ─────────────────────────────────────────────
function FootnoteLegend({ footnotes }: { footnotes: string[] }) {
  const { t } = useLanguage();
  return (
    <div style={{ marginTop: "20px", padding: "16px 18px", background: "var(--off-white)", border: "1px solid var(--gray-200)" }}>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", marginBottom: "10px" }}>
        {t("academics.master.footnoteLegendTitle")}
      </p>
      <div style={{ display: "flex", flexDirection: "column" as const, gap: "5px" }}>
        {footnotes.map((note, i) => (
          <p key={i} style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-600)", lineHeight: 1.5 }}>
            <span style={{ fontWeight: 700, color: "var(--navy)" }}>[{i + 1}]</span> {note}
          </p>
        ))}
      </div>
    </div>
  );
}

// ── Flat course catalog table ───────────────────────────────────
function CatalogTable({ items }: { items: CatalogItem[] }) {
  const { t } = useLanguage();
  return (
    <div style={{ border: "1px solid var(--gray-200)", overflowX: "auto" as const }}>
      <table style={{ width: "100%", borderCollapse: "collapse" as const, minWidth: "560px" }}>
        <thead>
          <tr style={{ background: "var(--navy)" }}>
            <th style={{ textAlign: "left" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)", padding: "10px 14px", whiteSpace: "nowrap" as const }}>
              {t("academics.tableLabels.code")}
            </th>
            <th style={{ textAlign: "left" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)", padding: "10px 14px" }}>
              {t("academics.tableLabels.course")}
            </th>
            <th style={{ textAlign: "left" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)", padding: "10px 14px", whiteSpace: "nowrap" as const }}>
              {t("academics.master.categoryHeader")}
            </th>
            <th style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)", padding: "10px 14px", whiteSpace: "nowrap" as const }}>
              {t("academics.tableLabels.credits")}
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((c, i) => (
            <tr key={c.code} style={{ borderBottom: i < items.length - 1 ? "1px solid var(--gray-100)" : "none", background: i % 2 === 0 ? "var(--white)" : "var(--off-white)" }}>
              <td style={{ fontFamily: "Inter Mono, 'Courier New', monospace", fontSize: "11px", fontWeight: 600, color: "var(--orange)", padding: "9px 14px", whiteSpace: "nowrap" as const }}>
                {c.code}
              </td>
              <td style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", padding: "9px 14px", lineHeight: 1.45 }}>
                {c.name}
              </td>
              <td style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-400)", padding: "9px 14px", whiteSpace: "nowrap" as const }}>
                {c.category}
              </td>
              <td style={{ textAlign: "center" as const, fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: "var(--navy)", padding: "9px 14px" }}>
                {c.credits}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export function MasterPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const TRACKS = tr<Track[]>("academics.master.concentrations", []);
  const CATALOG = tr<CatalogItem[]>("academics.master.catalog", []);
  const FOOTNOTES = tr<string[]>("academics.master.footnotes", []);
  const OVERVIEW_STATS = tr<{ label: string; value: string }[]>("academics.master.overview.stats", []);
  const ADMISSION_REQS = tr<{ label: string; value: string }[]>("academics.master.admission.reqs", []);
  const [activeTrack, setActiveTrack] = useState(TRACKS[0]?.id ?? "");
  const [activeTab, setActiveTab] = useState("overview");

  const track = TRACKS.find((tk) => tk.id === activeTrack) ?? TRACKS[0];

  const SUB_TABS = [
    { id: "overview", label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission", label: t("academics.undergraduate.tabs.admission") },
  ];

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`s2-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <style>{`
        .s2-sem-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        @media (max-width: 800px) {
          .s2-sem-grid { grid-template-columns: 1fr; }
          .s2-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .s2-two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 480px) {
          .s2-subnav-btn { padding: 13px 12px !important; font-size: 11px !important; }
        }
      `}</style>

      <Breadcrumb
        items={[
          { label: t("academics.master.kicker"), page: "academics" },
          { label: t("academics.master.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.master.kicker")}
        title={t("academics.master.title")}
        subtitle={t("academics.master.subtitle")}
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
                className="s2-subnav-btn"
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
      <section id="s2-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.overview.title")}</h2>
          <div className="gd-section-divider" />

          <div className="s2-stats-grid" style={{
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
            {t("academics.master.overview.body")}
          </p>
        </div>
      </section>

      {/* ── Curriculum (track selector + 4-semester grid) ── */}
      <section id="s2-curriculum" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.curriculumTitle")}</h2>
          <div className="gd-section-divider" />
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "var(--gray-600)",
              lineHeight: 1.75,
              marginBottom: "24px",
              maxWidth: "760px",
            }}
          >
            {t("academics.master.curriculumDesc")}
          </p>

          <TrackSelector tracks={TRACKS} active={activeTrack} onSelect={setActiveTrack} />

          {track && (
            <>
              <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 700, color: track.color, marginBottom: "16px" }}>
                {track.label}
              </h3>

              <div className="s2-sem-grid" style={{ marginBottom: "18px" }}>
                {track.semesters.slice(0, 2).map((s) => (
                  <SemesterBlock key={s.sem} sem={s.sem} courses={s.courses} accentColor={track.color} />
                ))}
              </div>
              <div className="s2-sem-grid">
                {track.semesters.slice(2, 4).map((s) => (
                  <SemesterBlock key={s.sem} sem={s.sem} courses={s.courses} accentColor={track.color} />
                ))}
              </div>

              <FootnoteLegend footnotes={FOOTNOTES} />
            </>
          )}
        </div>
      </section>

      {/* ── Elective Catalog ── */}
      <section className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.catalogKicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.catalogTitle")}</h2>
          <div className="gd-section-divider" />
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "var(--gray-600)",
              lineHeight: 1.75,
              marginBottom: "24px",
              maxWidth: "760px",
            }}
          >
            {t("academics.master.catalogDesc")}
          </p>
          <CatalogTable items={CATALOG} />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          ADMISSION
      ════════════════════════════════════════════ */}
      <section id="s2-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.admission.title")}</h2>
          <div className="gd-section-divider" />

          <div className="s2-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "24px", fontFamily: "Inter, sans-serif" }}>
                {t("academics.master.admission.body")}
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
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "12px" }}>{t("academics.master.admission.portalKicker")}</div>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "12px" }}>{t("academics.master.admission.portalTitle")}</h3>
                  <p style={{ fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", marginBottom: "24px", fontFamily: "Inter, sans-serif" }}>
                    {t("academics.master.admission.portalBody")}
                  </p>
                  <a href="https://admission.itb.ac.id/id/program/pascasarjana" target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary" style={{ display: "inline-flex", width: "100%", justifyContent: "center" }}>
                    {t("academics.master.admission.portalBtn")}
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