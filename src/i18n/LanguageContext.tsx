import { createContext, startTransition, useContext, useEffect, useMemo, useState, useCallback, type ReactNode } from "react";
import en from "./en";
import { setPath, withSiteContent } from "@/config/siteContent";
import { currentLang, localizedPath, pathWithoutLang, type Lang } from "@/utils/currentPath";
import { fetchContent, initialContent, type ContentOverrides } from "@/services/contentApi";

export type { Lang };

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  /** Raw accessor: returns the value at `key` as-is (string, number, array, or object),
   *  falling back to `fallback` (or undefined) if not found. Use for non-string data
   *  such as course lists, partner arrays, or specialization packages. */
  tr: <T = unknown>(key: string, fallback?: T) => T;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

// Flat key lookup with dot notation
function lookup(obj: Record<string, unknown>, key: string): string {
  const parts = key.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return key;
    cur = (cur as Record<string, unknown>)[p];
  }
  return typeof cur === "string" ? cur : key;
}

// Raw lookup with dot notation — returns whatever value lives at `key`
// (string, number, array, object) instead of forcing it to a string.
function lookupRaw(obj: Record<string, unknown>, key: string): unknown {
  const parts = key.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

type Dictionary = Record<string, unknown>;

// Bahasa mengikuti alamat: "/..." Inggris, "/id/..." Indonesia. Di halaman Inggris, teks Indonesia
// menyusul setelah halaman tampil, supaya tidak memperlambat kunjungan pertama.
let loaded: Dictionary | null = null;
const loadIndonesian = async (): Promise<Dictionary> =>
  (loaded ??= withSiteContent((await import("./id")).default, "id"));

/** Dipanggil sebelum halaman digambar (build dan browser), supaya halaman Indonesia langsung berbahasa Indonesia. */
export async function prepareLanguage(): Promise<void> {
  if (currentLang() === "id") await loadIndonesian();
}

const english = withSiteContent(en, "en");

/** Memasang isi dari admin. Yang jenisnya tidak cocok dengan isi bawaan dilewati, supaya halaman tidak rusak. */
function applyOverrides(dict: Dictionary, overrides?: Record<string, unknown>): Dictionary {
  const kind = (v: unknown) => (Array.isArray(v) ? "array" : typeof v);
  return Object.entries(overrides ?? {}).reduce((out, [key, value]) => {
    const base = lookupRaw(dict, key);
    const fits = value != null && (base === undefined ? key.startsWith("site.") : kind(base) === kind(value));
    return fits ? setPath(out, key, value) : out;
  }, dict);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => currentLang());

  const [indonesian, setIndonesian] = useState<Dictionary | null>(() => loaded);
  const [overrides, setOverrides] = useState<ContentOverrides | null>(initialContent);
  const useIndonesian = lang === "id" && indonesian !== null;
  const dictionary = useMemo(
    () => applyOverrides(useIndonesian ? indonesian! : english, overrides?.[useIndonesian ? "id" : "en"]),
    [useIndonesian, indonesian, overrides]
  );

  useEffect(() => {
    let active = true;
    fetchContent().then((fresh) => {
      // startTransition: halaman yang masih disiapkan React diselesaikan dulu, tidak digambar ulang dari nol
      if (active && fresh && JSON.stringify(fresh) !== JSON.stringify(initialContent())) {
        startTransition(() => setOverrides(fresh));
      }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const preload = () => { loadIndonesian().then((d) => startTransition(() => setIndonesian(d))).catch(() => {}); };
    if (document.readyState === "complete") { preload(); return; }
    window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, []);

  const showLang = useCallback(async (l: Lang, before?: () => void) => {
    if (l === "id") {
      try {
        setIndonesian(await loadIndonesian());
      } catch {
        return; // gagal diunduh: tetap di bahasa sekarang, bisa dicoba lagi
      }
    }
    before?.();
    setLangState(l);
    document.documentElement.lang = l;
  }, []);

  // Alamat diganti lebih dulu, karena tautan di halaman mengikuti alamat
  const setLang = useCallback((l: Lang) => {
    showLang(l, () => {
      const { search, hash } = window.location;
      window.history.pushState(null, "", localizedPath(pathWithoutLang(), l) + search + hash);
    });
  }, [showLang]);

  // Tombol kembali/maju bisa berpindah bahasa
  useEffect(() => {
    const onPop = () => { showLang(currentLang()); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [showLang]);

  const t = useCallback(
    (key: string) => lookup(dictionary, key),
    [dictionary]
  );

  const tr = useCallback(
    <T = unknown>(key: string, fallback?: T): T => {
      const val = lookupRaw(dictionary, key);
      return (val === undefined ? fallback : val) as T;
    },
    [dictionary]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}