import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

export function OurHistoryPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeYear, setActiveYear] = useState(0);

  const oh = t("profile.ourHistory") as unknown as Record<string, unknown>;
  const stats = oh.stats as Record<string, string>;
  const about = oh.about as Record<string, string>;

  // ── Single source of truth: reuse home.history.timeline ──
  const history = t("home.history") as unknown as Record<string, unknown>;
  const timeline = (history.timeline as Array<{ year: string; event: string }>) || [];

  const STAT_VALUES = ["1950", "75+", "3,000+", "4"];
  const STAT_KEYS: (keyof typeof stats)[] = ["founded", "years", "alumni", "groups"];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("nav.profile") as string, page: "profile" },
          { label: oh.title as string, page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={oh.kicker as string}
        title={oh.title as string}
        subtitle={oh.subtitle as string}
      />

      <style>{`
        .ohp-about { background: #f8f6f2; padding: 80px; }
        .ohp-about-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }
        .ohp-about-kicker { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--orange); margin-bottom: 10px; }
        .ohp-about-title { font-family: var(--font-display); font-size: clamp(24px, 3vw, 38px); font-weight: 800; color: var(--navy); line-height: 1.12; letter-spacing: -.02em; margin-bottom: 24px; }
        .ohp-about-body { font-size: 15px; line-height: 1.85; color: #555; margin-bottom: 16px; }
        .ohp-stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .ohp-stat { background: #fff; padding: 24px; border-left: 3px solid var(--orange); }
        .ohp-stat-val { font-family: var(--font-display); font-size: 28px; font-weight: 800; color: var(--navy); line-height: 1; margin-bottom: 4px; }
        .ohp-stat-lbl { font-family: var(--font-display); font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #999; }
        .ohp-timeline-section { background: var(--navy); padding: 80px; }
        .ohp-timeline-inner { max-width: 1200px; margin: 0 auto; }
        .ohp-tl-grid { display: grid; grid-template-columns: 220px 1fr; gap: 0; }
        .ohp-tl-years { display: flex; flex-direction: column; border-right: 1px solid rgba(255,255,255,.08); padding-right: 40px; }
        .ohp-tl-year-btn { background: none; border: none; border-left: 3px solid transparent; padding: 12px 0 12px 16px; text-align: left; font-family: var(--font-display); font-size: 14px; font-weight: 700; letter-spacing: .04em; color: rgba(255,255,255,.3); cursor: pointer; transition: color .2s, border-color .2s; }
        .ohp-tl-year-btn:hover { color: rgba(255,255,255,.65); }
        .ohp-tl-year-btn.active { color: var(--orange); border-left-color: var(--orange); }
        .ohp-tl-event { padding-left: 56px; }
        .ohp-tl-year-big { font-family: var(--font-display); font-size: 72px; font-weight: 800; color: rgba(255,255,255,.07); line-height: 1; margin-bottom: 16px; letter-spacing: -.03em; }
        .ohp-tl-text { font-size: 16px; line-height: 1.85; color: rgba(255,255,255,.68); max-width: 560px; }
        @media (max-width: 1024px) {
          .ohp-about { padding: 60px 40px; }
          .ohp-about-inner { grid-template-columns: 1fr; gap: 48px; }
          .ohp-timeline-section { padding: 60px 40px; }
          .ohp-tl-grid { grid-template-columns: 1fr; }
          .ohp-tl-years { flex-direction: row; flex-wrap: wrap; gap: 8px; border-right: none; border-bottom: 1px solid rgba(255,255,255,.08); padding-right: 0; padding-bottom: 24px; margin-bottom: 32px; }
          .ohp-tl-year-btn { border-left: none; border-bottom: 3px solid transparent; padding: 8px 0; padding-left: 0; }
          .ohp-tl-year-btn.active { border-left: none; border-bottom-color: var(--orange); }
          .ohp-tl-event { padding-left: 0; }
        }
        @media (max-width: 640px) {
          .ohp-about { padding: 48px 20px; }
          .ohp-timeline-section { padding: 48px 20px; }
          .ohp-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .ohp-tl-year-big { font-size: 48px; }
        }
      `}</style>

      {/* About */}
      <section className="ohp-about">
        <div className="ohp-about-inner">
          <div>
            <p className="ohp-about-kicker">{about.kicker}</p>
            <h2 className="ohp-about-title">{about.title}</h2>
            <p className="ohp-about-body">{about.body1}</p>
            <p className="ohp-about-body">{about.body2}</p>
          </div>
          <div className="ohp-stats-grid">
            {STAT_VALUES.map((val, i) => (
              <div key={i} className="ohp-stat">
                <div className="ohp-stat-val">{val}</div>
                <div className="ohp-stat-lbl">{stats[STAT_KEYS[i]]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline — shared data from home.history.timeline */}
      <section className="ohp-timeline-section">
        <div className="ohp-timeline-inner">
          <div className="ohp-tl-grid">
            <div className="ohp-tl-years">
              {timeline.map((item, i) => (
                <button
                  key={i}
                  className={`ohp-tl-year-btn${activeYear === i ? " active" : ""}`}
                  onClick={() => setActiveYear(i)}
                >
                  {item.year}
                </button>
              ))}
            </div>
            {timeline[activeYear] && (
              <div className="ohp-tl-event" key={activeYear}>
                <div className="ohp-tl-year-big">{timeline[activeYear].year}</div>
                <p className="ohp-tl-text">{timeline[activeYear].event}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
