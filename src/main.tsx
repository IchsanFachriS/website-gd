import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Kalau file halaman gagal diunduh (koneksi putus), muat ulang sekali saja.
window.addEventListener("vite:preloadError", () => {
  try {
    const last = Number(sessionStorage.getItem("chunk-reload") || 0);
    if (Date.now() - last < 30_000) return;
    sessionStorage.setItem("chunk-reload", String(Date.now()));
    window.location.reload();
  } catch { /* sessionStorage diblokir: biarkan */ }
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
