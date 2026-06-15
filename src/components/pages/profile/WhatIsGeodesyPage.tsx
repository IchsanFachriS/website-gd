import { useState, useEffect, useRef } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

function useReveal(threshold = 0.12) {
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

function Reveal({ children, delay = 0, dir = "up", style: extStyle = {} }: { children: React.ReactNode; delay?: number; dir?: "up" | "left" | "right"; style?: React.CSSProperties; }) {
  const { ref, on } = useReveal();
  const from = dir === "left" ? "translateX(-32px)" : dir === "right" ? "translateX(32px)" : "translateY(32px)";
  return (
    <div ref={ref} style={{ opacity: on ? 1 : 0, transform: on ? "translate(0,0)" : from, transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(.16,1,.3,1) ${delay}ms`, ...extStyle }}>
      {children}
    </div>
  );
}

export function WhatIsGeodesyPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [hovApp, setHovApp] = useState<number | null>(null);
  const [pillActive, setPillActive] = useState(0);

  const pg = t("profile.whatIsGeodesy") as unknown as Record<string, unknown>;
  const stats = pg.stats as Record<string, string>;
  const disc = pg.disciplines as Record<string, unknown>;
  const geodesy = (disc.geodesy as Record<string, string>);
  const geomatics = (disc.geomatics as Record<string, string>);
  const apps = pg.applications as Record<string, unknown>;
  const appItems = (apps.items as Array<{ title: string; desc: string }>) || [];
  const cta = pg.cta as Record<string, string>;
  const pillars = [geodesy, geomatics];

  const APP_IMAGES = [
    "img/what-is/what-is-6.jpg",
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=85",
    "img/what-is/what-is-5.jpg",
    "img/what-is/what-is-3.jpg",
    "img/what-is/what-is-7.jpg",
    "img/banner/banner-5.jpg",
  ];

  const STAT_VALUES = ["1950", "3,000+", "4", "ASIIN"];
  const STAT_KEYS = ["established", "alumni", "groups", "accred"] as const;

  return (
    <main id="main-content" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#fff" }}>
      <Breadcrumb
        items={[
          { label: t("nav.profile") as string, page: "profile" },
          { label: pg.breadcrumb as string, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .wiq-hero{display:grid;grid-template-columns:1fr 1fr;min-height:calc(100vh - 120px);position:relative}
        .wiq-hero-text{background:var(--navy);display:flex;flex-direction:column;justify-content:flex-start;padding:72px 64px 64px;position:relative;overflow:hidden}
        .wiq-hero-photo{position:relative;overflow:hidden}
        .wiq-hero-photo img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
        .wiq-stats{display:flex;gap:0;border-top:1px solid rgba(255,255,255,.1);padding-top:28px;margin-top:auto}
        @media(max-width:1024px){.wiq-hero{grid-template-columns:1fr;min-height:auto}.wiq-hero-text{padding:56px 40px 48px}.wiq-hero-photo{height:400px;order:-1}}
        @media(max-width:640px){.wiq-hero-text{padding:40px 24px 40px}.wiq-hero-photo{height:280px}.wiq-stats{flex-wrap:wrap;gap:16px}.wiq-stat-item{flex:1 1 40%!important}}
        .wiq-section-pad{padding:88px 80px}
        .wiq-inner{max-width:1200px;margin:0 auto}
        .wiq-disc-header{padding:72px 80px 48px;border-bottom:1px solid #e8e8e8}
        .wiq-disc-header-grid{display:grid;grid-template-columns:auto 1fr;gap:48px;align-items:end;max-width:1200px}
        .wiq-disc-tabnav{display:flex;border-bottom:1px solid #e8e8e8;padding:0 80px;overflow-x:auto}
        .wiq-disc-panel{display:grid;grid-template-columns:1fr 1fr}
        .wiq-disc-img{overflow:hidden;min-height:480px;position:relative}
        .wiq-disc-img img{width:100%;height:100%;object-fit:cover;display:block}
        .wiq-disc-text{padding:64px 72px;background:#fff;display:flex;flex-direction:column;justify-content:center}
        .wiq-app-header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:48px}
        .wiq-app-feat-text{position:absolute;top:0;bottom:0;left:0;width:50%;display:flex;flex-direction:column;justify-content:center;padding:0 72px}
        .wiq-app-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;background:#ddd}
        .wiq-cta-grid{display:grid;grid-template-columns:1fr auto;align-items:center;gap:80px}
        @media(max-width:1024px){
          .wiq-section-pad{padding:64px 40px}.wiq-disc-header{padding:56px 40px 40px}.wiq-disc-header-grid{grid-template-columns:1fr;gap:24px}
          .wiq-disc-tabnav{padding:0 40px}.wiq-disc-panel{display:flex!important;flex-direction:column!important}
          .wiq-disc-img{min-height:340px!important;order:0!important}.wiq-disc-text{padding:48px 40px!important;order:1!important}
          .wiq-app-feat-text{width:65%!important;padding:0 40px!important}.wiq-app-grid{grid-template-columns:repeat(3,1fr)!important}
          .wiq-inner{padding:0 40px}.wiq-cta-grid{grid-template-columns:1fr;gap:40px}
        }
        @media(max-width:640px){
          .wiq-section-pad{padding:48px 20px}.wiq-disc-header{padding:40px 20px 32px}.wiq-disc-tabnav{padding:0 20px}
          .wiq-disc-text{padding:36px 20px!important}.wiq-app-grid{grid-template-columns:1fr 1fr!important}
          .wiq-app-feat-text{width:90%!important;padding:20px 20px 24px!important}.wiq-inner{padding:0 20px}
        }
        @media(max-width:480px){.wiq-app-grid{grid-template-columns:1fr!important}}
        @keyframes wiq-fadein{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* HERO */}
      <section className="wiq-hero">
        <div className="wiq-hero-text">
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{ position: "absolute", top: 0, left: `${10 + i * 18}%`, width: "1px", height: "100%", background: "rgba(255,255,255,.035)", pointerEvents: "none" }} />
          ))}
          <div style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--orange)", display: "flex", alignItems: "center", gap: "12px", marginBottom: "36px", opacity: 0, animation: "wiq-fadein .7s ease .1s forwards" }}>
            <span style={{ display: "block", width: "32px", height: "1px", background: "var(--orange)", flexShrink: 0 }} />
            {pg.kicker as string}
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px,4.5vw,62px)", lineHeight: 1.06, color: "#fff", marginBottom: "28px", letterSpacing: "-.02em", opacity: 0, animation: "wiq-fadein .7s ease .25s forwards" }}>
            {pg.heroTitle as string}<br />
            <em style={{ fontStyle: "italic", fontWeight: 400, color: "rgba(255,255,255,.7)" }}>{pg.heroTitleItalic as string}</em>
          </h1>
          <p style={{ fontSize: "clamp(14px,1.5vw,17px)", lineHeight: 1.8, color: "rgba(255,255,255,.58)", maxWidth: "420px", marginBottom: "48px", opacity: 0, animation: "wiq-fadein .7s ease .4s forwards" }}>
            {pg.heroSub as string}
          </p>
          <div className="wiq-stats" style={{ opacity: 0, animation: "wiq-fadein .7s ease .55s forwards" }}>
            {STAT_VALUES.map((val, i) => (
              <div key={i} className="wiq-stat-item" style={{ flex: 1, paddingRight: "16px", borderRight: i < 3 ? "1px solid rgba(255,255,255,.1)" : "none", marginRight: i < 3 ? "16px" : "0" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px,2vw,24px)", fontWeight: 700, color: "var(--orange)", lineHeight: 1 }}>{val}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.32)", marginTop: "5px" }}>{stats[STAT_KEYS[i]]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="wiq-hero-photo">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90" alt="Satellite view of Earth" />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,rgba(17,27,54,.25) 0%,transparent 30%)", pointerEvents: "none" }} />
        </div>
      </section>

      {/* DISCIPLINES */}
      <section style={{ background: "#fff" }}>
        <div className="wiq-disc-header">
          <Reveal>
            <div className="wiq-disc-header-grid">
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "10px" }}>{disc.kicker as string}</p>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px,3.5vw,48px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, letterSpacing: "-.02em", margin: 0 }}>{disc.title as string}</h2>
              </div>
              <p style={{ fontSize: "clamp(14px,1.5vw,16px)", lineHeight: 1.8, color: "#666", paddingLeft: "24px", borderLeft: "3px solid var(--orange)" }}>{disc.desc as string}</p>
            </div>
          </Reveal>
        </div>
        <div className="wiq-disc-tabnav">
          {pillars.map((p, i) => (
            <button key={i} onClick={() => setPillActive(i)} style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", whiteSpace: "nowrap", padding: "20px 28px 18px", color: pillActive === i ? "var(--navy)" : "#aaa", borderBottom: pillActive === i ? "3px solid var(--orange)" : "3px solid transparent", borderTop: "none", borderLeft: "none", borderRight: "none", background: "none", cursor: "pointer" }}>
              <span style={{ color: "var(--orange)", marginRight: "8px", fontSize: "11px" }}>{p.num}</span>{p.title}
            </button>
          ))}
        </div>
        {pillars.map((p, i) => (
          <div key={i} className="wiq-disc-panel" style={{ display: pillActive === i ? "grid" : "none" }}>
            <div className="wiq-disc-img" style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <img src={[`https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90`, `https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1400&q=90`][i]} alt={p.title} />
              <div style={{ position: "absolute", top: "20px", right: "24px", fontFamily: "var(--font-display)", fontSize: "clamp(60px,8vw,120px)", fontWeight: 800, color: "rgba(255,255,255,.1)", lineHeight: 1, pointerEvents: "none", fontStyle: "italic" }}>{p.num}</div>
            </div>
            <div className="wiq-disc-text" style={{ order: i % 2 === 0 ? 1 : 0 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "12px" }}>{disc.discipline as string} {p.num}</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px,3vw,40px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, marginBottom: "6px", letterSpacing: "-.02em" }}>{p.title}</h2>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", fontWeight: 400, fontStyle: "italic", color: "#888", marginBottom: "24px" }}>{p.sub}</h3>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
                <div style={{ width: "36px", height: "2px", background: "var(--orange)", flexShrink: 0 }} />
                <div style={{ flex: 1, height: "1px", background: "#e8e8e8" }} />
              </div>
              <p style={{ fontSize: "clamp(14px,1.5vw,16px)", lineHeight: 1.85, color: "#444" }}>{p.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* APPLICATIONS */}
      <section style={{ background: "#f5f4f1", paddingTop: "80px", paddingBottom: 0 }}>
        <div className="wiq-inner" style={{ paddingBottom: 0 }}>
          <div className="wiq-section-pad" style={{ padding: "0 0 48px" }}>
            <Reveal>
              <div className="wiq-app-header">
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "10px" }}>{apps.kicker as string}</p>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px,3vw,42px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, letterSpacing: "-.02em", margin: 0 }}>{apps.title as string}</h2>
                </div>
                <p style={{ fontSize: "14px", color: "#888", maxWidth: "360px", lineHeight: 1.7 }}>{apps.desc as string}</p>
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal>
          <div style={{ position: "relative", height: "clamp(280px,40vw,440px)", overflow: "hidden", marginBottom: "2px" }}>
            <img src={APP_IMAGES[0]} alt={appItems[0]?.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,rgba(17,27,54,.93) 0%,rgba(17,27,54,.4) 55%,transparent 100%)" }} />
            <div className="wiq-app-feat-text">
              <div style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "12px" }}>01</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px,3vw,34px)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: "12px", letterSpacing: "-.02em" }}>{appItems[0]?.title}</h3>
              <p style={{ fontSize: "clamp(13px,1.4vw,15px)", lineHeight: 1.75, color: "rgba(255,255,255,.65)" }}>{appItems[0]?.desc}</p>
            </div>
          </div>
        </Reveal>
        <div className="wiq-app-grid">
          {appItems.slice(1).map((app, i) => (
            <div key={i} style={{ position: "relative", overflow: "hidden", cursor: "default" }} onMouseEnter={() => setHovApp(i)} onMouseLeave={() => setHovApp(null)}>
              <div style={{ height: "clamp(200px,25vw,300px)", overflow: "hidden" }}>
                <img src={APP_IMAGES[i + 1]} alt={app.title} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovApp === i ? "scale(1.07)" : "scale(1)", transition: "transform .65s cubic-bezier(.16,1,.3,1)" }} />
              </div>
              <div style={{ position: "absolute", inset: 0, background: hovApp === i ? "linear-gradient(to top,rgba(17,27,54,.96) 0%,rgba(17,27,54,.5) 55%,transparent 100%)" : "linear-gradient(to top,rgba(17,27,54,.85) 0%,rgba(17,27,54,.2) 60%,transparent 100%)", transition: "background .4s" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, height: "3px", width: hovApp === i ? "100%" : "0%", background: "var(--orange)", transition: "width .5s cubic-bezier(.16,1,.3,1)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 16px 20px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 700, letterSpacing: ".15em", color: "var(--orange)", marginBottom: "5px" }}>{String(i + 2).padStart(2, "0")}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{app.title}</h3>
                <p style={{ fontSize: "12px", lineHeight: 1.6, color: "rgba(255,255,255,.65)", maxHeight: hovApp === i ? "60px" : "0", overflow: "hidden", transition: "max-height .4s ease", marginTop: hovApp === i ? "6px" : "0" }}>{app.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", overflow: "hidden", background: "var(--navy)" }} className="wiq-section-pad">
        <div style={{ position: "absolute", top: 0, right: "35%", width: "2px", height: "100%", background: "var(--orange)", transform: "skewX(-8deg)", opacity: 0.5, pointerEvents: "none" }} />
        <div className="wiq-inner">
          <div className="wiq-cta-grid">
            <Reveal dir="left">
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--orange)", marginBottom: "14px" }}>{cta.kicker}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px,3vw,38px)", fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: "-.02em", marginBottom: "14px" }}>
                {cta.title}<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,.5)" }}>{cta.titleItalic}</em>
              </h2>
              <p style={{ fontSize: "clamp(13px,1.4vw,15px)", color: "rgba(255,255,255,.5)", lineHeight: 1.75, maxWidth: "480px" }}>{cta.desc}</p>
            </Reveal>
            <Reveal dir="right">
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "180px" }}>
                <button onClick={() => onNavigate("academics")} style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", background: "var(--orange)", color: "#fff", border: "none", padding: "15px 28px", cursor: "pointer" }} onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#e04800"; }} onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--orange)"; }}>
                  {cta.exploreBtn}
                </button>
                <button onClick={() => onNavigate("our-history")} style={{ fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", background: "transparent", color: "rgba(255,255,255,.55)", border: "1px solid rgba(255,255,255,.2)", padding: "15px 28px", cursor: "pointer" }} onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "#fff"; b.style.borderColor = "rgba(255,255,255,.6)"; }} onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "rgba(255,255,255,.55)"; b.style.borderColor = "rgba(255,255,255,.2)"; }}>
                  {cta.historyBtn}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
