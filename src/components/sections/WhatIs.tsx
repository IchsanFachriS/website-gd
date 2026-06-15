import { useState, useEffect, useRef, useCallback } from "react";
import { imgUrl } from "../../utils/basePath";
import { useLanguage } from "../../i18n";

interface WhatIsSectionProps {
  onNavigate?: (page: string) => void;
}

const ALUMNI = [
  {
    name: "Nabilah Ari Rizky",
    angkatan: "Angkatan 2020",
    perusahaan: "McDermott International",
    jabatan: "Dimensional Control Tech",
    photo: "img/alumni/alumni-10.jpeg",
  },
  {
    name: "Aditya Kurnia Utama",
    angkatan: "Angkatan 2018",
    perusahaan: "PT Freeport Indonesia",
    jabatan: "Survey Underground Expansion Engineer",
    photo: "img/alumni/alumni-1.jpeg",
  },
  {
    name: "Zulfia Tri Tungga Dewi",
    angkatan: "Angkatan 2021",
    perusahaan: "Direktorat Pengendalian Kerusakan Lahan, Kementerian Lingkungan Hidup",
    jabatan: "GIS Analyst",
    photo: "img/alumni/alumni-2.jpeg",
  },
  {
    name: "Wanda Putri",
    angkatan: "Angkatan 2020",
    perusahaan: "Java Offshore",
    jabatan: "Offshore Surveyor",
    photo: "img/alumni/alumni-3.jpeg",
  },
  {
    name: "Alqinthara Nuraghnia",
    angkatan: "Angkatan 2016",
    perusahaan: "Kementerian PPN/Bappenas",
    jabatan: "Perencana Ahli Pratama",
    photo: "img/alumni/alumni-9.jpeg",
  },
  {
    name: "Rahmat Alqadri",
    angkatan: "Angkatan 2021",
    perusahaan: "Xiaomi Indonesia",
    jabatan: "Management Trainee",
    photo: "img/alumni/alumni-4.jpeg",
  },
  {
    name: "Albert Kristiawan Lim",
    angkatan: "Angkatan 2020",
    perusahaan: "Subsea 7",
    jabatan: "Associate Surveyor",
    photo: "img/alumni/alumni-6.jpeg",
  },
  {
    name: "Wilma Fitri",
    angkatan: "Angkatan 2011",
    perusahaan: "Badan Informasi Geospasial (BIG)",
    jabatan: "Ina-CORS Station Monitoring",
    photo: "img/alumni/alumni-11.jpeg",
  },
  {
    name: "Arshel Rianggara Yavasena",
    angkatan: "Angkatan 2020",
    perusahaan: "TSS Ocean",
    jabatan: "Cable Surveyor / Cable Engineer",
    photo: "img/alumni/alumni-5.jpeg",
  },
  {
    name: "Indira Classica Putri",
    angkatan: "Angkatan 2021",
    perusahaan: "PT Pertamina Hulu Rokan",
    jabatan: "GIS Engineer",
    photo: "img/alumni/alumni-7.jpeg",
  },
  {
    name: "Muhammad Adrian Lubis",
    angkatan: "Angkatan 2021",
    perusahaan: "DeepOcean APAC",
    jabatan: "Hydrographic Surveyor",
    photo: "img/alumni/alumni-8.jpeg",
  },
];

