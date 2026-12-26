import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { resolvePageFromPathname } from "@/config/routes";
import { installClickEffect } from "@/utils/clickEffect";

// Kalau file halaman gagal diunduh (koneksi putus), muat ulang sekali saja.
window.addEventListener("vite:preloadError", () => {
  try {
    const last = Number(sessionStorage.getItem("chunk-reload") || 0);
    if (Date.now() - last < 30_000) return;
    sessionStorage.setItem("chunk-reload", String(Date.now()));
    window.location.reload();
  } catch { /* sessionStorage diblokir: biarkan */ }
});

installClickEffect();

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

// HTML hasil build sudah berisi halamannya: React tinggal melanjutkan. Kalau alamatnya
// tidak punya HTML sendiri (server mengirim HTML beranda), halaman digambar dari awal. Begitu juga
// kalau isi admin sudah lebih baru dari HTML-nya (gdNewer, dipasang skrip di <head>).
if (!window.gdNewer && root.dataset.page && root.dataset.page === resolvePageFromPathname(window.location.pathname)) {
  hydrateRoot(root, app);
} else {
  root.textContent = "";
  document.documentElement.classList.remove("gd-newer");
  createRoot(root).render(app);
}
