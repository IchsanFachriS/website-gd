// ============================================================
// profile/VisionMissionPage.tsx
// 4 tabs: FITB (paling atas) | Departemen/S1 | Magister S2 | Doktor S3
// Fully bilingual via useLanguage()
// ============================================================
import { useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

// ── Tab config ────────────────────────────────────────────────
const TABS = [
  { id: "fitb",   labelKey: "vmt.tabs.fitb"   },
  { id: "dept",   labelKey: "vmt.tabs.dept"   },
  { id: "master", labelKey: "vmt.tabs.master" },
  { id: "doctor", labelKey: "vmt.tabs.doctor" },
];

// ── Shared block components ───────────────────────────────────
function SectionDivider() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "16px",
      margin: "48px 0 52px",
    }}>
      <div style={{ flex: 1, height: "1px", background: "var(--gray-200)" }} />
      <div style={{ display: "flex", gap: "6px" }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)" }} />
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)", opacity: 0.4 }} />
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)", opacity: 0.15 }} />
      </div>
      <div style={{ flex: 1, height: "1px", background: "var(--gray-200)" }} />
    </div>
  );
}

function SectionLabel({ kicker, title, accent = "var(--orange)" }: {
  kicker: string; title: string; accent?: string;
}) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <p style={{
        fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
        letterSpacing: "0.18em", textTransform: "uppercase" as const,
        color: accent, marginBottom: "8px",
      }}>{kicker}</p>
      <h2 style={{
        fontFamily: "var(--font-display)", fontSize: "clamp(22px,3vw,32px)",
        fontWeight: 700, color: "var(--navy)", lineHeight: 1.15,
        letterSpacing: "-0.01em",
      }}>{title}</h2>
      <div style={{ width: "40px", height: "3px", background: accent, marginTop: "12px" }} />
    </div>
  );
}

function VisiBlock({ text }: { text: string }) {
  return (
    <div style={{
      position: "relative", maxWidth: "860px",
      background: "var(--navy)", padding: "44px 52px",
      borderLeft: "5px solid var(--orange)", overflow: "hidden",
    }}>
      {/* grid overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
        backgroundSize: "44px 44px",
      }} />
      {/* quote mark */}
      <svg viewBox="0 0 36 28" fill="none" style={{
        width: "36px", height: "28px", color: "var(--orange)",
        marginBottom: "18px", opacity: 0.5, position: "relative" as const,
      }}>
        <path d="M0 28V17.5C0 12.833 1.167 9.042 3.5 6.125 5.833 3.208 9.333 1.167 14 0l1.75 3.5C12.25 4.667 10.792 6.125 9.625 7.875 8.458 9.625 7.875 11.667 7.875 14H14v14H0zm18 0V17.5c0-4.667 1.167-8.458 3.5-11.375 2.333-2.917 5.833-4.958 10.5-6.125L33.75 3.5C30.25 4.667 28.792 6.125 27.625 7.875 26.458 9.625 25.875 11.667 25.875 14H32v14H18z" fill="currentColor" />
      </svg>
      <p style={{
        position: "relative" as const,
        fontFamily: "var(--font-display)", fontSize: "clamp(14px,1.8vw,17px)",
        fontWeight: 500, lineHeight: 1.85, color: "rgba(255,255,255,0.9)",
        fontStyle: "italic",
      }}>{text}</p>
    </div>
  );
}

function MisiBlock({ items, accent = "var(--blue)" }: { items: string[]; accent?: string }) {
  return (
    <div style={{ maxWidth: "860px", display: "flex", flexDirection: "column" as const, gap: "10px" }}>
      {items.map((item, i) => (
        <div key={i} style={{
          display: "flex", gap: "16px", alignItems: "flex-start",
          background: "var(--off-white)", borderLeft: `4px solid ${accent}`,
          padding: "18px 22px",
        }}>
          <div style={{
            flexShrink: 0, width: "28px", height: "28px",
            background: accent, color: "#fff",
            fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center",
            marginTop: "1px",
          }}>{i + 1}</div>
          <p style={{
            fontFamily: "Inter, sans-serif", fontSize: "15px",
            lineHeight: 1.8, color: "var(--gray-600)", paddingTop: "3px",
          }}>{item}</p>
        </div>
      ))}
    </div>
  );
}

