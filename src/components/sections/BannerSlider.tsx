import { useState, useEffect, useCallback, useRef } from "react";
import { imgUrl } from "../../utils/basePath";
import { useLanguage } from "../../i18n";

interface BannerSliderProps {
  onNavigate?: (page: string) => void;
}

// ── IUP Slides (pinned first, index 0–2) ────────────────────
const IUP_SLIDES = [
  {
    image: "img/banner/banner-iup-1.jpg",
    fallbackBg: "linear-gradient(135deg, #111b36 0%, #1a284d 55%, #0d3060 100%)",
    title: "Batch 2: Now Open\nInternational Undergraduate Program",
    subtitle: "Registration: April 13 – May 15, 2026",
    cta: "Apply Now",
    href: "https://admission.itb.ac.id/id/program/sarjana/program-sarjana-internasional#Program-Studi",
    external: true,
  },
  {
    image: "img/banner/banner-iup-2.jpg",
    fallbackBg: "linear-gradient(135deg, #0a1e38 0%, #0a3a6e 60%, #0c2340 100%)",
    title: "Recognized Worldwide.\nAccredited Internationally.",
    subtitle: "ASIIN-accredited · Global university partnerships · Exchange programs abroad",
    cta: "Discover IUP — Explore the Program",
    href: "iup",       // internal page key
    external: false,   // open in same tab via onNavigate
  },
  {
    image: "img/banner/banner-iup-3.jpg",
    fallbackBg: "linear-gradient(135deg, #111b36 0%, #1a284d 40%, #060e20 100%)",
    title: "The Science Behind\nEverything",
    subtitle: "GPS · Maritime boundaries · Climate monitoring · Smart cities — all built on Geodesy & Geomatics",
    cta: "Join IUP",
    href: "https://admission.itb.ac.id/id/program/sarjana/program-sarjana-internasional#Program-Studi",
    external: true,
  },
];

// ── Regular slides (index 3–7) ───────────────────────────────
const SLIDE_IMAGES = [
  "img/banner/banner-4.jpg",
  "img/banner/banner-2.jpeg",
  "img/banner/banner-3.jpeg",
  "img/banner/banner-1.jpg",
  "img/banner/banner-5.jpg",
];

const SLIDE_HREFS = [
  "academics",
  "research",
  "what-is-geodesy",
  "research",
  "our-history",
];

const TOTAL_SLIDES = IUP_SLIDES.length + SLIDE_IMAGES.length;

