import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

export function OurHistoryPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();

  const timeline = tr<{ year: string; event: string }[]>("profile.ourHistory.timeline", []);

  const stats = ["founded", "years", "alumni", "groups"].map((key) => ({
    value: t(`profile.ourHistory.statValues.${key}`),
    label: t(`profile.ourHistory.stats.${key}`),
  }));

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: `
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
          margin-top: 32px;
        }
        @media (max-width: 900px) {
          .history-layout { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 480px) {
          .history-stats-grid { gap: 14px; }
        }
        .history-timeline { position: relative; }
        .history-timeline-item { background: var(--off-white); border-radius: 14px; padding: 20px 28px; }
        .history-timeline { display: grid; gap: 12px; }
      ` }} />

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
              <p className="page-text">
                {t("profile.ourHistory.about.body1")}
              </p>
              <p className="page-text">
                {t("profile.ourHistory.about.body2")}
              </p>
              <div className="history-stats-grid">
                {stats.map((s) => (
                  <div key={s.label}>
                    <span className="history-stat-value">{s.value}</span>
                    <span className="history-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="history-timeline">
              {timeline.map((item, i) => (
                <div key={i} className="history-timeline-item">
                    <span className="history-year">{item.year}</span>
                    <p className="history-event">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}