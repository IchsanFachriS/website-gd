import { useState, useEffect, useRef } from "react";
import { imgUrl, pageUrl, BASE } from "../../utils/basePath";
import type { NavItem } from "../../types";
import { useLanguage, type Lang } from "../../i18n";

interface HeaderProps {
  onNavigate: (page: string) => void;
}

function labelToPageKey(label: string): string {
  return label
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[()]/g, "")
    .replace(/--+/g, "-")
    .replace(/-$/, "");
}

const PROFILE_CHILD_PATHS = [
  "what-is-geodesy",
  "our-history",
  "vision-mission",
];

const PAGE_KEYS: Record<string, string> = {
  profile: "profile",
  "what-is-geodesy": "what-is-geodesy",
  "our-history": "our-history",
  "vision-mission": "vision-mission",
  academics: "academics",
  "undergraduate-s1": "undergraduate-s1",
  "master-s2": "master-s2",
  "doctoral-s3": "doctoral-s3",
  professional: "professional",
  iup: "iup",
  research: "research",
  "research-groups": "research-groups",
  "community-services": "community-services",
  laboratories: "laboratories",
  collaboration: "collaboration",
  "student-affairs": "student-affairs",
  scholarships: "scholarships",
  "student-achievements": "student-achievements",
  "student-activities": "student-activities",
  "student-data": "student-data",
  "contact-us": "contact-us",
};

function buildUrl(parentPath: string | undefined, childPath?: string): string {
  if (!parentPath || parentPath === "profile") {
    if (!childPath) return pageUrl("");
    return pageUrl(childPath);
  }
  if (childPath) {
    return pageUrl(`${parentPath}/${childPath}`);
  }
  return pageUrl(parentPath);
}

function resolvePageFromPathname(pathname: string): string {
  const base = BASE.endsWith("/") ? BASE.slice(0, -1) : BASE;
  let clean = pathname;
  if (base && clean.startsWith(base)) {
    clean = clean.slice(base.length);
  }
  clean = clean.replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return "home";
  if (PROFILE_CHILD_PATHS.includes(clean)) return clean;
  const segments = clean.split("/");
  return segments[segments.length - 1] || "home";
}

function FlagUK() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30"
      style={{ width: "20px", height: "13px", display: "block", flexShrink: 0 }} aria-hidden="true">
      <clipPath id="uk-clip"><path d="M0 0v30h60V0z" /></clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#C8102E" strokeWidth="4" clipPath="url(#uk-clip)" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function FlagID() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"
      style={{ width: "20px", height: "13px", display: "block", flexShrink: 0 }} aria-hidden="true">
      <rect width="60" height="20" fill="#CE1126" />
      <rect y="20" width="60" height="20" fill="#fff" />
    </svg>
  );
}

function LangSwitcher() {
  const { lang, setLang } = useLanguage();
  const next: Lang = lang === "id" ? "en" : "id";
  const label = lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button onClick={() => setLang(next)} title={label} aria-label={label}
      style={{
        display: "flex", alignItems: "center", gap: "6px",
        padding: "3px 0", background: "transparent", border: "none", cursor: "pointer",
      }}>
      <span style={{
        display: "flex", alignItems: "center",
        border: "1px solid rgba(255,255,255,0.22)",
        lineHeight: 0, borderRadius: "1px", overflow: "hidden", flexShrink: 0,
      }}>
        {lang === "id" ? <FlagID /> : <FlagUK />}
      </span>
      <span style={{
        fontFamily: "var(--font-display)", fontSize: "12.5px", fontWeight: 700,
        letterSpacing: "0.08em", color: "rgba(255,255,255,0.65)", lineHeight: 1,
      }}>
        {lang.toUpperCase()}
      </span>
    </button>
  );
}

function NavbarLangSwitcher() {
  const { lang, setLang } = useLanguage();
  const next: Lang = lang === "id" ? "en" : "id";
  const label = lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button onClick={() => setLang(next)} title={label} aria-label={label}
      style={{
        display: "flex", alignItems: "center", gap: "5px",
        padding: "6px 8px", background: "rgba(255,255,255,0.1)",
        border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer", borderRadius: "2px",
      }}>
      <span style={{
        display: "flex", alignItems: "center",
        border: "1px solid rgba(255,255,255,0.25)",
        lineHeight: 0, borderRadius: "1px", overflow: "hidden", flexShrink: 0,
      }}>
        {lang === "id" ? <FlagID /> : <FlagUK />}
      </span>
      <span style={{
        fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700,
        letterSpacing: "0.08em", color: "rgba(255,255,255,0.85)", lineHeight: 1,
      }}>
        {lang.toUpperCase()}
      </span>
    </button>
  );
}

