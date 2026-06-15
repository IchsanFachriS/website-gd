import { useLanguage } from "../../../i18n";

// ── Types ────────────────────────────────────────────────────
export interface PageProps {
  onNavigate: (page: string) => void;
}

// ── Breadcrumb ───────────────────────────────────────────────
interface BreadcrumbItem { label: string; page: string; }

export function Breadcrumb({
  items,
  onNavigate,
}: {
  items: BreadcrumbItem[];
  onNavigate: (page: string) => void;
}) {
  const { t } = useLanguage();
  const home = t("common.home") as string;

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        background: "#f5f4f1",
        borderBottom: "1px solid #e8e8e8",
        padding: "0 80px",
      }}
    >
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          listStyle: "none",
          margin: "0 auto",
          padding: "12px 0",
          maxWidth: "1200px",
          flexWrap: "wrap",
        }}
      >
        <li>
          <button
            onClick={() => onNavigate("home")}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "var(--orange)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {home}
          </button>
        </li>

        {items.map((item, i) => (
          <li key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ color: "#ccc", fontSize: "11px" }}>›</span>
            {item.page && i < items.length - 1 ? (
              <button
                onClick={() => onNavigate(item.page)}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  color: "var(--orange)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                {item.label}
              </button>
            ) : (
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  color: "#999",
                }}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ── PageHero ─────────────────────────────────────────────────
export function PageHero({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header
      style={{
        background: "var(--navy)",
        padding: "72px 80px 56px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {kicker && (
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "var(--orange)",
              marginBottom: "10px",
            }}
          >
            {kicker}
          </p>
        )}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4.5vw, 56px)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.08,
            letterSpacing: "-.025em",
            marginBottom: subtitle ? "14px" : 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: "clamp(14px, 1.6vw, 17px)",
              color: "rgba(255,255,255,.5)",
              lineHeight: 1.7,
              maxWidth: "640px",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .gd-page-hero { padding: 56px 40px 48px !important; }
        }
        @media (max-width: 640px) {
          .gd-page-hero { padding: 48px 20px 40px !important; }
        }
      `}</style>
    </header>
  );
}
