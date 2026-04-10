import { useState } from "react";
import { useLanguage } from "../../i18n";

interface HistorySectionProps {
  onNavigate?: (page: string) => void;
}

const TIMELINE_COUNT = 6;
const STAT_KEYS = [
  { value: "1950",   key: "stats.founded" },
  { value: "75+",    key: "stats.years" },
  { value: "3,000+", key: "stats.alumni" },
  { value: "4",      key: "stats.groups" },
];

export function HistorySection({ onNavigate }: HistorySectionProps) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { t } = useLanguage();

  const timeline = Array.from({ length: TIMELINE_COUNT }, (_, i) => ({
    year: t(`home.history.timeline.${i}.year`),
    event: t(`home.history.timeline.${i}.event`),
  }));

  return (
    <section id="history" className="gd-history" aria-labelledby="history-heading">
      <div className="gd-container">
        <div className="gd-history-layout">
          {/* Left: heading + intro */}
          <div className="gd-history-intro">
            <p className="gd-section-kicker">{t("home.history.kicker")}</p>
            <h2 id="history-heading" className="gd-section-title">
              {t("home.history.title")}
            </h2>
            <div className="gd-section-divider" />
            <p className="gd-history-body">{t("home.history.body1")}</p>
            <p className="gd-history-body">{t("home.history.body2")}</p>
            <button className="gd-btn gd-btn--primary" onClick={() => onNavigate?.("academics")}>
              {t("home.history.cta")}
            </button>

            {/* Stats */}
            <div className="gd-history-stats">
              {STAT_KEYS.map((s) => (
                <div key={s.key} className="gd-history-stat">
                  <span className="gd-stat-value">{s.value}</span>
                  <span className="gd-stat-label">{t(`home.history.${s.key}`)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: timeline */}
          <div className="gd-timeline" aria-label="Department history timeline">
            <div className="gd-timeline-line" aria-hidden="true" />
            {timeline.map((item, i) => (
              <div key={i} className={`gd-timeline-item ${expanded === i ? "expanded" : ""}`}>
                <button className="gd-timeline-trigger" aria-expanded={expanded === i}
                  onClick={() => setExpanded(expanded === i ? null : i)}>
                  <div className="gd-timeline-dot" aria-hidden="true" />
                  <span className="gd-timeline-year">{item.year}</span>
                  <svg className="gd-timeline-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                    <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="gd-timeline-body" aria-hidden={expanded !== i}>
                  <p>{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}