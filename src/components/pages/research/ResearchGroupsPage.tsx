import { useState } from "react";
import { Breadcrumb } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { imgUrl } from "../../../utils/basePath";
import { useLanguage } from "../../../i18n";

// ── Static lecturer data (bilingual names, no translation needed) ──
const LECTURERS: Record<string, string[]> = {
  srig: [
    "Prof. Dr. Ir. Hasanuddin Z. Abidin, M.Sc.",
    "Dr. Ir. Irwan Meilano, M.Sc.",
    "Dr. Ir. Heri Andreas, M.T.",
    "Dr. Ir. Dina Anggraeni Sarsito, M.T.",
    "Dr. Ir. Dina Anggraeni Sarsito, M.T.",
    "Dr. Ir. Dudy Darmawan Wijaya, M.T.",
    "Dr. Ir. Susilo Atmojo, M.Sc.",
    "Dr. Ir. Irwan Gumilar, M.T.",
    "Dr. Ir. Dhota Pradipta, M.T.",
    "Dr. Ir. Ramdhan Hartono, M.T.",
    "Dr. Ir. Muhammad Syahrulloh Prayogo, M.T.",
    "Dr. Ir. Wedyanto Kuntjoro, M.Sc.",
  ],
  stig: [
    "Prof. Dr. Ir. Ketut Wikantika, M.Eng.",
    "Dr. Ir. Akhmad Riqqi, M.T.",
    "Dr. Ir. Agung Budi Harto, M.Eng.",
    "Dr. Ir. Lissa Fajri Yayusman, M.T.",
    "Dr. Ir. Saptono Nugroho, M.T.",
    "Dr. Ir. Bambang Sulistiarto, M.T.",
    "Dr. Ir. Ernawati, M.T.",
    "Dr. Ir. Rokhmatuloh, M.Eng.",
  ],
  hidro: [
    "Prof. Dr. Ir. Poerbandono, M.Sc.",
    "Dr. Ir. Wiwin Windupranata, M.T.",
    "Dr. Ir. Ankiq Taofiqurohman, M.T.",
    "Dr. Ir. Safwan Hadi, M.T.",
    "Dr. Ir. Muhammad Sadly, M.Eng.",
    "Dr. Ir. Silvester Sari Sai, M.T.",
    "Dr. Ir. Tata Mutia, M.T.",
    "Dr. Ir. Noer Azam Achsan, M.T.",
    "Dr. Ir. Madam Taqiyya, M.T.",
  ],
  siska: [
    "Prof. Dr. Ir. Saldi Casman, M.T.",
    "Dr. Ir. Bambang Edhi Leksono, M.T.",
    "Dr. Ir. Agung Wibowo, M.T.",
    "Dr. Ir. Aji Putra Perdana, M.T.",
    "Dr. Ir. Trias Aditya Kurniawan, M.T.",
    "Dr. Ir. Yanto Budisusanto, M.T.",
    "Dr. Ir. I Ketut Patra, M.T.",
    "Dr. Ir. Mujiarto, M.T.",
    "Dr. Ir. Virgo Trisep Haris, M.T.",
  ],
};

const RESEARCH_AREAS: Record<string, string[]> = {
  srig: ["Satellite Positioning & GNSS", "Earth Gravity Field Modeling", "Geodetic Datum Realization", "Geodynamics & Crustal Deformation", "Continuous GNSS Network", "Space Geodesy"],
  stig: ["UAV Photogrammetry & LiDAR", "3D City Modeling & Digital Twin", "Satellite Image Classification", "Spatial Databases & Web GIS", "Remote Sensing Application", "Multispectral & Hyperspectral Analysis"],
  hidro: ["Bathymetric Survey", "Maritime Boundary Delimitation", "Tidal Analysis & Prediction", "Coastal Zone Monitoring", "Seafloor Mapping", "Hydrographic Charting"],
  siska: ["3D Cadastre Infrastructure", "Land Administration Systems", "Disaster Monitoring", "Urban Geospatial Systems", "Road Survey & Asset Management", "Land Registration"],
};

