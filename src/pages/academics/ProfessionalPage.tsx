// Program Profesi Insinyur. Data mata kuliah dari https://six.itb.ac.id/pub/kur2024/900
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

const SIX_URL = "https://six.itb.ac.id/pub/kur2024/900";

export function ProfessionalPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const stats = tr<{ label: string; value: string }[]>("academics.professional.stats", []);
  const courses = tr<{ code: string; name: string; credits: number }[]>("academics.professional.courses", []);
  const total = courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("academics.professional.kicker"), page: "academics" },
          { label: t("academics.professional.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.professional.kicker")}
        title={t("academics.professional.title")}
        subtitle={t("academics.professional.subtitle")}
      />

      <section className="gd-page-section">
        <div className="gd-container pro-intro">
          <div>
            <h2 className="gd-section-title">{t("academics.professional.programTitle")}</h2>
            <p className="pro-body">{t("academics.professional.body")}</p>
          </div>
          <dl className="pro-stats">
            {stats.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="gd-page-section-alt">
        <div className="gd-container">
          <h2 className="gd-section-title">{t("academics.professional.coursesTitle")}</h2>
          <table className="pro-table">
            <thead>
              <tr>
                <th scope="col">{t("academics.tableLabels.code")}</th>
                <th scope="col">{t("academics.tableLabels.course")}</th>
                <th scope="col">{t("academics.tableLabels.credits")}</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.code}>
                  <td>{course.code}</td>
                  <td>{course.name}</td>
                  <td>{course.credits}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>{t("academics.tableLabels.total")}</th>
                <td>{total}</td>
              </tr>
            </tfoot>
          </table>
          <div className="pro-actions">
            <a href={SIX_URL} target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary">
              {t("academics.professional.sourceBtn")}
            </a>
            <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
              {t("academics.tableLabels.backToAcademics")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
