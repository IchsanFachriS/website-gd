// src/utils/bannersApi.ts
// ------------------------------------------------------------
// Fetches published banner slides from the PHP backend.
// Gracefully returns null on network error so BannerSlider
// can fall back to the built-in hardcoded slides.
// ------------------------------------------------------------

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ||
  "/server/api";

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

/**
 * Fetches published slides from the DB.
 * Returns null (not []) on network/API error so the caller
 * can distinguish "no slides in DB" from "couldn't reach API".
 */
export async function fetchBannerSlides(): Promise<BannerSlide[] | null> {
  try {
    const res = await fetch(`${API_BASE}/banners.php`, { credentials: "omit" });
    if (!res.ok) {
      console.warn("[bannersApi] fetch failed:", res.status);
      return null;
    }
    const json = await res.json();
    if ("error" in json) {
      console.warn("[bannersApi] API error:", json.error);
      return null;
    }
    return json.data as BannerSlide[];
  } catch (err) {
    console.warn("[bannersApi] network error:", err);
    return null;
  }
}
