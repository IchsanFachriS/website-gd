import { useState } from "react";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { imgUrl } from "../../../utils/basePath";

// ── Sub-nav tabs (reordered) ──────────────────────────────────
const SUB_TABS = [
  { id: "overview",    label: "Overview" },
  { id: "learning",    label: "Learning Experience" },
  { id: "partners",    label: "International Partners" },
  { id: "career",      label: "Career" },
  { id: "tuition",     label: "Tuition" },
  { id: "timeline",    label: "Admission Timeline" },
  { id: "curriculum",  label: "Curriculum" },
  { id: "admission",   label: "Admission" },
];

// ── Curriculum data ──────────────────────────────────────────
interface Course { name: string; }
interface Semester { sem: number; courses: Course[]; }

const SEMESTERS: Semester[] = [
  { sem: 1, courses: [
    { name: "Mathematics I" },
    { name: "General Physics I" },
    { name: "General Chemistry I" },
    { name: "Pancasila" },
    { name: "Computational Thinking" },
    { name: "Introduction to Principles of Sustainability" },
    { name: "Basic Physics Laboratory" },
    { name: "Basic Chemistry Laboratory" },
  ]},
  { sem: 2, courses: [
    { name: "Applied Linear Algebra" },
    { name: "Mechanics and Gravity" },
    { name: "Introduction to Engineering and Design" },
    { name: "Artificial Intelligence and Data Literacy" },
    { name: "English" },
    { name: "Indonesian Language" },
    { name: "Earth System" },
  ]},
  { sem: 3, courses: [
    { name: "Statistics and Probabilistics" },
    { name: "Physics of Waves" },
    { name: "Sports" },
    { name: "Positioning" },
    { name: "Geometric Geodesy" },
    { name: "Geospatial Law and Regulation" },
    { name: "Geospatial Expedition" },
  ]},
  { sem: 4, courses: [
    { name: "Estimation and Approximation" },
    { name: "Geodetic Computation" },
    { name: "Fundamentals of Physical Geodesy" },
    { name: "Geometric Reference System" },
    { name: "Terrestrial Mapping" },
    { name: "Satellite Geodesy" },
  ]},
  { sem: 5, courses: [
    { name: "Spatial Database" },
    { name: "Cartography" },
    { name: "Hydrography" },
    { name: "Photogrammetry" },
    { name: "GNSS Surveying" },
  ]},
  { sem: 6, courses: [
    { name: "Civic Education" },
    { name: "Religion" },
    { name: "Construction Surveying" },
    { name: "Remote Sensing" },
    { name: "Thematic Mapping" },
    { name: "Field Camp" },
  ]},
  { sem: 7, courses: [
    { name: "Geographic Information System" },
    { name: "Cadastre System" },
    { name: "Internship" },
    { name: "Capstone Project Proposal" },
  ]},
  { sem: 8, courses: [
    { name: "Industrial Engineering Management" },
    { name: "Environmental Geography" },
    { name: "Capstone Project" },
  ]},
];

// ── Partner universities ─────────────────────────────────────
const PARTNERS = [
  {
    abbr: "TUM",
    name: "Technische Universität München",
    country: "Germany",
    program: "Geodesy and Geoinformation",
    desc: "Ranked #22 in QS World University Rankings 2026, particularly strong in Engineering (19th globally) and Natural Sciences. TUM works in alliances with international partners to address global challenges.",
    tuition: "€0",
    living: "€950–1,000 / month",
    logo: "img/partner/tum-germany.svg",
    accent: "var(--navy)",
    sample: ["Satellite Altimetry and Physical Oceanography", "Integrated Land and Water Management", "Hydrogeodesy: Monitoring Surface Waters from Space", "Advanced GIS for Environmental Engineering", "Entrepreneurship"],
    social: ["English widely used; basic German helpful for daily life", "Munich is highly international — English works in most urban areas", "Punctuality (Pünktlichkeit) is a key cultural value", "Easy weekend trips to Austria, Switzerland, northern Italy"],
    cost: "Mensa meals ~€4–5; halal Döner shops widely available; Asian markets accessible",
  },
  {
    abbr: "TUHH",
    name: "Technische Universität Hamburg",
    country: "Germany",
    program: "Geo-Hydroinformatics",
    desc: "A young and dynamic technical university anchored in excellent research and innovation. TUHH's strategic mission: Engineering to Face Climate Change.",
    tuition: "€0",
    living: "€950–1,000 / month",
    logo: "img/partner/tuhh-germany.png",
    accent: "var(--blue)",
    sample: ["Emerging Trends in Environmental Engineering", "Introduction to Climate-Informed Engineering (GNSS & Remote Sensing Applications)", "Geo-Information Systems in Water Management", "Advanced Topics in Management and HRM"],
    social: ["Germans may appear serious but are polite and open when approached respectfully", "Timing matters in social interactions", "Halal restaurants widely available; Turkish/Arab grocery stores"],
    cost: "Groceries: €10–30; Halal restaurants: €4–10; Mensa: €2–5",
  },
  {
    abbr: "HCU",
    name: "HafenCity University Hamburg",
    country: "Germany",
    program: "Geodesy and Geoinformatics",
    desc: "A specialized public university focused on architecture, civil engineering, and urban development. Practice-integrated study model with strong cooperation partners.",
    tuition: "€0",
    living: "€950–1,000 / month",
    logo: "img/partner/hcu-germany.svg",
    accent: "#0e7490",
    sample: ["Geodesy & Geoinformatics core courses", "Urban development & infrastructure", "BIM and digital construction", "Spatial analysis"],
    social: ["Hamburg is an international port city with rich cultural life", "ESN connects students across multiple universities in Hamburg", "Regular international events build global networks"],
    cost: "Similar to TUHH; Mensa available on-campus",
  },
  {
    abbr: "UTM",
    name: "Universiti Teknologi Malaysia",
    country: "Malaysia",
    program: "Geoinformation",
    desc: "Ranked #153 globally and #25 in Asia (QS 2026). Offers strong hands-on learning, comprehensive laboratory facilities, and affordable cost of living.",
    tuition: "€0",
    living: "Rp 5,000,000–10,000,000 / month",
    logo: "img/partner/utm-malaysia.png",
    accent: "#4a7c59",
    sample: ["Industrial Survey", "Terrestrial Laser Scanning (TLS)", "Tidal Processing and Analysis", "Digital Photogrammetry", "Satellite Positioning II"],
    social: ["Malay is close to Indonesian — communication is seamless", "Lecturers and peers show curiosity toward Indonesian students", "The pre-university system means many local students are older"],
    cost: "Canteen meals: RM 4.5 (~Rp 18,000); Restaurants: RM 8–15",
  },
];

