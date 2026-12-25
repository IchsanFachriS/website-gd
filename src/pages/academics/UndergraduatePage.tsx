import { useState } from "react";
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { BackToAcademics, Chevron, CourseTable, ProgramAdmission, ProgramStats, SemesterAccordion } from "@/components/shared/ProgramParts";
import { useLanguage } from "@/i18n";

interface CourseItem { code: string; name: string; credits: number; semester?: number }
interface PackageItem { id: string; abbr: string; name: string; description: string; accent: string; courses: CourseItem[] }

function SpecializationCard({ pkg }: { pkg: PackageItem }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="prog-acc">
      <button className="prog-pkg-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="prog-pkg-text">
          <span className="prog-pkg-kicker">{t("academics.undergraduate.overview.choosable")} {pkg.abbr}</span>
          <span className="prog-pkg-name">{pkg.name}</span>
          <span className="prog-pkg-desc">{pkg.description}</span>
        </span>
        <Chevron />
      </button>
      {open && <CourseTable courses={pkg.courses} />}
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────
export function UndergraduatePage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();

  const SUB_TABS = [
    { id: "overview",   label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission",  label: t("academics.undergraduate.tabs.admission") },
  ];

  const mandatoryCourses = tr<CourseItem[]>("academics.undergraduate.overview.mandatoryCoursesData", []);
  const specializationPackages = tr<PackageItem[]>("academics.undergraduate.overview.packages", []);
  const generalElectives = tr<CourseItem[]>("academics.undergraduate.overview.generalElectivesData", []);
  const highlights = tr<{ title: string; desc: string }[]>("academics.undergraduate.overview.highlights", []);
  const routes = tr<{ jalur: string; full: string; desc: string }[]>("academics.undergraduate.admission.routes", []);
  const stats = ["degree", "duration", "total", "mandatory", "elective"].map((key) => ({
    label: t(`academics.undergraduate.overview.stats.${key}`),
    value: t(`academics.undergraduate.overview.stats.${key}Val`),
  }));

  const bySemester = Array.from({ length: 8 }, (_, i) =>
    mandatoryCourses.filter((c) => c.semester === i + 1)
  );

  return (
    <div className="prog">
      <Breadcrumb
        items={[
          { label: t("academics.undergraduate.kicker"), page: "academics" },
          { label: t("academics.undergraduate.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.undergraduate.kicker")}
        title={t("academics.undergraduate.title")}
        subtitle={t("academics.undergraduate.subtitle")}
      />

      <SubNav tabs={SUB_TABS} prefix="s1-" />

      {/* ── Ringkasan ── */}
      <section id="s1-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.undergraduate.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.overview.title")}</h2>
          <ProgramStats items={stats} />

          <div className="prog-two">
            <div>
              <p className="prog-text">{t("academics.undergraduate.overview.desc1")}</p>
              <p className="prog-text">{t("academics.undergraduate.overview.desc2")}</p>
            </div>
            <ul className="prog-highlights">
              {highlights.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Kurikulum ── */}
      <section id="s1-curriculum" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.undergraduate.overview.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.overview.curriculumTitle")}</h2>
          <div className="prog-acc-list">
            {bySemester.map((courses, si) =>
              courses.length === 0 ? null : (
                <SemesterAccordion
                  key={si}
                  semester={si + 1}
                  courses={courses}
                  tag={si === 0 ? t("academics.tableLabels.tpb") : undefined}
                />
              )
            )}
          </div>

          <h2 className="gd-section-title prog-next">{t("academics.undergraduate.overview.electiveCourses")}</h2>
          <p className="prog-text">{t("academics.undergraduate.overview.electiveDesc")}</p>

          <h3 className="prog-subhead">{t("academics.undergraduate.overview.choosable")}</h3>
          <div className="prog-pkgs">
            {specializationPackages.map((pkg) => (
              <SpecializationCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <h3 className="prog-subhead">{t("academics.undergraduate.overview.generalElectives")}</h3>
          <p className="prog-text prog-text--gap">{t("academics.undergraduate.overview.generalDesc")}</p>
          <CourseTable courses={generalElectives} dark />
        </div>
      </section>

      {/* ── Pendaftaran ── */}
      <section id="s1-admission" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.undergraduate.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.undergraduate.admission.title")}</h2>
          <ProgramAdmission
            body={<>{t("academics.undergraduate.admission.bodyPre")} <strong>Institut Teknologi Bandung</strong> {t("academics.undergraduate.admission.bodyPost")}</>}
            portal={{
              kicker: t("academics.undergraduate.admission.portalKicker"),
              title: t("academics.undergraduate.admission.portalTitle"),
              body: t("academics.undergraduate.admission.portalBody"),
              button: t("academics.undergraduate.admission.portalBtn"),
              href: "https://admission.itb.ac.id",
            }}
            aside={
              <div className="prog-note">
                <h3>{t("academics.undergraduate.admission.accredKicker")}</h3>
                <p>
                  {t("academics.undergraduate.admission.accredBodyPre")} <strong>Unggul</strong> {t("academics.undergraduate.admission.accredBodyMid")} <strong>ASIIN</strong> {t("academics.undergraduate.admission.accredBodyPost")}
                </p>
              </div>
            }
          >
            <ul className="prog-routes">
              {routes.map((item) => (
                <li key={item.jalur}>
                  <span className="prog-route-abbr">{item.jalur}</span>
                  <div>
                    <h3>{item.full}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ProgramAdmission>
        </div>
      </section>

      <BackToAcademics onNavigate={onNavigate} />
    </div>
  );
}
