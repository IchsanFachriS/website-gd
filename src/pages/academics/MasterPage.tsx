// ============================================================
// academics/MasterPage.tsx
// Program Magister (S2): pilih jalur minat, lalu tabel per semester
// ============================================================
import { useState } from "react";
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { BackToAcademics, CourseTable, ProgramAdmission, ProgramStats, RequirementList } from "@/components/shared/ProgramParts";
import type { Course } from "@/components/shared/ProgramParts";
import { useLanguage } from "@/i18n";

interface Track {
  id: string;
  label: string;
  semesters: { sem: number; courses: Course[] }[];
}

export function MasterPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const TRACKS = tr<Track[]>("academics.master.concentrations", []);
  const CATALOG = tr<Course[]>("academics.master.catalog", []);
  const FOOTNOTES = tr<string[]>("academics.master.footnotes", []);
  const OVERVIEW_STATS = tr<{ label: string; value: string }[]>("academics.master.overview.stats", []);
  const ADMISSION_REQS = tr<{ label: string; value: string }[]>("academics.master.admission.reqs", []);
  const [activeTrack, setActiveTrack] = useState(TRACKS[0]?.id ?? "");

  const track = TRACKS.find((tk) => tk.id === activeTrack) ?? TRACKS[0];

  const SUB_TABS = [
    { id: "overview", label: t("academics.undergraduate.tabs.overview") },
    { id: "curriculum", label: t("academics.undergraduate.tabs.curriculum") },
    { id: "admission", label: t("academics.undergraduate.tabs.admission") },
  ];

  return (
    <div className="prog">
      <Breadcrumb
        items={[
          { label: t("academics.master.kicker"), page: "academics" },
          { label: t("academics.master.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.master.kicker")}
        title={t("academics.master.title")}
        subtitle={t("academics.master.subtitle")}
      />

      <SubNav tabs={SUB_TABS} prefix="s2-" />

      {/* ── Ringkasan ── */}
      <section id="s2-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.overview.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.overview.title")}</h2>
          <ProgramStats items={OVERVIEW_STATS} />
          <p className="prog-text">{t("academics.master.overview.body")}</p>
        </div>
      </section>

      {/* ── Kurikulum per jalur minat ── */}
      <section id="s2-curriculum" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.curriculumKicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.curriculumTitle")}</h2>
          <p className="prog-text">{t("academics.master.curriculumDesc")}</p>

          <div className="prog-tracks">
            {TRACKS.map((tk) => (
              <button
                key={tk.id}
                aria-pressed={tk.id === track?.id}
                onClick={() => setActiveTrack(tk.id)}
              >
                {tk.label}
              </button>
            ))}
          </div>

          {track && (
            <>
              <h3 className="prog-subhead prog-subhead--track">{track.label}</h3>
              <div className="prog-sems">
                {track.semesters.map(({ sem, courses }) => (
                  <div key={sem} className="prog-sem">
                    <div className="prog-sem-head">
                      <h4>{t("academics.tableLabels.semester")} {sem}</h4>
                      <span>{courses.reduce((s, c) => s + c.credits, 0)} {t("academics.tableLabels.credits")}</span>
                    </div>
                    <CourseTable courses={courses} />
                  </div>
                ))}
                {/* Mengisi ruang di samping semester terakhir */}
                <div className="prog-footnotes">
                  <h4>{t("academics.master.footnoteLegendTitle")}</h4>
                  <ol>
                    {FOOTNOTES.map((note, i) => (
                      <li key={note}><span>[{i + 1}]</span> {note}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Katalog mata kuliah ── */}
      <section className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.catalogKicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.catalogTitle")}</h2>
          <p className="prog-text prog-text--gap">{t("academics.master.catalogDesc")}</p>
          <CourseTable courses={CATALOG} dark />
        </div>
      </section>

      {/* ── Pendaftaran ── */}
      <section id="s2-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("academics.master.admission.kicker")}</p>
          <h2 className="gd-section-title">{t("academics.master.admission.title")}</h2>
          <ProgramAdmission
            body={t("academics.master.admission.body")}
            portal={{
              kicker: t("academics.master.admission.portalKicker"),
              title: t("academics.master.admission.portalTitle"),
              body: t("academics.master.admission.portalBody"),
              button: t("academics.master.admission.portalBtn"),
              href: "https://admission.itb.ac.id/id/program/pascasarjana",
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
