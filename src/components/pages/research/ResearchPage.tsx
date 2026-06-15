import { useState, useEffect, useRef } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { imgUrl } from "../../../utils/basePath";
import { useLanguage } from "../../../i18n";

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on };
}

function Reveal({ children, delay = 0, dir = "up", style: ext = {} }: { children: React.ReactNode; delay?: number; dir?: "up" | "left" | "right" | "none"; style?: React.CSSProperties; }) {
  const { ref, on } = useReveal();
  const from = dir === "left" ? "translateX(-40px)" : dir === "right" ? "translateX(40px)" : dir === "none" ? "none" : "translateY(36px)";
  return (
    <div ref={ref} style={{ opacity: on ? 1 : 0, transform: on ? "translate(0,0)" : from, transition: `opacity 0.8s ease ${delay}ms, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms`, ...ext }}>
      {children}
    </div>
  );
}

export function ResearchPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [hovLab, setHovLab] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState(0);

  // Pull from translations
  const ov = t("research.overview") as unknown as Record<string, unknown>;
  const stats = (ov.stats as Array<{ value: string; label: string }>) || [];
  const groups = (t("research.groups") as unknown as Array<Record<string, string>>) || [];
  const labsT = t("research.labs") as unknown as Record<string, unknown>;
  const labs = (labsT.items as Array<{ num: string; name: string; focus: string }>) || [];
  const cta = t("research.cta") as unknown as Record<string, string>;

  const groupImages = [
    imgUrl("img/kk/srig.png"),
    imgUrl("img/kk/stig.png"),
    imgUrl("img/kk/hidro.png"),
    imgUrl("img/kk/siska.png"),
  ];

  return (
    <main id="main-content" style={{ fontFamily: "'Inter', sans-serif", background: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        .res-root{--easing:cubic-bezier(.16,1,.3,1)}
        .res-hero{position:relative;min-height:calc(100vh - var(--header-h,116px));background:var(--navy);overflow:hidden;display:grid;grid-template-columns:1fr 1fr}
        .res-hero-left{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center;padding:80px 64px 80px 72px}
        .res-hero-right{position:relative;overflow:hidden}
        .res-hero-right img{width:100%;height:100%;object-fit:cover;filter:saturate(.75) brightness(.8)}
        .res-hero-right::after{content:'';position:absolute;inset:0;background:linear-gradient(to right,rgba(17,27,54,.65) 0%,transparent 40%)}
        .res-hero-rule{width:48px;height:2px;background:var(--orange);margin-bottom:28px;animation:res-rule-in .9s var(--easing) .1s both}
        @keyframes res-rule-in{from{width:0;opacity:0}to{width:48px;opacity:1}}
        .res-hero-kicker{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--orange);margin-bottom:16px;opacity:0;animation:res-fade-up .7s ease .2s both}
        .res-hero-title{font-family:'Inter',sans-serif;font-size:clamp(40px,5.5vw,72px);font-weight:800;color:#fff;line-height:1;letter-spacing:-.03em;margin-bottom:28px;opacity:0;animation:res-fade-up .8s ease .35s both}
        .res-hero-title em{font-style:normal;color:rgba(255,255,255,.4);font-weight:300}
        .res-hero-body{font-family:'Inter',sans-serif;font-size:15px;line-height:1.8;color:rgba(255,255,255,.58);max-width:420px;opacity:0;animation:res-fade-up .8s ease .5s both}
        .res-hero-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:1px solid rgba(255,255,255,.1);padding-top:28px;margin-top:36px;opacity:0;animation:res-fade-up .7s ease .65s both}
        .res-hero-stat{padding-right:16px;border-right:1px solid rgba(255,255,255,.1);margin-right:16px}
        .res-hero-stat:last-child{border-right:none}
        .res-hero-stat-val{font-family:'Inter',sans-serif;font-size:22px;font-weight:700;color:var(--orange);line-height:1}
        .res-hero-stat-lbl{font-family:'Inter',sans-serif;font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.32);margin-top:5px}
        @keyframes res-fade-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .res-hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:48px 48px;z-index:1;pointer-events:none}
        .res-groups-section{background:#f8f6f2;padding:0}
        .res-groups-tabs{display:flex;background:var(--navy-dark,#111b36);border-bottom:1px solid rgba(255,255,255,.07);overflow-x:auto;scrollbar-width:none}
        .res-groups-tabs::-webkit-scrollbar{display:none}
        .res-groups-tab{flex-shrink:0;display:flex;flex-direction:column;padding:20px 32px 18px;cursor:pointer;background:none;border:none;border-bottom:3px solid transparent;transition:border-color .2s,background .2s}
        .res-groups-tab.active{border-bottom-color:var(--orange);background:rgba(255,255,255,.04)}
        .res-groups-tab:hover:not(.active){background:rgba(255,255,255,.03)}
        .res-groups-tab-abbr{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.35);margin-bottom:4px;text-align:left}
        .res-groups-tab.active .res-groups-tab-abbr{color:var(--orange)}
        .res-groups-tab-name{font-family:'Inter',sans-serif;font-size:13px;font-weight:700;letter-spacing:.04em;color:rgba(255,255,255,.6);text-align:left}
        .res-groups-tab.active .res-groups-tab-name{color:#fff}
        .res-group-panel{display:grid;grid-template-columns:1fr 1fr;min-height:520px}
        .res-group-img{position:relative;overflow:hidden}
        .res-group-img img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.16,1,.3,1)}
        .res-group-img:hover img{transform:scale(1.04)}
        .res-group-img-overlay{position:absolute;inset:0;background:linear-gradient(135deg,rgba(17,27,54,.35) 0%,transparent 60%)}
        .res-group-abbr-badge{position:absolute;top:28px;left:28px;font-family:'Inter',sans-serif;font-size:72px;font-weight:800;color:rgba(255,255,255,.1);line-height:1;pointer-events:none;user-select:none}
        .res-group-content{background:#fff;padding:64px 60px;display:flex;flex-direction:column;justify-content:center;border-left:4px solid var(--orange)}
        .res-group-kicker{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--orange);margin-bottom:10px}
        .res-group-title{font-family:'Inter',sans-serif;font-size:clamp(20px,2.5vw,30px);font-weight:700;color:var(--navy);line-height:1.2;margin-bottom:4px}
        .res-group-subtitle{font-family:'Inter',sans-serif;font-size:14px;font-weight:400;font-style:italic;color:rgba(26,40,77,.45);margin-bottom:24px}
        .res-group-rule{width:36px;height:2px;background:var(--orange);margin-bottom:22px}
        .res-group-desc{font-family:'Inter',sans-serif;font-size:15px;line-height:1.8;color:#5a5a5a;margin-bottom:32px}
        .res-group-meta{display:flex;gap:32px;margin-bottom:32px;padding:18px 0;border-top:1px solid #e8e8e8;border-bottom:1px solid #e8e8e8}
        .res-group-meta-item{display:flex;flex-direction:column;gap:3px}
        .res-group-meta-val{font-family:'Inter',sans-serif;font-size:20px;font-weight:700;color:var(--navy);letter-spacing:-.01em}
        .res-group-meta-lbl{font-family:'Inter',sans-serif;font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9a9a9a}
        .res-group-cta{display:inline-flex;align-items:center;gap:10px;font-family:'Inter',sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--navy);background:none;border:2px solid var(--navy);padding:12px 24px;cursor:pointer;transition:background .2s,color .2s;align-self:flex-start}
        .res-group-cta:hover{background:var(--navy);color:#fff}
        .res-group-cta svg{width:14px;height:14px}
        .res-labs-section{background:#fff;padding:96px 0}
        .res-labs-header{padding:0 0 56px;max-width:1200px}
        .res-labs-header-grid{display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:end}
        .res-labs-section-num{font-family:'Inter',sans-serif;font-size:120px;font-weight:800;color:rgba(26,40,77,.05);line-height:.85;user-select:none}
        .res-labs-kicker{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--orange);margin-bottom:10px}
        .res-labs-title{font-family:'Inter',sans-serif;font-size:clamp(28px,3.5vw,44px);font-weight:800;color:var(--navy);line-height:1.05;letter-spacing:-.01em}
        .res-labs-desc{font-family:'Inter',sans-serif;font-size:14px;line-height:1.8;color:#666;max-width:400px;padding-left:20px;border-left:2px solid var(--orange)}
        .res-labs-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;background:var(--gray-200);border:1px solid var(--gray-200);max-width:1200px}
        .res-lab-card{background:var(--white);padding:32px 24px;border-top:3px solid transparent;display:flex;flex-direction:column;gap:14px;transition:border-top-color .25s,background .25s;cursor:default}
        .res-lab-card:hover{border-top-color:var(--orange);background:#f8f6f2}
        .res-lab-num{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--orange)}
        .res-lab-name{font-family:'Inter',sans-serif;font-size:14px;font-weight:700;color:var(--navy);line-height:1.35}
        .res-lab-focus{font-family:'Inter',sans-serif;font-size:12px;line-height:1.65;color:#888;flex:1}
        .res-lab-divider{width:24px;height:2px;background:var(--gray-200);margin-top:4px;transition:background .25s,width .3s}
        .res-lab-card:hover .res-lab-divider{background:var(--orange);width:36px}
        .res-cta-section{position:relative;overflow:hidden;background:var(--navy);padding:96px 0}
        .res-cta-bg{position:absolute;inset:0;object-fit:cover;width:100%;height:100%;opacity:.07;filter:grayscale(1)}
        .res-cta-accent{position:absolute;top:0;bottom:0;left:42%;width:2px;background:var(--orange);transform:skewX(-6deg);opacity:.4}
        .res-cta-inner{position:relative;z-index:2;max-width:1200px;margin:0 auto;padding:0 80px;display:grid;grid-template-columns:1fr auto;gap:80px;align-items:center}
        .res-cta-kicker{font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--orange);margin-bottom:14px}
        .res-cta-title{font-family:'Inter',sans-serif;font-size:clamp(24px,3vw,40px);font-weight:800;color:#fff;line-height:1.15;letter-spacing:-.01em;margin-bottom:16px}
        .res-cta-body{font-family:'Inter',sans-serif;font-size:14px;line-height:1.8;color:rgba(255,255,255,.5);max-width:480px}
        .res-cta-btns{display:flex;flex-direction:column;gap:12px;min-width:200px}
        .res-cta-btn-primary{font-family:'Inter',sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;background:var(--orange);color:#fff;border:none;padding:16px 28px;cursor:pointer;transition:background .2s;text-align:center}
        .res-cta-btn-primary:hover{background:#e04500}
        .res-cta-btn-secondary{font-family:'Inter',sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;background:transparent;color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.2);padding:16px 28px;cursor:pointer;transition:color .2s,border-color .2s;text-align:center}
        .res-cta-btn-secondary:hover{color:#fff;border-color:rgba(255,255,255,.6)}
        @media(max-width:1100px){.res-labs-grid{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:1024px){
          .res-hero{grid-template-columns:1fr}.res-hero-right{display:none}.res-hero-left{padding:64px 40px}
          .res-group-panel{grid-template-columns:1fr}.res-group-img{height:320px}.res-group-content{padding:48px 40px;border-left:none;border-top:4px solid var(--orange)}
          .res-labs-header-grid{grid-template-columns:1fr;gap:20px}.res-labs-section-num{display:none}
          .res-cta-inner{grid-template-columns:1fr;gap:40px;padding:0 40px}
          .res-hero-stats{grid-template-columns:repeat(2,1fr);gap:16px}
        }
        @media(max-width:768px){.res-labs-grid{grid-template-columns:1fr 1fr}}
        @media(max-width:640px){
          .res-hero-left{padding:48px 24px}.res-group-content{padding:36px 24px}.res-groups-tab{padding:16px 20px 14px}
          .res-cta-inner{padding:0 24px}.res-labs-grid{grid-template-columns:1fr}
        }
      `}</style>

      <div className="res-root">
        <Breadcrumb items={[{ label: t("research.groupsPage.title") as string, page: "research" }]} onNavigate={onNavigate} />

        {/* HERO */}
        <section className="res-hero">
          <div className="res-hero-left">
            <div className="res-hero-rule" />
            <div className="res-hero-kicker">{t("research.overview.kicker") as string}</div>
            <h1 className="res-hero-title">
              {t("research.overview.title") as string}<br />
              <em>{t("research.overview.titleItalic") as string}</em><br />
              {t("research.overview.titleLine3") as string}
            </h1>
            <p className="res-hero-body">{t("research.overview.body") as string}</p>
            <div className="res-hero-stats">
              {stats.map((s, i) => (
                <div key={i} className="res-hero-stat" style={i === stats.length - 1 ? { borderRight: "none", marginRight: 0 } : {}}>
                  <div className="res-hero-stat-val">{s.value}</div>
                  <div className="res-hero-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="res-hero-right">
            <img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90" alt="Earth from orbit" />
          </div>
        </section>

        {/* RESEARCH GROUPS */}
        <section className="res-groups-section">
          <div className="res-groups-tabs">
            {groups.map((g, i) => (
              <button key={g.id} className={`res-groups-tab${activeGroup === i ? " active" : ""}`} onClick={() => setActiveGroup(i)}>
                <span className="res-groups-tab-abbr">{g.abbr}</span>
                <span className="res-groups-tab-name">{g.shortName}</span>
              </button>
            ))}
          </div>
          {groups.map((g, i) => (
            <div key={g.id} className="res-group-panel" style={{ display: activeGroup === i ? "grid" : "none" }}>
              <div className="res-group-img">
                <img src={groupImages[i]} alt={g.name} />
                <div className="res-group-img-overlay" />
                <div className="res-group-abbr-badge">{g.abbr}</div>
              </div>
              <div className="res-group-content">
                <div className="res-group-kicker">{t("research.overview.groupsTabKicker") as string} — {g.abbr}</div>
                <h2 className="res-group-title">{g.name}</h2>
                <div className="res-group-subtitle">{g.shortName}</div>
                <div className="res-group-rule" />
                <p className="res-group-desc">{g.focus}</p>
                <div className="res-group-meta">
                  <div className="res-group-meta-item">
                    <span className="res-group-meta-val">{g.stat}</span>
                    <span className="res-group-meta-lbl">{g.statLabel}</span>
                  </div>
                </div>
                <button className="res-group-cta" onClick={() => { onNavigate("research-groups"); setTimeout(() => { const el = document.getElementById(`rg-${g.anchor}`); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" }); }, 120); }}>
                  {t("research.overview.viewGroup") as string}
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* LABS */}
        <section className="res-labs-section">
          <div className="gd-container">
            <div className="res-labs-header">
              <Reveal>
                <div className="res-labs-header-grid">
                  <div className="res-labs-section-num">02</div>
                  <div>
                    <p className="res-labs-kicker">{t("research.labs.kicker") as string}</p>
                    <h2 className="res-labs-title">{t("research.labs.title") as string}<br />{t("research.labs.title2") as string}</h2>
                  </div>
                  <div />
                  <p className="res-labs-desc">{t("research.labs.desc") as string}</p>
                </div>
              </Reveal>
            </div>
            <div className="res-labs-grid">
              {labs.map((lab, i) => (
                <div key={lab.num} className="res-lab-card" onMouseEnter={() => setHovLab(i)} onMouseLeave={() => setHovLab(null)}>
                  <span className="res-lab-num">Lab {lab.num}</span>
                  <div className="res-lab-name">{lab.name}</div>
                  <p className="res-lab-focus">{lab.focus}</p>
                  <div className="res-lab-divider" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="res-cta-section">
          <img className="res-cta-bg" src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80" alt="" aria-hidden="true" />
          <div className="res-cta-accent" />
          <div className="res-cta-inner">
            <Reveal dir="left">
              <p className="res-cta-kicker">{cta.kicker}</p>
              <h2 className="res-cta-title">{cta.title}<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,.5)" }}>{cta.titleItalic}</em></h2>
              <p className="res-cta-body">{cta.body}</p>
            </Reveal>
            <Reveal dir="right">
              <div className="res-cta-btns">
                <button className="res-cta-btn-primary" onClick={() => onNavigate("research-groups")}>{cta.btn1}</button>
                <button className="res-cta-btn-secondary" onClick={() => onNavigate("contact-us")}>{cta.btn2}</button>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}
