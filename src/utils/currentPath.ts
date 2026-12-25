/**
 * Alamat halaman yang sedang tampil. Saat build (tanpa browser) nilainya diisi oleh
 * src/entry-server.tsx, supaya tiap halaman bisa ditulis menjadi file HTML.
 */
let buildPath = "/";
export function setBuildPath(path: string): void { buildPath = path; }
export function currentPath(): string {
  return typeof window === "undefined" ? buildPath : window.location.pathname;
}