export function BannerSlider({ onNavigate }: BannerSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [iupImgError, setIupImgError] = useState([false, false, false]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { t } = useLanguage();
  const DURATION = 5000;
  const TICK = 50;

  const fallbackSlides = [
    { title: "Mapping the World,\nShaping the Future", subtitle: "Department of Geodesy & Geomatics Engineering — FITB ITB", cta: "Explore Our Programs" },
    { title: "Precision in Every\nMeasurement", subtitle: "Leading research in geospatial technology since 1950", cta: "Our Research" },
    { title: "From Earth's Surface\nto the Stars", subtitle: "Geodesy, Cadastre, Remote Sensing, Hydrography and Geographic Information Systems", cta: "Discover More" },
    { title: "Global Standards,\nLocal Impact", subtitle: "Collaborating with industry and government for Indonesia's geospatial future", cta: "About Us" },
    { title: "75+ Years of\nAcademic Excellence", subtitle: "Educating Indonesia's finest geodesists and geomatics engineers", cta: "Our History" },
  ];

  const getRegularSlideData = (i: number) => {
    const title = t(`home.slides.${i}.title`);
    if (title === `home.slides.${i}.title`) return fallbackSlides[i];
    return {
      title,
      subtitle: t(`home.slides.${i}.subtitle`),
      cta: t(`home.slides.${i}.cta`),
    };
  };

  const clearTimers = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  };

  const startTimers = useCallback(() => {
    clearTimers();
    setProgress(0);
    if (paused) return;
    progressRef.current = setInterval(() => {
      setProgress((p) => Math.min(p + (TICK / DURATION) * 100, 100));
    }, TICK);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % TOTAL_SLIDES);
      setProgress(0);
    }, DURATION);
  }, [paused]);

  useEffect(() => { startTimers(); return clearTimers; }, [startTimers, current]);

  const goTo = (idx: number) => { clearTimers(); setCurrent(idx); startTimers(); };
  const prev = () => goTo((current - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  const next = () => goTo((current + 1) % TOTAL_SLIDES);

  return (
    <section id="profile" className="gd-banner" aria-label="Featured content slideshow">
      <div className="gd-banner-track">

        {/* ── IUP slides (0, 1, 2) ── */}
        {IUP_SLIDES.map((slide, i) => (
          <div
            key={`iup-${i}`}
            className={`gd-banner-slide ${i === current ? "active" : ""}`}
            aria-hidden={i !== current}
          >
            <div className="gd-banner-img-wrap">
              {!iupImgError[i] ? (
                <img
                  src={imgUrl(slide.image)}
                  alt=""
                  className="gd-banner-img"
                  loading="eager"
                  onError={() =>
                    setIupImgError((prev) => {
                      const next = [...prev];
                      next[i] = true;
                      return next;
                    })
                  }
                />
              ) : (
                <div style={{ width: "100%", height: "100%", background: slide.fallbackBg }} />
              )}
              <div className="gd-banner-overlay" />
            </div>

            <div className="gd-banner-content">
              <div className="gd-container gd-banner-container">
                <div className="gd-banner-text-wrap">

                  <p style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--orange)",
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <span style={{
                      display: "inline-block",
                      width: "20px",
                      height: "2px",
                      background: "var(--orange)",
                      flexShrink: 0,
                    }} />
                    International Undergraduate Program
                  </p>

                  <h2 className="gd-banner-title">
                    {slide.title.split("\n").map((line, li) => (
                      <span key={li}>{line}<br /></span>
                    ))}
                  </h2>

                  <p className="gd-banner-subtitle">{slide.subtitle}</p>

                  {slide.external ? (
                    <a
                      href={slide.href}
                      target="_blank"
                      rel="noreferrer"
                      className="gd-btn gd-btn--banner"
                      style={{ display: "inline-flex" }}
                    >
                      {slide.cta}
                    </a>
                  ) : (
                    <button
                      className="gd-btn gd-btn--banner"
                      onClick={() => onNavigate?.(slide.href)}
                    >
                      {slide.cta}
                    </button>
                  )}

                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ── Regular slides (3–7) ── */}
        {SLIDE_IMAGES.map((image, i) => {
          const globalIdx = IUP_SLIDES.length + i;
          const slide = getRegularSlideData(i);
          return (
            <div
              key={`reg-${i}`}
              className={`gd-banner-slide ${globalIdx === current ? "active" : ""}`}
              aria-hidden={globalIdx !== current}
            >
              <div className="gd-banner-img-wrap">
                <img
                  src={imgUrl(image)}
                  alt=""
                  className="gd-banner-img"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <div className="gd-banner-overlay" />
              </div>
              <div className="gd-banner-content">
                <div className="gd-container gd-banner-container">
                  <div className="gd-banner-text-wrap">
                    {slide.title && (
                      <h2 className="gd-banner-title">
                        {slide.title.split("\n").map((line, li) => (
                          <span key={li}>{line}<br /></span>
                        ))}
                      </h2>
                    )}
                    {slide.subtitle && (
                      <p className="gd-banner-subtitle">{slide.subtitle}</p>
                    )}
                    {slide.cta && (
                      <button
                        className="gd-btn gd-btn--banner"
                        onClick={() => onNavigate?.(SLIDE_HREFS[i])}
                      >
                        {slide.cta}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Controls ── */}
      <div className="gd-banner-controls">
        <div className="gd-banner-progress-wrap">
          <div className="gd-banner-progress" style={{ width: `${progress}%` }} />
        </div>
        <div className="gd-banner-ctrl-row">
          <button
            className={`gd-banner-pause ${paused ? "paused" : ""}`}
            onClick={() => setPaused(!paused)}
            aria-label={paused ? t("common.play") : t("common.pause")}
          >
            {paused ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 19h4V5H6zm8-14v14h4V5z" />
              </svg>
            )}
            <span className="gd-sr">{paused ? t("common.play") : t("common.pause")}</span>
          </button>
          <button className="gd-banner-prev" onClick={prev} aria-label="Previous slide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" d="M15 18l-6-6 6-6" />
            </svg>
            <span>{t("common.previousSlide")}</span>
          </button>
          <button className="gd-banner-next" onClick={next} aria-label="Next slide">
            <span>{t("common.nextSlide")}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <div className="gd-banner-dots" role="tablist" aria-label="Slide indicators">
          {Array.from({ length: TOTAL_SLIDES }, (_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}`}
              className={`gd-banner-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}