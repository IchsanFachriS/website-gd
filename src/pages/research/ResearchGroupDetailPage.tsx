// Halaman satu kelompok keahlian dan halaman satu dosen, supaya masing-masing punya alamat
// dan judul sendiri di Google. Isinya dari data kelompok keahlian di admin.
import { PageLink } from "@/components/shared/PageLink";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { findGroupPage, groupKey } from "@/config/researchGroups";
import { useLanguage } from "@/i18n";
import { FocusList, LecturerGrid, LecturerPhoto, useResearchGroups } from "./ResearchGroupParts";
import { ResearchGroupsPage } from "./ResearchGroupsPage";

export function ResearchGroupDetailPage({ page, onNavigate }: PageProps & { page: string }) {
  const { t } = useLanguage();
  const found = findGroupPage(page, useResearchGroups());
  if (!found) return <ResearchGroupsPage onNavigate={onNavigate} />;

  const { group, lecturer } = found;
  const text = (key: string) => t(`research.groups_page.${key}`);
  const others = group.lecturers.filter((l) => l !== lecturer);
  const crumbs = [
    { label: text("kicker"), page: "research" },
    { label: text("title"), page: "research-groups" },
    { label: group.nameId, page: groupKey(group) },
  ];

  return (
    <div>
      <Breadcrumb items={lecturer ? [...crumbs, { label: lecturer.name, page: "" }] : crumbs} onNavigate={onNavigate} />
      <PageHero
        kicker={lecturer ? text("lecturerKicker") : text("title")}
        title={lecturer ? lecturer.name : group.fullName}
        subtitle={lecturer ? group.fullName : undefined}
        photoKey="research-groups"
      />
      <section className="gd-page-section">
        <div className="gd-container rg-detail">
          {lecturer ? (
            <div className="rg-profile">
              <LecturerPhoto lecturer={lecturer as { name: string; image: string }} />
              <div>
                <p className="rg-group-intro">
                  {text("lecturerText").replace("{name}", lecturer.name).replace("{group}", group.fullName)}
                </p>
                <PageLink page={groupKey(group)} onGo={() => onNavigate(groupKey(group))} className="gd-btn gd-btn--outline">
                  {text("viewGroup")}
                </PageLink>
              </div>
            </div>
          ) : (
            <div className="rg-section">
              <h2 className="rg-group-heading">{text("aboutKicker")}</h2>
              <p className="rg-group-intro">{group.intro}</p>
            </div>
          )}
          {group.focus.length > 0 && (
            <div className="rg-section">
              <h2 className="rg-group-heading">{lecturer ? text("groupAreas") : text("researchKicker")}</h2>
              <FocusList items={group.focus} />
            </div>
          )}
          {others.length > 0 && (
            <div className="rg-section">
              <h2 className="rg-group-heading">{lecturer ? text("otherLecturers") : text("lecturersKicker")}</h2>
              <LecturerGrid group={group} lecturers={others} onNavigate={onNavigate} />
            </div>
          )}
          <div>
            <PageLink page="research-groups" onGo={() => onNavigate("research-groups")} className="gd-btn gd-btn--outline">
              {text("allGroups")}
            </PageLink>
          </div>
        </div>
      </section>
    </div>
  );
}
