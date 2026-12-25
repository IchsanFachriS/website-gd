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
      <style>{`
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
      `}</style>

      <Breadcrumb items={[{ label: t("studentAffairs.title"), page: "student-affairs" }]} onNavigate={onNavigate} />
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
              <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: "16px" }}>
                {t("studentAffairs.scholarships.body")}
              </p>
              {scholarships.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)", flexShrink: 0, marginTop: "8px" }} />
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "13px", color: "var(--gray-600)" }}>{s}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="gd-section-kicker">{t("studentAffairs.career.kicker")}</p>
              <h2 className="gd-section-title">{t("studentAffairs.career.title")}</h2>
              <div className="gd-section-divider" />
              <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: "16px" }}>
                {t("studentAffairs.career.body")}
              </p>
              {employers.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--blue)", flexShrink: 0, marginTop: "8px" }} />
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "13px", color: "var(--gray-600)" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gd-page-section">
        <div className="gd-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap" as const,
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              background: "var(--navy)",
              padding: "32px 36px",
            }}
          >
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "8px" }}>
                {t("studentAffairs.achievements.kicker")}
              </p>
              <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: "20px", fontWeight: 700, color: "var(--white)", margin: 0 }}>
                {t("studentAffairs.achievements.title")}
              </h2>
            </div>
            <button
              onClick={() => onNavigate("student-achievements")}
              className="gd-btn gd-btn--primary"
            >
              {t("studentAffairs.achievements.title")} →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}