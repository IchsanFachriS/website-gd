// Beasiswa. Hanya program yang ada di halaman resmi ITB, tanpa tanggal pendaftaran karena berubah tiap semester;
// teksnya ada di src/i18n (studentAffairs.scholarshipsPage), gayanya di src/styles/17-lab-beasiswa.css.
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

interface Program { name: string; benefit: string; text: string; url: string }
interface Group { id: string; tab: string; title: string; summary: string; items: Program[] }
interface Step { title: string; text: string }
interface Contact { label: string; value: string; href?: string }

const FINAID_URL = "https://finaid.itb.ac.id/id/beasiswa";

export function ScholarshipsPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const p = "studentAffairs.scholarshipsPage";
  const groups = tr<Group[]>(`${p}.groups`, []);
  const steps = tr<Step[]>(`${p}.apply.steps`, []);
  const contacts = tr<Contact[]>(`${p}.apply.contacts`, []);
  const title = t(`${p}.title`);
  const newTab = t(`${p}.newTab`);

  return (
    <div>
      <Breadcrumb
        items={[{ label: t("studentAffairs.title"), page: "student-affairs" }, { label: title, page: "" }]}
        onNavigate={onNavigate}
      />
      <PageHero kicker={t("studentAffairs.kicker")} title={title} subtitle={t(`${p}.subtitle`)} />
      <SubNav
        tabs={[...groups.map((g) => ({ id: g.id, label: g.tab })), { id: "apply", label: t(`${p}.apply.tab`) }]}
        prefix="sch-"
      />

      {groups.map((group, i) => (
        <section key={group.id} id={`sch-${group.id}`} className={i % 2 ? "cs-section cs-section--alt" : "cs-section"}>
          <div className="gd-container">
            <h2 className="gd-section-title">{group.title}</h2>
            <p className="cs-summary">{group.summary}</p>
            <ul className="cs-grid">
              {group.items.map((item) => (
                <li key={item.name} className="cs-card">
                  <div className="cs-body">
                    <h3 className="cs-title sch-name">{item.name}</h3>
                    <p className="sch-benefit">{item.benefit}</p>
                    <p className="cs-text">{item.text}</p>
                    <a
                      className="cs-link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t(`${p}.details`)}: ${item.name} (${newTab})`}
                    >
                      {t(`${p}.details`)}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section id="sch-apply" className="cs-section">
        <div className="gd-container sch-apply">
          <div>
            <h2 className="gd-section-title">{t(`${p}.apply.title`)}</h2>
            <ol className="sch-steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <a className="gd-btn gd-btn--primary" href={FINAID_URL} target="_blank" rel="noopener noreferrer" aria-label={`${t(`${p}.apply.button`)} (${newTab})`}>
              {t(`${p}.apply.button`)}
            </a>
          </div>
          <div className="sch-contact">
            <h3>{t(`${p}.apply.contactTitle`)}</h3>
            <dl>
              {contacts.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