function AlumniSlider() {
  const [current, setCurrent] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = ALUMNI.length;

  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 4500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const stopAuto = () => { if (intervalRef.current) clearInterval(intervalRef.current); };

  const alumni = ALUMNI[current];
  const initials = alumni.name
    .replace(/(Ir\.|Dr\.|Prof\.|S\.T\.|M\.T\.|M\.Sc\.|Ph\.D\.)\s*/gi, "")
    .split(" ")
    .filter((w: string) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("");

  return (
    <>
      <style>{`
        .alumni-wrap {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 320px;
          overflow: hidden;
        }
        @keyframes alumni-fade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes alumni-info-up {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Font ukuran asli (mobile & tablet) */
        .alumni-angkatan { font-size: 10px; }
        .alumni-name     { font-size: 14px; }
        .alumni-jabatan  { font-size: 11px; }

        /* Font diperbesar hanya di desktop (≥ 1025px) */
        @media (min-width: 1025px) {
          .alumni-angkatan { font-size: 13px; }
          .alumni-name     { font-size: 18px; }
          .alumni-jabatan  { font-size: 14px; }
        }

        /* Gradient overlay */
        .alumni-gradient {
          background: linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 55%, transparent 100%);
        }

        /* Gradient lebih gelap di desktop */
        @media (min-width: 1025px) {
          .alumni-gradient {
            background: linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.72) 50%, rgba(0,0,0,0.25) 80%, transparent 100%);
          }
        }
      `}</style>

      <div className="alumni-wrap">
        {!imgErrors[current] ? (
          <img
            key={current}
            src={imgUrl(alumni.photo)}
            alt={alumni.name}
            onError={() => setImgErrors(p => ({ ...p, [current]: true }))}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "top center",
              display: "block",
              animation: "alumni-fade 0.35s ease both",
            }}
          />
        ) : (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-dark) 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              fontFamily: "var(--font-display)", fontSize: "48px", fontWeight: 700,
              color: "rgba(253,83,8,0.4)", letterSpacing: "0.04em",
            }}>
              {initials || "GD"}
            </span>
          </div>
        )}

        {/* Gradient + info */}
        <div className="alumni-gradient" style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "40px 20px 18px",
        }}>
          <div key={`info-${current}`} style={{ animation: "alumni-info-up 0.35s ease both" }}>
            <p className="alumni-angkatan" style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--orange)",
              marginBottom: "4px",
            }}>
              {alumni.angkatan}
            </p>
            <p className="alumni-name" style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "2px",
              lineHeight: 1.3,
            }}>
              {alumni.name}
            </p>
            <p className="alumni-jabatan" style={{
              fontFamily: "var(--font-display)",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.4,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              {alumni.jabatan} · {alumni.perusahaan}
            </p>
          </div>

          <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
            {ALUMNI.map((_, i) => (
              <button key={i} onClick={() => { stopAuto(); setCurrent(i); }}
                aria-label={`Alumni ${i + 1}`}
                style={{
                  width: i === current ? "18px" : "5px", height: "5px",
                  borderRadius: "3px",
                  background: i === current ? "var(--orange)" : "rgba(255,255,255,0.3)",
                  border: "none", cursor: "pointer", padding: 0,
                  transition: "width 0.3s ease, background 0.2s",
                }}
              />
            ))}
          </div>
        </div>

        {/* Prev / Next */}
        {(["prev", "next"] as const).map(dir => (
          <button key={dir}
            onClick={() => { stopAuto(); dir === "prev" ? prev() : next(); }}
            aria-label={dir === "prev" ? "Sebelumnya" : "Berikutnya"}
            style={{
              position: "absolute", top: "50%", transform: "translateY(-50%)",
              [dir === "prev" ? "left" : "right"]: "10px",
              zIndex: 10,
              width: "28px", height: "28px",
              background: "rgba(0,0,0,0.38)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "rgba(255,255,255,0.8)",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "rgba(253,83,8,0.7)"}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.38)"}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ width: "11px", height: "11px" }}>
              <path strokeLinecap="round" d={dir === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
            </svg>
          </button>
        ))}
      </div>
    </>
  );
}

// ── IUP Partner logos (inline, no external deps) ──────────────
const IUP_PARTNERS = [
  { abbr: "TUM",  country: "Germany", color: "#005baf" },
  { abbr: "TUHH", country: "Germany", color: "#009b77" },
  { abbr: "HCU",  country: "Germany", color: "#0e7490" },
  { abbr: "UTM",  country: "Malaysia", color: "#4a7c59" },
];

const IUP_STATS = [
  { value: "144", label: "Credits" },
  { value: "100%",  label: "English" },
  { value: "ASIIN", label: "Accredited" },
  { value: "4",   label: "Partner Univ." },
];

const IUP_HIGHLIGHTS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        style={{ width: "16px", height: "16px", flexShrink: 0 }}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
      </svg>
    ),
    text: "Min. 1 semester international exchange",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        style={{ width: "16px", height: "16px", flexShrink: 0 }}>
        <path strokeLinecap="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    text: "ASIIN internationally accredited",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        style={{ width: "16px", height: "16px", flexShrink: 0 }}>
        <path strokeLinecap="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    text: "Fast-track to Master's via IBMP",
  },
];

