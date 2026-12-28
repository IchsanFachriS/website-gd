import "./styles/main.css";
import { Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getUrlForPage, resolvePageFromPathname } from "@/config/routes";
import { updateSEO } from "@/config/seo";
import { currentPath } from "@/utils/currentPath";
import { LanguageProvider, useLanguage } from "@/i18n";
import { PageRouter } from "./PageRouter";

// ── Inner App (inside LanguageProvider) ───────────────────────
function AppInner() {
  const { lang } = useLanguage();
  const [currentPage, setCurrentPage] = useState(() =>
    resolvePageFromPathname(currentPath())
  );

  const handleNavigate = (page: string) => {
    const url = getUrlForPage(page);
    if (window.location.pathname !== url) {
      window.history.pushState(null, "", url);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Judul dan meta selalu mengikuti halaman yang sedang tampil
  useEffect(() => { updateSEO(currentPage, lang); }, [currentPage, lang]);

  return (
    <>
      <a
        href="#main-content"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
        onFocus={(e) => {
          (e.target as HTMLAnchorElement).style.cssText =
            "position:fixed;top:0;left:0;z-index:9999;padding:12px 24px;background:var(--orange);color:white;font-family:var(--font-display);font-weight:700;letter-spacing:0.08em;text-transform:uppercase;font-size:13px";
        }}
        onBlur={(e) => {
          (e.target as HTMLAnchorElement).style.cssText =
            "position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden";
        }}
      >
        Skip to main content
      </a>

      <Navbar onNavigate={handleNavigate} />

      <div className="gd-page-offset">
        <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
          <PageRouter page={currentPage} onNavigate={handleNavigate} />
        </Suspense>
        <Footer onNavigate={handleNavigate} />
      </div>
    </>
  );
}

// ── App root — wraps everything in LanguageProvider ───────────
export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}