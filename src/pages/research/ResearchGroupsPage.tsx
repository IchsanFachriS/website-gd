// ============================================================
// research/ResearchGroupsPage.tsx
// ============================================================
import { useState, useEffect } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { imgUrl } from "@/utils/basePath";
import { useLanguage } from "@/i18n";
import {
  fetchResearchGroups,
  type ResearchGroupData,
} from "@/services/researchGroupsApi";

// ── Types for the accordion ───────────────────────────────────
interface Lecturer { name: string; image: string; }
interface ResearchGroup {
  id: string; abbr: string; name: string;
  fullName: string; intro: string;
  focus: string[]; lecturers: Lecturer[];
}

// ── Fallback data (shown when API is unreachable) ─────────────
// Populated from i18n via the translation-based path as before.
// We build this lazily inside the component using the current lang.
function buildFallback(
  lang: "en" | "id",
  t: (k: string) => string,
  tr: <T>(k: string, fb?: T) => T
): ResearchGroup[] {
  const slugs = ["srig", "stig", "hidro", "siska"] as const;
  const abbrMap  = { srig: "SRIG", stig: "STIG", hidro: "HIDROGRAFI", siska: "SISKA" };
  const nameMap  = {
    srig:  "Sains Rekayasa dan Inovasi Geodesi",
    stig:  "Sains dan Teknologi Informasi Geografis",
    hidro: "Hidrografi",
    siska: "Sistem Spasial dan Kadaster",
  };
  const lecturerMap: Record<string, Lecturer[]> = {
    srig: [
      { name: "Prof. Ir. Hasanuddin Zainal Abidin, M.Sc., Ph.D.", image: "img/kk/dosen-srig/srig-1.png" },
      { name: "Dr. Ir. Wedyanto, M.Sc.", image: "img/kk/dosen-srig/srig-2.png" },
      { name: "Dr.techn. Dudy Darmawan Wijaya, S.T., M.Sc.", image: "img/kk/dosen-srig/srig-3.png" },
      { name: "Ir. Agustinus Bambang Setyadji, M.Si., D.Sc.", image: "img/kk/dosen-srig/srig-4.png" },
      { name: "Dr. Ir. Dina Anggreni Sarsito, S.T., M.Si", image: "img/kk/dosen-srig/srig-5.png" },
      { name: "Dr. Heri Andreas, S.T., M.T.", image: "img/kk/dosen-srig/srig-6.png" },
      { name: "Dr. Zamzam Akhmad Jamaluddin Tanuwijaya, M.Si.", image: "img/kk/dosen-srig/srig-7.png" },
      { name: "Dr. Irwan Gumilar, S.T., M.Si.", image: "img/kk/dosen-srig/srig-8.png" },
      { name: "Dr. Ir. Vera Sadarviana, M.T.", image: "img/kk/dosen-srig/srig-9.png" },
      { name: "Dr. Teguh Purnama Sidiq, S.T., M.T.", image: "img/kk/dosen-srig/srig-10.png" },
      { name: "Dr.techn. Dhota Pradipta, S.T., M.T.", image: "img/kk/dosen-srig/srig-11.png" },
      { name: "Brian Bramanto, S.T., M.T., Ph.D.", image: "img/kk/dosen-srig/srig-12.png" },
    ],
    stig: [
      { name: "Prof. Ir. Ketut Wikantika, M.Eng., Ph.D.", image: "img/kk/dosen-stig/Pa Ketut.jpg" },
      { name: "Prof. Dr. Albertus Deliar, S.T., M.T.", image: "img/kk/dosen-stig/Pa Albert.jpg" },
      { name: "Dr. Akhmad Riqqi, M.Si.", image: "img/kk/dosen-stig/Pa Riqqi.jpg" },
      { name: "Dr. Riantini Virtriana, S.T., M.T.", image: "img/kk/dosen-stig/Bu Rian.jpg" },
      { name: "Dr. Budhy Soeksmantono, S.T., M.T.", image: "img/kk/dosen-stig/Pa Budhy.jpg" },
      { name: "Ir. Agung Budi Harto, M.Sc., Ph.D.", image: "img/kk/dosen-stig/Pa Agung.jpg" },
      { name: "Dr. Eng. Anjar Dimara Sakti, S.T., M.Sc.", image: "img/kk/dosen-stig/Pa Anjar.jpg" },
      { name: "Dr. Rio Raharja, S.T., M.T.", image: "img/kk/dosen-stig/Pa Rio.jpg" },
    ],
    hidro: [
      { name: "Prof. Dr.rer.nat. Poerbandono, S.T., M.M.", image: "img/kk/dosen-hidro/hidro-1.png" },
      { name: "Prof. Dr. Ir. Eka Djunarsjah, M.T.", image: "img/kk/dosen-hidro/hidro-2.png" },
      { name: "Dr.rer.nat. Wiwin Windupranata, S.T., M.Si.", image: "img/kk/dosen-hidro/hidro-3.png" },
      { name: "Dr. Ir. Dwi Wisayantono, M.T.", image: "img/kk/dosen-hidro/hidro-4.png" },
      { name: "Gabriella Alodia, S.T., M.Sc., Ph.D.", image: "img/kk/dosen-hidro/hidro-5.png" },
      { name: "Dr. Fickrie Muhammad, S.T., M.Sc.", image: "img/kk/dosen-hidro/hidro-6.png" },
      { name: "Iyan Eka Mulia, S.Si., M.T., Ph.D.", image: "img/kk/dosen-hidro/hidro-7.png" },
      { name: "Miga Magenika Julian, S.T., M.T.", image: "img/kk/dosen-hidro/hidro-8.png" },
      { name: "Dr. Madam Taqiyya, S.Si., M.Sc.", image: "img/kk/dosen-hidro/hidro-9.jpg" },
    ],
    siska: [
      { name: "Prof. Dr. Irwan Meilano, S.T., M.Sc.", image: "img/kk/dosen-siska/siska-1.png" },
      { name: "Dr. Andri Hernandi, S.T., M.T.", image: "img/kk/dosen-siska/siska-2.png" },
      { name: "Dr. Asep Yusup Saptari, S.T., M.Sc.", image: "img/kk/dosen-siska/siska-3.png" },
      { name: "Dr. Deni Suwardhi, S.T., M.T.", image: "img/kk/dosen-siska/siska-4.png" },
      { name: "Dr. Alfita Puspa Handayani, S.T., M.T.", image: "img/kk/dosen-siska/siska-5.png" },
      { name: "Dr.techn. Nabila Sofia Eryan Putri, S.T., M.T.", image: "img/kk/dosen-siska/siska-6.jpeg" },
      { name: "Dr.rer.pol. Rizqi Abdulharis, S.T., M.Sc.", image: "img/kk/dosen-siska/siska-7.png" },
      { name: "Dr. Ratri Widyastuti, S.T., M.T.", image: "img/kk/dosen-siska/siska-8.png" },
      { name: "Sella Lestari Nurmaulia, S.T., M.T.", image: "img/kk/dosen-siska/siska-9.png" },
    ],
  };
  return slugs.map((slug) => ({
    id: slug,
    abbr: abbrMap[slug],
    name: nameMap[slug],
    fullName: t(`research.groups_page.groups.${slug}.fullName`),
    intro:    t(`research.groups_page.groups.${slug}.intro`),
    focus:    tr<string[]>(`research.groups_page.groups.${slug}.focus`, []),
    lecturers: lecturerMap[slug],
  }));
}

