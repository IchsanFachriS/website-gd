// Prestasi mahasiswa: daftar dari admin, atau achievementsBaseline.ts kalau belum pernah diubah. Gayanya di src/styles/16-prestasi.css.
import { useMemo, useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";
import { imgUrl } from "@/utils/basePath";
import { achievementsFor, type AchievementItem } from "./achievementsBaseline";

const PAGE_SIZE = 12;

function AchievementCard({ item, hidden }: { item: AchievementItem; hidden: boolean }) {
  const { t, tr, lang } = useLanguage();
  const { title, description } = item;
  const levels = tr<Record<string, string>>("studentAffairs.achievements.levels", {});
  const categories = tr<Record<string, string>>("studentAffairs.achievements.categories", {});
  const date = new Date(`${item.date}T00:00:00Z`).toLocaleDateString(
    lang === "id" ? "id-ID" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
  );

  return (
    <li className="ach-card" hidden={hidden}>
      {item.image && (
        <img className="ach-photo" src={imgUrl(item.image)} alt={title} width={800} height={450} loading="lazy" decoding="async" />
      )}
      <div className="ach-body">
        <p className="ach-level">
          {item.level ? levels[item.level] ?? item.level : categories[item.category] ?? item.category}
        </p>
        <h2 className="ach-title">{title}</h2>
        {description && <p className="ach-text">{description}</p>}
        <p className="ach-names">{item.studentName}</p>
        <p className="ach-date">{item.datePublished ? `${t("studentAffairs.achievements.published")} ${date}` : date}</p>
        {item.url && (
          <a
            className="ach-link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("studentAffairs.achievements.readSource")}: ${title} (${t("studentAffairs.achievements.newTab")})`}
          >
            {t("studentAffairs.achievements.readSource")}
          </a>
        )}
      </div>
    </li>
  );
}

export function AchievementsPage({ onNavigate }: PageProps) {
  const { t, tr, lang } = useLanguage();
  const [category, setCategory] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const edited = tr<AchievementItem[] | undefined>("site.achievements");
  const items = useMemo(() => edited ?? achievementsFor(lang), [edited, lang]);
  const categories = useMemo(() => Array.from(new Set(items.map((a) => a.category))).sort(), [items]);
  const categoryLabels = tr<Record<string, string>>("studentAffairs.achievements.categories", {});
  const filtered = category ? items.filter((a) => a.category === category) : items;

  const pick = (next: string | null) => {
    setCategory(next);
    setLimit(PAGE_SIZE);
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: t("studentAffairs.title"), page: "student-affairs" },
          { label: t("studentAffairs.achievements.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("studentAffairs.achievements.kicker")}
        title={t("studentAffairs.achievements.title")}
        subtitle={t("studentAffairs.achievements.subtitle")}
      />

      <section className="ach-section">
        <div className="gd-container">
          {categories.length > 1 && (
            <div className="ach-filter">
              {[null, ...categories].map((cat) => (
                <button
                  key={cat ?? "all"}
                  type="button"
                  className="ach-filter-btn gd-ripple"
                  aria-pressed={category === cat}
                  onClick={() => pick(cat)}
                >
                  {cat ? categoryLabels[cat] ?? cat : t("studentAffairs.achievements.filterAll")}
                </button>
              ))}
            </div>
          )}

          <ul className="ach-grid">
            {/* Semua prestasi ada di HTML supaya terbaca Google; sisanya muncul lewat tombol di bawah */}
            {filtered.map((item, i) => (
              <AchievementCard key={`${item.id}${item.url}${item.title}`} item={item} hidden={i >= limit} />
            ))}
          </ul>

          {filtered.length > limit && (
            <div className="ach-more">
              <button type="button" className="gd-btn gd-btn--outline" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                {t("studentAffairs.achievements.showMore")}
              </button>
            </div>
          )}

          <p className="photo-credit">{t("studentAffairs.achievements.photoCredit")}</p>
        </div>
      </section>
    </div>
  );
}
