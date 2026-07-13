import { useState, useEffect, useCallback, useRef } from "react";
import { imgUrl } from "../../utils/basePath";
import { useLanguage } from "../../i18n";
import { fetchBannerSlides, type BannerSlide } from "../../utils/bannersApi";

interface BannerSliderProps {
  onNavigate?: (page: string) => void;
}

// ── Hardcoded fallback data ───────────────────────────────────
// Used ONLY when the database API cannot be reached (network
// error, API not yet deployed, etc.). Once the DB is populated
// and the API is live, these values are never shown in production.
// Kept as a safety net so the home page never renders empty.
const FALLBACK_SLIDES: BannerSlide[] = [
  {
    id: -1, displayOrder: 1, isPublished: true,
    kicker:   { en: "International Undergraduate Program", id: "Program Sarjana Internasional" },
    title:    { en: "Batch 3: Now Open\nInternational Undergraduate Program (IUP)", id: "Gelombang 3: Telah Dibuka\nProgram Sarjana Internasional (IUP)" },
    subtitle: { en: "Registration: June 5 – July 1, 2026", id: "Pendaftaran: 5 Juni – 1 Juli 2026" },
    cta:      { en: "Join IUP Geodesy & Geomatics Engineering", id: "Daftar IUP Teknik Geodesi & Geomatika" },
    href: "iup", isExternal: false,
    imagePath: null,
    fallbackBg: "linear-gradient(135deg, #111b36 0%, #1a284d 55%, #0d3060 100%)",
  },
  {
    id: -2, displayOrder: 2, isPublished: true,
    kicker:   { en: "International Undergraduate Program", id: "Program Sarjana Internasional" },
    title:    { en: "Recognized Worldwide.\nAccredited Internationally.", id: "Diakui di Seluruh Dunia.\nTerakreditasi Internasional." },
    subtitle: { en: "ASIIN-accredited · Global university partnerships · Exchange programs abroad", id: "Terakreditasi ASIIN · Kemitraan universitas global · Program pertukaran ke luar negeri" },
    cta:      { en: "Discover IUP — Explore the Program", id: "Temukan IUP — Jelajahi Programnya" },
    href: "iup", isExternal: false,
    imagePath: null,
    fallbackBg: "linear-gradient(135deg, #0a1e38 0%, #0a3a6e 60%, #0c2340 100%)",
  },
  {
    id: -3, displayOrder: 3, isPublished: true,
    kicker:   { en: "International Undergraduate Program", id: "Program Sarjana Internasional" },
    title:    { en: "The Science Behind\nEverything", id: "Sains di Balik\nSegalanya" },
    subtitle: { en: "GPS · Maritime boundaries · Climate monitoring · Smart cities — all built on Geodesy & Geomatics", id: "GPS · Batas maritim · Pemantauan iklim · Kota pintar — semuanya dibangun di atas Geodesi & Geomatika" },
    cta:      { en: "Join IUP", id: "Bergabung dengan IUP" },
    href: "https://admission.itb.ac.id/registration/international", isExternal: true,
    imagePath: null,
    fallbackBg: "linear-gradient(135deg, #111b36 0%, #1a284d 40%, #060e20 100%)",
  },
  {
    id: -4, displayOrder: 4, isPublished: true,
    kicker: { en: null, id: null },
    title:    { en: "Mapping the World,\nShaping the Future", id: "Memetakan Dunia,\nMembentuk Masa Depan" },
    subtitle: { en: "Department of Geodesy & Geomatics Engineering — FITB ITB", id: "Departemen Teknik Geodesi dan Geomatika — FITB ITB" },
    cta:      { en: "Explore Our Programs", id: "Jelajahi Program Kami" },
    href: "academics", isExternal: false,
    imagePath: null, fallbackBg: "linear-gradient(135deg, #1a2744 0%, #0d1a33 100%)",
  },
  {
    id: -5, displayOrder: 5, isPublished: true,
    kicker: { en: null, id: null },
    title:    { en: "Precision in Every\nMeasurement", id: "Presisi dalam Setiap\nPengukuran" },
    subtitle: { en: "Leading research in geospatial technology since 1950", id: "Riset terdepan dalam teknologi geospasial sejak 1950" },
    cta:      { en: "Our Research", id: "Riset Kami" },
    href: "research", isExternal: false,
    imagePath: null, fallbackBg: "linear-gradient(135deg, #1a2744 0%, #0d1a33 100%)",
  },
  {
    id: -6, displayOrder: 6, isPublished: true,
    kicker: { en: null, id: null },
    title:    { en: "From Earth's Surface\nto the Stars", id: "Dari Permukaan Bumi\nhingga Bintang-bintang" },
    subtitle: { en: "Geodesy, Cadastre, Remote Sensing, Hydrography and Geographic Information Systems", id: "Geodesi, Kadaster, Penginderaan Jauh, Hidrografi dan Sistem Informasi Geografis" },
    cta:      { en: "Discover More", id: "Pelajari Lebih Lanjut" },
    href: "what-is-geodesy", isExternal: false,
    imagePath: null, fallbackBg: "linear-gradient(135deg, #1a2744 0%, #0d1a33 100%)",
  },
  {
    id: -7, displayOrder: 7, isPublished: true,
    kicker: { en: null, id: null },
    title:    { en: "Global Standards,\nLocal Impact", id: "Standar Global,\nDampak Lokal" },
    subtitle: { en: "Collaborating with industry and government for Indonesia's geospatial future", id: "Berkolaborasi dengan industri dan pemerintah untuk masa depan geospasial Indonesia" },
    cta:      { en: "About Us", id: "Tentang Kami" },
    href: "research", isExternal: false,
    imagePath: null, fallbackBg: "linear-gradient(135deg, #1a2744 0%, #0d1a33 100%)",
  },
  {
    id: -8, displayOrder: 8, isPublished: true,
    kicker: { en: null, id: null },
    title:    { en: "75+ Years of\nAcademic Excellence", id: "75+ Tahun\nKeunggulan Akademik" },
    subtitle: { en: "Educating Indonesia's finest geodesists and geomatics engineers", id: "Mendidik geodesist dan insinyur geomatika terbaik Indonesia" },
    cta:      { en: "Our History", id: "Sejarah Kami" },
    href: "our-history", isExternal: false,
    imagePath: null, fallbackBg: "linear-gradient(135deg, #1a2744 0%, #0d1a33 100%)",
  },
];

