/**
 * Efek klik untuk semua tombol dan tautan: gelombang dari titik yang ditekan (hanya elemen yang
 * punya ::after di 12-interaksi.css) dan gerak "tertekan lalu kembali" sesudah diklik.
 * Hanya memutar animasi, tidak mengubah isi halaman.
 */
function findTarget(e: Event): HTMLElement | null {
  const el = e.target instanceof Element ? e.target.closest<HTMLElement>("a, button") : null;
  return el && !el.matches(":disabled") ? el : null;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ripple(el: HTMLElement, x: number, y: number): void {
  if (getComputedStyle(el, "::after").content !== '""') return;
  const r = Math.hypot(Math.max(x, el.offsetWidth - x), Math.max(y, el.offsetHeight - y));
  el.animate(
    [
      { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.32 },
      { clipPath: `circle(${r}px at ${x}px ${y}px)`, opacity: 0.22, offset: 0.6 },
      { clipPath: `circle(${r}px at ${x}px ${y}px)`, opacity: 0 },
    ],
    { duration: 520, easing: "ease-out", pseudoElement: "::after" },
  );
}

export function installClickEffect(): void {
  if (!("animate" in Element.prototype)) return;

  document.addEventListener("pointerdown", (e) => {
    const el = findTarget(e);
    if (!el || e.button !== 0 || reduced()) return;
    const box = el.getBoundingClientRect();
    ripple(el, e.clientX - box.left, e.clientY - box.top);
    // Layar sentuh tidak punya hover: garisnya bergerak saat disentuh
    if (e.pointerType !== "mouse") {
      el.querySelector(".gd-line, .gd-nav-label")?.animate(
        [{ backgroundSize: "0 3px", backgroundPosition: "left bottom" }, { backgroundSize: "100% 3px", backgroundPosition: "left bottom" }],
        { duration: 260, easing: "ease-out" },
      );
    }
  });
  // Safari di iPhone hanya menjalankan :active kalau ada pendengar sentuhan
  document.addEventListener("touchstart", () => {}, { passive: true });

  document.addEventListener("click", (e) => {
    const el = findTarget(e);
    if (!el || reduced()) return;
    // detail 0 = ditekan lewat keyboard, jadi belum ada gelombangnya
    if (e.detail === 0) ripple(el, el.offsetWidth / 2, el.offsetHeight / 2);
    el.animate([{ scale: "0.95" }, { scale: "1.015", offset: 0.6 }, { scale: "1" }], { duration: 280, easing: "ease-out" });
  }, true);
}
