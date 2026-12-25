import { BannerSlider } from "./BannerSlider";
import { WhatIsSection } from "./WhatIs";
import { HistorySection } from "./History";

export function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <main id="main-content">
      <BannerSlider onNavigate={onNavigate} />
      <WhatIsSection onNavigate={onNavigate} />
      <HistorySection onNavigate={onNavigate} />
    </main>
  );
}
