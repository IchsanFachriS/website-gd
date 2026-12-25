import { useState, useEffect, useRef } from "react";
import { Breadcrumb } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

// ── Scroll-triggered fade-up ──────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on };
}

function Reveal({
  children,
  delay = 0,
  dir = "up",
  style: extStyle = {},
}: {
  children: React.ReactNode;
  delay?: number;
  dir?: "up" | "left" | "right";
  style?: React.CSSProperties;
}) {
  const { ref, on } = useReveal();
  const from =
    dir === "left" ? "translateX(-32px)"
    : dir === "right" ? "translateX(32px)"
    : "translateY(32px)";
  return (
    <div
      ref={ref}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "translate(0,0)" : from,
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        ...extStyle,
      }}
    >
      {children}
    </div>
  );
}

// ── Visual-only data (images, colors) — text comes from translations ──
const STATS_KEYS = ["established", "alumni", "groups", "accred"] as const;
const STATS_VALUES = ["1950", "3,000+", "4", "ASIIN"];

const PILLARS_VISUAL = [
  { num: "01", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90", accent: "#FD5308" },
  { num: "02", img: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1400&q=90", accent: "#1A52A0" },
];

const APPLICATIONS_VISUAL = [
  { img: "img/what-is/what-is-6.jpg" },
  { img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=85" },
  { img: "img/what-is/what-is-5.jpg" },
  { img: "img/what-is/what-is-3.jpg" },
  { img: "img/what-is/what-is-7.jpg" },
  { img: "img/banner/banner-5.jpg" },
];

// ── Page ──────────────────────────────────────────────────
export function WhatIsGeodesyPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [hovTech, setHovTech] = useState<number | null>(null);
  const [hovApp, setHovApp]   = useState<number | null>(null);
  const [pillActive, setPillActive] = useState(0);

  const STATS = STATS_KEYS.map((key, i) => ({
    value: STATS_VALUES[i],
    label: t(`profile.whatIsGeodesy.stats.${key}`),
  }));

  const PILLARS = [
    {
      ...PILLARS_VISUAL[0],
      title: t("profile.whatIsGeodesy.disciplines.geodesy.title"),
      sub: t("profile.whatIsGeodesy.disciplines.geodesy.sub"),
      body: t("profile.whatIsGeodesy.disciplines.geodesy.body"),
    },
    {
      ...PILLARS_VISUAL[1],
      title: t("profile.whatIsGeodesy.disciplines.geomatics.title"),
      sub: t("profile.whatIsGeodesy.disciplines.geomatics.sub"),
      body: t("profile.whatIsGeodesy.disciplines.geomatics.body"),
    },
  ];

  const applicationItems: { title: string; desc: string }[] = Array.from(
    { length: 6 },
    (_, i) => ({
      title: t(`profile.whatIsGeodesy.applications.items.${i}.title`),
      desc: t(`profile.whatIsGeodesy.applications.items.${i}.desc`),
    })
  );
  const APPLICATIONS = APPLICATIONS_VISUAL.map((v, i) => ({ ...v, ...applicationItems[i] }));

  return (
    <main id="main-content" style={{ fontFamily: "var(--font-body)", background: "#fff" }}>

      {/* ── BREADCRUMB ─────────────────────────────────── */}
      <Breadcrumb
        items={[
          { label: t("nav.profile"), page: "profile" },
          { label: t("profile.whatIsGeodesy.breadcrumb"), page: "" },
        ]}
        onNavigate={onNavigate}
      />

      {/* ════════════════════════════════════════════════
          HERO — split: text left (top-aligned), 1 photo right
          Responsive: stacks on mobile
      ════════════════════════════════════════════════ */}
      <style dangerouslySetInnerHTML={{ __html: `
        .wiq-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc(100vh - 120px);
          position: relative;
        }
        .wiq-hero-text {
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: 72px 64px 64px;
          position: relative;
          overflow: hidden;
        }
        .wiq-hero-photo {
          position: relative;
          overflow: hidden;
        }
        .wiq-hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .wiq-stats {
          display: flex;
          gap: 0;
          padding-top: 28px;
          margin-top: auto;
        }
        /* Tablet */
        @media (max-width: 1024px) {
          .wiq-hero {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .wiq-hero-text {
            padding: 56px 40px 48px;
          }
          .wiq-hero-photo {
            height: 400px;
            order: -1;
          }
        }
        /* Mobile */
        @media (max-width: 640px) {
          .wiq-hero-text {
            padding: 40px 24px 40px;
          }
          .wiq-hero-photo {
            height: 280px;
          }
          .wiq-stats {
            flex-wrap: wrap;
            gap: 16px;
          }
          .wiq-stat-item {
            flex: 1 1 40% !important;
          }
        }
      ` }} />

      <section className="wiq-hero">
        {/* Left: text — top-aligned */}
        <div className="wiq-hero-text">
          {/* Kicker */}
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "14px", fontWeight: 700, 
            color: "var(--orange)",
            display: "flex", alignItems: "center", gap: "12px",
            marginBottom: "36px",
            opacity: 0, animation: "wiq-fadein 0.7s ease 0.1s forwards",
          }}>
            Profile
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: "clamp(30px, 3.96vw, 55px)", lineHeight: 1.06,
            color: "#fff", marginBottom: "28px", letterSpacing: "-0.02em",
            opacity: 0, animation: "wiq-fadein 0.7s ease 0.25s forwards",
          }}>
            {t("profile.whatIsGeodesy.heroTitle")}<br />
            <em style={{ fontStyle: "italic" }}>{t("profile.whatIsGeodesy.heroTitleItalic")}</em>
          </h1>

          {/* Lead */}
          <p style={{
            fontSize: "18px", lineHeight: 1.6, color: "var(--white)",
            maxWidth: "420px", marginBottom: "48px",
            opacity: 0, animation: "wiq-fadein 0.7s ease 0.4s forwards",
          }}>
            {t("profile.whatIsGeodesy.heroSub")}
          </p>

          {/* Stat row — pushed to bottom via margin-top: auto */}
          <div
            className="wiq-stats"
            style={{ opacity: 0, animation: "wiq-fadein 0.7s ease 0.55s forwards" }}
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="wiq-stat-item"
                style={{
                  flex: 1,
                  paddingRight: "16px",
                  marginRight: i < STATS.length - 1 ? "16px" : "0",
                }}
              >
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(16px, 1.76vw, 21px)", fontWeight: 700, color: "var(--orange)", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 600, color: "var(--white)", marginTop: "5px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: single full-bleed photo */}
        <div className="wiq-hero-photo">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90"
            alt="Satellite view of Earth at night"
          />
          {/* Subtle left fade to blend with navy */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(11,36,71,0.25) 0%, transparent 30%)",
            pointerEvents: "none",
          }} />
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          RESPONSIVE CSS FOR ALL SECTIONS
      ════════════════════════════════════════════════ */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* ─ Section wrapper ─ */
        .wiq-section-pad { padding: 88px 80px; }
        .wiq-inner       { max-width: 1200px; margin: 0 auto; }

        /* ─ Disciplines header ─ */
        .wiq-disc-header { padding: 72px 80px 48px; }
        .wiq-disc-header-grid { display: grid; grid-template-columns: auto 1fr; gap: 48px; align-items: end; max-width: 1200px; }
        .wiq-disc-tabnav { display: flex; padding: 0 80px; overflow-x: auto; }
        .wiq-disc-panel  { display: grid; grid-template-columns: 1fr 1fr; }
        .wiq-disc-img    { overflow: hidden; min-height: 480px; position: relative; }
        .wiq-disc-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .wiq-disc-text   { padding: 64px 72px; background: #fff; display: flex; flex-direction: column; justify-content: center; }

        /* ─ Tech grid ─ */
        .wiq-tech-header { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: end; margin-bottom: 56px; }
        .wiq-tech-grid   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

        /* ─ Applications ─ */
        .wiq-app-header  { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 48px; }
        .wiq-app-feat-text { position: absolute; top: 0; bottom: 0; left: 0; width: 50%; display: flex; flex-direction: column; justify-content: center; padding: 0 72px; }
        .wiq-app-grid    { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; background: #ddd; }

        /* ─ Quote section ─ */
        .wiq-quote-pad { padding: 88px 80px; }

        /* ─ CTA ─ */
        .wiq-cta-grid { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 80px; }

        /* ══ TABLET (≤ 1024px) ══ */
        @media (max-width: 1024px) {
          .wiq-section-pad  { padding: 64px 40px; }
          .wiq-disc-header  { padding: 56px 40px 40px; }
          .wiq-disc-header-grid { grid-template-columns: 1fr; gap: 24px; }
          .wiq-disc-tabnav  { padding: 0 40px; }
          .wiq-disc-panel   { grid-template-columns: 1fr; }
          .wiq-disc-img     { min-height: 340px; order: 0 !important; }
          .wiq-disc-text    { padding: 48px 40px; order: 1 !important; }
          .wiq-tech-header  { grid-template-columns: 1fr; gap: 20px; }
          .wiq-tech-grid    { grid-template-columns: repeat(2, 1fr); }
          .wiq-inner        { padding: 0 40px; }
          .wiq-app-header   { flex-direction: column; gap: 12px; align-items: flex-start; }
          .wiq-app-feat-text { width: 65%; padding: 0 40px; }
          .wiq-app-grid     { grid-template-columns: repeat(3, 1fr); }
          .wiq-quote-pad    { padding: 64px 40px; }
          .wiq-cta-grid     { grid-template-columns: 1fr; gap: 40px; }
        }

        /* ══ MOBILE (≤ 640px) ══ */
        @media (max-width: 640px) {
          .wiq-section-pad  { padding: 48px 20px; }
          .wiq-disc-header  { padding: 40px 20px 32px; }
          .wiq-disc-tabnav  { padding: 0 20px; }
          .wiq-disc-text    { padding: 36px 20px; }
          .wiq-tech-grid    { grid-template-columns: 1fr 1fr; }
          .wiq-inner        { padding: 0 20px; }
          .wiq-app-feat-text { width: 90%; padding: 0 24px; }
          .wiq-app-grid     { grid-template-columns: 1fr 1fr; }
          .wiq-quote-pad    { padding: 48px 20px; }
        }

        /* ══ SMALL MOBILE (≤ 420px) ══ */
        @media (max-width: 420px) {
          .wiq-tech-grid  { grid-template-columns: 1fr; }
          .wiq-app-grid   { grid-template-columns: 1fr; }
        }
      ` }} />

      {/* ════════════════════════════════════════════════
          TWO DISCIPLINES
      ════════════════════════════════════════════════ */}
      <section style={{ background: "#fff" }}>
        <div className="wiq-disc-header">
          <Reveal>
            <div className="wiq-disc-header-grid">
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "var(--blue)", marginBottom: "10px" }}>{t("profile.whatIsGeodesy.disciplines.kicker")}</p>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(23px, 3.08vw, 42px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0 }}>
                  {t("profile.whatIsGeodesy.disciplines.title")}<br />{t("profile.whatIsGeodesy.disciplines.titleLine2")}
                </h2>
              </div>
              <p style={{ fontSize: "16px", lineHeight: 1.8, color: "var(--gray-600)", paddingLeft: "24px", }}>
                {t("profile.whatIsGeodesy.disciplines.desc")}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Tab nav */}
        <div className="wiq-disc-tabnav">
          {PILLARS.map((p, i) => (
            <button
              key={p.num}
              className={`wiq-disc-tab ${pillActive === i ? "active" : ""}`}
              onClick={() => setPillActive(i)}
            >
              {p.title}
            </button>
          ))}
        </div>

        {/* Panels */}
        {PILLARS.map((p, i) => (
          <div key={p.num} className="wiq-disc-panel" style={{ display: pillActive === i ? "grid" : "none" }}>
            <div className="wiq-disc-img" style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <img src={p.img} alt={p.title} />
              <div style={{ position: "absolute", top: "20px", right: "24px", fontFamily: "var(--font-display)", fontSize: "clamp(53px, 7.04vw, 120px)", fontWeight: 800, color: "rgba(255,255,255,0.1)", lineHeight: 1, pointerEvents: "none", fontStyle: "italic" }}>{p.num}</div>
            </div>
            <div className="wiq-disc-text" style={{ order: i % 2 === 0 ? 1 : 0 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "var(--orange)", marginBottom: "12px" }}>{t("profile.whatIsGeodesy.disciplines.discipline")} {p.num}</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(21px, 2.64vw, 35px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, marginBottom: "6px", letterSpacing: "-0.02em" }}>{p.title}</h2>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 400, fontStyle: "italic", color: "var(--gray-600)", marginBottom: "24px" }}>{p.sub}</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.85, color: "#444" }}>{p.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ════════════════════════════════════════════════
          APPLICATIONS
      ════════════════════════════════════════════════ */}
      <section style={{ background: "var(--off-white)", paddingTop: "80px", paddingBottom: 0 }}>
        <div className="wiq-inner" style={{ paddingBottom: 0 }}>
          <div className="wiq-section-pad" style={{ padding: "0 0 48px" }}>
            <Reveal>
              <div className="wiq-app-header">
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "var(--blue)", marginBottom: "10px" }}>{t("profile.whatIsGeodesy.applications.kicker")}</p>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(21px, 2.64vw, 37px)", fontWeight: 800, color: "var(--navy)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0 }}>{t("profile.whatIsGeodesy.applications.title")}</h2>
                </div>
                <p style={{ fontSize: "15px", color: "var(--gray-600)", maxWidth: "360px", lineHeight: 1.7 }}>
                  {t("profile.whatIsGeodesy.applications.desc")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Featured full-width */}
        <Reveal>
          <div style={{ position: "relative", height: "clamp(280px, 40vw, 440px)", overflow: "hidden", marginBottom: "2px" }}>
            <img src={APPLICATIONS[0].img} alt={APPLICATIONS[0].title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(11,36,71,0.93) 0%, rgba(11,36,71,0.4) 55%, transparent 100%)" }} />
            <div className="wiq-app-feat-text">
              <div style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "var(--orange)", marginBottom: "12px" }}>01</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px, 2.64vw, 30px)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: "12px", letterSpacing: "-0.02em" }}>{APPLICATIONS[0].title}</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.75, color: "rgba(255,255,255,0.8)" }}>{APPLICATIONS[0].desc}</p>
            </div>
          </div>
        </Reveal>

        {/* 5-column grid */}
        <div className="wiq-app-grid">
          {APPLICATIONS.slice(1).map((app, i) => (
            <div
              key={app.title}
              style={{ position: "relative", overflow: "hidden", cursor: "default" }}
              onMouseEnter={() => setHovApp(i)}
              onMouseLeave={() => setHovApp(null)}
            >
              <div style={{ height: "clamp(200px, 25vw, 300px)", overflow: "hidden" }}>
                <img
                  src={app.img} alt={app.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovApp === i ? "scale(1.07)" : "scale(1)", transition: "transform 0.65s cubic-bezier(.16,1,.3,1)" }}
                />
              </div>
              <div style={{ position: "absolute", inset: 0, background: hovApp === i ? "linear-gradient(to top, rgba(11,36,71,0.96) 0%, rgba(11,36,71,0.5) 55%, transparent 100%)" : "linear-gradient(to top, rgba(11,36,71,0.85) 0%, rgba(11,36,71,0.2) 60%, transparent 100%)", transition: "background 0.4s" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 16px 20px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, letterSpacing: "0.15em", color: "var(--orange)", marginBottom: "5px" }}>{String(i + 2).padStart(2, "0")}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{app.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "rgba(255,255,255,0.8)", maxHeight: hovApp === i ? "60px" : "0", overflow: "hidden", transition: "max-height 0.4s ease", marginTop: hovApp === i ? "6px" : "0" }}>{app.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PULL QUOTE
      ════════════════════════════════════════════════ */}
      {/* <section style={{ background: "#fff" }} className="wiq-quote-pad">
        <Reveal>
          <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "36px" }}>
              <div style={{ height: "1px", flex: 1, background: "#e0e0e0" }} />
              <div style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--orange)", flexShrink: 0 }}>In Perspective</div>
              <div style={{ height: "1px", flex: 1, background: "#e0e0e0" }} />
            </div>
            <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(15px, 1.94vw, 25px)", fontStyle: "italic", lineHeight: 1.7, color: "var(--navy)", margin: 0 }}>
              "Without geodesy, every map is a guess. Without geomatics, every measurement remains an abstraction. Together, they transform raw data about our planet into the spatial intelligence that modern civilization depends upon."
            </blockquote>
            <div style={{ marginTop: "28px", fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-600)" }}>
              Department of Geodesy & Geomatics Engineering — ITB
            </div>
          </div>
        </Reveal>
      </section> */}

      {/* ════════════════════════════════════════════════
          CTA
      ════════════════════════════════════════════════ */}
      <section style={{ position: "relative", overflow: "hidden", background: "var(--navy)" }} className="wiq-section-pad">
        <div className="wiq-inner">
          <div className="wiq-cta-grid">
            <Reveal dir="left">
              <p style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, color: "var(--orange)", marginBottom: "14px" }}>{t("profile.whatIsGeodesy.cta.kicker")}</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(19px, 2.64vw, 33px)", fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "14px" }}>
                {t("profile.whatIsGeodesy.cta.title")}<br />{t("profile.whatIsGeodesy.cta.titleItalic")}
              </h2>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)", lineHeight: 1.75, maxWidth: "480px" }}>
                {t("profile.whatIsGeodesy.cta.desc")}
              </p>
            </Reveal>
            <Reveal dir="right">
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "180px" }}>
                <button onClick={() => onNavigate("academics")} style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, borderRadius: "999px", background: "var(--orange)", color: "var(--navy-dark)", border: "none", padding: "18px 40px", cursor: "pointer", transition: "background 0.2s" }} onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#e04800"; }} onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--orange)"; }}>
                  {t("profile.whatIsGeodesy.cta.exploreBtn")}
                </button>
                <button onClick={() => onNavigate("our-history")} style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700, borderRadius: "999px", background: "transparent", color: "var(--white)", border: "2px solid var(--white)", padding: "16px 38px", cursor: "pointer", transition: "color 0.2s, border-color 0.2s" }} onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "var(--orange)"; b.style.borderColor = "var(--orange)"; }} onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "var(--white)"; b.style.borderColor = "var(--white)"; }}>
                  {t("profile.whatIsGeodesy.cta.historyBtn")}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Keyframes ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes wiq-fadein {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      ` }} />
    </main>
  );
}