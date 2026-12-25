// Isi yang diubah dari admin. Dipasang di atas isi bawaan situs (src/i18n dan src/config/siteContent.ts).
import { API_BASE } from "./apiBase";

/** Alamat isi (mis. "academics.iup.timeline.schedule") → nilainya, per bahasa */
export interface ContentOverrides {
  en: Record<string, unknown>;
  id: Record<string, unknown>;
}

const CACHE = "gd-content";

const isOverrides = (v: unknown): v is ContentOverrides => {
  const o = v as ContentOverrides | null;
  return !!o && [o.en, o.id].every((x) => !!x && typeof x === "object" && !Array.isArray(x));
};

/** Salinan terakhir, supaya kunjungan berikutnya langsung menampilkan isi terbaru. */
export function cachedContent(): ContentOverrides | null {
  try {
    const v = JSON.parse(localStorage.getItem(CACHE) || "null");
    return isOverrides(v) ? v : null;
  } catch { return null; }
}

/** null = server admin tidak bisa dihubungi; situs tetap memakai isi yang ada. */
export async function fetchContent(): Promise<ContentOverrides | null> {
  try {
    const res = await fetch(`${API_BASE}/content.php`, { credentials: "omit" });
    if (!res.ok || !res.headers.get("content-type")?.includes("json")) return null;
    const { data } = await res.json();
    if (!isOverrides(data)) return null;
    try { localStorage.setItem(CACHE, JSON.stringify(data)); } catch { /* penyimpanan browser penuh atau diblokir */ }
    return data;
  } catch { return null; }
}
