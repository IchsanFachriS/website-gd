/**
 * Alamat backend PHP. Default "/server/api": satu domain dengan website.
 * Untuk memakai backend lain saat development, isi VITE_API_BASE_URL (lihat .env.example).
 */
export const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ||
  "/server/api";