const GROUP_IMAGES: Record<string, string> = {
  srig: "img/kk/srig.png",
  stig: "img/kk/stig.png",
  hidro: "img/kk/hidro.png",
  siska: "img/kk/siska.png",
};

export function ResearchGroupsPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<string>("srig");

  const gp = t("research.groupsPage") as unknown as Record<string, string>;
  const groups = (t("research.groups") as unknown as Array<Record<string, string>>) || [];
  const current = groups.find(g => g.id === activeGroup) ?? groups[0];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("research.groupsPage.title") as string, page: "research" },
          { label: gp.sectionTitle, page: "" },
        ]}
        onNavigate={onNavigate}
      />

      <style>{`
        .rgp-hero { background: var(--navy); padding: 72px 80px 56px; position: relative; overflow: hidden; }
        .rgp-hero::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px); background-size: 48px 48px; pointer-events: none; }
        .rgp-hero-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
        .rgp-hero-kicker { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--orange); margin-bottom: 12px; }
        .rgp-hero-title { font-family: var(--font-display); font-size: clamp(28px, 4vw, 52px); font-weight: 800; color: #fff; line-height: 1.08; letter-spacing: -.025em; margin-bottom: 16px; }
        .rgp-hero-sub { font-size: 15px; line-height: 1.75; color: rgba(255,255,255,.5); max-width: 640px; }
        .rgp-tabs { display: flex; background: #0d1a35; border-bottom: 1px solid rgba(255,255,255,.07); overflow-x: auto; scrollbar-width: none; }
        .rgp-tabs::-webkit-scrollbar { display: none; }
        .rgp-tab { flex-shrink: 0; display: flex; flex-direction: column; gap: 3px; padding: 18px 32px 15px; cursor: pointer; background: none; border: none; border-bottom: 3px solid transparent; transition: background .2s, border-color .2s; }
        .rgp-tab:hover { background: rgba(255,255,255,.03); }
        .rgp-tab.active { border-bottom-color: var(--orange); background: rgba(255,255,255,.04); }
        .rgp-tab-abbr { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: rgba(255,255,255,.3); text-align: left; }
        .rgp-tab.active .rgp-tab-abbr { color: var(--orange); }
        .rgp-tab-name { font-family: var(--font-display); font-size: 13px; font-weight: 600; color: rgba(255,255,255,.55); text-align: left; }
        .rgp-tab.active .rgp-tab-name { color: #fff; }
        .rgp-body { max-width: 1200px; margin: 0 auto; padding: 64px 80px; }
        .rgp-panel { display: grid; grid-template-columns: 1fr 1.1fr; gap: 60px; }
        .rgp-img-wrap { position: relative; overflow: hidden; border: 1px solid #e8e8e8; aspect-ratio: 4/3; }
        .rgp-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .rgp-img-badge { position: absolute; top: 16px; left: 16px; background: var(--navy); color: var(--orange); font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; padding: 6px 12px; }
        .rgp-content-kicker { font-family: var(--font-display); font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--orange); margin-bottom: 8px; }
        .rgp-content-title { font-family: var(--font-display); font-size: clamp(20px, 2.5vw, 30px); font-weight: 800; color: var(--navy); line-height: 1.15; margin-bottom: 4px; }
        .rgp-content-subtitle { font-size: 14px; font-style: italic; color: #999; margin-bottom: 20px; }
        .rgp-divider { width: 36px; height: 2px; background: var(--orange); margin-bottom: 20px; }
        .rgp-focus { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 28px; }
        .rgp-areas-kicker { font-family: var(--font-display); font-size: 10px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--orange); margin-bottom: 12px; }
        .rgp-areas-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 32px; }
        .rgp-area-item { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; color: #444; line-height: 1.4; }
        .rgp-area-bullet { width: 6px; height: 6px; border-radius: 50%; background: var(--orange); flex-shrink: 0; margin-top: 5px; }
        .rgp-stat { display: inline-flex; align-items: baseline; gap: 6px; margin-bottom: 24px; }
        .rgp-stat-val { font-family: var(--font-display); font-size: 36px; font-weight: 800; color: var(--navy); }
        .rgp-stat-lbl { font-family: var(--font-display); font-size: 11px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #999; }
        .rgp-lecturers-kicker { font-family: var(--font-display); font-size: 10px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--orange); margin-bottom: 12px; }
        .rgp-lecturer-list { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; }
        .rgp-lecturer { font-size: 13px; color: #555; padding: 6px 0; border-bottom: 1px solid #f0f0f0; line-height: 1.4; }
        .rgp-back { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--navy); background: none; border: 2px solid var(--navy); padding: 12px 24px; cursor: pointer; transition: background .2s, color .2s; margin-top: 40px; display: inline-flex; align-items: center; gap: 8px; }
        .rgp-back:hover { background: var(--navy); color: #fff; }
        @media (max-width: 1024px) {
          .rgp-hero { padding: 56px 40px 48px; }
          .rgp-body { padding: 48px 40px; }
          .rgp-panel { grid-template-columns: 1fr; gap: 40px; }
          .rgp-tab { padding: 16px 20px 13px; }
        }
        @media (max-width: 640px) {
          .rgp-hero { padding: 48px 20px 40px; }
          .rgp-body { padding: 36px 20px; }
          .rgp-tab { padding: 14px 16px 11px; }
          .rgp-lecturer-list { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Hero */}
      <section className="rgp-hero">
        <div className="rgp-hero-inner">
          <p className="rgp-hero-kicker">{gp.kicker}</p>
          <h1 className="rgp-hero-title">{gp.sectionTitle}</h1>
          <p className="rgp-hero-sub">{gp.subtitle}</p>
        </div>
      </section>

      {/* Group tabs */}
      <div className="rgp-tabs">
        {groups.map(g => (
          <button
            key={g.id}
            className={`rgp-tab${activeGroup === g.id ? " active" : ""}`}
            onClick={() => setActiveGroup(g.id)}
            id={`rg-${g.anchor}`}
          >
            <span className="rgp-tab-abbr">{g.abbr}</span>
            <span className="rgp-tab-name">{g.shortName}</span>
          </button>
        ))}
      </div>

      {/* Panel */}
      {current && (
        <div className="rgp-body">
          <div className="rgp-panel">
            {/* Image */}
            <div>
              <div className="rgp-img-wrap">
                <img
                  className="rgp-img"
                  src={imgUrl(GROUP_IMAGES[current.id])}
                  alt={current.name}
                  onError={e => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&q=80"; }}
                />
                <span className="rgp-img-badge">{current.abbr}</span>
              </div>

              {/* Lecturers */}
              <div style={{ marginTop: "32px" }}>
                <p className="rgp-lecturers-kicker">{gp.lecturersKicker}</p>
                <div className="rgp-lecturer-list">
                  {(LECTURERS[current.id] ?? []).map((lec, i) => (
                    <div key={i} className="rgp-lecturer">{lec}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <p className="rgp-content-kicker">{gp.aboutKicker}</p>
              <h2 className="rgp-content-title">{current.name}</h2>
              <p className="rgp-content-subtitle">{current.shortName}</p>
              <div className="rgp-divider" />
              <p className="rgp-focus">{current.focus}</p>

              <div className="rgp-stat">
                <span className="rgp-stat-val">{current.stat}</span>
                <span className="rgp-stat-lbl">{current.statLabel}</span>
              </div>

              <p className="rgp-areas-kicker">{gp.researchKicker}</p>
              <div className="rgp-areas-list">
                {(RESEARCH_AREAS[current.id] ?? []).map((area, i) => (
                  <div key={i} className="rgp-area-item">
                    <div className="rgp-area-bullet" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button className="rgp-back" onClick={() => onNavigate("research")}>
            {gp.backBtn}
          </button>
        </div>
      )}
    </div>
  );
}