function MobileLangSwitcher() {
  const { lang, setLang } = useLanguage();
  const next: Lang = lang === "id" ? "en" : "id";
  const label = lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button onClick={() => setLang(next)} title={label}
      style={{
        display: "flex", alignItems: "center", gap: "8px",
        background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)",
        padding: "7px 12px", cursor: "pointer", borderRadius: "2px",
      }}>
      <span style={{
        display: "flex", alignItems: "center",
        border: "1px solid rgba(255,255,255,0.2)",
        lineHeight: 0, borderRadius: "1px", overflow: "hidden",
      }}>
        {lang === "id" ? <FlagID /> : <FlagUK />}
      </span>
      <span style={{
        fontFamily: "var(--font-display)", fontSize: "12px",
        fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.65)",
      }}>{lang.toUpperCase()}</span>
    </button>
  );
}

export function Topbar() {
  const { t } = useLanguage();
  return (
    <div className="gd-topbar">
      <div className="gd-container">
        <nav className="gd-topbar-nav" aria-label="auxiliary navigation">
          <ul>
            <li style={{ paddingRight: "16px", marginRight: "8px", borderRight: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center" }}>
              <LangSwitcher />
            </li>
            <li><a href="https://www.itb.ac.id" target="_blank" rel="noreferrer">{t("nav.itbWebsite")}</a></li>
            <li><a href="https://fitb.itb.ac.id" target="_blank" rel="noreferrer">FITB</a></li>
            <li><a href={pageUrl("student-affairs")}>{t("nav.mahasiswa")}</a></li>
            <li><a href="https://digilib.itb.ac.id" target="_blank" rel="noreferrer">{t("nav.library")}</a></li>
            <li className="gd-topbar-admission">
              <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" className="gd-topbar-admission-link">
                {t("nav.admission")}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

function useNavItems() {
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    {
      label: t("nav.profile"),
      href: "#profile",
      path: "profile",
      children: [
        { label: t("nav.whatIsGeodesy"),   href: "#what-is",       path: "what-is-geodesy" },
        { label: t("nav.ourHistory"),       href: "#history",        path: "our-history" },
        { label: t("nav.visionMission"),    href: "#vision-mission", path: "vision-mission" },
      ],
    },
    {
      label: t("nav.academics"),
      href: "#academics",
      path: "academics",
      children: [
        { label: t("nav.undergraduateS1"), href: "#s1",           path: "undergraduate-s1" },
        { label: t("nav.masterS2"),        href: "#s2",           path: "master-s2" },
        { label: t("nav.doctoralS3"),      href: "#s3",           path: "doctoral-s3" },
        { label: t("nav.professional"),    href: "#professional", path: "professional" },
        { label: t("nav.iup"),             href: "#iup",          path: "iup" },
      ],
    },
    {
      label: t("nav.research"),
      href: "#research",
      path: "research",
      children: [
        { label: t("nav.researchGroups"),    href: "#research-groups",    path: "research-groups" },
        { label: t("nav.communityServices"), href: "#community-services", path: "community-services" },
        { label: t("nav.laboratories"),      href: "#labs",               path: "laboratories" },
        { label: t("nav.collaboration"),     href: "#collaboration",      path: "collaboration" },
      ],
    },
    {
      label: t("nav.studentAffairs"),
      href: "#student-affairs",
      path: "student-affairs",
      children: [
        { label: t("nav.scholarships"),         href: "#scholarships",  path: "scholarships" },
        { label: t("nav.studentAchievements"),  href: "#achievements",  path: "student-achievements" },
        { label: t("nav.studentActivities"),    href: "#activities",    path: "student-activities" },
        { label: t("nav.studentData"),          href: "#data",          path: "student-data" },
      ],
    },
    { label: t("nav.contactUs"), href: "#contact", path: "contact-us" },
  ];

  return navItems;
}

export function Navbar({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const NAV_ITEMS = useNavItems();

  useEffect(() => {
    const page = resolvePageFromPathname(window.location.pathname);
    if (page !== "home") {
      onNavigate(page);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const page = resolvePageFromPathname(window.location.pathname);
      onNavigate(page || "home");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [onNavigate]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    const url = buildUrl(item.path);
    window.history.pushState(null, "", url);
    if (!item.path || item.path === "profile" || item.label.toLowerCase() === "home") {
      onNavigate("home");
    } else {
      onNavigate(item.path ? (PAGE_KEYS[item.path] || labelToPageKey(item.label)) : labelToPageKey(item.label));
    }
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const handleChildClick = (child: NavItem, parent: NavItem) => {
    const url = buildUrl(parent.path, child.path);
    window.history.pushState(null, "", url);
    onNavigate(child.path ? (PAGE_KEYS[child.path] || labelToPageKey(child.label)) : labelToPageKey(child.label));
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const handleHomeClick = () => {
    window.history.pushState(null, "", pageUrl(""));
    onNavigate("home");
  };

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <div className="gd-header-fixed" ref={navRef}>
      <Topbar />

      <header className={`gd-header ${scrolled ? "gd-header--scrolled" : ""}`}>
        <div className="gd-header-inner">

          {/* ── Logo ── */}
          <button className="gd-logo" onClick={handleHomeClick} aria-label="GD ITB Home"
            style={{ background: "none", border: "none", cursor: "pointer" }}>
            <div className="gd-logo-mark">
              <img src={imgUrl("img/logo.png")} alt="Logo ITB"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            </div>
            <div className="gd-logo-text" style={{ alignItems: "flex-start", textAlign: "left" }}>
              <span className="gd-logo-dept" style={{ fontWeight: 600 }}>
                GEODESY &amp; GEOMATICS ENGINEERING
              </span>
              <span className="gd-logo-dept" style={{ fontWeight: 600 }}>
                INSTITUT TEKNOLOGI BANDUNG
              </span>
            </div>
          </button>

          {/* ── Desktop Nav ── */}
          <nav className="gd-nav" aria-label="primary navigation">
            {NAV_ITEMS.map((item) => (
              <div key={item.path || item.label}
                className={["gd-nav-item", item.children ? "has-dropdown" : "", activeMenu === (item.path || item.label) ? "active" : ""].filter(Boolean).join(" ")}
                onMouseEnter={() => item.children && setActiveMenu(item.path || item.label)}
                onMouseLeave={() => setActiveMenu(null)}>
                <button className="gd-nav-link"
                  onClick={() => {
                    handleNavClick(item);
                    if (item.children) setActiveMenu(activeMenu === (item.path || item.label) ? null : (item.path || item.label));
                  }}>
                  {item.label}
                  {item.children && (
                    <svg className="gd-nav-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                      <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
                {item.children && (
                  <div className="gd-dropdown" aria-hidden={activeMenu !== (item.path || item.label)}>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.path || child.label}>
                          <button onClick={() => handleChildClick(child, item)}>{child.label}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="gd-header-actions">
            <div className="gd-mobile-lang-btn">
              <NavbarLangSwitcher />
            </div>
            <button
              className={`gd-burger ${mobileOpen ? "active" : ""}`}
              aria-label={mobileOpen ? t("common.closeMenu") : t("common.openMenu")}
              aria-expanded={mobileOpen}
              aria-controls="gd-mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}>
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* ── Mobile overlay ── */}
        {mobileOpen && (
          <div className="gd-mobile-overlay" aria-hidden="true" onClick={closeMobileMenu} />
        )}

        {/* ── Mobile menu ── */}
        <div id="gd-mobile-menu"
          className={`gd-mobile-menu ${mobileOpen ? "open" : ""}`}
          aria-hidden={!mobileOpen} role="dialog" aria-label="Mobile navigation">
          <div className="gd-mobile-inner">
            <button className="gd-mobile-close" onClick={closeMobileMenu} aria-label={t("common.closeMenu")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <nav aria-label="mobile navigation">
              {NAV_ITEMS.map((item) => (
                <div key={item.path || item.label} className="gd-mobile-item">
                  <button className="gd-mobile-link" onClick={() => handleNavClick(item)}>
                    {item.label}
                  </button>
                  {item.children && (
                    <ul className="gd-mobile-sub">
                      {item.children.map((child) => (
                        <li key={child.path || child.label}>
                          <button onClick={() => handleChildClick(child, item)}>{child.label}</button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </nav>

            <div className="gd-mobile-aux">
              <a href="https://www.itb.ac.id" target="_blank" rel="noreferrer">{t("nav.itbWebsite")}</a>
              <a href="https://fitb.itb.ac.id" target="_blank" rel="noreferrer">FITB</a>
              <button onClick={() => { window.history.pushState(null, "", pageUrl("student-affairs")); onNavigate("student-affairs"); setMobileOpen(false); }}>
                {t("nav.mahasiswa")}
              </button>
              <a href="https://admission.itb.ac.id" target="_blank" rel="noreferrer" className="gd-mobile-admission">
                {t("nav.admission")}
              </a>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "4px" }}>
                <MobileLangSwitcher />
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}