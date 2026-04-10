import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

const OBJECTIVE_COUNT = 5;

export function VisionMissionPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();

  const objectives = Array.from({ length: OBJECTIVE_COUNT }, (_, i) =>
    t(`profile.visionMission.objectives.items.${i}`)
  );

  return (
    <div>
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
        subtitle={t("profile.visionMission.subtitle")}
      />

      <section className="gd-page-section">
        <div className="gd-container">
          {/* Vision */}
          <div style={{ marginBottom: "64px" }}>
            <p className="gd-section-kicker">{t("profile.visionMission.vision.kicker")}</p>
            <h2 className="gd-section-title">{t("profile.visionMission.vision.title")}</h2>
            <div className="gd-section-divider" />
            <div style={{ background: "var(--navy)", padding: "48px", borderLeft: "6px solid var(--orange)", maxWidth: "860px" }}>
              <svg viewBox="0 0 40 32" fill="none" style={{ width: "40px", height: "32px", color: "var(--orange)", marginBottom: "20px", opacity: 0.6 }} aria-hidden="true">
                <path d="M0 32V20C0 14.667 1.333 10.333 4 7 6.667 3.667 10.667 1.333 16 0l2 4C14 5.333 12.333 7 11 9c-1.333 2-2 4.333-2 7h7v16H0zm22 0V20c0-5.333 1.333-9.667 4-13 2.667-3.333 6.667-5.667 12-7l2 4c-4 1.333-5.667 3-5 5-.667 2-1 4.333-1 7h7v16H22z" fill="currentColor" />
              </svg>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "17px", fontWeight: 500, lineHeight: 1.8, color: "rgba(255,255,255,0.88)", fontStyle: "italic" }}>
                {t("profile.visionMission.vision.text")}
              </p>
            </div>
          </div>

          {/* Mission */}
          <div style={{ marginBottom: "64px" }}>
            <p className="gd-section-kicker">{t("profile.visionMission.mission.kicker")}</p>
            <h2 className="gd-section-title">{t("profile.visionMission.mission.title")}</h2>
            <div className="gd-section-divider" />
            <div style={{ background: "var(--off-white)", padding: "40px", borderLeft: "6px solid var(--blue)", maxWidth: "860px" }}>
              <p style={{ fontSize: "16px", lineHeight: 1.8, color: "var(--gray-600)" }}>
                {t("profile.visionMission.mission.text")}
              </p>
            </div>
          </div>

          {/* Program Objectives */}
          <div>
            <p className="gd-section-kicker">{t("profile.visionMission.objectives.kicker")}</p>
            <h2 className="gd-section-title">{t("profile.visionMission.objectives.title")}</h2>
            <div className="gd-section-divider" />
            <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: "28px", maxWidth: "700px" }}>
              {t("profile.visionMission.objectives.intro")}
            </p>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px", maxWidth: "860px" }}>
              {objectives.map((obj, i) => (
                <div key={i} style={{ display: "flex", gap: "20px", alignItems: "flex-start", background: "var(--white)", border: "1px solid var(--gray-200)", padding: "24px" }}>
                  <div style={{ flexShrink: 0, width: "40px", height: "40px", background: "var(--orange)", color: "var(--white)", fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {i + 1}
                  </div>
                  <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--gray-600)", paddingTop: "8px" }}>{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}