// ── Convert API data → ResearchGroup ─────────────────────────
function apiToGroup(d: ResearchGroupData, lang: "en" | "id"): ResearchGroup {
  return {
    id:        d.slug,
    abbr:      d.abbr,
    name:      d.nameId,
    fullName:  d.fullName[lang] || d.fullName.en,
    intro:     d.intro[lang]    || d.intro.en,
    focus:     d.focusAreas.map((f) => f[lang] || f.en),
    lecturers: d.lecturers.map((l) => ({
      name:  l.name,
      image: l.imagePath ?? "",
    })),
  };
}

// ── Lecturer Card ─────────────────────────────────────────────
function LecturerCard({ lecturer }: { lecturer: Lecturer }) {
  const [imgError, setImgError] = useState(false);

  const stripped = lecturer.name
    .replace(/^(Prof\.|Dr\.|Ir\.|Dr\.techn\.|Dr\.Techn\.|Dr\.rer\.nat\.|Dr\.rer\.pol\.|Dr\.Eng\.|Dr\.techn\.)\s+/gi, "")
    .trim();
  const initials = stripped
    .split(" ")
    .filter((w) => w.match(/^[A-Z]/))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  // Resolve image URL: uploaded paths (server/uploads/...) need /prefix;
  // existing img/ paths use imgUrl(); empty paths show initials.
  const resolvedImg = lecturer.image
    ? (lecturer.image.startsWith("http")
        ? lecturer.image
        : lecturer.image.startsWith("server/")
          ? "/" + lecturer.image
          : imgUrl(lecturer.image))
    : null;

  return (
    <div className="rg-lecturer-card">
      <div className="rg-lecturer-photo">
        {resolvedImg && !imgError ? (
          <img
            src={resolvedImg}
            alt={lecturer.name}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="rg-lecturer-initials">{initials || "–"}</div>
        )}
      </div>
      <p className="rg-lecturer-name">{lecturer.name}</p>
    </div>
  );
}

// ── Accordion Item ────────────────────────────────────────────
function GroupAccordion({
  group,
  index,
  defaultOpen,
}: {
  group: ResearchGroup;
  index: number;
  defaultOpen?: boolean;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen ?? false);

  return (
    <div
      id={`rg-${group.id}`}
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
          <span className="rg-accordion-abbr">{group.abbr}</span>
          <span className="rg-accordion-title">{group.name}</span>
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
            <h3 className="rg-group-heading">{group.fullName}</h3>
            <div className="gd-section-divider" />
            <p className="rg-group-intro">{group.intro}</p>
          </div>
          {group.focus.length > 0 && (
            <div className="rg-section">
              <p className="gd-section-kicker">{t("research.groups_page.researchKicker")}</p>
              <ul className="rg-focus-list">
                {group.focus.map((f, i) => (
                  <li key={i} className="rg-focus-item">
                    <span className="rg-focus-bullet" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {group.lecturers.length > 0 && (
            <div className="rg-section">
              <p className="gd-section-kicker">{t("research.groups_page.lecturersKicker")}</p>
              <div className="rg-lecturers-grid">
                {group.lecturers.map((lec, i) => (
                  <LecturerCard key={`${lec.name}-${i}`} lecturer={lec} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export function ResearchGroupsPage({ onNavigate }: PageProps) {
  const { t, tr, lang } = useLanguage();
  const [groups, setGroups] = useState<ResearchGroup[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchResearchGroups().then((data) => {
      if (!cancelled) {
        if (data && data.length > 0) {
          setGroups(data.map((d) => apiToGroup(d, lang)));
        } else {
          // API unreachable — fall back to i18n
          setGroups(buildFallback(lang, t, tr));
        }
      }
    });
    return () => { cancelled = true; };
  }, [lang]); // re-run when language switches so text updates

  const GROUPS = groups ?? buildFallback(lang, t, tr);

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
            {GROUPS.map((group, i) => (
              <GroupAccordion
                key={group.id}
                group={group}
                index={i + 1}
                defaultOpen={false}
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
