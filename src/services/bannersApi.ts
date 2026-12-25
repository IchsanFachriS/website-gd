// src/utils/bannersApi.ts
// ------------------------------------------------------------
// Fetches published banner slides from the PHP backend.
// Gracefully returns null on network error so BannerSlider
// can fall back to the built-in hardcoded slides.
// ------------------------------------------------------------

import { API_BASE } from "./apiBase";

export interface BannerSlide {
  id: number;
  kicker:   { en: string | null; id: string | null };
  title:    { en: string; id: string };
  subtitle: { en: string | null; id: string | null };
  cta:      { en: string | null; id: string | null };
  href:        string | null;
  isExternal:  boolean;
  imagePath:   string | null;
  fallbackBg:  string | null;
  displayOrder: number;
  isPublished:  boolean;
}

declare global {
  /** Permintaan yang sudah dimulai dari HTML beranda (scripts/prerender.mjs), supaya banner cepat muncul. */
  interface Window { gdBanners?: Promise<unknown> }
}

let loaded: BannerSlide[] | null = null;

/** Banner yang sudah diunduh selama kunjungan ini, untuk dipakai saat kembali ke beranda. */
export const loadedBannerSlides = () => loaded;

/**
 * Fetches published slides from the DB.
 * Returns null (not []) on network/API error so the caller
 * can distinguish "no slides in DB" from "couldn't reach API".
 */
export async function fetchBannerSlides(): Promise<BannerSlide[] | null> {
  try {
    const early = window.gdBanners;
    delete window.gdBanners;
    const json = await (early ?? fetch(`${API_BASE}/banners.php`, { credentials: "omit" }).then((r) => r.json())) as { data?: unknown } | null;
    if (!Array.isArray(json?.data)) throw new Error("bad response");
    return (loaded = json.data as BannerSlide[]);
  } catch (err) {
    console.warn("[bannersApi] fetch failed:", err);
    return null;
  }
}
