// Isi yang diubah dari admin. Dipasang di atas isi bawaan situs (src/i18n dan src/config/siteContent.ts).
import { API_BASE } from "./apiBase";

/** Alamat isi (mis. "academics.iup.timeline.schedule") → nilainya, per bahasa */
export interface ContentOverrides {
  en: Record<string, unknown>;
  id: Record<string, unknown>;
}

declare global {
  /** Isi admin yang ditanam ke HTML saat build, atau salinan yang lebih baru dari kunjungan sebelumnya
   *  (dipilih skrip di <head>, lihat scripts/prerender.mjs). */
  // eslint-disable-next-line no-var
  var gdContent: ContentOverrides | null | undefined;
  // eslint-disable-next-line no-var
  var gdNewer: boolean | undefined;
}

const CACHE = "gd-content"; // nama yang sama dipakai scripts/prerender.mjs

const isOverrides = (v: unknown): v is ContentOverrides => {
  const o = v as ContentOverrides | null;
  return !!o && [o.en, o.id].every((x) => !!x && typeof x === "object" && !Array.isArray(x));
};

/** Isi admin yang sudah diketahui sejak halaman dibuka. */
export const initialContent = (): ContentOverrides | null =>
  isOverrides(globalThis.gdContent) ? globalThis.gdContent : null;

/** null = server admin tidak bisa dihubungi; situs tetap memakai isi yang ada. */
export async function fetchContent(): Promise<ContentOverrides | null> {
  try {
    const res = await fetch(`${API_BASE}/content.php`, { credentials: "omit" });
    if (!res.ok || !res.headers.get("content-type")?.includes("json")) return null;
    const { data } = await res.json();
    if (!isOverrides(data)) return null;
    try { localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), data })); } catch { /* penyimpanan browser penuh atau diblokir */ }
    return data;
  } catch { return null; }
}