function TujuanBlock({ items, intro }: { items: string[]; intro: string }) {
  return (
    <div style={{ maxWidth: "860px" }}>
      <p style={{
        fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8,
        color: "var(--gray-600)", marginBottom: "24px",
      }}>{intro}</p>
      <div style={{ display: "flex", flexDirection: "column" as const, gap: "14px" }}>
        {items.map((obj, i) => (
          <div key={i} style={{
            display: "flex", gap: "20px", alignItems: "flex-start",
            background: "#fff", border: "1px solid var(--gray-200)",
            borderTop: "3px solid var(--orange)", padding: "24px 22px",
          }}>
            <div style={{
              flexShrink: 0, width: "40px", height: "40px",
              background: "var(--orange)", color: "#fff",
              fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{i + 1}</div>
            <p style={{
              fontFamily: "Inter, sans-serif", fontSize: "15px",
              lineHeight: 1.8, color: "var(--gray-600)", paddingTop: "8px",
            }}>{obj}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Tab header strip ──────────────────────────────────────────
function TabHeader({ icon, title, subtitle, color }: {
  icon: React.ReactNode; title: string; subtitle: string; color: string;
}) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "20px",
      padding: "28px 32px",
      background: "var(--off-white)", border: "1px solid var(--gray-200)",
      borderLeft: `6px solid ${color}`, marginBottom: "52px",
    }}>
      <div style={{
        flexShrink: 0, width: "48px", height: "48px",
        background: color, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        borderRadius: "2px",
      }}>{icon}</div>
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700,
          letterSpacing: "0.16em", textTransform: "uppercase" as const,
          color, marginBottom: "3px",
        }}>{subtitle}</p>
        <strong style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(15px,2vw,20px)",
          fontWeight: 700, color: "var(--navy)",
        }}>{title}</strong>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB: FITB (PERTAMA / PALING ATAS)
// ─────────────────────────────────────────────────────────────
function FitbTab() {
  const { t } = useLanguage();
  const visi = t("vmt.fitb.visi");
  const misi: string[] = [
    t("vmt.fitb.misi.0"),
    t("vmt.fitb.misi.1"),
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "0" }}>
      <TabHeader
        color="#4a7c59"
        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        title={t("vmt.fitb.headerTitle")}
        subtitle={t("vmt.fitb.headerSub")}
      />

      <SectionLabel kicker={t("vmt.labels.visi")} title={t("vmt.fitb.visiTitle")} accent="#4a7c59" />
      <VisiBlock text={visi} />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.misi")} title={t("vmt.fitb.misiTitle")} accent="#4a7c59" />
      <MisiBlock items={misi} accent="#4a7c59" />

      <SectionDivider />

      <div style={{ marginTop: "28px", maxWidth: "860px" }}>
        <a href="https://fitb.itb.ac.id" target="_blank" rel="noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "#4a7c59", color: "#fff", fontFamily: "Inter, sans-serif",
          fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em",
          textTransform: "uppercase" as const, padding: "12px 22px",
          textDecoration: "none", transition: "background 0.2s",
        }}
          onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#3a6249"}
          onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "#4a7c59"}
        >
          {t("vmt.fitb.link")}
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "13px", height: "13px" }}>
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB: Departemen / S1
// ─────────────────────────────────────────────────────────────
function DeptTab() {
  const { t } = useLanguage();
  const OBJECTIVE_COUNT = 5;
  const objectives = Array.from({ length: OBJECTIVE_COUNT }, (_, i) =>
    t(`profile.visionMission.objectives.items.${i}`)
  );
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "0" }}>
      <TabHeader
        color="var(--navy)"
        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>}
        title={t("vmt.dept.headerTitle")}
        subtitle={t("vmt.dept.headerSub")}
      />

      <SectionLabel kicker={t("vmt.labels.visi")} title={t("profile.visionMission.vision.title")} />
      <VisiBlock text={t("profile.visionMission.vision.text")} />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.misi")} title={t("profile.visionMission.mission.title")} />
      <div style={{
        background: "var(--off-white)", padding: "32px 36px",
        borderLeft: "4px solid var(--blue)", maxWidth: "860px",
      }}>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)" }}>
          {t("profile.visionMission.mission.text")}
        </p>
      </div>

      <SectionDivider />

      <SectionLabel kicker={t("profile.visionMission.objectives.kicker")} title={t("profile.visionMission.objectives.title")} />
      <TujuanBlock
        intro={t("profile.visionMission.objectives.intro")}
        items={objectives}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB: Program Magister S2
