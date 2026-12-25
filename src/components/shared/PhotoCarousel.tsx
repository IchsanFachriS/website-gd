import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { imgUrl } from "@/utils/basePath";

export interface CarouselPhoto { src: string; caption: string; }

interface Props {
  photos: CarouselPhoto[];
  /** Perbandingan lebar : tinggi foto, dan lebar maksimal foto tengah (px) */
  width: number;
  height: number;
  maxWidth: number;
  label: string;
  prevLabel: string;
  nextLabel: string;
}

const JEDA = 5000;

/**
 * Slide foto berputar: satu foto besar di tengah, tetangganya mengintip di kiri dan kanan.
 * Bisa digeser, diklik foto sampingnya, atau lewat tombol. Berjalan sendiri sampai
 * pengunjung menyentuhnya, dan diam bila perangkat meminta gerakan dikurangi.
 */
export function PhotoCarousel({ photos, width, height, maxWidth, label, prevLabel, nextLabel }: Props) {
  const n = photos.length;
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (!auto || paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % n), JEDA);
    return () => window.clearTimeout(id);
  }, [auto, paused, index, n]);

  const move = (step: number) => {
    setAuto(false);
    setIndex((i) => (i + step + n) % n);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) { move(dx < 0 ? 1 : -1); return; }
    const slide = (e.target as HTMLElement).closest<HTMLElement>("[data-pos]");
    if (slide?.dataset.pos === "prev") move(-1);
    if (slide?.dataset.pos === "next") move(1);
  };

  const position = (i: number) => {
    if (i === index) return "center";
    if (i === (index + 1) % n) return "next";
    if (i === (index - 1 + n) % n) return "prev";
    return "hidden";
  };

  return (
    <div
      className="pc" role="group" aria-roledescription="carousel" aria-label={label}
      style={{ "--pc-w": `${maxWidth}px`, "--pc-ratio": `${width} / ${height}` } as CSSProperties}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    >
      <div
        className="pc-stage"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { startX.current = null; }}
      >
        {photos.map((p, i) => {
          const pos = position(i);
          return (
            <div key={p.src} className="pc-slide" data-pos={pos} aria-hidden={pos !== "center"}>
              <img src={imgUrl(p.src)} alt={p.caption} width={width} height={height} draggable={false} decoding="async" />
            </div>
          );
        })}
      </div>
      <div className="pc-bar">
        <button type="button" className="pc-btn" aria-label={prevLabel} onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <p className="pc-caption" aria-live={auto ? "off" : "polite"}>
          {photos[index].caption}
          <span>{index + 1} / {n}</span>
        </p>
        <button type="button" className="pc-btn" aria-label={nextLabel} onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
