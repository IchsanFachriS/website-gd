import { PageLink } from "./PageLink";
import { Breadcrumb, PageHero } from "./PageShell";
import type { PageProps } from "./PageShell";
import { PageBlocks, type PageBlock } from "./PageBlocks";
import { currentPath } from "@/utils/currentPath";
import { useLanguage } from "@/i18n";

interface GenericPageProps extends PageProps {
  title: string;
  parent?: string;
}

export function GenericPage({ title, parent, onNavigate }: GenericPageProps) {
  const { t, tr } = useLanguage();
  const slug = currentPath().split("/").filter(Boolean).pop() ?? "";
  const blocks = tr<PageBlock[]>(`site.pages.${slug}`, []);

  const breadItems = parent
    ? [
        { label: parent, page: parent.toLowerCase().replace(/\s+/g, "-") },
        { label: title, page: "" },
      ]
    : [{ label: title, page: "" }];

  return (
    <div>
      <Breadcrumb items={breadItems} onNavigate={onNavigate} />
      <PageHero kicker={parent || t("generic.section")} title={title} />

      {blocks.length > 0 ? <PageBlocks blocks={blocks} /> : <section className="gd-coming-soon">
        <div className="gd-container">
          <div className="gd-coming-soon-inner">
            <div className="gd-coming-soon-icon" aria-hidden="true">
              <svg viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="19" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
                <circle cx="22" cy="22" r="10" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <circle cx="22" cy="22" r="3" fill="currentColor" opacity="0.4" />
                <line x1="22" y1="3" x2="22" y2="41" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                <line x1="3" y1="22" x2="41" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
              </svg>
            </div>
            <p className="gd-section-kicker">{parent || t("generic.section")}</p>
            <h2 className="gd-coming-soon-title">{title}</h2>
            <p className="gd-coming-soon-body">{t("generic.body")}</p>
            <PageLink page="home" className="gd-btn gd-btn--primary" onGo={() => onNavigate("home")}>
              {t("generic.backToHome")}
            </PageLink>
          </div>
        </div>
      </section>}
    </div>
  );
}