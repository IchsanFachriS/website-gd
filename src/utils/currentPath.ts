const BASE = import.meta.env.BASE_URL as string;

/**
 * Alamat halaman yang sedang tampil. Saat build (tanpa browser) nilainya diisi oleh
 * src/entry-server.tsx, supaya tiap halaman bisa ditulis menjadi file HTML.
 */
let buildPath = "/";
export function setBuildPath(path: string): void { buildPath = path; }
export function currentPath(): string {
  return typeof window === "undefined" ? buildPath : window.location.pathname;
}

export type Lang = "en" | "id";
/** Halaman bahasa Indonesia ada di bawah alamat ini: "/academics/" -> "/id/academics/" */
const ID_PREFIX = "id/";
const inBase = (pathname: string) =>
  pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, "");

/** Bahasa halaman ditentukan alamatnya. */
export function currentLang(pathname = currentPath()): Lang {
  return `${inBase(pathname)}/`.startsWith(ID_PREFIX) ? "id" : "en";
}
/** Alamat tanpa base dan tanpa awalan bahasa, mis. "academics/iup/" */
export function pathWithoutLang(pathname = currentPath()): string {
  const path = inBase(pathname);
  return currentLang(pathname) === "id" ? path.slice(ID_PREFIX.length) : path;
}
/** Alamat halaman yang sama dalam bahasa lain. */
export function localizedPath(path: string, lang: Lang): string {
  return `${BASE}${lang === "id" ? ID_PREFIX : ""}${path}`;
}