// ── Slide component ───────────────────────────────────────────
function Slide({
  slide,
  isActive,
  lang,
  onNavigate,
}: {
  slide: BannerSlide;
  isActive: boolean;
  lang: "en" | "id";
  onNavigate?: (page: string) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const title    = slide.title[lang]    || slide.title.en;
  const subtitle = slide.subtitle[lang] || slide.subtitle.en;
  const cta      = slide.cta[lang]      || slide.cta.en;
  const kicker   = slide.kicker[lang]   || slide.kicker.en;

  // imagePath: could be a local path ("img/banner/...") or a full URL
  const resolvedImage = slide.imagePath
    ? (slide.imagePath.startsWith("http") ? slide.imagePath : imgUrl(slide.imagePath))
    : null;

  return (
    <div
      className={`gd-banner-slide ${isActive ? "active" : ""}`}
      aria-hidden={!isActive}
    >
      <div className="gd-banner-img-wrap">
        {resolvedImage && !imgError ? (
          <img
            src={resolvedImage}
            alt=""
            className="gd-banner-img"
            loading="eager"
            onError={() => setImgError(true)}
          />
        ) : slide.fallbackBg ? (
          <div style={{ width: "100%", height: "100%", background: slide.fallbackBg }} />
        ) : null}
        <div className="gd-banner-overlay" />
      </div>

      <div className="gd-banner-content">
        <div className="gd-container gd-banner-container">
          <div className="gd-banner-text-wrap">

            {/* Optional kicker label above title */}
            {kicker && (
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
                {kicker}
              </p>
            )}

            <h2 className="gd-banner-title">
              {title.split("\n").map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
            </h2>

            {subtitle && (
              <p className="gd-banner-subtitle">{subtitle}</p>
            )}

            {cta && (
              slide.isExternal && slide.href ? (
                <a
                  href={slide.href}
                  target="_blank"
                  rel="noreferrer"
                  className="gd-btn gd-btn--banner"
                  style={{ display: "inline-flex" }}
                >
                  {cta}
                </a>
              ) : slide.href ? (
                <button
                  className="gd-btn gd-btn--banner"
                  onClick={() => onNavigate?.(slide.href!)}
                >
                  {cta}
                </button>
              ) : null
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export function BannerSlider({ onNavigate }: BannerSliderProps) {
  const { t, lang } = useLanguage();
  const [slides, setSlides] = useState<BannerSlide[]>(FALLBACK_SLIDES);
  const [current, setCurrent] = useState(0);
  const [paused,  setPaused]  = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const DURATION = 10000;
  const TICK = 50;

  // Fetch slides from DB on mount; keep fallback if API unavailable
  useEffect(() => {
    let cancelled = false;
    fetchBannerSlides().then((data) => {
      if (!cancelled && data && data.length > 0) {
        setSlides(data);
        // Reset to first slide when fresh data arrives
        setCurrent(0);
        setProgress(0);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const TOTAL = slides.length;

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
      setCurrent((c) => (c + 1) % TOTAL);
      setProgress(0);
    }, DURATION);
  }, [paused, TOTAL]);

  useEffect(() => {
    startTimers();
    return clearTimers;
  }, [startTimers, current]);

  const goTo = (idx: number) => { clearTimers(); setCurrent(idx); startTimers(); };
  const prev  = () => goTo((current - 1 + TOTAL) % TOTAL);
  const next  = () => goTo((current + 1) % TOTAL);

  return (
    <section id="profile" className="gd-banner" aria-label="Featured content slideshow">
      <div className="gd-banner-track">
        {slides.map((slide, i) => (
          <Slide
            key={slide.id}
            slide={slide}
            isActive={i === current}
            lang={lang}
            onNavigate={onNavigate}
          />
        ))}
      </div>

      {/* ── Controls (identical to original) ── */}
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
          {slides.map((_, i) => (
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