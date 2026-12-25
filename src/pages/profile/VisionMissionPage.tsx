// Visi, misi, dan tujuan: FITB, Departemen (S1), Magister (S2), Doktor (S3).
// Keempat bagian memakai susunan yang sama; gayanya di src/styles/13-visi-misi.css.
import type { ReactNode } from "react";
import { SubNav } from "@/components/shared/SubNav";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";

const TABS = [
  { id: "fitb",   labelKey: "vmt.tabs.fitb"   },
  { id: "dept",   labelKey: "vmt.tabs.dept"   },
  { id: "master", labelKey: "vmt.tabs.master" },
  { id: "doctor", labelKey: "vmt.tabs.doctor" },
];

/** Satu panel: judul di kiri, isi di kanan. */
function Panel({ kicker, title, vision, children }: {
  kicker: string; title: string; vision?: boolean; children: ReactNode;
}) {
  return (
    <div className={vision ? "vm-panel vm-panel--vision" : "vm-panel"}>
      <div>
        {kicker !== title && <p className="vm-kicker">{kicker}</p>}
        <h3 className="vm-title">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

function PointList({ items }: { items: string[] }) {
  return (
    <ol className="vm-list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ol>
  );
}

function Section({ id, alt, subtitle, title, children }: {
  id: string; alt?: boolean; subtitle: string; title: string; children: ReactNode;
}) {
  return (
    <section id={`vmt-section-${id}`} className={alt ? "vm-section vm-section--alt" : "vm-section"}>
      <div className="gd-container">
        <p className="gd-section-kicker">{subtitle}</p>
        <h2 className="gd-section-title">{title}</h2>
        <div className="vm-panels">{children}</div>
      </div>
    </section>
  );
}

export function VisionMissionPage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();
  const list = (key: string) => tr<string[]>(key, []);

  /** Magister dan Doktor isinya sama persis susunannya. */
  const graduateSection = (id: "master" | "doctor", alt: boolean) => (
    <Section id={id} alt={alt} subtitle={t(`vmt.${id}.headerSub`)} title={t(`vmt.${id}.headerTitle`)}>
      <Panel vision kicker={t("vmt.labels.visi")} title={t("vmt.labels.visiTitle")}>
        <p className="vm-statement">{t(`vmt.${id}.visi`)}</p>
      </Panel>
      <Panel kicker={t("vmt.labels.misi")} title={t("vmt.labels.misiTitle")}>
        <PointList items={list(`vmt.${id}.misi`)} />
      </Panel>
      <Panel kicker={t("vmt.labels.tujuan")} title={t("vmt.labels.tujuanTitle")}>
        <p className="vm-intro">{t(`vmt.${id}.tujuanIntro`)}</p>
        <PointList items={list(`vmt.${id}.tujuan`)} />
      </Panel>
    </Section>
  );

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("nav.profile"), page: "profile" },
          { label: t("profile.visionMission.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("profile.visionMission.kicker")}
        title={t("profile.visionMission.title")}
        subtitle={t("vmt.pageSubtitle")}
      />

      <SubNav tabs={TABS.map((tab) => ({ id: tab.id, label: t(tab.labelKey) }))} prefix="vmt-section-" />

      <Section id="fitb" subtitle={t("vmt.fitb.headerSub")} title={t("vmt.fitb.headerTitle")}>
        <Panel vision kicker={t("vmt.labels.visi")} title={t("vmt.fitb.visiTitle")}>
          <p className="vm-statement">{t("vmt.fitb.visi")}</p>
        </Panel>
        <Panel kicker={t("vmt.labels.misi")} title={t("vmt.fitb.misiTitle")}>
          <PointList items={list("vmt.fitb.misi")} />
        </Panel>
        <a href="https://fitb.itb.ac.id" target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary vm-link">
          {t("vmt.fitb.link")}
        </a>
      </Section>

      <Section id="dept" alt subtitle={t("vmt.dept.headerSub")} title={t("vmt.dept.headerTitle")}>
        <Panel vision kicker={t("vmt.labels.visi")} title={t("profile.visionMission.vision.title")}>
          <p className="vm-statement">{t("profile.visionMission.vision.text")}</p>
        </Panel>
        <Panel kicker={t("vmt.labels.misi")} title={t("profile.visionMission.mission.title")}>
          <p className="vm-text">{t("profile.visionMission.mission.text")}</p>
        </Panel>
        <Panel kicker={t("profile.visionMission.objectives.kicker")} title={t("profile.visionMission.objectives.title")}>
          <p className="vm-intro">{t("profile.visionMission.objectives.intro")}</p>
          <PointList items={list("profile.visionMission.objectives.items")} />
        </Panel>
      </Section>

      {graduateSection("master", false)}
      {graduateSection("doctor", true)}
    </div>
  );
}
