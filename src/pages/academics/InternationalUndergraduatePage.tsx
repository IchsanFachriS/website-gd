import { useState } from "react";
import { SubNav } from "@/components/shared/SubNav";
import { PhotoCarousel } from "@/components/shared/PhotoCarousel";
import { Breadcrumb, PageHero } from "@/components/shared/PageShell";
import type { PageProps } from "@/components/shared/PageShell";
import { imgUrl } from "@/utils/basePath";
import { useLanguage } from "@/i18n";

const APPLY_URL = "https://admission.itb.ac.id/registration/international";

// ── Universitas mitra: logo dan foto saja; teksnya dari terjemahan ──
// Foto: laporan mahasiswa pertukaran (TUM, TUHH, UTM) dan dokumentasi Pramuka Field Work 2025 (HCU).
interface PartnerVisual {
  logo: string;
  photo: { width: number; height: number; maxWidth: number };
  files: string[];
}
const PARTNERS_VISUAL: Record<string, PartnerVisual> = {
  TUM: {
    logo: "img/partner/tum-germany.svg",
    photo: { width: 780, height: 1040, maxWidth: 350 },
    files: ["lecture-hall", "campus-sign", "arcisstrasse", "munich", "students-lake"],
  },
  TUHH: {
    logo: "img/partner/tuhh-germany.png",
    photo: { width: 1120, height: 840, maxWidth: 580 },
    files: ["luebeck-group", "main-building", "hamburg-city-hall", "holstentor"],
  },
  HCU: {
    logo: "img/partner/hcu-germany.svg",
    photo: { width: 1200, height: 800, maxWidth: 640 },
    files: ["group", "drone-takeoff", "ground-station", "survey-computers", "drone-check", "boat-team"],
  },
  UTM: {
    logo: "img/partner/utm-malaysia.png",
    photo: { width: 1400, height: 700, maxWidth: 720 },
    files: ["photogrammetry-lab", "industrial-survey", "melaka", "negeri-sembilan-museum"],
  },
};

const HIGHLIGHT_ICONS = [
  "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z",
  "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129",
  "M9 12l2 2 4-4M12 2a10 10 0 100 20 10 10 0 000-20z",
  "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
];

interface Fact { label: string; value: string; }
interface Semester { sem: number; courses: string[]; }
interface Partner {
  abbr: string; name: string; country: string; program: string; desc: string;
  tuition: string; living: string; sample: string[]; social: string[]; cost: string;
}

function Chevron() {
  return (
    <svg className="iup-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <p className="gd-section-kicker">{kicker}</p>
      <h2 className="gd-section-title">{title}</h2>
      <div className="gd-section-divider" />
    </>
  );
}

