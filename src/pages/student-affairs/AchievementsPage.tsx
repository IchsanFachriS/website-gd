// ============================================================
// student-affairs/AchievementsPage.tsx
// Public "Student Achievements" page — content is fetched live
// from the PHP/MySQL backend (server/api/achievements.php) so
// admin users can publish updates without a code deploy.
// ============================================================
import { useEffect, useState } from "react";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { useLanguage } from "@/i18n";
import {
  fetchAchievements,
  type Achievement,
} from "@/services/achievementsApi";

const LEVEL_COLORS: Record<Achievement["level"], string> = {
  International: "var(--orange)",
  National: "var(--blue)",
  Regional: "#16a34a",
  Institutional: "var(--gray-400, #9ca3af)",
};

function AchievementCard({ item, lang }: { item: Achievement; lang: "en" | "id" }) {
  const { t } = useLanguage();
  const title = item.title[lang] || item.title.en;
  const description = item.description[lang] || item.description.en;
  const accent = LEVEL_COLORS[item.level] ?? "var(--navy)";

  const dateFormatted = new Date(item.achievementDate).toLocaleDateString(
    lang === "id" ? "id-ID" : "en-US",
    { day: "numeric", month: "long", year: "numeric" }
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column" as const,
        background: "var(--white, #fff)",
        border: "1px solid var(--gray-200)",
        borderTop: `3px solid ${accent}`,
        overflow: "hidden",
        height: "100%",
      }}
    >
      {item.imageUrl && (
        <div style={{ width: "100%", aspectRatio: "16/9", overflow: "hidden", background: "var(--off-white)" }}>
          <img
            src={item.imageUrl}
            alt={title}
            style={{ width: "100%", height: "100%", objectFit: "cover" as const, display: "block" }}
            loading="lazy"
          />
        </div>
      )}
      <div style={{ padding: "20px", display: "flex", flexDirection: "column" as const, gap: "10px", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" as const }}>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              color: accent,
              background: "var(--off-white)",
              padding: "3px 8px",
            }}
          >
            {item.level}
          </span>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase" as const,
              color: "var(--gray-400)",
            }}
          >
            {item.category}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--navy)",
            lineHeight: 1.35,
            margin: 0,
          }}
        >
          {title}
        </h3>

        {description && (
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              lineHeight: 1.6,
              color: "var(--gray-600)",
              margin: 0,
              flex: 1,
            }}
          >
            {description}
          </p>
        )}

        <div style={{ marginTop: "auto", paddingTop: "10px", borderTop: "1px solid var(--gray-100)" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: "var(--navy)", margin: 0 }}>
            {item.studentName}
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "var(--gray-400)", margin: "2px 0 0" }}>
            {dateFormatted}
          </p>
          {item.sourceUrl && (
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                marginTop: "8px",
                fontFamily: "Inter, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: accent,
              }}
            >
              {t("studentAffairs.achievements.readSource")} →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ border: "1px solid var(--gray-200)", overflow: "hidden" }}>
      <div style={{ width: "100%", aspectRatio: "16/9", background: "var(--gray-100, #f3f4f6)" }} />
      <div style={{ padding: "20px", display: "flex", flexDirection: "column" as const, gap: "10px" }}>
        <div style={{ width: "60%", height: "10px", background: "var(--gray-100, #f3f4f6)" }} />
        <div style={{ width: "90%", height: "16px", background: "var(--gray-100, #f3f4f6)" }} />
        <div style={{ width: "100%", height: "40px", background: "var(--gray-100, #f3f4f6)" }} />
      </div>
    </div>
  );
}

export function AchievementsPage({ onNavigate }: PageProps) {
  const { t, lang } = useLanguage();
  const [achievements, setAchievements] = useState<Achievement[] | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAchievements().then((data) => {
      if (!cancelled) setAchievements(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = achievements
    ? Array.from(new Set(achievements.map((a) => a.category))).sort()
    : [];

  const filtered =
    achievements && activeCategory
      ? achievements.filter((a) => a.category === activeCategory)
      : achievements;

  return (
    <div>
      <style>{`
        .ach-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) {
          .ach-grid { grid-template-columns: repeat(2, 1fr); gap: 18px; }
        }
        @media (max-width: 600px) {
          .ach-grid { grid-template-columns: 1fr; }
        }
      `}</style>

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

      <section className="gd-page-section">
        <div className="gd-container">

          {/* Category filter pills (only shown once data has loaded) */}
          {categories.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px", marginBottom: "28px" }}>
              <button
                onClick={() => setActiveCategory(null)}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  padding: "8px 14px",
                  border: `1.5px solid ${activeCategory === null ? "var(--navy)" : "var(--gray-200)"}`,
                  background: activeCategory === null ? "var(--navy)" : "var(--white, #fff)",
                  color: activeCategory === null ? "var(--white, #fff)" : "var(--navy)",
                  cursor: "pointer",
                }}
              >
                {t("studentAffairs.achievements.filterAll")}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    padding: "8px 14px",
                    border: `1.5px solid ${activeCategory === cat ? "var(--navy)" : "var(--gray-200)"}`,
                    background: activeCategory === cat ? "var(--navy)" : "var(--white, #fff)",
                    color: activeCategory === cat ? "var(--white, #fff)" : "var(--navy)",
                    cursor: "pointer",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Loading state */}
          {achievements === null && (
            <div className="ach-grid">
              {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Empty state */}
          {achievements !== null && achievements.length === 0 && (
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "var(--gray-400)",
                textAlign: "center" as const,
                padding: "60px 20px",
              }}
            >
              {t("studentAffairs.achievements.empty")}
            </p>
          )}

          {/* Data grid */}
          {filtered && filtered.length > 0 && (
            <div className="ach-grid">
              {filtered.map((item) => (
                <AchievementCard key={item.id} item={item} lang={lang} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