// ── Highlights / program features ───────────────────────────
const HIGHLIGHTS = [
  {
    title: "International Exposure",
    desc: "Minimum one semester of outbound exchange to partner universities.",
    color: "var(--orange)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
      </svg>
    ),
  },
  {
    title: "Fully English-Medium",
    desc: "All lectures, labs, and assessments are conducted entirely in English.",
    color: "var(--blue)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}>
        <path strokeLinecap="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
  },
  {
    title: "ASIIN Accredited",
    desc: "Internationally accredited program meeting global engineering education standards.",
    color: "#4a7c59",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}>
        <path strokeLinecap="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Integrated Master Pathway (IBMP)",
    desc: "Qualified students can fast-track into a master's program within an accelerated timeframe.",
    color: "var(--orange)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}>
        <path strokeLinecap="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

// ── Field courses ────────────────────────────────────────────
const FIELD_COURSES = [
  {
    title: "Geospatial Expedition",
    items: ["Navigation & expedition planning", "Risk identification & HSE training", "Map interpretation & compass navigation", "Outdoor survival skills"],
  },
  {
    title: "Field Camp",
    items: ["Survey planning & field measurement", "Instrument operation & data acquisition", "Data processing & technical reporting"],
  },
  {
    title: "Hydrography Field Course",
    items: ["Bathymetric survey & tidal analysis", "Single & Multibeam Echosounder", "Sidescan Sonar & Sub-bottom Profiler", "Hydrographic data processing & mapping"],
  },
];

// ── Career sectors ───────────────────────────────────────────
const CAREER_SECTORS = [
  "Oil, Gas & Energy",
  "Remote Sensing & Satellite Industry",
  "Technology & Data Industry",
  "Defence & Disaster Management",
  "Marine & Coastal Engineering",
  "Infrastructure & Construction",
  "Land Administration & Surveying Services",
  "Master's Studies (ITB IBMP or abroad)",
];

// ── Admission requirements ───────────────────────────────────
const ADMISSION_REQS = [
  { label: "Education", value: "High school graduate (max 3 years prior to admission)" },
  { label: "Age limit", value: "Maximum 22 years old at time of enrollment" },
  { label: "English proficiency", value: "IELTS 5.5 or TOEFL iBT 61 (minimum)" },
  { label: "Selection test", value: "Pass ITB Academic Qualification Test (English & Sciences)" },
  { label: "Interview", value: "Conducted in English" },
  { label: "International applicants", value: "Additional document verification by ITB International Office" },
];

// ── Admission Timeline (Batch 2) ─────────────────────────────
const ADMISSION_STEPS = [
  { step: "Step 1", label: "Account Registration & Online Form Submission" },
  { step: "Step 2", label: "ITB-AQ Test (Optional)" },
  { step: "Step 3", label: "ITB-ELQ Test (Optional)" },
  { step: "Step 4", label: "Drawing Test for Architecture, Art, and Design" },
  { step: "Step 5", label: "Announcement of Selection Results" },
  { step: "Step 6", label: "Re-Registration" },
];