// ─────────────────────────────────────────────────────────────
function MasterTab() {
  const { t } = useLanguage();
  const misi: string[] = Array.from({ length: 4 }, (_, i) => t(`vmt.master.misi.${i}`));
  const tujuan: string[] = Array.from({ length: 2 }, (_, i) => t(`vmt.master.tujuan.${i}`));
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "0" }}>
      <TabHeader
        color="var(--blue)"
        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "24px", height: "24px" }}><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" /></svg>}
        title={t("vmt.master.headerTitle")}
        subtitle={t("vmt.master.headerSub")}
      />

      <SectionLabel kicker={t("vmt.labels.visi")} title={t("vmt.labels.visiTitle")} accent="var(--blue)" />
      <VisiBlock text={t("vmt.master.visi")} />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.misi")} title={t("vmt.labels.misiTitle")} accent="var(--blue)" />
      <MisiBlock items={misi} accent="var(--blue)" />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.tujuan")} title={t("vmt.labels.tujuanTitle")} accent="var(--orange)" />
      <TujuanBlock intro={t("vmt.master.tujuanIntro")} items={tujuan} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB: Program Doktor S3
// ─────────────────────────────────────────────────────────────
function DoctorTab() {
  const { t } = useLanguage();
  const misi: string[] = Array.from({ length: 4 }, (_, i) => t(`vmt.doctor.misi.${i}`));
  const tujuan: string[] = Array.from({ length: 2 }, (_, i) => t(`vmt.doctor.tujuan.${i}`));
  return (
    <div style={{ display: "flex", flexDirection: "column" as const, gap: "0" }}>
      <TabHeader
        color="var(--orange)"
        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
        title={t("vmt.doctor.headerTitle")}
        subtitle={t("vmt.doctor.headerSub")}
      />

      <SectionLabel kicker={t("vmt.labels.visi")} title={t("vmt.labels.visiTitle")} accent="var(--orange)" />
      <VisiBlock text={t("vmt.doctor.visi")} />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.misi")} title={t("vmt.labels.misiTitle")} accent="var(--blue)" />
      <MisiBlock items={misi} accent="var(--blue)" />

      <SectionDivider />

      <SectionLabel kicker={t("vmt.labels.tujuan")} title={t("vmt.labels.tujuanTitle")} accent="var(--orange)" />
      <TujuanBlock intro={t("vmt.doctor.tujuanIntro")} items={tujuan} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────
export function VisionMissionPage({ onNavigate }: PageProps) {
  const [activeTab, setActiveTab] = useState("fitb");
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`vmt-section-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div>
      <style>{`
        @media (max-width: 768px) {
          .vmt-fitb-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .vmt-subnav-btn { padding: 14px 14px !important; font-size: 10px !important; letter-spacing: 0.05em !important; }
        }
      `}</style>

      <Breadcrumb
        items={[
          { label: t("nav.profile"), page: "profile" },
          { label: t("profile.visionMission.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("profile.visionMission.kicker")}
        title={t("profile.visionMission.title")}
        subtitle={t("vmt.pageSubtitle")}
      />

      {/* ── Sticky sub-nav ── */}
      <div style={{
        position: "sticky", top: "var(--header-h)", zIndex: 50,
        background: "var(--navy)", borderBottom: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
      }}>
        <div className="gd-container">
          <div style={{ display: "flex", overflowX: "auto" as const, scrollbarWidth: "none" as const }}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const accentMap: Record<string, string> = {
                fitb:   "#4a7c59",
                dept:   "var(--navy-mid,#1a3a6d)",
                master: "var(--blue)",
                doctor: "var(--orange)",
              };
              return (
                <button
                  key={tab.id}
                  className="vmt-subnav-btn"
                  onClick={() => scrollTo(tab.id)}
                  style={{
                    flexShrink: 0,
                    fontFamily: "Inter, sans-serif", fontSize: "13px",
                    fontWeight: 600, letterSpacing: "0.06em",
                    textTransform: "uppercase" as const,
                    color: isActive ? "#fff" : "rgba(255,255,255,0.5)",
                    padding: "16px 24px", background: "none", border: "none",
                    borderBottom: isActive ? `3px solid ${accentMap[tab.id]}` : "3px solid transparent",
                    cursor: "pointer",
                    transition: "color 0.2s, border-color 0.2s",
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  {t(tab.labelKey)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* All sections rendered, scroll-targeted */}
      <section id="vmt-section-fitb" className="gd-page-section">
        <div className="gd-container"><FitbTab /></div>
      </section>

      <section id="vmt-section-dept" style={{
        padding: "72px 0", background: "var(--off-white)",
        borderTop: "3px solid var(--navy)",
      }}>
        <div className="gd-container"><DeptTab /></div>
      </section>

      <section id="vmt-section-master" style={{
        padding: "72px 0", background: "#fff",
        borderTop: "3px solid var(--blue)",
      }}>
        <div className="gd-container"><MasterTab /></div>
      </section>

      <section id="vmt-section-doctor" style={{
        padding: "72px 0", background: "var(--off-white)",
        borderTop: "3px solid var(--orange)",
      }}>
        <div className="gd-container"><DoctorTab /></div>
      </section>

    </div>
  );
}