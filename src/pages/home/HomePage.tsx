import { useLanguage } from "@/i18n";
import { BannerSlider } from "./BannerSlider";
import { WhatIsSection } from "./WhatIs";
import { InstagramSection } from "./InstagramSection";

export function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { lang } = useLanguage();
  return (
    <main id="main-content">
      {/* Judul utama untuk pembaca layar dan Google; tidak terlihat, teksnya sama dengan logo */}
      <h1 className="gd-sr-only">{lang === "id" ? "Teknik Geodesi & Geomatika" : "Geodesy & Geomatics Engineering"}, Institut Teknologi Bandung</h1>
      <BannerSlider onNavigate={onNavigate} />
      <WhatIsSection onNavigate={onNavigate} />
      <InstagramSection />
    </main>
  );
}
