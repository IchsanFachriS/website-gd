import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../../i18n";

interface HistoryProps {
  onNavigate?: (page: string) => void;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, on } = useReveal();
  return (
    <div ref={ref} style={{ opacity: on ? 1 : 0, transform: on ? "translateY(0)" : "translateY(28px)", transition: `opacity .75s ease ${delay}ms, transform .75s cubic-bezier(.16,1,.3,1) ${delay}ms` }}>
      {children}
    </div>
  );
}

export function History({ onNavigate }: HistoryProps) {
  const { t } = useLanguage();
  const [activeYear, setActiveYear] = useState(0);

  const h = t("home.history") as unknown as Record<string, unknown>;
  const stats = h.stats as Record<string, string>;
  // Single source of truth — timeline from home.history.timeline
  const timeline = (h.timeline as Array<{ year: string; event: string }>) || [];

  const STAT_VALUES = ["1950", "75+", "3,000+", "4"];
  const STAT_KEYS: (keyof typeof stats)[] = ["founded", "years", "alumni", "groups"];

  return (
    <section id="history" className="gd-history">
      <style>{`
        .gd-history { background: var(--navy); color: #fff; overflow: hidden; position: relative; }
        .gd-history::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px); background-size: 48px 48px; pointer-events: none; }
        .gd-history-inner { max-width: 1200px; margin: 0 auto; padding: 96px 80px; position: relative; z-index: 1; }
        .gd-history-header { display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: end; margin-bottom: 60px; }
        .gd-history-kicker { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--orange); margin-bottom: 10px; }
        .gd-history-title { font-family: var(--font-display); font-size: clamp(24px, 3vw, 38px); font-weight: 800; color: #fff; line-height: 1.12; letter-spacing: -.02em; margin: 0; max-width: 580px; }
        .gd-history-body-text { font-size: 14px; line-height: 1.8; color: rgba(255,255,255,.5); max-width: 400px; }
        .gd-history-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid rgba(255,255,255,.1); padding-top: 32px; margin-top: 40px; }
        .gd-history-stat { padding-right: 20px; border-right: 1px solid rgba(255,255,255,.1); margin-right: 20px; }
        .gd-history-stat:last-child { border-right: none; margin-right: 0; padding-right: 0; }
        .gd-history-stat-val { font-family: var(--font-display); font-size: clamp(24px, 3vw, 36px); font-weight: 800; color: var(--orange); line-height: 1; }
        .gd-history-stat-lbl { font-family: var(--font-display); font-size: 10px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.3); margin-top: 6px; }
        .gd-history-timeline { display: grid; grid-template-columns: 240px 1fr; gap: 0; border-top: 1px solid rgba(255,255,255,.08); padding-top: 56px; margin-top: 56px; }
        .gd-history-year-list { display: flex; flex-direction: column; gap: 0; border-right: 1px solid rgba(255,255,255,.08); padding-right: 40px; }
        .gd-history-year-btn { background: none; border: none; color: rgba(255,255,255,.35); font-family: var(--font-display); font-size: 14px; font-weight: 700; letter-spacing: .06em; cursor: pointer; padding: 12px 0; text-align: left; border-left: 3px solid transparent; padding-left: 16px; transition: color .2s, border-color .2s; }
        .gd-history-year-btn:hover { color: rgba(255,255,255,.7); }
        .gd-history-year-btn.active { color: var(--orange); border-left-color: var(--orange); }
        .gd-history-event { padding-left: 56px; }
        .gd-history-event-year { font-family: var(--font-display); font-size: 56px; font-weight: 800; color: rgba(255,255,255,.07); line-height: 1; margin-bottom: 16px; letter-spacing: -.03em; }
        .gd-history-event-text { font-size: 16px; line-height: 1.85; color: rgba(255,255,255,.7); max-width: 560px; }
        .gd-history-cta { margin-top: 56px; padding-top: 40px; border-top: 1px solid rgba(255,255,255,.08); display: flex; gap: 16px; align-items: center; }
        .gd-history-cta-btn { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; background: var(--orange); color: #fff; border: none; padding: 14px 28px; cursor: pointer; transition: background .2s; }
        .gd-history-cta-btn:hover { background: #e04500; }
        @media (max-width: 1024px) {
          .gd-history-inner { padding: 72px 40px; }
          .gd-history-header { grid-template-columns: 1fr; gap: 24px; }
          .gd-history-timeline { grid-template-columns: 1fr; }
          .gd-history-year-list { flex-direction: row; flex-wrap: wrap; gap: 8px; border-right: none; border-bottom: 1px solid rgba(255,255,255,.08); padding-right: 0; padding-bottom: 24px; margin-bottom: 32px; }
          .gd-history-year-btn { border-left: none; border-bottom: 3px solid transparent; padding-left: 0; padding-bottom: 8px; }
          .gd-history-year-btn.active { border-left: none; border-bottom-color: var(--orange); }
          .gd-history-event { padding-left: 0; }
          .gd-history-stats { grid-template-columns: repeat(2, 1fr); gap: 24px; }
          .gd-history-stat { border-right: none; margin-right: 0; padding-right: 0; padding-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,.08); }
          .gd-history-stat:nth-child(2n) { border-bottom-color: rgba(255,255,255,.08); }
          .gd-history-stat:last-child, .gd-history-stat:nth-last-child(2) { border-bottom: none; }
        }
        @media (max-width: 640px) {
          .gd-history-inner { padding: 56px 20px; }
          .gd-history-stats { grid-template-columns: repeat(2, 1fr); }
          .gd-history-event-year { font-size: 40px; }
        }
      `}</style>

      <div className="gd-history-inner">
        {/* Header */}
        <Reveal>
          <div className="gd-history-header">
            <div>
              <p className="gd-history-kicker">{h.kicker as string}</p>
              <h2 className="gd-history-title">{h.title as string}</h2>
            </div>
            <div>
              <p className="gd-history-body-text">{h.body1 as string}</p>
            </div>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={80}>
          <div className="gd-history-stats">
            {STAT_VALUES.map((val, i) => (
              <div key={i} className="gd-history-stat">
                <div className="gd-history-stat-val">{val}</div>
                <div className="gd-history-stat-lbl">{stats[STAT_KEYS[i]]}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Timeline */}
        <Reveal delay={120}>
          <div className="gd-history-timeline">
            {/* Year list */}
            <div className="gd-history-year-list">
              {timeline.map((item, i) => (
                <button
                  key={i}
                  className={`gd-history-year-btn${activeYear === i ? " active" : ""}`}
                  onClick={() => setActiveYear(i)}
                >
                  {item.year}
                </button>
              ))}
            </div>

            {/* Event display */}
            {timeline[activeYear] && (
              <div className="gd-history-event" key={activeYear}>
                <div className="gd-history-event-year">{timeline[activeYear].year}</div>
                <p className="gd-history-event-text">{timeline[activeYear].event}</p>
              </div>
            )}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={160}>
          <div className="gd-history-cta">
            <button className="gd-history-cta-btn" onClick={() => onNavigate?.("academics")}>
              {h.cta as string}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Alias — untuk kompatibilitas dengan App.tsx yang import { HistorySection }
export { History as HistorySection };
