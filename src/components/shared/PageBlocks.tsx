// Isi halaman yang ditulis dari admin (menu "Halaman tambahan"): judul, teks, foto, dan tautan.
import { useLanguage } from "@/i18n";
import { imgUrl } from "@/utils/basePath";

export interface PageBlock { title: string; text: string; image?: string; alt?: string; linkLabel?: string; url?: string }

export function PageBlocks({ blocks }: { blocks: PageBlock[] }) {
  const { t } = useLanguage();
  return (
    <>
      {blocks.map((block, i) => (
        <section key={i} className={i % 2 ? "lab-section lab-section--alt" : "lab-section"}>
          <div className={block.image ? "gd-container lab-row" : "gd-container"}>
            {block.image && (
              <figure className="lab-figure">
                <img src={imgUrl(block.image)} alt={block.alt ?? ""} width={1200} height={800} loading="lazy" decoding="async" />
              </figure>
            )}
            <div>
              {block.title && <h2 className="gd-section-title">{block.title}</h2>}
              {(block.text ?? "").split(/\n+/).filter(Boolean).map((p, n) => <p key={n} className="lab-text">{p}</p>)}
              {block.url && (
                <a className="cs-link" href={block.url} target="_blank" rel="noopener noreferrer">
                  {block.linkLabel || t("studentAffairs.scholarshipsPage.details")}
                </a>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
