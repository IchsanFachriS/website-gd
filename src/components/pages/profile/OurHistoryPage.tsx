import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

const TIMELINE_COUNT = 6;

export function OurHistoryPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();

  const timeline = Array.from({ length: TIMELINE_COUNT }, (_, i) => ({
    year: t(`profile.ourHistory.timeline.${i}.year`),
    event: t(`profile.ourHistory.timeline.${i}.event`),
  }));

  const stats = [
    { value: "1950",    label: t("profile.ourHistory.stats.founded") },
    { value: "75+",     label: t("profile.ourHistory.stats.years") },
    { value: "3,000+",  label: t("profile.ourHistory.stats.alumni") },
    { value: "4",       label: t("profile.ourHistory.stats.groups") },
  ];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("nav.profile"), page: "profile" },
          { label: t("profile.ourHistory.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("profile.ourHistory.kicker")}
        title={t("profile.ourHistory.title")}
        subtitle={t("profile.ourHistory.subtitle")}
      />

      <section className="gd-page-section">
        <div className="gd-container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
            {/* Intro */}
            <div>
              <p className="gd-section-kicker">{t("profile.ourHistory.about.kicker")}</p>
              <h2 className="gd-section-title">{t("profile.ourHistory.about.title")}</h2>
              <div className="gd-section-divider" />
              <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: "16px" }}>
                {t("profile.ourHistory.about.body1")}
              </p>
              <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: "32px" }}>
                {t("profile.ourHistory.about.body2")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", paddingTop: "28px", borderTop: "1px solid var(--gray-200)" }}>
                {stats.map((s) => (
                  <div key={s.label}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "34px", fontWeight: 700, color: "var(--blue)", display: "block", lineHeight: 1 }}>{s.value}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--gray-400)", marginTop: "4px", display: "block" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "15px", top: 0, bottom: 0, width: "1px", background: "linear-gradient(to bottom, var(--orange), var(--gray-200))" }} />
              {timeline.map((item, i) => (
                <div key={i} style={{ position: "relative", paddingLeft: "48px", marginBottom: "4px" }}>
                  <div style={{ paddingTop: "14px", paddingBottom: "14px", borderBottom: "1px solid var(--gray-200)" }}>
                    <div style={{ position: "absolute", left: "-33px", top: "20px", width: "10px", height: "10px", borderRadius: "50%", background: "var(--orange)", border: "2px solid var(--orange)" }} />
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, color: "var(--orange)", display: "block", marginBottom: "4px" }}>{item.year}</span>
                    <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--gray-600)" }}>{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}