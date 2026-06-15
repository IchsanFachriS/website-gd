// ── Base path for GitHub Pages deployment (/website-gd/) ─────
export const BASE = import.meta.env.BASE_URL ?? "/";

/**
 * Build a full URL path for client-side navigation.
 * e.g. pageUrl("academics/undergraduate-s1") → "/website-gd/academics/undergraduate-s1"
 */
export function pageUrl(path: string): string {
  const base = BASE.endsWith("/") ? BASE : BASE + "/";
  const cleaned = path.replace(/^\//, "");
  return cleaned ? `${base}${cleaned}` : base;
}

/**
 * Build a URL for static assets (images, etc.) relative to base.
 * e.g. imgUrl("img/banner/banner-1.png") → "/website-gd/img/banner/banner-1.png"
 */
export function imgUrl(path: string): string {
  const base = BASE.endsWith("/") ? BASE : BASE + "/";
  const cleaned = path.replace(/^\//, "");
  return `${base}${cleaned}`;
}