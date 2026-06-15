import { Breadcrumb, PageHero } from "./PageShell";
import type { PageProps } from "./PageShell";
import { useLanguage } from "../../../i18n";

interface GenericPageProps extends PageProps {
  title: string;
  parent?: string;
}

export function GenericPage({ title, parent, onNavigate }: GenericPageProps) {
  const { t } = useLanguage();
  const g = t("generic") as unknown as Record<string, string>;

  const breadcrumbItems = parent
    ? [{ label: parent, page: parent.toLowerCase().replace(/\s+/g, "-").replace(/[&]/g, "and") }, { label: title, page: "" }]
    : [{ label: title, page: "" }];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} onNavigate={onNavigate} />
      <PageHero kicker={g.section} title={title} />

      <section
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "96px 80px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "#f5f4f1",
            border: "2px solid var(--orange)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 28px",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--orange)"
            strokeWidth="2"
            style={{ width: "28px", height: "28px" }}
          >
            <path strokeLinecap="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(20px, 2.5vw, 28px)",
            fontWeight: 800,
            color: "var(--navy)",
            marginBottom: "16px",
          }}
        >
          {title}
        </h2>

        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.8,
            color: "#888",
            maxWidth: "480px",
            margin: "0 auto 32px",
          }}
        >
          {g.body}
        </p>

        <button
          onClick={() => onNavigate("home")}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            background: "var(--navy)",
            color: "#fff",
            border: "none",
            padding: "13px 28px",
            cursor: "pointer",
          }}
        >
          {g.backToHome}
        </button>
      </section>
    </div>
  );
}
