import { useState, useEffect, useCallback, useRef } from "react";
import { imgUrl } from "../../utils/basePath";
import { useLanguage } from "../../i18n";

interface BannerSliderProps {
  onNavigate?: (page: string) => void;
}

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

export function BannerSlider({ onNavigate }: BannerSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { t } = useLanguage();
  const DURATION = 5000;
  const TICK = 50;

  const slides = SLIDE_IMAGES.map((image, i) => {
    const slideData = t(`home.slides.${i}.title`) !== `home.slides.${i}.title`
      ? {
          title: t(`home.slides.${i}.title`),
          subtitle: t(`home.slides.${i}.subtitle`),
          cta: t(`home.slides.${i}.cta`),
        }
      : null;
    return { image, href: SLIDE_HREFS[i], ...slideData };
  });

  // Fallback slide data if translation keys missing
  const fallbackSlides = [
    { title: "Mapping the World,\nShaping the Future", subtitle: "Department of Geodesy & Geomatics Engineering — FITB ITB", cta: "Explore Our Programs" },
    { title: "Precision in Every\nMeasurement", subtitle: "Leading research in geospatial technology since 1950", cta: "Our Research" },
    { title: "From Earth's Surface\nto the Stars", subtitle: "Geodesy, Cadastre, Remote Sensing, Hydrography and Geographic Information Systems", cta: "Discover More" },
    { title: "Global Standards,\nLocal Impact", subtitle: "Collaborating with industry and government for Indonesia's geospatial future", cta: "About Us" },
    { title: "75+ Years of\nAcademic Excellence", subtitle: "Educating Indonesia's finest geodesists and geomatics engineers", cta: "Our History" },
  ];

  const getSlideData = (i: number) => {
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
      setCurrent((c) => (c + 1) % SLIDE_IMAGES.length);
      setProgress(0);
    }, DURATION);
  }, [paused]);

  useEffect(() => { startTimers(); return clearTimers; }, [startTimers, current]);

  const goTo = (idx: number) => { clearTimers(); setCurrent(idx); startTimers(); };
  const prev = () => goTo((current - 1 + SLIDE_IMAGES.length) % SLIDE_IMAGES.length);
  const next = () => goTo((current + 1) % SLIDE_IMAGES.length);

  return (
    <section id="profile" className="gd-banner" aria-label="Featured content slideshow">
      <div className="gd-banner-track">
        {SLIDE_IMAGES.map((image, i) => {
          const slide = getSlideData(i);
          return (
            <div key={i} className={`gd-banner-slide ${i === current ? "active" : ""}`} aria-hidden={i !== current}>
              <div className="gd-banner-img-wrap">
                <img src={imgUrl(image)} alt="" className="gd-banner-img" loading={i === 0 ? "eager" : "lazy"} />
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
                    {slide.subtitle && <p className="gd-banner-subtitle">{slide.subtitle}</p>}
                    {slide.cta && (
                      <button className="gd-btn gd-btn--banner" onClick={() => onNavigate?.(SLIDE_HREFS[i])}>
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

      <div className="gd-banner-controls">
        <div className="gd-banner-progress-wrap">
          <div className="gd-banner-progress" style={{ width: `${progress}%` }} />
        </div>
        <div className="gd-banner-ctrl-row">
          <button className={`gd-banner-pause ${paused ? "paused" : ""}`}
            onClick={() => setPaused(!paused)}
            aria-label={paused ? t("common.play") : t("common.pause")}>
            {paused ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6zm8-14v14h4V5z" /></svg>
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
          {SLIDE_IMAGES.map((_, i) => (
            <button key={i} role="tab" aria-selected={i === current}
              aria-label={`Slide ${i + 1}`}
              className={`gd-banner-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}