// ── Batch 2 registration banner ──────────────────────────────
function IUPBatchBanner({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div style={{
      background: "var(--navy)",
      borderLeft: "3px solid var(--orange)",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
      flexWrap: "wrap" as const,
    }}>
      <div>
        <p style={{
          fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase" as const,
          color: "var(--orange)", marginBottom: "2px",
        }}>
          Batch 2 — Now Open
        </p>
        <p style={{
          fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700,
          color: "rgba(255,255,255,0.9)", lineHeight: 1.3,
        }}>
          Registration: Apr 13 – May 15, 2026
        </p>
      </div>
      <a
        href="https://admission.itb.ac.id/registration/international"
        target="_blank"
        rel="noreferrer"
        style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700,
          letterSpacing: "0.08em", textTransform: "uppercase" as const,
          color: "var(--white)", background: "var(--orange)",
          border: "none", padding: "8px 14px", textDecoration: "none",
          flexShrink: 0, cursor: "pointer",
          transition: "background 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--orange-dark)"}
        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--orange)"}
      >
        Apply Now
        <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "11px", height: "11px" }}>
          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </a>
    </div>
  );
}

const TAB_IMAGES = [
  { image: "img/what-is/what-is-1.jpg",  imageAlt: "Geodetic survey instrument on mountain" },
  { image: "img/what-is/what-is-2.JPG",  imageAlt: "Satellite imagery of Earth from orbit" },
  { image: null,                           imageAlt: "Alumni career showcase" },
  { image: "img/what-is/what-is-4.jpg",  imageAlt: "Drone survey over landscape" },
  { image: "img/banner/banner-iup-2.jpg", imageAlt: "International Undergraduate Program IUP ITB" },
];

