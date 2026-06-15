import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

export function VisionMissionPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"fitb" | "dept" | "master" | "doctor">("fitb");

  const vm   = t("profile.visionMission") as unknown as Record<string, unknown>;
  const vmt  = t("vmt") as unknown as Record<string, unknown>;
  const tabs = vmt.tabs as Record<string, string>;
  const lbl  = vmt.labels as Record<string, string>;

  const fitb   = vmt.fitb   as Record<string, unknown>;
  const dept   = vmt.dept   as Record<string, string>;
  const master = vmt.master as Record<string, unknown>;
  const doctor = vmt.doctor as Record<string, unknown>;

  // dept vision/mission pulled from profile.visionMission
  const vision  = vm.vision      as Record<string, string>;
  const mission = vm.mission     as Record<string, string>;
  const objs    = vm.objectives  as Record<string, unknown>;
  const objItems = (objs.items as string[]) || [];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("nav.profile") as string, page: "profile" },
          { label: vm.title as string, page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={vm.kicker as string}
        title={vm.title as string}
        subtitle={vm.subtitle as string}
      />

      <style>{`
        .vmp-tabs { display:flex; border-bottom:2px solid #e8e8e8; overflow-x:auto; scrollbar-width:none; background:#fff; }
        .vmp-tabs::-webkit-scrollbar { display:none; }
        .vmp-tab { flex-shrink:0; font-family:var(--font-display); font-size:13px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; background:none; border:none; border-bottom:3px solid transparent; padding:18px 28px 15px; color:#aaa; cursor:pointer; transition:color .2s,border-color .2s; white-space:nowrap; }
        .vmp-tab:hover { color:var(--navy); }
        .vmp-tab.active { color:var(--navy); border-bottom-color:var(--orange); }
        .vmp-body { max-width:1200px; margin:0 auto; padding:64px 80px; }
        .vmp-header-box { background:var(--navy); padding:32px 36px; margin-bottom:40px; }
        .vmp-header-title { font-family:var(--font-display); font-size:clamp(18px,2.5vw,26px); font-weight:800; color:#fff; line-height:1.2; margin-bottom:4px; }
        .vmp-header-sub { font-size:13px; color:rgba(255,255,255,.4); font-style:italic; }
        .vmp-block { margin-bottom:40px; padding-bottom:40px; border-bottom:1px solid #e8e8e8; }
        .vmp-block:last-child { border-bottom:none; margin-bottom:0; padding-bottom:0; }
        .vmp-block-kicker { font-family:var(--font-display); font-size:10px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--orange); margin-bottom:6px; }
        .vmp-block-title { font-family:var(--font-display); font-size:clamp(16px,2vw,22px); font-weight:800; color:var(--navy); margin-bottom:16px; }
        .vmp-block-text { font-size:15px; line-height:1.85; color:#555; }
        .vmp-block-list { display:flex; flex-direction:column; gap:14px; margin-top:4px; }
        .vmp-block-item { display:flex; align-items:flex-start; gap:12px; font-size:14px; color:#555; line-height:1.7; }
        .vmp-block-bullet { width:6px; height:6px; border-radius:50%; background:var(--orange); flex-shrink:0; margin-top:7px; }
        .vmp-fitb-link { display:inline-flex; align-items:center; gap:8px; margin-top:16px; font-family:var(--font-display); font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--navy); border:2px solid var(--navy); padding:11px 22px; text-decoration:none; transition:background .2s,color .2s; }
        .vmp-fitb-link:hover { background:var(--navy); color:#fff; }
        @media (max-width:1024px) { .vmp-body { padding:48px 40px; } }
        @media (max-width:640px)  { .vmp-body { padding:36px 20px; } .vmp-tab { padding:14px 18px 11px; font-size:12px; } }
      `}</style>

      {/* Tab nav */}
      <div className="vmp-tabs">
        {(["fitb", "dept", "master", "doctor"] as const).map(k => (
          <button key={k} className={`vmp-tab${activeTab === k ? " active" : ""}`} onClick={() => setActiveTab(k)}>
            {tabs[k]}
          </button>
        ))}
      </div>

      <div className="vmp-body">

        {/* ── FITB ── */}
        {activeTab === "fitb" && (
          <div>
            <div className="vmp-header-box">
              <div className="vmp-header-title">{fitb.headerTitle as string}</div>
              <div className="vmp-header-sub">{fitb.headerSub as string}</div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.visi}</p>
              <h2 className="vmp-block-title">{fitb.visiTitle as string}</h2>
              <p className="vmp-block-text">{fitb.visi as string}</p>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.misi}</p>
              <h2 className="vmp-block-title">{fitb.misiTitle as string}</h2>
              <div className="vmp-block-list">
                {(fitb.misi as string[]).map((m, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
              <a href="https://www.fitb.itb.ac.id" target="_blank" rel="noreferrer" className="vmp-fitb-link">
                {fitb.link as string} ↗
              </a>
            </div>
          </div>
        )}

        {/* ── DEPT (S1) ── */}
        {activeTab === "dept" && (
          <div>
            <div className="vmp-header-box">
              <div className="vmp-header-title">{dept.headerTitle}</div>
              <div className="vmp-header-sub">{dept.headerSub}</div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.visi}</p>
              <h2 className="vmp-block-title">{vision.title}</h2>
              <p className="vmp-block-text">{vision.text}</p>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.misi}</p>
              <h2 className="vmp-block-title">{mission.title}</h2>
              <p className="vmp-block-text">{mission.text}</p>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.tujuan}</p>
              <h2 className="vmp-block-title">{objs.title as string}</h2>
              <p className="vmp-block-text" style={{ marginBottom: "16px" }}>{objs.intro as string}</p>
              <div className="vmp-block-list">
                {objItems.map((item, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── MASTER (S2) ── */}
        {activeTab === "master" && (
          <div>
            <div className="vmp-header-box">
              <div className="vmp-header-title">{master.headerTitle as string}</div>
              <div className="vmp-header-sub">{master.headerSub as string}</div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.visi}</p>
              <h2 className="vmp-block-title">{lbl.visiTitle}</h2>
              <p className="vmp-block-text">{master.visi as string}</p>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.misi}</p>
              <h2 className="vmp-block-title">{lbl.misiTitle}</h2>
              <div className="vmp-block-list">
                {(master.misi as string[]).map((m, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.tujuan}</p>
              <h2 className="vmp-block-title">{lbl.tujuanTitle}</h2>
              <p className="vmp-block-text" style={{ marginBottom: "16px" }}>{master.tujuanIntro as string}</p>
              <div className="vmp-block-list">
                {(master.tujuan as string[]).map((item, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── DOCTOR (S3) ── */}
        {activeTab === "doctor" && (
          <div>
            <div className="vmp-header-box">
              <div className="vmp-header-title">{doctor.headerTitle as string}</div>
              <div className="vmp-header-sub">{doctor.headerSub as string}</div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.visi}</p>
              <h2 className="vmp-block-title">{lbl.visiTitle}</h2>
              <p className="vmp-block-text">{doctor.visi as string}</p>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.misi}</p>
              <h2 className="vmp-block-title">{lbl.misiTitle}</h2>
              <div className="vmp-block-list">
                {(doctor.misi as string[]).map((m, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="vmp-block">
              <p className="vmp-block-kicker">{lbl.tujuan}</p>
              <h2 className="vmp-block-title">{lbl.tujuanTitle}</h2>
              <p className="vmp-block-text" style={{ marginBottom: "16px" }}>{doctor.tujuanIntro as string}</p>
              <div className="vmp-block-list">
                {(doctor.tujuan as string[]).map((item, i) => (
                  <div key={i} className="vmp-block-item">
                    <div className="vmp-block-bullet" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
