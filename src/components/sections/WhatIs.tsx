import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../../i18n";

interface WhatIsProps {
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

export function WhatIs({ onNavigate }: WhatIsProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const wi = t("home.whatIs") as unknown as Record<string, unknown>;
  const tabs = (wi.tabs as Array<{ label: string; title: string; body: string }>) || [];
  const iupStats = (wi.iupStats as Array<{ label: string; value: string }>) || [];
  const iupHighlights = (wi.iupHighlights as string[]) || [];
  const IUP_TAB = tabs.length - 1; // last tab is IUP

  return (
    <section id="what-is" className="gd-whatis">
      <style>{`
        .gd-whatis { background: #fff; }
        .gd-whatis-inner { max-width: 1200px; margin: 0 auto; padding: 80px; }
        .gd-whatis-kicker { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--orange); margin-bottom: 12px; }
        .gd-whatis-tabnav { display: flex; gap: 0; border-bottom: 2px solid #e8e8e8; margin-bottom: 40px; overflow-x: auto; scrollbar-width: none; }
        .gd-whatis-tabnav::-webkit-scrollbar { display: none; }
        .gd-whatis-tab { flex-shrink: 0; font-family: var(--font-display); font-size: 13px; font-weight: 600; letter-spacing: .04em; color: #aaa; background: none; border: none; border-bottom: 3px solid transparent; padding: 14px 22px 11px; cursor: pointer; transition: color .2s, border-color .2s; white-space: nowrap; }
        .gd-whatis-tab:hover { color: var(--navy); }
        .gd-whatis-tab.active { color: var(--navy); border-bottom-color: var(--orange); }
        .gd-whatis-panel { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
        .gd-whatis-panel-title { font-family: var(--font-display); font-size: clamp(22px, 2.8vw, 34px); font-weight: 800; color: var(--navy); line-height: 1.15; margin-bottom: 20px; letter-spacing: -.02em; }
        .gd-whatis-panel-body { font-size: 15px; line-height: 1.85; color: #555; }
        .gd-whatis-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 32px; }
        .gd-whatis-btn-primary { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; background: var(--orange); color: #fff; border: none; padding: 13px 24px; cursor: pointer; transition: background .2s; }
        .gd-whatis-btn-primary:hover { background: #e04500; }
        .gd-whatis-btn-outline { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; background: transparent; color: var(--navy); border: 2px solid var(--navy); padding: 11px 24px; cursor: pointer; transition: background .2s, color .2s; }
        .gd-whatis-btn-outline:hover { background: var(--navy); color: #fff; }
        .gd-whatis-visual { position: relative; }
        .gd-whatis-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; }
        .gd-whatis-iup-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 20px; }
        .gd-whatis-iup-stat { background: #f5f4f1; padding: 16px; border-left: 3px solid var(--orange); }
        .gd-whatis-iup-stat-val { font-family: var(--font-display); font-size: 22px; font-weight: 800; color: var(--navy); line-height: 1; }
        .gd-whatis-iup-stat-lbl { font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: #999; margin-top: 4px; }
        .gd-whatis-iup-badge { display: inline-flex; align-items: center; gap: 6px; background: var(--orange); color: #fff; font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: 6px 14px; margin-bottom: 16px; }
        .gd-whatis-iup-highlights { list-style: none; padding: 0; margin: 16px 0 0; display: flex; flex-direction: column; gap: 8px; }
        .gd-whatis-iup-highlights li { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; color: #555; line-height: 1.5; }
        .gd-whatis-iup-highlights li::before { content: "✓"; color: var(--orange); font-weight: 700; flex-shrink: 0; }
        @media (max-width: 1024px) {
          .gd-whatis-inner { padding: 60px 40px; }
          .gd-whatis-panel { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 640px) {
          .gd-whatis-inner { padding: 48px 20px; }
          .gd-whatis-tab { font-size: 12px; padding: 12px 14px 10px; }
        }
      `}</style>

      <div className="gd-whatis-inner">
        <Reveal>
          <p className="gd-whatis-kicker">{wi.sectionKicker as string}</p>
        </Reveal>

        {/* Tab nav */}
        <Reveal delay={80}>
          <div className="gd-whatis-tabnav" role="tablist">
            {tabs.map((tab, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={activeTab === i}
                className={`gd-whatis-tab${activeTab === i ? " active" : ""}`}
                onClick={() => setActiveTab(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Panels */}
        {tabs.map((tab, i) => (
          <div key={i} style={{ display: activeTab === i ? "block" : "none" }}>
            <div className="gd-whatis-panel">
              {/* Text side */}
              <div>
                <h2 className="gd-whatis-panel-title">{tab.title}</h2>
                <p className="gd-whatis-panel-body">{tab.body}</p>

                {i === IUP_TAB && (
                  <ul className="gd-whatis-iup-highlights">
                    {iupHighlights.map((hl, j) => <li key={j}>{hl}</li>)}
                  </ul>
                )}

                <div className="gd-whatis-cta">
                  {i === IUP_TAB ? (
                    <>
                      <button className="gd-whatis-btn-primary" onClick={() => onNavigate?.("iup")}>{wi.exploreIUP as string}</button>
                      <button className="gd-whatis-btn-outline" onClick={() => onNavigate?.("contact-us")}>{t("common.contactUs") as string}</button>
                    </>
                  ) : (
                    <>
                      <button className="gd-whatis-btn-primary" onClick={() => onNavigate?.("what-is-geodesy")}>{t("common.learnMore") as string}</button>
                      <button className="gd-whatis-btn-outline" onClick={() => onNavigate?.("research")}>{wi.researchGroups as string}</button>
                    </>
                  )}
                </div>
              </div>

              {/* Visual side */}
              <div className="gd-whatis-visual">
                {i === IUP_TAB ? (
                  <div>
                    <div className="gd-whatis-iup-badge">
                      {wi.iupBatchLabel as string}
                    </div>
                    <div style={{ fontSize: "13px", color: "#777", marginBottom: "20px" }}>{wi.iupBatchDate as string}</div>
                    <div className="gd-whatis-iup-stats">
                      {iupStats.map((s, j) => (
                        <div key={j} className="gd-whatis-iup-stat">
                          <div className="gd-whatis-iup-stat-val">{s.value}</div>
                          <div className="gd-whatis-iup-stat-lbl">{s.label}</div>
                        </div>
                      ))}
                    </div>
                    <img
                      className="gd-whatis-img"
                      src="img/iup/iup-overview.jpg"
                      alt="IUP Program"
                      onError={e => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80"; }}
                    />
                  </div>
                ) : (
                  <img
                    className="gd-whatis-img"
                    src={[
                      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&q=85",
                      "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=85",
                      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
                      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=85",
                    ][Math.min(i, 3)]}
                    alt={tab.title}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export { WhatIs as WhatIsSection };