export function WhatIsSection({ onNavigate }: WhatIsSectionProps) {
  const [active, setActive] = useState(2);
  const { t } = useLanguage();

  const tabs = TAB_IMAGES.map((img, i) => ({
    label:    t(`home.whatIs.tabs.${i}.label`),
    title:    t(`home.whatIs.tabs.${i}.title`),
    body:     t(`home.whatIs.tabs.${i}.body`),
    image:    img.image,
    imageAlt: img.imageAlt,
    links: i === 3
      ? [{ label: t("home.whatIs.researchGroups"), href: "research-groups" }]
      : undefined,
    showIUP:   i === 2,
    isIUPTab:  i === 4,
  }));

  const tab = tabs[active];

  return (
    <section id="what-is" className="gd-tabblock" aria-labelledby="what-is-heading">

      {/* ── Tab nav ── */}
      <div className="gd-tabblock-tabs">
        <div className="gd-container">
          <div className="gd-tabs-row" role="tablist" aria-label={t("home.whatIs.sectionKicker")}>
            {tabs.map((tabItem, i) => (
              <button key={i} role="tab" id={`tab-${i}`}
                aria-selected={i === active} aria-controls={`tabpanel-${i}`}
                className={`gd-tab ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}>
                {tabItem.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab panel ── */}
      <div id={`tabpanel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`}
        className="gd-tabblock-content">
        <div className="gd-tabblock-layout">

          {/* ── Image column ── */}
          <div className="gd-tabblock-img-col">
            <div className="gd-tabblock-imgwrap">
              {active === 2 ? (
                <AlumniSlider />
              ) : tab.image ? (
                <img
                  src={imgUrl(tab.image)}
                  alt={tab.imageAlt}
                  className="gd-tabblock-img"
                  style={tab.isIUPTab ? { objectPosition: "center top" } : undefined}
                />
              ) : null}

              {/* IUP tab: overlay badge */}
              {tab.isIUPTab && tab.image && (
                <div style={{
                  position: "absolute", inset: 0, pointerEvents: "none",
                  background: "linear-gradient(to top, rgba(17,27,54,0.75) 0%, rgba(17,27,54,0.15) 60%, transparent 100%)",
                }}>
                  <div style={{
                    position: "absolute", bottom: "20px", left: "20px", right: "20px",
                  }}>
                    {/* Partner logos strip */}
                    <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
                      {IUP_PARTNERS.map(p => (
                        <div key={p.abbr} style={{
                          background: "rgba(255,255,255,0.12)",
                          backdropFilter: "blur(4px)",
                          border: "1px solid rgba(255,255,255,0.2)",
                          padding: "4px 8px",
                          display: "flex", flexDirection: "column" as const, alignItems: "center",
                          gap: "1px",
                        }}>
                          <span style={{
                            fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 800,
                            color: "#fff", letterSpacing: "0.04em",
                          }}>{p.abbr}</span>
                          <span style={{
                            fontFamily: "var(--font-display)", fontSize: "8px", fontWeight: 500,
                            color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em",
                          }}>{p.country}</span>
                        </div>
                      ))}
                    </div>
                    <p style={{
                      fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 600,
                      color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em",
                    }}>
                      Partner universities for exchange
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Text column ── */}
          <div className="gd-tabblock-text-col">
            <div className="gd-tabblock-inner">
              <p className="gd-tabblock-kicker">{t("home.whatIs.sectionKicker")}</p>
              <h2 className="gd-tabblock-title" id="what-is-heading">{tab.title}</h2>
              <div className="gd-tabblock-divider" />
              <p className="gd-tabblock-body">{tab.body}</p>

              {/* ── Career Paths tab: Explore IUP button ── */}
              {tab.showIUP && (
                <button
                  onClick={() => onNavigate?.("iup")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-display)",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase" as const,
                    color: "var(--white)",
                    background: "var(--orange)",
                    border: "2px solid var(--orange)",
                    padding: "11px 22px",
                    cursor: "pointer",
                    transition: "background 0.2s, border-color 0.2s, transform 0.2s",
                    marginBottom: tab.links ? "12px" : "0",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = "var(--orange-dark)";
                    el.style.borderColor = "var(--orange-dark)";
                    el.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = "var(--orange)";
                    el.style.borderColor = "var(--orange)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  Explore IUP
                  <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px", flexShrink: 0 }}>
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}

              {/* ── Specializations tab: quicklinks ── */}
              {tab.links && tab.links.length > 0 && (
                <ul className="gd-quicklinks">
                  {tab.links.map(link => (
                    <li key={link.href} className="gd-quicklinks-item">
                      <button onClick={() => onNavigate?.(link.href)}>
                        <span>{link.label}</span>
                        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* ── IUP tab content ── */}
              {tab.isIUPTab && (
                <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px" }}>

                  {/* Stats strip — 4 cells */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "2px",
                    background: "var(--gray-200)",
                    border: "1px solid var(--gray-200)",
                  }}>
                    {IUP_STATS.map(s => (
                      <div key={s.label} style={{
                        background: "var(--white)",
                        padding: "12px 6px",
                        textAlign: "center" as const,
                      }}>
                        <span style={{
                          fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 700,
                          color: "var(--orange)", display: "block", marginBottom: "3px",
                          letterSpacing: "-0.01em",
                        }}>{s.value}</span>
                        <span style={{
                          fontFamily: "var(--font-display)", fontSize: "9px", fontWeight: 600,
                          letterSpacing: "0.08em", textTransform: "uppercase" as const,
                          color: "var(--gray-400)",
                        }}>{s.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlights — 3 bullet rows */}
                  <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
                    {IUP_HIGHLIGHTS.map((h, i) => (
                      <div key={i} style={{
                        display: "flex", alignItems: "center", gap: "10px",
                        background: "var(--white)",
                        border: "1px solid var(--gray-200)",
                        borderLeft: "3px solid var(--orange)",
                        padding: "9px 12px",
                      }}>
                        <span style={{ color: "var(--orange)", flexShrink: 0, display: "flex" }}>{h.icon}</span>
                        <span style={{
                          fontFamily: "var(--font-display)", fontSize: "12px",
                          fontWeight: 600, color: "var(--navy)", lineHeight: 1.4,
                        }}>{h.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Batch 2 banner */}
                  <IUPBatchBanner onNavigate={onNavigate} />

                  {/* CTA buttons */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as const }}>
                    <button
                      onClick={() => onNavigate?.("iup")}
                      style={{
                        flex: 1, minWidth: "120px",
                        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px",
                        fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700,
                        letterSpacing: "0.08em", textTransform: "uppercase" as const,
                        color: "var(--white)", background: "var(--navy)",
                        border: "2px solid var(--navy)",
                        padding: "11px 16px", cursor: "pointer",
                        transition: "background 0.2s, border-color 0.2s",
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLButtonElement;
                        el.style.background = "var(--blue)";
                        el.style.borderColor = "var(--blue)";
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLButtonElement;
                        el.style.background = "var(--navy)";
                        el.style.borderColor = "var(--navy)";
                      }}
                    >
                      Explore IUP
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "12px", height: "12px", flexShrink: 0 }}>
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <a
                      href="https://admission.itb.ac.id/registration/international"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        flex: 1, minWidth: "120px",
                        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px",
                        fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700,
                        letterSpacing: "0.08em", textTransform: "uppercase" as const,
                        color: "var(--white)", background: "var(--orange)",
                        border: "2px solid var(--orange)",
                        padding: "11px 16px", textDecoration: "none",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--orange-dark)"}
                      onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--orange)"}
                    >
                      Apply Now
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "12px", height: "12px", flexShrink: 0 }}>
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}