import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { INSTAGRAM_PROFILE } from "@/config/instagram";

/** Beranda: kartu profil resmi Instagram. Foto terbaru diambil langsung dari Instagram. */
export function InstagramSection() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(false);
  const [height, setHeight] = useState(0);

  // Isi dari Instagram baru dimuat saat pengunjung mendekati bagian ini
  useEffect(() => {
    if (!section.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLoad(true); io.disconnect(); }
    }, { rootMargin: "500px 0px" });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  // Instagram mengirim tinggi isinya lewat postMessage
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.instagram.com" || e.source !== frame.current?.contentWindow) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.type === "MEASURE" && data.details?.height > 200) setHeight(data.details.height);
      } catch { /* pesan lain, abaikan */ }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section id="instagram" ref={section} className="gd-ig" aria-labelledby="instagram-heading">
      <div className="gd-container gd-ig-layout">
        <div className="gd-ig-intro">
          <p className="gd-section-kicker">{t("home.instagram.kicker")}</p>
          <h2 id="instagram-heading" className="gd-section-title">{t("home.instagram.title")}</h2>
          <a className="gd-btn gd-btn--primary" href={INSTAGRAM_PROFILE} target="_blank" rel="noreferrer">
            {t("home.instagram.cta")}
          </a>
        </div>
        <div className="gd-ig-frame" style={height ? { height } : undefined}>
          {load && (
            <iframe ref={frame} src={`${INSTAGRAM_PROFILE}embed/`} title={t("home.instagram.title")} scrolling="no" />
          )}
        </div>
      </div>
    </section>
  );
}
