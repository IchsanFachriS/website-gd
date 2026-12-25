// Laboratorium. Nama lab dan kepalanya mengikuti halaman resmi FITB yang ditautkan di tiap bagian;
// teksnya ada di src/i18n (research.laboratories), gayanya di src/styles/17-lab-beasiswa.css.
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";
import { imgUrl } from "@/utils/basePath";

interface Link { label: string; url: string }
interface Lab { id: string; tab: string; name: string; focus: string; head: string; text: string; image: string; alt: string; caption: string; links: Link[] }
interface Instrument { name: string; count: string }
interface Photo { image: string; alt: string }

export function LaboratoriesPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const labs = tr<Lab[]>("research.laboratories.items", []);
  const instruments = tr<Instrument[]>("research.laboratories.instruments.items", []);
  const photos = tr<Photo[]>("research.laboratories.instruments.photos", []);
  const title = t("research.laboratories.title");
  const kicker = t("research.laboratories.kicker");
  const instrumentsTitle = t("research.laboratories.instruments.title");

  return (
    <div>
      <Breadcrumb
        items={[{ label: kicker, page: "research" }, { label: title, page: "" }]}
        onNavigate={onNavigate}
      />
      <PageHero kicker={kicker} title={title} subtitle={t("research.laboratories.subtitle")} />
      <SubNav
        tabs={[...labs.map((lab) => ({ id: lab.id, label: lab.tab })), { id: "instruments", label: t("research.laboratories.instruments.tab") }]}
        prefix="lab-"
      />

      {labs.map((lab, i) => (
        <section key={lab.id} id={`lab-${lab.id}`} className={i % 2 ? "lab-section lab-section--alt" : "lab-section"}>
          <div className="gd-container lab-row">
            <figure className="lab-figure">
              <img src={imgUrl(lab.image)} alt={lab.alt} width={1200} height={800} loading="lazy" decoding="async" />
              <figcaption>{lab.caption}</figcaption>
            </figure>
            <div>
              <h2 className="gd-section-title">{lab.name}</h2>
              <p className="lab-focus">{lab.focus}</p>
              <p className="lab-text">{lab.text}</p>
              <p className="lab-head"><span>{t("research.laboratories.headLabel")}</span> {lab.head}</p>
              <ul className="lab-links">
                {lab.links.map((link) => (
                  <li key={link.url}>
                    <a
                      className="cs-link"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label}: ${lab.name} (${t("research.laboratories.newTab")})`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section id="lab-instruments" className="lab-section">
        <div className="gd-container">
          <h2 className="gd-section-title">{instrumentsTitle}</h2>
          <p className="cs-summary">{t("research.laboratories.instruments.summary")}</p>
          <div className="lab-instruments">
            <table className="lab-table">
              <thead>
                <tr>
                  <th scope="col">{t("research.laboratories.instruments.nameLabel")}</th>
                  <th scope="col">{t("research.laboratories.instruments.countLabel")}</th>
                </tr>
              </thead>
              <tbody>
                {instruments.map((item) => (
                  <tr key={item.name}><td>{item.name}</td><td>{item.count}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="lab-photos">
              {photos.map((photo) => (
                <img key={photo.image} src={imgUrl(photo.image)} alt={photo.alt} width={1200} height={800} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
          <p className="photo-credit">
            {t("research.laboratories.instruments.note")}{" "}
            <a href="https://mapping.fitb.itb.ac.id/peralatan-dan-jadwal-peralatan/" target="_blank" rel="noopener noreferrer">
              {t("research.laboratories.instruments.source")}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
