// Pengabdian masyarakat. Isi tiap kegiatan diambil dari berita resmi ITB yang ditautkan di kartunya;
// teksnya ada di src/i18n (research.communityServices), gayanya di src/styles/15-pengabdian.css.
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";
import { imgUrl } from "@/utils/basePath";

interface Activity { title: string; place: string; date: string; text: string; url: string; image: string; alt: string }
interface Theme { id: string; title: string; summary: string; items: Activity[] }

export function CommunityServicesPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const themes = tr<Theme[]>("research.communityServices.themes", []);
  const title = t("research.communityServices.title");
  const kicker = t("research.communityServices.kicker");

  return (
    <div>
      <Breadcrumb
        items={[{ label: kicker, page: "research" }, { label: title, page: "" }]}
        onNavigate={onNavigate}
      />
      <PageHero kicker={kicker} title={title} subtitle={t("research.communityServices.subtitle")} />
      <SubNav tabs={themes.map((theme) => ({ id: theme.id, label: theme.title }))} prefix="cs-" />

      {themes.map((theme, i) => (
        <section
          key={theme.id}
          id={`cs-${theme.id}`}
          className={i % 2 ? "cs-section cs-section--alt" : "cs-section"}
        >
          <div className="gd-container">
            <h2 className="gd-section-title">{theme.title}</h2>
            <p className="cs-summary">{theme.summary}</p>
            <ul className="cs-grid">
              {theme.items.map((item) => (
                <li key={item.url} className="cs-card">
                  <img className="cs-photo" src={imgUrl(item.image)} alt={item.alt} width={960} height={540} loading="lazy" decoding="async" />
                  <div className="cs-body">
                    <p className="cs-date">{item.date}</p>
                    <h3 className="cs-title">{item.title}</h3>
                    <p className="cs-place">{item.place}</p>
                    <p className="cs-text">{item.text}</p>
                    <a
                      className="cs-link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("research.communityServices.readMore")}: ${item.title} (${t("research.communityServices.newTab")})`}
                    >
                      {t("research.communityServices.readMore")}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            {i === themes.length - 1 && <p className="photo-credit">{t("research.communityServices.photoCredit")}</p>}
          </div>
        </section>
      ))}
    </div>
  );
}