// Batch 2 schedule table data
const BATCH2_SCHEDULE = [
  { activity: "Selection Registration", date: "Apr 13 – May 15, 2026" },
  { activity: "ITB AQ & ELQ Simulation", date: "Will be informed later" },
  { activity: "ITB ELQ Test", date: "19 May 2026" },
  { activity: "Drawing Test for Architecture", date: "May 20, 2026" },
  { activity: "Drawing Test for Art and Design (FSRD)", date: "May 20, 2026" },
  { activity: "ITB AQ Test", date: "May 21, 2026" },
  { activity: "Announcement of Selection Results", date: "June 9, 2026" },
  { activity: "Re-registration", date: "June 10 – 19, 2026" },
];

// ── Semester accordion ────────────────────────────────────────
function SemesterRow({ semester }: { semester: Semester }) {
  const [open, setOpen] = useState(semester.sem === 1);
  const isTpb = semester.sem <= 1;

  return (
    <div style={{
      border: "1px solid var(--gray-200)",
      borderLeft: `3px solid ${isTpb ? "var(--navy)" : "var(--orange)"}`,
      marginBottom: "2px",
      background: "var(--white)",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", width: "100%", alignItems: "center",
          padding: "14px 20px",
          background: open ? "var(--off-white)" : "var(--white)",
          cursor: "pointer", gap: "14px", border: "none",
          transition: "background 0.2s",
        }}
      >
        <div style={{
          flexShrink: 0, width: "32px", height: "32px",
          background: isTpb ? "var(--navy)" : "var(--orange)",
          color: "var(--white)", fontFamily: "Inter, sans-serif",
          fontSize: "13px", fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {semester.sem}
        </div>
        <div style={{ flex: 1, textAlign: "left", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)" }}>
            Semester {semester.sem}
          </span>
          {isTpb && (
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.1em", background: "var(--navy)", color: "var(--white)",
              padding: "2px 7px", textTransform: "uppercase" as const,
            }}>TPB</span>
          )}
        </div>
        <span style={{
          fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700,
          color: isTpb ? "var(--navy)" : "var(--orange)", marginRight: "10px",
        }}>
          {semester.courses.length} courses
        </span>
        <svg viewBox="0 0 12 8" fill="none" style={{
          width: "11px", height: "8px", color: "var(--gray-400)",
          transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.2s", flexShrink: 0,
        }}>
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div style={{ borderTop: "1px solid var(--gray-200)" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "32px 1fr",
            padding: "8px 20px 4px 66px", borderBottom: "1px solid var(--gray-100)",
          }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--gray-400)", gridColumn: "1 / -1" }}>
              Course Name
            </span>
          </div>
          {semester.courses.map((c, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center",
              padding: "10px 20px 10px 66px",
              borderBottom: i < semester.courses.length - 1 ? "1px solid var(--gray-100)" : "none",
              background: i % 2 === 0 ? "var(--white)" : "var(--off-white)",
              gap: "12px",
            }}>
              <div style={{
                flexShrink: 0, width: "6px", height: "6px", borderRadius: "50%",
                background: isTpb ? "var(--navy)" : "var(--orange)", opacity: 0.5,
              }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 500 }}>
                {c.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Partner Logo ──────────────────────────────────────────────
function PartnerLogo({ partner }: { partner: typeof PARTNERS[0] }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div style={{
      width: "72px", height: "48px",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--white)",
      border: "1px solid var(--gray-200)",
      borderRadius: "2px",
      overflow: "hidden",
      flexShrink: 0,
    }}>
      {!imgError ? (
        <img
          src={imgUrl(partner.logo)}
          alt={`${partner.abbr} logo`}
          onError={() => setImgError(true)}
          style={{ maxWidth: "60px", maxHeight: "38px", objectFit: "contain" }}
        />
      ) : (
        <span style={{
          fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 800,
          color: partner.accent, letterSpacing: "0.04em", textAlign: "center" as const,
          lineHeight: 1.2, padding: "4px",
        }}>{partner.abbr}</span>
      )}
    </div>
  );
}

// ── Partner card ──────────────────────────────────────────────
function PartnerCard({ partner }: { partner: typeof PARTNERS[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      border: "1px solid var(--gray-200)",
      borderTop: `3px solid ${partner.accent}`,
      background: "var(--white)",
      transition: "box-shadow 0.2s",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", width: "100%", alignItems: "flex-start",
          padding: "20px 24px", background: "none", border: "none",
          cursor: "pointer", gap: "16px", textAlign: "left" as const,
        }}
      >
        {/* Logo */}
        <PartnerLogo partner={partner} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase" as const,
            color: partner.accent, marginBottom: "3px",
          }}>
            {partner.country} — {partner.program}
          </div>
          <div style={{
            fontFamily: "Inter, sans-serif", fontSize: "15px", fontWeight: 700,
            color: "var(--navy)", lineHeight: 1.3, marginBottom: "6px",
          }}>
            {partner.name}
          </div>
          <p style={{
            fontFamily: "Inter, sans-serif", fontSize: "12px",
            lineHeight: 1.65, color: "var(--gray-400)", margin: 0,
          }}>
            {partner.desc}
          </p>
        </div>
        {/* Quick stats */}
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column" as const, gap: "4px", alignItems: "flex-end", minWidth: "80px" }}>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
            color: "var(--gray-400)", whiteSpace: "nowrap" as const,
          }}>
            Tuition: <span style={{ color: partner.accent }}>{partner.tuition}</span>
          </span>
          <svg viewBox="0 0 12 8" fill="none" style={{
            width: "11px", height: "8px", color: "var(--gray-400)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s", marginTop: "4px",
          }}>
            <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </button>

      {open && (
        <div style={{
          borderTop: "1px solid var(--gray-200)",
          padding: "24px", background: "var(--off-white)",
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px",
        }}>
          {/* Sample courses */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>
              Sample Courses
            </p>
            {partner.sample.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: partner.accent, marginTop: "6px" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--navy)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          {/* Social & cultural */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>
              Life & Culture
            </p>
            {partner.social.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: "var(--gray-400)", marginTop: "6px" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-600)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          {/* Cost + exchange timing */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: partner.accent, marginBottom: "12px" }}>
              Cost of Living
            </p>
            <div style={{
              background: "var(--white)", border: "1px solid var(--gray-200)",
              borderLeft: `3px solid ${partner.accent}`, padding: "12px 16px",
            }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 700, marginBottom: "4px" }}>
                Estimated: {partner.living}
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "var(--gray-600)", lineHeight: 1.5 }}>
                {partner.cost}
              </p>
            </div>
            <div style={{
              background: "var(--white)", border: "1px solid var(--gray-200)",
              borderLeft: `3px solid ${partner.accent}`, padding: "12px 16px",
              marginTop: "10px",
            }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)", marginBottom: "4px" }}>
                Exchange Timing
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--navy)", fontWeight: 600 }}>
                Semester 7 or 8
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Admission Timeline Section ────────────────────────────────
function AdmissionTimeline() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
      {/* Left: step-by-step timeline */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase" as const,
          color: "var(--orange)", marginBottom: "24px",
        }}>
          Selection Process
        </p>

        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: "52px", top: "8px", bottom: "8px",
            width: "1px",
            background: "linear-gradient(to bottom, var(--blue) 0%, var(--gray-200) 100%)",
          }} />

          {ADMISSION_STEPS.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: "0",
              marginBottom: i < ADMISSION_STEPS.length - 1 ? "0" : "0",
              position: "relative",
            }}>
              {/* Step label */}
              <div style={{
                flexShrink: 0, width: "52px",
                fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
                color: "var(--blue)", letterSpacing: "0.06em",
                paddingTop: "14px", paddingBottom: "14px",
                lineHeight: 1.2,
              }}>
                {item.step.split(" ")[0]}<br />{item.step.split(" ")[1]}
              </div>

              {/* Dot */}
              <div style={{
                flexShrink: 0, width: "9px", height: "9px", borderRadius: "50%",
                background: "var(--white)",
                border: "2px solid var(--blue)",
                marginTop: "17px", marginLeft: "-4px", marginRight: "0",
                position: "relative", zIndex: 1,
              }} />

              {/* Content */}
              <div style={{
                flex: 1, paddingLeft: "16px",
                paddingTop: "12px", paddingBottom: "12px",
                borderBottom: i < ADMISSION_STEPS.length - 1 ? "1px solid var(--gray-200)" : "none",
              }}>
                <span style={{
                  fontFamily: "Inter, sans-serif", fontSize: "14px",
                  color: "var(--navy)", fontWeight: 500, lineHeight: 1.5,
                }}>
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Batch 2 schedule table */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase" as const,
          color: "var(--orange)", marginBottom: "16px",
        }}>
          IUP Batch 2 Schedule
        </p>

        {/* Batch badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "var(--navy)", padding: "6px 14px",
          marginBottom: "16px",
        }}>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase" as const,
            color: "rgba(255,255,255,0.6)",
          }}>Batch</span>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 800,
            color: "var(--white)",
          }}>2 — 2026</span>
        </div>

        <div style={{ border: "1px solid var(--gray-200)", overflow: "hidden" }}>
          {/* Table header */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr auto",
            background: "var(--navy)",
            padding: "10px 16px",
            borderBottom: "2px solid var(--blue)",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase" as const,
              color: "rgba(255,255,255,0.55)",
            }}>Activity</span>
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase" as const,
              color: "rgba(255,255,255,0.55)", textAlign: "right" as const,
            }}>Date</span>
          </div>

          {BATCH2_SCHEDULE.map((row, i) => {
            const isLast = i === BATCH2_SCHEDULE.length - 1;
            const isSecondLast = i === BATCH2_SCHEDULE.length - 2;
            const isHighlighted = isLast || isSecondLast;
            return (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1fr auto",
                padding: "11px 16px",
                background: isHighlighted
                  ? "rgba(253,83,8,0.04)"
                  : i % 2 === 0 ? "var(--white)" : "var(--off-white)",
                borderBottom: i < BATCH2_SCHEDULE.length - 1 ? "1px solid var(--gray-200)" : "none",
                borderLeft: isHighlighted ? "3px solid var(--orange)" : "3px solid transparent",
                gap: "12px",
                alignItems: "center",
              }}>
                <span style={{
                  fontFamily: "Inter, sans-serif", fontSize: "13px",
                  color: isHighlighted ? "var(--navy)" : "var(--gray-600)",
                  fontWeight: isHighlighted ? 600 : 400,
                  lineHeight: 1.4,
                }}>
                  {row.activity}
                </span>
                <span style={{
                  fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700,
                  color: isHighlighted ? "var(--orange)" : "var(--navy)",
                  whiteSpace: "nowrap" as const, textAlign: "right" as const,
                }}>
                  {row.date}
                </span>
              </div>
            );
          })}
        </div>

        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "11px",
          color: "var(--gray-400)", fontStyle: "italic" as const,
          marginTop: "10px", lineHeight: 1.6,
        }}>
          * Schedule subject to change. Check the official ITB Admission website for the latest updates.
        </p>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export function InternationalUndergraduatePage({ onNavigate }: PageProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`iup-${id}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>

      {/* ── Breadcrumb ── */}
      <Breadcrumb
        items={[
          { label: "Academics", page: "academics" },
          { label: "International Undergraduate Program (IUP)", page: "" },
        ]}
        onNavigate={onNavigate}
      />
      <PageHero
        kicker="Academics"
        title="International Undergraduate Program (IUP)"
        subtitle="B.Sc. in Geodesy & Geomatics Engineering — 144 Credits · 8 Semesters"
      />

      {/* ── Sticky sub-nav ── */}
      <div style={{
        position: "sticky", top: "var(--header-h)", zIndex: 50,
        background: "var(--navy)", borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div className="gd-container">
          <div style={{ display: "flex", overflowX: "auto" as const, scrollbarWidth: "none" as const }}>
            {SUB_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                style={{
                  flexShrink: 0, fontFamily: "Inter, sans-serif", fontSize: "13px",
                  fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const,
                  color: activeTab === tab.id ? "var(--white)" : "rgba(255,255,255,0.55)",
                  padding: "16px 22px", background: "none", border: "none",
                  borderBottom: activeTab === tab.id ? "3px solid var(--orange)" : "3px solid transparent",
                  cursor: "pointer", transition: "color 0.2s, border-color 0.2s",
                  whiteSpace: "nowrap" as const,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          1. OVERVIEW
      ════════════════════════════════ */}
      <section id="iup-overview" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">Program Overview</p>
          <h2 className="gd-section-title">International Undergraduate Program</h2>
          <div className="gd-section-divider" />

          {/* Program stats strip */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px", background: "var(--gray-200)",
            border: "1px solid var(--gray-200)", marginBottom: "52px",
          }}>
            {[
              { label: "Degree",   value: "B.Sc. (S.T.)" },
              { label: "Duration", value: "8 Semesters" },
              { label: "Credits",  value: "144 Credits" },
              { label: "Language", value: "100% English" },
            ].map((item) => (
              <div key={item.label} style={{ background: "var(--white)", padding: "24px 16px", textAlign: "center" as const }}>
                <span style={{
                  fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700,
                  color: "var(--orange)", display: "block", marginBottom: "5px",
                }}>{item.value}</span>
                <span style={{
                  fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600,
                  letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--gray-400)",
                }}>{item.label}</span>
              </div>
            ))}
          </div>

          {/* Description + highlights */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
                The International Undergraduate Program (IUP) provides a competitive educational experience of international quality, fostering a global learning atmosphere for all students. The program is open to both Indonesian and foreign nationals from non-national curriculum high schools.
              </p>
              <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
                The curriculum prepares students for global competitiveness, <strong>requiring a minimum of one semester of outbound exchange</strong> to ITB's partner universities abroad. All academic activities are delivered entirely in <strong>English</strong>.
              </p>
            </div>

            {/* 4 feature highlights */}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
              {HIGHLIGHTS.map((h) => (
                <div key={h.title} style={{
                  display: "flex", gap: "14px", alignItems: "flex-start",
                  background: "var(--off-white)", border: "1px solid var(--gray-200)",
                  borderLeft: `4px solid ${h.color}`, padding: "14px 18px",
                }}>
                  <div style={{ flexShrink: 0, color: h.color, marginTop: "2px" }}>{h.icon}</div>
                  <div>
                    <strong style={{
                      fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700,
                      color: "var(--navy)", display: "block", marginBottom: "3px",
                    }}>{h.title}</strong>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", lineHeight: 1.65, color: "var(--gray-600)", margin: 0 }}>
                      {h.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          2. LEARNING EXPERIENCE
      ════════════════════════════════ */}
      <section id="iup-learning" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">Learning Experience</p>
          <h2 className="gd-section-title">How You Will Learn</h2>
          <div className="gd-section-divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start" }}>
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "24px" }}>
                Students learn through lectures, tutorials, laboratory work, group projects, and independent study. The program emphasizes analytical thinking, problem-solving, and collaborative learning — supported by close academic supervision.
              </p>

              {[
                { title: "Lectures & Tutorials", desc: "Theory-based instruction delivered fully in English, covering all geodesy and geomatics disciplines." },
                { title: "Laboratory Practice", desc: "Hands-on work with precision geodetic instruments, UAVs, sonar equipment, and GIS software." },
                { title: "Group Projects & Capstone", desc: "Collaborative design projects culminating in a final Capstone Project presented to academic panels." },
                { title: "International Exchange", desc: "At least one semester at a partner university. Exchange typically in Semester 7 or 8." },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: "14px", alignItems: "flex-start",
                  padding: "16px 0", borderBottom: i < 3 ? "1px solid var(--gray-200)" : "none",
                }}>
                  <div style={{
                    flexShrink: 0, width: "32px", height: "32px", background: "var(--orange)",
                    color: "var(--white)", fontFamily: "Inter, sans-serif", fontSize: "13px",
                    fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{i + 1}</div>
                  <div>
                    <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "3px" }}>
                      {item.title}
                    </strong>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.65, color: "var(--gray-600)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Field courses */}
            <div>
              <div style={{
                fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase" as const,
                color: "var(--orange)", marginBottom: "16px",
              }}>
                Field Courses
              </div>
              {FIELD_COURSES.map((fc, i) => (
                <div key={i} style={{
                  background: "var(--off-white)", border: "1px solid var(--gray-200)",
                  borderLeft: "4px solid var(--navy)", padding: "18px 20px",
                  marginBottom: "8px",
                }}>
                  <strong style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: "10px" }}>
                    {fc.title}
                  </strong>
                  {fc.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "6px" }}>
                      <div style={{ flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: "var(--orange)", marginTop: "6px" }} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--gray-600)", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          3. INTERNATIONAL PARTNERS
      ════════════════════════════════ */}
      <section id="iup-partners" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">International Exposure</p>
          <h2 className="gd-section-title">Partner Universities</h2>
          <div className="gd-section-divider" />

          {/* Partner logo strip */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px", background: "var(--gray-200)",
            border: "1px solid var(--gray-200)", marginBottom: "32px",
          }}>
            {PARTNERS.map((p) => {
              const [logoError, setLogoError] = useState(false);
              return (
                <div key={p.abbr} style={{
                  background: "var(--white)",
                  display: "flex", flexDirection: "column" as const,
                  alignItems: "center", justifyContent: "center",
                  gap: "10px", padding: "20px 16px",
                }}>
                  <div style={{
                    width: "80px", height: "52px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {!logoError ? (
                      <img
                        src={imgUrl(p.logo)}
                        alt={`${p.abbr} logo`}
                        onError={() => setLogoError(true)}
                        style={{ maxWidth: "80px", maxHeight: "52px", objectFit: "contain" }}
                      />
                    ) : (
                      <div style={{
                        width: "80px", height: "52px",
                        background: "var(--off-white)",
                        border: "1px dashed var(--gray-200)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        borderRadius: "2px",
                      }}>
                        <span style={{
                          fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 800,
                          color: p.accent, letterSpacing: "0.04em",
                        }}>{p.abbr}</span>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: "center" as const }}>
                    <span style={{
                      fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
                      color: p.accent, display: "block", letterSpacing: "0.08em",
                    }}>{p.abbr}</span>
                    <span style={{
                      fontFamily: "Inter, sans-serif", fontSize: "10px",
                      color: "var(--gray-400)", display: "block", marginTop: "2px",
                    }}>{p.country.split(" ")[1] || p.country}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "32px", maxWidth: "680px" }}>
            IUP students complete at least one semester abroad at one of ITB's four official partner universities. Exchange is typically conducted in <strong>Semester 7 or 8</strong>. Click each partner to see sample courses, cultural notes, and cost of living.
          </p>

          <div style={{ display: "flex", flexDirection: "column" as const, gap: "8px" }}>
            {PARTNERS.map((p) => <PartnerCard key={p.abbr} partner={p} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          4. CAREER
      ════════════════════════════════ */}
      <section id="iup-career" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">Career & Future Pathways</p>
          <h2 className="gd-section-title">Where IUP Graduates Go</h2>
          <div className="gd-section-divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "24px" }}>
                IUP graduates are internationally competitive engineers ready to work across diverse sectors in Indonesia and globally. The combination of rigorous technical training and at least one semester abroad prepares them for leadership roles in geospatial technology.
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
                {CAREER_SECTORS.map((s, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "12px", alignItems: "center",
                    background: "var(--off-white)", border: "1px solid var(--gray-200)",
                    borderLeft: "3px solid var(--orange)", padding: "12px 16px",
                  }}>
                    <div style={{ flexShrink: 0, width: "6px", height: "6px", borderRadius: "50%", background: "var(--orange)" }} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--navy)" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px" }}>
              {/* IBMP highlight */}
              <div style={{
                background: "var(--navy)", padding: "32px",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "40px 40px", pointerEvents: "none",
                }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "10px" }}>
                    Fast-Track Option
                  </p>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "18px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "10px" }}>
                    Integrated Bachelor-Master Program (IBMP)
                  </h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)" }}>
                    Qualified IUP students can fast-track into ITB's master's program within an accelerated timeframe, combining strong undergraduate grades with research readiness.
                  </p>
                </div>
              </div>

              {/* Graduate abroad */}
              <div style={{
                background: "var(--off-white)", border: "1px solid var(--gray-200)",
                borderLeft: "4px solid var(--blue)", padding: "20px",
              }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--blue)", marginBottom: "8px" }}>
                  Graduate Study Abroad
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.75, color: "var(--gray-600)" }}>
                  Many IUP graduates continue to master's programs at partner universities, leveraging the relationships built during exchange semesters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          5. TUITION
      ════════════════════════════════ */}
{/* ════════════════════════════════
          5. TUITION
      ════════════════════════════════ */}
      <section id="iup-tuition" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">Tuition & Costs</p>
          <h2 className="gd-section-title">Tuition & Institutional Development Contribution</h2>
          <div className="gd-section-divider" />

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "28px", maxWidth: "680px" }}>
            The following tuition fees apply to the IUP Geodesy and Geomatics Engineering program at ITB.
            Partner universities charge <strong>€0 additional tuition</strong> during the exchange semester.
            Students are responsible for their own living costs abroad.
          </p>

          <div style={{ overflow: "auto", marginBottom: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" as const, minWidth: "480px" }}>
              <thead>
                <tr style={{ background: "var(--navy)" }}>
                  {[
                    { label: "Study Program", w: "auto"  },
                    { label: "Concentration", w: "220px" },
                    { label: "Tuition (UKT)", w: "180px" },
                    { label: "IPI / IPI-2",   w: "180px" },
                  ].map((h) => (
                    <th key={h.label} style={{
                      fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
                      letterSpacing: "0.12em", textTransform: "uppercase" as const,
                      color: "rgba(255,255,255,0.7)", padding: "14px 20px",
                      textAlign: "left" as const,
                      borderBottom: "2px solid var(--orange)",
                      width: h.w,
                    }}>{h.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: "var(--white)" }}>
                  <td style={{
                    fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700,
                    color: "var(--navy)", padding: "18px 20px",
                    borderBottom: "1px solid var(--gray-200)",
                  }}>
                    Geodesy and Geomatics Engineering
                  </td>
                  <td style={{
                    fontFamily: "Inter, sans-serif", fontSize: "13px", color: "var(--gray-600)",
                    padding: "18px 20px", lineHeight: 1.6,
                    borderBottom: "1px solid var(--gray-200)",
                  }}>
                    Geoinformatics
                  </td>
                  <td style={{
                    fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700,
                    color: "var(--navy)", padding: "18px 20px",
                    borderBottom: "1px solid var(--gray-200)",
                  }}>
                    Rp30.000.000,-
                  </td>
                  <td style={{
                    fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700,
                    color: "var(--navy)", padding: "18px 20px",
                    borderBottom: "1px solid var(--gray-200)",
                  }}>
                    Rp50.000.000,-
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{
            fontFamily: "Inter, sans-serif", fontSize: "12px",
            color: "var(--gray-400)", fontStyle: "italic" as const, marginTop: "8px",
          }}>
            * UKT (Uang Kuliah Tunggal) is the semester tuition fee. IPI (Iuran Pengembangan Institusi)
            is a one-time institutional development contribution paid upon enrollment.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════
          6. ADMISSION TIMELINE
      ════════════════════════════════ */}
      <section id="iup-timeline" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">Selection Schedule</p>
          <h2 className="gd-section-title">Admission Timeline</h2>
          <div className="gd-section-divider" />
          <AdmissionTimeline />
        </div>
      </section>

      {/* ════════════════════════════════
          7. CURRICULUM
      ════════════════════════════════ */}
      <section id="iup-curriculum" className="gd-page-section">
        <div className="gd-container">
          <p className="gd-section-kicker">Curriculum Structure</p>
          <h2 className="gd-section-title">Course by Semester</h2>
          <div className="gd-section-divider" />

          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--gray-600)", marginBottom: "8px", maxWidth: "680px" }}>
            The curriculum consists of <strong>8 semesters (144 credits)</strong>. Semester 1 is the Common First Year (TPB). Semesters 2–8 cover core and specialization courses, culminating in a Capstone Project.
          </p>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px",
            background: "var(--gray-200)", border: "1px solid var(--gray-200)",
            marginBottom: "32px",
          }}>
            {[
              { label: "Common First Year",   value: "18 credits" },
              { label: "Compulsory Courses",   value: "34 credits" },
              { label: "Core Courses",         value: "83 credits" },
              { label: "Elective Courses",     value: "27 credits" },
            ].map((item) => (
              <div key={item.label} style={{ background: "var(--white)", padding: "16px", textAlign: "center" as const }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 700, color: "var(--orange)", display: "block", marginBottom: "4px" }}>{item.value}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "var(--gray-400)", letterSpacing: "0.06em", textTransform: "uppercase" as const }}>{item.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column" as const }}>
            {SEMESTERS.map((sem) => <SemesterRow key={sem.sem} semester={sem} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          8. ADMISSION
      ════════════════════════════════ */}
      <section id="iup-admission" className="gd-page-section-alt">
        <div className="gd-container">
          <p className="gd-section-kicker">Admissions</p>
          <h2 className="gd-section-title">Admission Requirements</h2>
          <div className="gd-section-divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>
            {/* Requirements list */}
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.85, color: "var(--gray-600)", marginBottom: "24px" }}>
                The IUP is open to both Indonesian nationals and international students. Selection is managed by ITB's International Office in collaboration with the Department.
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "2px" }}>
                {ADMISSION_REQS.map((r, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "0", background: "var(--white)",
                    border: "1px solid var(--gray-200)", overflow: "hidden",
                  }}>
                    <div style={{
                      flexShrink: 0, background: "var(--navy)", color: "var(--white)",
                      fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase" as const,
                      padding: "14px 16px", display: "flex", alignItems: "center",
                      minWidth: "120px", justifyContent: "center", textAlign: "center" as const,
                      lineHeight: 1.4,
                    }}>
                      {r.label}
                    </div>
                    <div style={{ padding: "14px 18px", display: "flex", alignItems: "center" }}>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "var(--navy)", fontWeight: 500, lineHeight: 1.5 }}>
                        {r.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA box */}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "14px" }}>
              <div style={{
                background: "var(--navy)", padding: "40px",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "40px 40px", pointerEvents: "none",
                }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--orange)", marginBottom: "12px" }}>
                    Apply Now
                  </p>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "20px", fontWeight: 700, color: "var(--white)", lineHeight: 1.3, marginBottom: "12px" }}>
                    IUP Geodesy & Geomatics — ITB
                  </h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", marginBottom: "24px" }}>
                    Find complete information about admission schedules, required documents, tuition fees, and registration at the official ITB Admission and FITB websites.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px" }}>
                    <a
                      href="https://admission.itb.ac.id/en/program/undergraduate-program/international-undergraduate-program"
                      target="_blank" rel="noreferrer"
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        background: "var(--orange)", color: "#fff",
                        fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700,
                        letterSpacing: "0.08em", textTransform: "uppercase" as const,
                        padding: "14px 20px", textDecoration: "none", transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--orange-dark)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--orange)")}
                    >
                      IUP Info — ITB Admission
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px", flexShrink: 0 }}>
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a
                      href="https://fitb.itb.ac.id/iup-geodesi-dan-geomatika/"
                      target="_blank" rel="noreferrer"
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        background: "transparent", color: "rgba(255,255,255,0.85)",
                        fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700,
                        letterSpacing: "0.08em", textTransform: "uppercase" as const,
                        padding: "14px 20px", border: "1px solid rgba(255,255,255,0.25)",
                        textDecoration: "none", transition: "border-color 0.2s, color 0.2s",
                      }}
                      onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(255,255,255,0.7)"; el.style.color = "#fff"; }}
                      onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(255,255,255,0.25)"; el.style.color = "rgba(255,255,255,0.85)"; }}
                    >
                      IUP — FITB Website
                      <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px", flexShrink: 0 }}>
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Handbook & Flyer */}
              <div style={{
                background: "var(--white)", border: "1px solid var(--gray-200)",
                borderLeft: "4px solid var(--blue)", padding: "20px",
              }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--blue)", marginBottom: "10px" }}>
                  Downloads
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" as const }}>
                  <a
                    href="https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/Geodesy-Handbook.pdf"
                    target="_blank" rel="noreferrer"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase" as const,
                      color: "var(--navy)", background: "var(--off-white)",
                      border: "1px solid var(--gray-200)", padding: "8px 14px",
                      textDecoration: "none", transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--orange-pale)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--off-white)")}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px" }}>
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Handbook PDF
                  </a>
                  <a
                    href="https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/flyer-iup-2025.pdf"
                    target="_blank" rel="noreferrer"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase" as const,
                      color: "var(--navy)", background: "var(--off-white)",
                      border: "1px solid var(--gray-200)", padding: "8px 14px",
                      textDecoration: "none", transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--orange-pale)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--off-white)")}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "14px", height: "14px" }}>
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Flyer PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Back button ── */}
      <div className="gd-page-section" style={{ paddingTop: "24px", paddingBottom: "48px" }}>
        <div className="gd-container">
          <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
            ← Back to Academics
          </button>
        </div>
      </div>
    </div>
  );
}