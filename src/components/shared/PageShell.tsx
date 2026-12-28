import { imgUrl } from "@/utils/basePath";
import { currentPath } from "@/utils/currentPath";
import { useLanguage } from "@/i18n";
import { PageLink } from "./PageLink";

export interface PageProps {
  onNavigate: (page: string) => void;
}

export function PageHero({
  kicker,
  title,
  subtitle,
  photoKey,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  /** Foto halaman lain, kalau halaman ini tidak punya foto sendiri */
  photoKey?: string;
}) {
  const { tr } = useLanguage();
  const slug = photoKey ?? currentPath().split("/").filter(Boolean).pop() ?? "";
  const photos = tr<Record<string, string>>("site.hero", {});
  const photo = imgUrl(photos[slug] || photos.default);

  return (
    <section className="gd-page-hero">
      <img key={photo} className="gd-page-hero-photo" src={photo} alt="" aria-hidden="true" />
      <div className="gd-container">
        <p className="gd-page-hero-kicker">{kicker}</p>
        <h1 className="gd-page-hero-title">{title}</h1>
        {subtitle && <p className="gd-page-hero-sub">{subtitle}</p>}
      </div>
    </section>
  );
}

export function Breadcrumb({
  items,
  onNavigate,
}: {
  items: { label: string; page: string }[];
  onNavigate: (page: string) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="gd-crumbbar">
      <div className="gd-container">
        <div className="gd-breadcrumb">
          <PageLink page="home" onGo={() => onNavigate("home")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4m6-6l-6 6 6 6" />
            </svg>
            <span className="gd-line">{t("common.home")}</span>
          </PageLink>
          {items.map((item, i) => (
            <span key={item.label} className="gd-breadcrumb-item">
              <span aria-hidden="true">/</span>
              {i === items.length - 1 ? (
                <span>{item.label}</span>
              ) : (
                <PageLink page={item.page} onGo={() => onNavigate(item.page)}>{item.label}</PageLink>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
