import { imgUrl } from "@/utils/basePath";
import { currentPath } from "@/utils/currentPath";
import { useLanguage } from "@/i18n";
import { PageLink } from "./PageLink";

/** Foto di belakang judul halaman, menurut bagian terakhir alamatnya. */
const HERO_PHOTOS: Record<string, string> = {
  "undergraduate-s1":     "img/what-is/what-is-4.jpg",
  "master-s2":            "img/what-is/what-is-3.JPG",
  "doctoral-s3":          "img/banner/banner-iup-3.jpg",
  "iup":                  "img/banner/banner-iup-1.jpg",
  "research-groups":      "img/banner/banner-4.jpg",
  "laboratories":         "img/banner/banner-3.png",
  "our-history":          "img/banner/banner-2.jpeg",
  "vision-mission":       "img/what-is/what-is-5.jpg",
  "student-affairs":      "img/banner/banner-5.jpg",
  "student-achievements": "img/banner/banner-1.png",
};
const DEFAULT_HERO_PHOTO = "img/what-is/what-is-1.jpg";

export interface PageProps {
  onNavigate: (page: string) => void;
}

export function PageHero({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  const slug = currentPath().split("/").filter(Boolean).pop() ?? "";
  const photo = imgUrl(HERO_PHOTOS[slug] ?? DEFAULT_HERO_PHOTO);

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
