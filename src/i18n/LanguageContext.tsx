import { createContext, startTransition, useContext, useEffect, useMemo, useState, useCallback, type ReactNode } from "react";
import en from "./en";
import { setPath, withSiteContent } from "@/config/siteContent";
import { cachedContent, fetchContent, type ContentOverrides } from "@/services/contentApi";

export type Lang = "en" | "id";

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

// Situs dibuka dalam bahasa Inggris. Teks Indonesia menyusul setelah halaman tampil,
// supaya tidak memperlambat kunjungan pertama.
const loadIndonesian = (): Promise<Dictionary> => import("./id").then((m) => withSiteContent(m.default, "id"));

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
  const [lang, setLangState] = useState<Lang>("en");

  const [indonesian, setIndonesian] = useState<Dictionary | null>(null);
  const [overrides, setOverrides] = useState<ContentOverrides | null>(null);
  const useIndonesian = lang === "id" && indonesian !== null;
  const dictionary = useMemo(
    () => applyOverrides(useIndonesian ? indonesian! : english, overrides?.[useIndonesian ? "id" : "en"]),
    [useIndonesian, indonesian, overrides]
  );

  useEffect(() => {
    let active = true;
    // startTransition: halaman yang masih disiapkan React diselesaikan dulu, tidak digambar ulang dari nol
    const apply = (v: ContentOverrides) => startTransition(() => setOverrides(v));
    const cached = cachedContent();
    if (cached) apply(cached);
    fetchContent().then((fresh) => {
      if (active && fresh && JSON.stringify(fresh) !== JSON.stringify(cached)) apply(fresh);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const preload = () => { loadIndonesian().then((d) => startTransition(() => setIndonesian(d))).catch(() => {}); };
    if (document.readyState === "complete") { preload(); return; }
    window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, []);

  const setLang = useCallback(async (l: Lang) => {
    if (l === "id") {
      try {
        setIndonesian(await loadIndonesian());
      } catch {
        return; // gagal diunduh: tetap di bahasa sekarang, bisa dicoba lagi
      }
    }
    setLangState(l);
    document.documentElement.lang = l;
  }, []);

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