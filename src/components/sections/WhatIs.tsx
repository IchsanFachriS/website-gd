import { useState } from "react";
import { imgUrl } from "../../utils/basePath";
import { useLanguage } from "../../i18n";

interface WhatIsSectionProps {
  onNavigate?: (page: string) => void;
}

const TAB_IMAGES = [
  { image: "img/what-is/what-is-1.jpg", imageAlt: "Geodetic survey instrument on mountain" },
  { image: "img/what-is/what-is-2.JPG", imageAlt: "Satellite imagery of Earth from orbit" },
  { image: "img/what-is/what-is-3.jpg", imageAlt: "Engineers working with geospatial data on screens" },
  { image: "img/what-is/what-is-4.jpg", imageAlt: "Drone survey over landscape" },
];

export function WhatIsSection({ onNavigate }: WhatIsSectionProps) {
  const [active, setActive] = useState(2); // Default: Career Paths (index 2)
  const { t } = useLanguage();

  const tabs = TAB_IMAGES.map((img, i) => ({
    label: t(`home.whatIs.tabs.${i}.label`),
    title: t(`home.whatIs.tabs.${i}.title`),
    body: t(`home.whatIs.tabs.${i}.body`),
    ...img,
    // Only show the research groups link on the last tab
    links: i === 3
      ? [{ label: t("home.whatIs.researchGroups"), href: "research-groups" }]
      : undefined,
  }));

  const tab = tabs[active];

  return (
    <section id="what-is" className="gd-tabblock" aria-labelledby="what-is-heading">
      <div className="gd-tabblock-tabs">
        <div className="gd-container">
          <div className="gd-tabs-row" role="tablist" aria-label={t("home.whatIs.sectionKicker")}>
            {tabs.map((tab, i) => (
              <button key={i} role="tab" id={`tab-${i}`}
                aria-selected={i === active} aria-controls={`tabpanel-${i}`}
                className={`gd-tab ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div id={`tabpanel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="gd-tabblock-content">
        <div className="gd-tabblock-layout">
          <div className="gd-tabblock-img-col">
            <div className="gd-tabblock-imgwrap">
              <img src={imgUrl(tab.image)} alt={tab.imageAlt} className="gd-tabblock-img" />
            </div>
          </div>
          <div className="gd-tabblock-text-col">
            <div className="gd-tabblock-inner">
              <p className="gd-tabblock-kicker">{t("home.whatIs.sectionKicker")}</p>
              <h2 className="gd-tabblock-title">{tab.title}</h2>
              <div className="gd-tabblock-divider" />
              <p className="gd-tabblock-body">{tab.body}</p>
              {tab.links && tab.links.length > 0 && (
                <ul className="gd-quicklinks">
                  {tab.links.map((link) => (
                    <li key={link.href} className="gd-quicklinks-item">
                      <button onClick={() => onNavigate?.(link.href)}>
                        <span>{link.label}</span>
                        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}