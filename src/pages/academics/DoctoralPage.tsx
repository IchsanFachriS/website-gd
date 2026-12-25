import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { BackToAcademics, ProgramAdmission, ProgramStats, RequirementList, SemesterAccordion } from "@/components/shared/ProgramParts";
import { useLanguage } from "@/i18n";

interface Course {
  code: string;
  name: string;
  credits: number;
  semester: number;
}

function groupBySemester(courses: Course[]): [number, Course[]][] {
  const map = new Map<number, Course[]>();
  for (const c of courses) {
    if (!map.has(c.semester)) map.set(c.semester, []);
    map.get(c.semester)!.push(c);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a - b);
}

/** Semester pertama selalu terbuka; sisanya mengikuti `openAll`. */
function SemesterList({ courses, openAll }: { courses: Course[]; openAll?: boolean }) {
  return (
    <div className="prog-acc-list">
      {groupBySemester(courses).map(([sem, list], i) => (
        <SemesterAccordion key={sem} semester={sem} courses={list} total defaultOpen={openAll || i === 0} />
      ))}
    </div>
  );
}

export function DoctoralPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const MK_WAJIB = tr<Course[]>("academics.doctoral.mandatoryCoursesData", []);
  const MK_PILIHAN = tr<Course[]>("academics.doctoral.electiveCoursesData", []);
  const OVERVIEW_STATS = tr<{ label: string; value: string }[]>("academics.doctoral.overview.stats", []);
  const ADMISSION_REQS = tr<{ label: string; value: string }[]>("academics.doctoral.admission.reqs", []);

  const SUB_TABS = [
    { id: "overview", label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission", label: t("academics.undergraduate.tabs.admission") },
  ];

  return (
    <div className="prog">
      <Breadcrumb
        items={[
          { label: t("academics.doctoral.kicker"), page: "academics" },
          { label: t("academics.doctoral.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.doctoral.kicker")}
        title={t("academics.doctoral.title")}
        subtitle={t("academics.doctoral.subtitle")}
      />

      <SubNav tabs={SUB_TABS} prefix="s3-" />

      {/* ── Ringkasan ── */}
      <section id="s3-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.doctoral.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.overview.title")}</h2>
          <ProgramStats items={OVERVIEW_STATS} />
          <p className="prog-text">{t("academics.doctoral.overview.body")}</p>
        </div>
      </section>

      {/* ── Kurikulum ── */}
      <section id="s3-curriculum" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.tableLabels.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.mandatoryTitle")}</h2>
          <p className="prog-text">{t("academics.doctoral.mandatoryDesc")}</p>
          <SemesterList courses={MK_WAJIB} openAll />
        </div>
      </section>

      <section className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.tableLabels.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.electivesTitle")}</h2>
          <p className="prog-text">{t("academics.doctoral.electivesDesc")}</p>
          <SemesterList courses={MK_PILIHAN} />
        </div>
      </section>

      {/* ── Pendaftaran ── */}
      <section id="s3-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.doctoral.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.doctoral.admission.title")}</h2>
          <ProgramAdmission
            body={t("academics.doctoral.admission.body")}
            portal={{
              kicker: t("academics.doctoral.admission.portalKicker"),
              title: t("academics.doctoral.admission.portalTitle"),
              body: t("academics.doctoral.admission.portalBody"),
              button: t("academics.doctoral.admission.portalBtn"),
              href: t("site.links.admissionDoctoral"),
            }}
          >
            <RequirementList items={ADMISSION_REQS} />
          </ProgramAdmission>
        </div>
      </section>

      <BackToAcademics onNavigate={onNavigate} alt />
    </div>
  );
}
