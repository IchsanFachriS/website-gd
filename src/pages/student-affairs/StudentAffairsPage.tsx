import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

const SCHOLARSHIP_COUNT = 5;
const EMPLOYER_COUNT = 6;

export function StudentAffairsPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();

  const scholarships = Array.from({ length: SCHOLARSHIP_COUNT }, (_, i) =>
    t(`studentAffairs.scholarships.items.${i}`)
  );

  const employers = Array.from({ length: EMPLOYER_COUNT }, (_, i) =>
    t(`studentAffairs.career.employers.${i}`)
  );

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: `
        .sa-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
        }
        @media (max-width: 900px) {
          .sa-grid { grid-template-columns: 1fr; gap: 36px; }
        }
        @media (max-width: 480px) {
          .sa-grid { gap: 28px; }
        }
      ` }} />

      <Breadcrumb items={[{ label: t("nav.studentAffairs"), page: "student-affairs" }]} onNavigate={onNavigate} />
      <PageHero
        kicker={t("studentAffairs.kicker")}
        title={t("studentAffairs.title")}
        subtitle={t("studentAffairs.subtitle")}
      />

      <section className="gd-page-section-alt">
        <div className="gd-container">
          <div className="sa-grid">
            <div>
              <p className="gd-section-kicker">{t("studentAffairs.scholarships.kicker")}</p>
              <h2 className="gd-section-title">{t("studentAffairs.scholarships.title")}</h2>
              <div className="gd-section-divider" />
              <p className="page-text">
                {t("studentAffairs.scholarships.body")}
              </p>
              <ul className="sa-list">
                {scholarships.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div>
              <p className="gd-section-kicker">{t("studentAffairs.career.kicker")}</p>
              <h2 className="gd-section-title">{t("studentAffairs.career.title")}</h2>
              <div className="gd-section-divider" />
              <p className="page-text">
                {t("studentAffairs.career.body")}
              </p>
              <ul className="sa-list">
                {employers.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="gd-page-section">
        <div className="gd-container">
          <div className="sa-banner">
            <div>
              <p className="sa-banner-kicker">
                {t("studentAffairs.achievements.kicker")}
              </p>
              <h2>
                {t("studentAffairs.achievements.title")}
              </h2>
            </div>
            <button
              onClick={() => onNavigate("student-achievements")}
              className="gd-btn gd-btn--primary"
            >
              {t("studentAffairs.achievements.title")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}