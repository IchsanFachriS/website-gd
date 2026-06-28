import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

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

interface LanguageProviderProps {
  children: ReactNode;
  translations: Record<Lang, Record<string, unknown>>;
}

export function LanguageProvider({ children, translations }: LanguageProviderProps) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
  }, []);

  const t = useCallback(
    (key: string) => lookup(translations[lang], key),
    [lang, translations]
  );

  const tr = useCallback(
    <T = unknown>(key: string, fallback?: T): T => {
      const val = lookupRaw(translations[lang], key);
      return (val === undefined ? fallback : val) as T;
    },
    [lang, translations]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}