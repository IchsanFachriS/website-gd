import { BannerSlider } from "./BannerSlider";
import { WhatIsSection } from "./WhatIs";
import { InstagramSection } from "./InstagramSection";

export function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <main id="main-content">
      <BannerSlider onNavigate={onNavigate} />
      <WhatIsSection onNavigate={onNavigate} />
      <InstagramSection />
    </main>
  );
}