function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="iup-facts">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SemesterRow({ semester }: { semester: Semester }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(semester.sem === 1);
  return (
    <div className="iup-acc">
      <button type="button" className="iup-sem-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="iup-num">{semester.sem}</span>
        <span className="iup-sem-name">
          {t("academics.tableLabels.semester")} {semester.sem}
          {semester.sem === 1 && <span className="iup-tag">{t("academics.tableLabels.tpb")}</span>}
        </span>
        <span className="iup-sem-count">{semester.courses.length} {t("academics.iup.curriculum.coursesLabel")}</span>
        <Chevron />
      </button>
      {open && (
        <ul className="iup-courses">
          {semester.courses.map((name) => <li key={name}>{name}</li>)}
        </ul>
      )}
    </div>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  const { t, tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const visual = PARTNERS_VISUAL[partner.abbr];
  const captions = tr<string[]>(`academics.iup.partners.photoCaptions.${partner.abbr}`, []);
  const photos = visual.files.map((file, i) => ({
    src: `img/iup/${partner.abbr.toLowerCase()}/${file}.jpg`,
    caption: captions[i] ?? partner.name,
  }));

  return (
    <div className="iup-acc">
      <button type="button" className="iup-partner-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="iup-partner-logo"><img src={imgUrl(visual.logo)} alt={`${partner.abbr} logo`} /></span>
        <span className="iup-partner-info">
          <span className="iup-partner-program">{partner.country}, {partner.program}</span>
          <span className="iup-partner-name">{partner.name}</span>
          <span className="iup-partner-desc">{partner.desc}</span>
        </span>
        <span className="iup-partner-tuition">{t("academics.iup.partners.tuitionLabel")} <strong>{partner.tuition}</strong></span>
        <Chevron />
      </button>

      {open && (
        <div className="iup-partner-body">
          <PhotoCarousel
            photos={photos}
            {...visual.photo}
            label={`${t("academics.iup.partners.photosLabel")} ${partner.name}`}
            prevLabel={t("academics.iup.partners.prevPhoto")}
            nextLabel={t("academics.iup.partners.nextPhoto")}
          />
          <div className="iup-partner-cols">
            <div>
              <h4>{t("academics.iup.partners.sampleCourses")}</h4>
              <ul>{partner.sample.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h4>{t("academics.iup.partners.lifeKicker")}</h4>
              <ul>{partner.social.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h4>{t("academics.iup.partners.costKicker")}</h4>
              <ul>
                <li><strong>{t("academics.iup.partners.estimated")} {partner.living}</strong></li>
                <li>{partner.cost}</li>
              </ul>
              <h4>{t("academics.iup.partners.exchangeTiming")}</h4>
              <ul><li>{t("academics.iup.partners.semester78")}</li></ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function InternationalUndergraduatePage({ onNavigate }: PageProps) {
  const { t, tr } = useLanguage();

  const SUB_TABS = ["overview", "timeline", "tuition", "admission", "partners", "learning", "curriculum"]
    .map((id) => ({ id, label: t(`academics.iup.subNav.${id}`) }));

  const tuitionHeaders = tr<string[]>("academics.iup.tuition.headers", []);
  const partners = tr<Partner[]>("academics.iup.partners.list", []);
  const downloads = tr<{ label: string }[]>("academics.iup.admission.downloads", []);
  const DOWNLOAD_URLS = [
    "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/Geodesy-Handbook.pdf",
    "https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/flyer-iup-2025.pdf",
  ];

  return (
    <div className="iup">
      <Breadcrumb
        items={[
          { label: t("academics.iup.kicker"), page: "academics" },
          { label: t("academics.iup.title"), page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker={t("academics.iup.kicker")}
        title={t("academics.iup.title")}
        subtitle={t("academics.iup.subtitle")}
      />

      <SubNav tabs={SUB_TABS} prefix="iup-" />

      {/* 1. Ringkasan */}
      <section id="iup-overview" className="gd-page-section">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.overview.kicker")} title={t("academics.iup.overview.title")} />
          <div className="iup-two iup-intro">
            <p className="iup-text">{t("academics.iup.overview.bodyPre")}</p>
            <p className="iup-text">{t("academics.iup.overview.bodyPost")}</p>
          </div>

          <Facts items={tr<Fact[]>("academics.iup.overview.stats", [])} />

          <div className="iup-banner">
            <div>
              <p className="iup-banner-label">{t("academics.iup.overview.batchBanner.label")}</p>
              <p className="iup-banner-title">{t("academics.iup.overview.batchBanner.title")}</p>
            </div>
            <a href={APPLY_URL} target="_blank" rel="noreferrer" className="gd-pill gd-pill--orange iup-apply">
              {t("academics.iup.overview.batchBanner.btn")} <ArrowRight />
            </a>
          </div>

          <ul className="iup-highlights">
            {tr<{ title: string; desc: string }[]>("academics.iup.overview.highlights", []).map((h, i) => (
              <li key={h.title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={HIGHLIGHT_ICONS[i]} /></svg>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Jadwal seleksi */}
      <section id="iup-timeline" className="gd-page-section-alt">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.timeline.kicker")} title={t("academics.iup.timeline.title")} />
          <div className="iup-two iup-timeline">
            <div>
              <h3 className="iup-subhead">{t("academics.iup.timeline.selectionKicker")}</h3>
              <ol className="iup-steps">
                {tr<{ step: string; label: string }[]>("academics.iup.timeline.steps", []).map((s) => (
                  <li key={s.step}><span>{s.step}</span>{s.label}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="iup-subhead">
                {t("academics.iup.timeline.batchKicker")}
                <span>{t("academics.iup.timeline.batchLabel")} 3, 2026</span>
              </h3>
              <table className="iup-table iup-table--dates">
                <thead>
                  <tr><th>{t("academics.iup.timeline.activityHeader")}</th><th>{t("academics.iup.timeline.dateHeader")}</th></tr>
                </thead>
                <tbody>
                  {tr<{ activity: string; date: string }[]>("academics.iup.timeline.schedule", []).map((row) => (
                    <tr key={row.activity}><td>{row.activity}</td><td>{row.date}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="iup-note">{t("academics.iup.timeline.note")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Biaya */}
      <section id="iup-tuition" className="gd-page-section">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.tuition.kicker")} title={t("academics.iup.tuition.title")} />
          <table className="iup-table iup-table--tuition">
            <thead>
              <tr>{tuitionHeaders.map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {tr<string[][]>("academics.iup.tuition.rows", []).map((row) => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={cell} data-label={tuitionHeaders[i]}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p className="iup-note">{t("academics.iup.tuition.note")}</p>
        </div>
      </section>

      {/* 4. Syarat pendaftaran */}
      <section id="iup-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.admission.kicker")} title={t("academics.iup.admission.title")} />
          <p className="iup-text iup-lead">{t("academics.iup.admission.body")}</p>
          <div className="iup-admission">
            <dl className="iup-reqs">
              {tr<Fact[]>("academics.iup.admission.reqs", []).map((r) => (
                <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
              ))}
            </dl>
            <div className="iup-side">
              <div className="iup-cta">
                <p className="iup-banner-label">{t("academics.iup.admission.ctaKicker")}</p>
                <h3>{t("academics.iup.admission.ctaTitle")}</h3>
                <p>{t("academics.iup.admission.ctaBody")}</p>
                <a href={APPLY_URL} target="_blank" rel="noreferrer" className="gd-pill gd-pill--orange iup-apply">
                  {t("academics.iup.admission.ctaBtn")} <ArrowRight />
                </a>
              </div>
              <div className="iup-downloads">
                <h3>{t("academics.iup.admission.downloadsKicker")}</h3>
                <div>
                  {downloads.map((dl, i) => (
                    <a key={dl.label} href={DOWNLOAD_URLS[i]} target="_blank" rel="noreferrer" className="gd-pill gd-pill--soft iup-apply">
                      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                      {dl.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Universitas mitra */}
      <section id="iup-partners" className="gd-page-section">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.partners.kicker")} title={t("academics.iup.partners.title")} />
          <p className="iup-text iup-lead">{t("academics.iup.partners.body")}</p>
          <ul className="iup-logos">
            {partners.map((p) => (
              <li key={p.abbr}>
                <img src={imgUrl(PARTNERS_VISUAL[p.abbr].logo)} alt="" />
                <strong>{p.abbr}</strong>
                <span>{p.country}</span>
              </li>
            ))}
          </ul>
          <div className="iup-acc-list">
            {partners.map((p) => <PartnerCard key={p.abbr} partner={p} />)}
          </div>
        </div>
      </section>

      {/* 6. Pengalaman belajar */}
      <section id="iup-learning" className="gd-page-section-alt">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.learning.kicker")} title={t("academics.iup.learning.title")} />
          <p className="iup-text iup-lead">{t("academics.iup.learning.body")}</p>
          <ol className="iup-methods">
            {tr<{ title: string; desc: string }[]>("academics.iup.learning.methods", []).map((m, i) => (
              <li key={m.title}>
                <span className="iup-num">{i + 1}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="iup-subhead">{t("academics.iup.learning.fieldCoursesKicker")}</h3>
          <div className="iup-fields">
            {tr<{ title: string; items: string[] }[]>("academics.iup.learning.fieldCourses", []).map((fc) => (
              <div key={fc.title}>
                <h4>{fc.title}</h4>
                <ul>{fc.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Kurikulum */}
      <section id="iup-curriculum" className="gd-page-section">
        <div className="gd-container">
          <SectionHead kicker={t("academics.iup.curriculum.kicker")} title={t("academics.iup.curriculum.title")} />
          <p className="iup-text iup-lead">{t("academics.iup.curriculum.body")}</p>
          <Facts items={tr<Fact[]>("academics.iup.curriculum.credits", [])} />
          <p className="iup-note iup-note--gap">{t("academics.iup.curriculum.note")}</p>
          <div className="iup-acc-list">
            {tr<Semester[]>("academics.iup.curriculum.semesters", []).map((s) => <SemesterRow key={s.sem} semester={s} />)}
          </div>
          <button className="gd-btn gd-btn--outline iup-back" onClick={() => onNavigate("academics")}>
            ← {t("academics.tableLabels.backToAcademics")}
          </button>
        </div>
      </section>
    </div>
  );
}
