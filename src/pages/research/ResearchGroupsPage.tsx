// ============================================================
// research/ResearchGroupsPage.tsx
// ============================================================
import { useState } from "react";
import { PageLink } from "@/components/shared/PageLink";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { groupKey } from "@/config/researchGroups";
import { useLanguage } from "@/i18n";
import { FocusList, LecturerGrid, useResearchGroups, type ResearchGroup } from "./ResearchGroupParts";

// ── Accordion Item ────────────────────────────────────────────
function GroupAccordion({
  group,
  index,
  onNavigate,
}: {
  group: ResearchGroup;
  index: number;
  onNavigate: (page: string) => void;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div
      id={`rg-${group.slug}`}
      className={`rg-accordion ${open ? "rg-accordion--open" : ""}`}
    >
      <button
        className="rg-accordion-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="rg-accordion-num" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="rg-accordion-labels">
          <span className="rg-accordion-title">{group.nameId}</span>
        </span>
        <svg
          className="rg-accordion-chevron"
          viewBox="0 0 12 8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="rg-accordion-body">
        <div className="rg-accordion-content">
          <div className="rg-section">
            <p className="gd-section-kicker">{t("research.groups_page.aboutKicker")}</p>
            <h3 className="rg-group-heading">
              <PageLink page={groupKey(group)} onGo={() => onNavigate(groupKey(group))}>{group.fullName}</PageLink>
            </h3>
            <div className="gd-section-divider" />
            <p className="rg-group-intro">{group.intro}</p>
          </div>
          {group.focus.length > 0 && (
            <div className="rg-section">
              <p className="gd-section-kicker">{t("research.groups_page.researchKicker")}</p>
              <FocusList items={group.focus} />
            </div>
          )}
          {group.lecturers.length > 0 && (
            <div className="rg-section">
              <p className="gd-section-kicker">{t("research.groups_page.lecturersKicker")}</p>
              <LecturerGrid group={group} lecturers={group.lecturers} onNavigate={onNavigate} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export function ResearchGroupsPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const groups = useResearchGroups();

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("research.groups_page.kicker"), page: "research" },
          { label: t("research.groups_page.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("research.groups_page.kicker")}
        title={t("research.groups_page.title")}
        subtitle={t("research.groups_page.subtitle")}
      />
      <section className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">{t("research.groups_page.sectionKicker")}</p>
          <h2 className="gd-section-title">{t("research.groups_page.sectionTitle")}</h2>
          <div className="gd-section-divider" />
          <div className="rg-accordion-list">
            {groups.map((group, i) => (
              <GroupAccordion
                key={group.slug}
                group={group}
                index={i + 1}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>
      <div style={{ paddingBottom: "56px" }}>
        <div className="gd-container">
          <button
            className="gd-btn gd-btn--outline"
            onClick={() => onNavigate("research")}
          >
            {t("common.backToResearch")}
          </button>
        </div>
      </div>
    </div>
  );
}
