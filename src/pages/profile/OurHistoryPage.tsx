import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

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
      <style>{`
        .history-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        .history-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding-top: 28px;
          border-top: 1px solid var(--gray-200);
          margin-top: 32px;
        }
        @media (max-width: 900px) {
          .history-layout { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 480px) {
          .history-stats-grid { gap: 14px; }
        }
        .history-timeline { position: relative; }
        .history-timeline-line {
          position: absolute;
          left: 15px; top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, var(--orange), var(--gray-200));
        }
        .history-timeline-item { position: relative; padding-left: 48px; }
        @media (max-width: 640px) {
          .history-timeline-item { padding-left: 40px; }
          .history-timeline-line { left: 12px; }
        }
        .history-timeline-dot {
          position: absolute;
          left: -33px; top: 20px;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--orange);
          border: 2px solid var(--orange);
        }
        @media (max-width: 640px) {
          .history-timeline-dot { left: -28px; }
        }
      `}</style>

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
          <div className="history-layout">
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
              <div className="history-stats-grid">
                {stats.map((s) => (
                  <div key={s.label}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 4vw, 34px)", fontWeight: 700, color: "var(--blue)", display: "block", lineHeight: 1 }}>{s.value}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--gray-400)", marginTop: "4px", display: "block" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="history-timeline">
              <div className="history-timeline-line" />
              {timeline.map((item, i) => (
                <div key={i} className="history-timeline-item">
                  <div className="history-timeline-dot" />
                  <div style={{ paddingTop: "14px", paddingBottom: "14px", borderBottom: "1px solid var(--gray-200)" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(16px, 3vw, 18px)", fontWeight: 700, color: "var(--orange)", display: "block", marginBottom: "4px" }}>{item.year}</span>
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