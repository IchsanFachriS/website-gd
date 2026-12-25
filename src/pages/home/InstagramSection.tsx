import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { INSTAGRAM_POSTS, INSTAGRAM_PROFILE } from "@/config/instagram";

/** Tinggi kartu saat caption belum dibuka (px). */
const COLLAPSED = 800;

/** "https://www.instagram.com/p/KODE/?x=1" → "https://www.instagram.com/p/KODE/" */
const cleanUrl = (url: string) => url.split("?")[0].replace(/\/*$/, "/");

function PostCard({ url, load, index }: { url: string; load: boolean; index: number }) {
  const { t } = useLanguage();
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);
  const [open, setOpen] = useState(false);

  // Kartu resmi Instagram mengirim tinggi isinya lewat postMessage
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.instagram.com" || e.source !== frame.current?.contentWindow) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.type === "MEASURE" && data.details?.height > 0) setHeight(data.details.height);
      } catch { /* pesan lain, abaikan */ }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const long = height > COLLAPSED + 40;
  const shown = height && (open || !long) ? height : COLLAPSED;

  return (
    <li className="gd-ig-card">
      <div className={`gd-ig-frame ${long && !open ? "is-clipped" : ""}`} style={{ height: shown }}>
        {!height && <span className="gd-ig-loading" aria-hidden="true" />}
        {load && (
          <iframe ref={frame} src={`${url}embed/captioned/`} title={`${t("home.instagram.post")} ${index + 1}`}
            loading="lazy" scrolling="no" allow="encrypted-media" style={{ height: height || COLLAPSED }} />
        )}
      </div>
      <div className="gd-ig-actions">
        {long && (
          <button onClick={() => setOpen(!open)} aria-expanded={open}>
            <span className="gd-line">{t(open ? "home.instagram.less" : "home.instagram.more")}</span>
          </button>
        )}
        <a href={url} target="_blank" rel="noreferrer"><span className="gd-line">{t("home.instagram.open")}</span></a>
      </div>
    </li>
  );
}

export function InstagramSection() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [load, setLoad] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  // Isi dari Instagram baru dimuat saat pengunjung mendekati bagian ini
  useEffect(() => {
    if (!section.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLoad(true); io.disconnect(); }
    }, { rootMargin: "500px 0px" });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  const updateEdge = () => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, []);

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="instagram" ref={section} className="gd-ig" aria-labelledby="instagram-heading">
      <div className="gd-container">
        <div className="gd-ig-head">
          <div>
            <p className="gd-section-kicker">{t("home.instagram.kicker")}</p>
            <h2 id="instagram-heading" className="gd-section-title">{t("home.instagram.title")}</h2>
          </div>
          <div className="gd-ig-nav">
            <button onClick={() => slide(-1)} disabled={edge.start} aria-label={t("home.instagram.prev")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
            </button>
            <button onClick={() => slide(1)} disabled={edge.end} aria-label={t("home.instagram.next")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <ul className="gd-ig-track" ref={track} onScroll={updateEdge}>
          {INSTAGRAM_POSTS.map((url, i) => <PostCard key={url} url={cleanUrl(url)} load={load} index={i} />)}
        </ul>
        <a className="gd-btn gd-btn--primary" href={INSTAGRAM_PROFILE} target="_blank" rel="noreferrer">
          {t("home.instagram.cta")}
        </a>
      </div>
    </section>
  );
}
