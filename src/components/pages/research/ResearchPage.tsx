// ============================================================
// research/ResearchPage.tsx
// Scientific-Editorial redesign — mirrors AcademicsPage aesthetic
// ============================================================
import { useState, useEffect, useRef } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { imgUrl } from "../../../utils/basePath";

// ── Scroll-triggered reveal hook ──────────────────────────────
function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setOn(true); io.disconnect(); }
      },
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
  style: ext = {},
}: {
  children: React.ReactNode;
  delay?: number;
  dir?: "up" | "left" | "right" | "none";
  style?: React.CSSProperties;
}) {
  const { ref, on } = useReveal();
  const from =
    dir === "left" ? "translateX(-40px)" :
    dir === "right" ? "translateX(40px)" :
    dir === "none" ? "none" :
    "translateY(36px)";
  return (
    <div
      ref={ref}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "translate(0,0)" : from,
        transition: `opacity 0.8s ease ${delay}ms, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        ...ext,
      }}
    >
      {children}
    </div>
  );
}

// ── Data ──────────────────────────────────────────────────────
const RESEARCH_GROUPS = [
  {
    id: "srig",
    abbr: "SRIG",
    name: "Sains Rekayasa dan Inovasi Geodesi",
    shortName: "Geodesy Science & Innovation",
    focus: "Satellite positioning, Earth's gravity field, geodetic datum realization, GNSS networks, and geodynamics.",
    image: imgUrl("img/kk/srig.png"),
    accent: "var(--navy)",
    stat: "12",
    statLabel: "Lecturers",
    anchor: "srig",
  },
  {
    id: "stig",
    abbr: "STIG",
    name: "Sains dan Teknologi Informasi Geografis",
    shortName: "Geographic Information Science & Technology",
    focus: "UAV photogrammetry, LiDAR, digital twin, 3D city modeling, satellite image classification, and spatial databases.",
    image: imgUrl("img/kk/stig.png"),
    accent: "var(--blue)",
    stat: "8",
    statLabel: "Lecturers",
    anchor: "stig",
  },
  {
    id: "hidro",
    abbr: "HIDRO",
    name: "Hidrografi",
    shortName: "Hydrography",
    focus: "Bathymetric surveys, coastal monitoring, maritime boundary, tidal analysis, seafloor mapping, and navigation.",
    image: imgUrl("img/kk/hidro.png"),
    accent: "#0e7490",
    stat: "9",
    statLabel: "Lecturers",
    anchor: "hidro",
  },
  {
    id: "siska",
    abbr: "SISKA",
    name: "Sistem Spasial dan Kadaster",
    shortName: "Spatial Systems & Cadastre",
    focus: "3D cadastre infrastructure, land administration, disaster monitoring, urban geospatial systems, and road surveys.",
    image: imgUrl("img/kk/siska.png"),
    accent: "#4a7c59",
    stat: "9",
    statLabel: "Lecturers",
    anchor: "siska",
  },
];

const LABS = [
  { num: "I",   name: "Geodesy Laboratory",                                          focus: "Fundamental geodetic measurements, datum realization, GNSS processing" },
  { num: "II",  name: "Survey & Cadastre Laboratory",                                focus: "Land surveying instruments, cadastral mapping, legal boundary surveys" },
  { num: "III", name: "Remote Sensing & GIS Laboratory",                             focus: "Satellite image processing, GIS analysis, spatial databases" },
  { num: "IV",  name: "Survey & Engineering Hydrography Laboratory",                 focus: "Bathymetric equipment, tidal gauges, coastal mapping instruments" },
  { num: "V",   name: "Computational Geodesy Laboratory",                            focus: "High-performance computing, geodetic algorithm development, data processing" },
];

const STATS = [
  { value: "4",    label: "Research Groups" },
  { value: "5",    label: "Laboratories" },
  { value: "40+",  label: "Active Researchers" },
  { value: "200+", label: "Publications" },
];

// ── Page ──────────────────────────────────────────────────────
export function ResearchPage({ onNavigate }: PageProps) {
  const [hovLab, setHovLab] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <main id="main-content" style={{ fontFamily: "'Inter', sans-serif", background: "#fff" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        .res-root { --easing: cubic-bezier(.16,1,.3,1); }

        /* ── HERO ── */
        .res-hero {
          position: relative;
          min-height: calc(100vh - var(--header-h, 116px));
          background: var(--navy);
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .res-hero-left {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px 64px 80px 72px;
        }
        .res-hero-right {
          position: relative;
          overflow: hidden;
        }
        .res-hero-right img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          filter: saturate(0.75) brightness(0.8);
        }
        .res-hero-right::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(17,27,54,0.65) 0%, transparent 40%);
        }
        .res-hero-rule {
          width: 48px; height: 2px;
          background: var(--orange);
          margin-bottom: 28px;
          animation: res-rule-in 0.9s var(--easing, ease) 0.1s both;
        }
        @keyframes res-rule-in { from { width: 0; opacity: 0; } to { width: 48px; opacity: 1; } }
        .res-hero-kicker {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--orange); margin-bottom: 16px;
          opacity: 0; animation: res-fade-up 0.7s ease 0.2s both;
        }
        .res-hero-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(40px, 5.5vw, 72px);
          font-weight: 800; color: #fff;
          line-height: 1.0; letter-spacing: -0.03em;
          margin-bottom: 28px;
          opacity: 0; animation: res-fade-up 0.8s ease 0.35s both;
        }
        .res-hero-title em {
          font-style: normal;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }
        .res-hero-body {
          font-family: 'Inter', sans-serif;
          font-size: 15px; line-height: 1.8;
          color: rgba(255,255,255,0.58); max-width: 420px;
          opacity: 0; animation: res-fade-up 0.8s ease 0.5s both;
        }
        .res-hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 28px;
          margin-top: 36px;
          opacity: 0; animation: res-fade-up 0.7s ease 0.65s both;
        }
        .res-hero-stat {
          padding-right: 16px;
          border-right: 1px solid rgba(255,255,255,0.1);
          margin-right: 16px;
        }
        .res-hero-stat:last-child { border-right: none; }
        .res-hero-stat-val {
          font-family: 'Inter', sans-serif;
          font-size: 22px; font-weight: 700;
          color: var(--orange); line-height: 1;
        }
        .res-hero-stat-lbl {
          font-family: 'Inter', sans-serif;
          font-size: 10px; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: rgba(255,255,255,0.32); margin-top: 5px;
        }
        @keyframes res-fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .res-hero::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          z-index: 1; pointer-events: none;
        }

        /* ── RESEARCH GROUPS SELECTOR ── */
        .res-groups-section { background: #f8f6f2; padding: 0; }
        .res-groups-tabs {
          display: flex;
          background: var(--navy-dark, #111b36);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          overflow-x: auto; scrollbar-width: none;
        }
        .res-groups-tabs::-webkit-scrollbar { display: none; }
        .res-groups-tab {
          flex-shrink: 0;
          display: flex; flex-direction: column;
          padding: 20px 32px 18px;
          cursor: pointer; background: none; border: none;
          border-bottom: 3px solid transparent;
          transition: border-color 0.2s, background 0.2s;
        }
        .res-groups-tab.active { border-bottom-color: var(--orange); background: rgba(255,255,255,0.04); }
        .res-groups-tab:hover:not(.active) { background: rgba(255,255,255,0.03); }
        .res-groups-tab-abbr {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(255,255,255,0.35); margin-bottom: 4px; text-align: left;
        }
        .res-groups-tab.active .res-groups-tab-abbr { color: var(--orange); }
        .res-groups-tab-name {
          font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.04em;
          color: rgba(255,255,255,0.6); text-align: left;
        }
        .res-groups-tab.active .res-groups-tab-name { color: #fff; }

        /* ── GROUP PANEL ── */
        .res-group-panel {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 520px;
        }
        .res-group-img {
          position: relative; overflow: hidden;
        }
        .res-group-img img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.9s cubic-bezier(.16,1,.3,1);
        }
        .res-group-img:hover img { transform: scale(1.04); }
        .res-group-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(17,27,54,0.35) 0%, transparent 60%);
        }
        .res-group-abbr-badge {
          position: absolute;
          top: 28px; left: 28px;
          font-family: 'Inter', sans-serif;
          font-size: 72px; font-weight: 800;
          color: rgba(255,255,255,0.1);
          line-height: 1; pointer-events: none; user-select: none;
        }
        .res-group-content {
          background: #fff; padding: 64px 60px;
          display: flex; flex-direction: column;
          justify-content: center;
          border-left: 4px solid var(--orange);
        }
        .res-group-kicker {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--orange); margin-bottom: 10px;
        }
        .res-group-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(20px, 2.5vw, 30px);
          font-weight: 700; color: var(--navy);
          line-height: 1.2; margin-bottom: 4px;
        }
        .res-group-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: 14px; font-weight: 400;
          font-style: italic; color: rgba(26,40,77,0.45);
          margin-bottom: 24px;
        }
        .res-group-rule {
          width: 36px; height: 2px;
          background: var(--orange); margin-bottom: 22px;
        }
        .res-group-desc {
          font-family: 'Inter', sans-serif;
          font-size: 15px; line-height: 1.8;
          color: #5a5a5a; margin-bottom: 32px;
        }
        .res-group-meta {
          display: flex; gap: 32px; margin-bottom: 32px;
          padding: 18px 0;
          border-top: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
        }
        .res-group-meta-item { display: flex; flex-direction: column; gap: 3px; }
        .res-group-meta-val {
          font-family: 'Inter', sans-serif;
          font-size: 20px; font-weight: 700;
          color: var(--navy); letter-spacing: -0.01em;
        }
        .res-group-meta-lbl {
          font-family: 'Inter', sans-serif;
          font-size: 10px; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #9a9a9a;
        }
        .res-group-cta {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--navy); background: none;
          border: 2px solid var(--navy);
          padding: 12px 24px; cursor: pointer;
          transition: background 0.2s, color 0.2s;
          align-self: flex-start;
        }
        .res-group-cta:hover { background: var(--navy); color: #fff; }
        .res-group-cta svg { width: 14px; height: 14px; }

        /* ── LABS SECTION ── */
        .res-labs-section {
          background: #fff; padding: 96px 0;
        }
        .res-labs-header {
          padding: 0 0 56px; max-width: 1200px;
        }
        .res-labs-header-grid {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 60px; align-items: end;
        }
        .res-labs-section-num {
          font-family: 'Inter', sans-serif;
          font-size: 120px; font-weight: 800;
          color: rgba(26,40,77,0.05);
          line-height: 0.85; user-select: none;
        }
        .res-labs-kicker {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--orange); margin-bottom: 10px;
        }
        .res-labs-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 800; color: var(--navy);
          line-height: 1.05; letter-spacing: -0.01em;
        }
        .res-labs-desc {
          font-family: 'Inter', sans-serif;
          font-size: 14px; line-height: 1.8;
          color: #666; max-width: 400px;
          padding-left: 20px;
          border-left: 2px solid var(--orange);
        }
        .res-labs-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          background: var(--gray-200);
          border: 1px solid var(--gray-200);
          max-width: 1200px;
        }
        .res-lab-card {
          background: var(--white);
          padding: 32px 24px;
          border-top: 3px solid transparent;
          display: flex; flex-direction: column; gap: 14px;
          transition: border-top-color 0.25s, background 0.25s;
          cursor: default;
        }
        .res-lab-card:hover {
          border-top-color: var(--orange);
          background: #f8f6f2;
        }
        .res-lab-num {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--orange);
        }
        .res-lab-name {
          font-family: 'Inter', sans-serif;
          font-size: 14px; font-weight: 700;
          color: var(--navy); line-height: 1.35;
        }
        .res-lab-focus {
          font-family: 'Inter', sans-serif;
          font-size: 12px; line-height: 1.65;
          color: #888;
          flex: 1;
        }
        .res-lab-divider {
          width: 24px; height: 2px;
          background: var(--gray-200);
          margin-top: 4px;
          transition: background 0.25s, width 0.3s;
        }
        .res-lab-card:hover .res-lab-divider {
          background: var(--orange); width: 36px;
        }

        /* ── COLLABORATION CTA ── */
        .res-cta-section {
          position: relative; overflow: hidden;
          background: var(--navy); padding: 96px 0;
        }
        .res-cta-bg {
          position: absolute; inset: 0;
          object-fit: cover; width: 100%; height: 100%;
          opacity: 0.07; filter: grayscale(1);
        }
        .res-cta-accent {
          position: absolute; top: 0; bottom: 0;
          left: 42%; width: 2px;
          background: var(--orange);
          transform: skewX(-6deg); opacity: 0.4;
        }
        .res-cta-inner {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto;
          padding: 0 80px;
          display: grid; grid-template-columns: 1fr auto;
          gap: 80px; align-items: center;
        }
        .res-cta-kicker {
          font-family: 'Inter', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--orange); margin-bottom: 14px;
        }
        .res-cta-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(24px, 3vw, 40px);
          font-weight: 800; color: #fff;
          line-height: 1.15; letter-spacing: -0.01em;
          margin-bottom: 16px;
        }
        .res-cta-body {
          font-family: 'Inter', sans-serif;
          font-size: 14px; line-height: 1.8;
          color: rgba(255,255,255,0.5); max-width: 480px;
        }
        .res-cta-btns {
          display: flex; flex-direction: column;
          gap: 12px; min-width: 200px;
        }
        .res-cta-btn-primary {
          font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          background: var(--orange); color: #fff;
          border: none; padding: 16px 28px;
          cursor: pointer; transition: background 0.2s;
          text-align: center;
        }
        .res-cta-btn-primary:hover { background: #e04500; }
        .res-cta-btn-secondary {
          font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          background: transparent; color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 16px 28px; cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }
        .res-cta-btn-secondary:hover { color: #fff; border-color: rgba(255,255,255,0.6); }

        /* ── RESPONSIVE ── */
        @media (max-width: 1100px) {
          .res-labs-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 1024px) {
          .res-hero { grid-template-columns: 1fr; }
          .res-hero-right { display: none; }
          .res-hero-left { padding: 64px 40px; }
          .res-group-panel { grid-template-columns: 1fr; }
          .res-group-img { height: 320px; }
          .res-group-content { padding: 48px 40px; border-left: none; border-top: 4px solid var(--orange); }
          .res-labs-header-grid { grid-template-columns: 1fr; gap: 20px; }
          .res-labs-section-num { display: none; }
          .res-cta-inner { grid-template-columns: 1fr; gap: 40px; padding: 0 40px; }
          .res-hero-stats { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        @media (max-width: 768px) {
          .res-labs-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .res-hero-left { padding: 48px 24px; }
          .res-groups-tab { padding: 16px 20px 14px; }
          .res-group-content { padding: 36px 24px; }
          .res-labs-grid { grid-template-columns: 1fr; }
          .res-cta-inner { padding: 0 24px; }
        }
      `}</style>

      <div className="res-root">

        {/* ── BREADCRUMB ── */}
        <Breadcrumb items={[{ label: "Research", page: "research" }]} onNavigate={onNavigate} />

        {/* ════════════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════════════ */}
        <section className="res-hero">
          <div className="res-hero-left">
            <div className="res-hero-rule" />
            <div className="res-hero-kicker">Faculty of Earth Sciences & Technology — FITB ITB</div>
            <h1 className="res-hero-title">
              Research &<br />
              <em>Innovation in</em><br />
              Geospatial Science
            </h1>
            <p className="res-hero-body">
              Advancing Indonesia's geospatial knowledge through four world-class
              research groups, five state-of-the-art laboratories, and
              decades of interdisciplinary discovery.
            </p>
            <div className="res-hero-stats">
              {STATS.map((s, i) => (
                <div key={s.label} className="res-hero-stat" style={i === STATS.length - 1 ? { borderRight: "none", marginRight: 0 } : {}}>
                  <div className="res-hero-stat-val">{s.value}</div>
                  <div className="res-hero-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="res-hero-right">
            <img
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90"
              alt="Earth from orbit — geospatial research"
            />
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            RESEARCH GROUPS SELECTOR
        ════════════════════════════════════════════════════ */}
        <section className="res-groups-section">
          {/* Tab nav */}
          <div className="res-groups-tabs">
            {RESEARCH_GROUPS.map((g, i) => (
              <button
                key={g.id}
                className={`res-groups-tab${activeGroup === i ? " active" : ""}`}
                onClick={() => setActiveGroup(i)}
              >
                <span className="res-groups-tab-abbr">{g.abbr}</span>
                <span className="res-groups-tab-name">{g.shortName}</span>
              </button>
            ))}
          </div>

          {/* Panel for each group */}
          {RESEARCH_GROUPS.map((g, i) => (
            <div
              key={g.id}
              className="res-group-panel"
              style={{ display: activeGroup === i ? "grid" : "none" }}
            >
              <div className="res-group-img">
                <img src={g.image} alt={g.name} />
                <div className="res-group-img-overlay" />
                <div className="res-group-abbr-badge">{g.abbr}</div>
              </div>
              <div className="res-group-content">
                <div className="res-group-kicker">Research Group — {g.abbr}</div>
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
                <button
                  className="res-group-cta"
                  onClick={() => {
                    onNavigate("research-groups");
                    // give time for navigation, then scroll to anchor
                    setTimeout(() => {
                      const el = document.getElementById(`rg-${g.anchor}`);
                      if (el) {
                        const top = el.getBoundingClientRect().top + window.scrollY - 140;
                        window.scrollTo({ top, behavior: "smooth" });
                      }
                    }, 120);
                  }}
                >
                  View Research Group
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* ════════════════════════════════════════════════════
            LABORATORIES
        ════════════════════════════════════════════════════ */}
        <section className="res-labs-section">
          <div className="gd-container">
            <div className="res-labs-header">
              <Reveal>
                <div className="res-labs-header-grid">
                  <div className="res-labs-section-num">02</div>
                  <div>
                    <p className="res-labs-kicker">Infrastructure</p>
                    <h2 className="res-labs-title">
                      Our<br />Laboratories
                    </h2>
                  </div>
                  <div />
                  <p className="res-labs-desc">
                    Five specialized laboratories equipped with state-of-the-art
                    instruments for geodetic measurement, spatial data processing,
                    hydrographic surveying, and computational research.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="res-labs-grid">
              {LABS.map((lab, i) => (
                <div
                  key={lab.num}
                  className="res-lab-card"
                  onMouseEnter={() => setHovLab(i)}
                  onMouseLeave={() => setHovLab(null)}
                >
                  <span className="res-lab-num">Lab {lab.num}</span>
                  <div className="res-lab-name">{lab.name}</div>
                  <p className="res-lab-focus">{lab.focus}</p>
                  <div className="res-lab-divider" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            COLLABORATION CTA
        ════════════════════════════════════════════════════ */}
        <section className="res-cta-section">
          <img
            className="res-cta-bg"
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80"
            alt=""
            aria-hidden="true"
          />
          <div className="res-cta-accent" />
          <div className="res-cta-inner">
            <Reveal dir="left">
              <p className="res-cta-kicker">Collaborate With Us</p>
              <h2 className="res-cta-title">
                Partner in<br />
                <em style={{ fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,0.5)" }}>
                  Geospatial Research
                </em>
              </h2>
              <p className="res-cta-body">
                We actively collaborate with government agencies, the private sector,
                and international institutions. Explore joint research, data partnerships,
                and commissioned studies with our research groups.
              </p>
            </Reveal>
            <Reveal dir="right">
              <div className="res-cta-btns">
                <button
                  className="res-cta-btn-primary"
                  onClick={() => onNavigate("research-groups")}
                >
                  All Research Groups
                </button>
                <button
                  className="res-cta-btn-secondary"
                  onClick={() => onNavigate("contact-us")}
                >
                  Contact Us
                </button>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </main>
  );
}