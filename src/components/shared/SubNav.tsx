import { useEffect, useRef, useState } from "react";

interface SubNavProps {
  tabs: { id: string; label: string }[];
  /** Awalan id bagian di halaman, misalnya "s1-" untuk <section id="s1-overview">. */
  prefix: string;
}

/**
 * Sub-menu yang menempel di atas. Garis oranyenya bergeser mengikuti bagian yang sedang dibaca,
 * dan klik pada tab menggulir ke bagiannya.
 */
export function SubNav({ tabs, prefix }: SubNavProps) {
  const [active, setActive] = useState(tabs[0]?.id);
  const [line, setLine] = useState<{ left: number; width: number } | null>(null);
  const nav = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // Selama bergulir karena klik, tanda aktif langsung ke tujuan dan tidak singgah di bagian lain
  const jumping = useRef(0);
  const ids = tabs.map((tab) => tab.id).join();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (jumping.current || !nav.current) return;
      const top = nav.current.getBoundingClientRect().bottom;
      const mark = top + (window.innerHeight - top) * 0.25;
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = "";
      for (const id of ids.split(",")) {
        const section = document.getElementById(prefix + id);
        if (section && (!current || atEnd || section.getBoundingClientRect().top <= mark)) current = id;
      }
      if (current) setActive(current);
    };
    const onScroll = () => {
      if (jumping.current) release(150);
      else frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(jumping.current);
      jumping.current = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, prefix]);

  // Garis mengikuti letak tab aktif, juga saat bahasa atau lebar layar berubah
  useEffect(() => {
    const box = track.current;
    const tab = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !tab) return;
    const place = () => setLine({ left: tab.offsetLeft, width: tab.offsetWidth });
    place();
    box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    const observer = new ResizeObserver(place);
    box.querySelectorAll("button").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [active]);

  function release(delay: number) {
    window.clearTimeout(jumping.current);
    jumping.current = window.setTimeout(() => { jumping.current = 0; }, delay);
  }

  const goTo = (id: string) => {
    setActive(id);
    const section = document.getElementById(prefix + id);
    if (!section) return;
    release(400);
    const offset = window.innerWidth > 1024 ? 80 : 140;
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
  };

  return (
    <div className="gd-subnav" ref={nav}>
      <div className="gd-container">
        <div className="gd-subnav-track" ref={track}>
          {tabs.map((tab) => (
            <button key={tab.id} className="gd-subnav-btn" aria-current={active === tab.id || undefined} onClick={() => goTo(tab.id)}>
              {tab.label}
            </button>
          ))}
          {line && <span className="gd-subnav-line" aria-hidden="true" style={{ width: line.width, transform: `translateX(${line.left}px)` }} />}
        </div>
      </div>
    </div>
  );
}
