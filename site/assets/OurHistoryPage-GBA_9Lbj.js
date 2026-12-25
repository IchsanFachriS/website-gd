import{u as l,j as i,B as n,P as p}from"./index-BYlLdQtU.js";import"./react-wGySg1uH.js";const d=6;function y({onNavigate:o}){const{t:e}=l(),s=Array.from({length:d},(t,r)=>({year:e(`profile.ourHistory.timeline.${r}.year`),event:e(`profile.ourHistory.timeline.${r}.event`)})),a=[{value:"1950",label:e("profile.ourHistory.stats.founded")},{value:"75+",label:e("profile.ourHistory.stats.years")},{value:"3,000+",label:e("profile.ourHistory.stats.alumni")},{value:"4",label:e("profile.ourHistory.stats.groups")}];return i.jsxs("div",{children:[i.jsx("style",{children:`
        .history-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        .history-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding-top: 28px;
          border-top: 1px solid var(--gray-200);
          margin-top: 32px;
        }
        @media (max-width: 900px) {
          .history-layout { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 480px) {
          .history-stats-grid { gap: 14px; }
        }
        .history-timeline { position: relative; }
        .history-timeline-line {
          position: absolute;
          left: 15px; top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, var(--orange), var(--gray-200));
        }
        .history-timeline-item { position: relative; padding-left: 48px; }
        @media (max-width: 640px) {
          .history-timeline-item { padding-left: 40px; }
          .history-timeline-line { left: 12px; }
        }
        .history-timeline-dot {
          position: absolute;
          left: -33px; top: 20px;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--orange);
          border: 2px solid var(--orange);
        }
        @media (max-width: 640px) {
          .history-timeline-dot { left: -28px; }
        }
      `}),i.jsx(n,{items:[{label:e("nav.profile"),page:"profile"},{label:e("profile.ourHistory.title"),page:""}],onNavigate:o}),i.jsx(p,{kicker:e("profile.ourHistory.kicker"),title:e("profile.ourHistory.title"),subtitle:e("profile.ourHistory.subtitle")}),i.jsx("section",{className:"gd-page-section",children:i.jsx("div",{className:"gd-container",children:i.jsxs("div",{className:"history-layout",children:[i.jsxs("div",{children:[i.jsx("p",{className:"gd-section-kicker",children:e("profile.ourHistory.about.kicker")}),i.jsx("h2",{className:"gd-section-title",children:e("profile.ourHistory.about.title")}),i.jsx("div",{className:"gd-section-divider"}),i.jsx("p",{style:{fontSize:"15px",lineHeight:1.75,color:"var(--gray-600)",marginBottom:"16px"},children:e("profile.ourHistory.about.body1")}),i.jsx("p",{style:{fontSize:"15px",lineHeight:1.75,color:"var(--gray-600)",marginBottom:"32px"},children:e("profile.ourHistory.about.body2")}),i.jsx("div",{className:"history-stats-grid",children:a.map(t=>i.jsxs("div",{children:[i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(24px, 4vw, 34px)",fontWeight:700,color:"var(--blue)",display:"block",lineHeight:1},children:t.value}),i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"12px",letterSpacing:"0.08em",textTransform:"uppercase",color:"var(--gray-400)",marginTop:"4px",display:"block"},children:t.label})]},t.label))})]}),i.jsxs("div",{className:"history-timeline",children:[i.jsx("div",{className:"history-timeline-line"}),s.map((t,r)=>i.jsxs("div",{className:"history-timeline-item",children:[i.jsx("div",{className:"history-timeline-dot"}),i.jsxs("div",{style:{paddingTop:"14px",paddingBottom:"14px",borderBottom:"1px solid var(--gray-200)"},children:[i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(16px, 3vw, 18px)",fontWeight:700,color:"var(--orange)",display:"block",marginBottom:"4px"},children:t.year}),i.jsx("p",{style:{fontSize:"14px",lineHeight:1.65,color:"var(--gray-600)"},children:t.event})]})]},r))]})]})})})]})}export{y as OurHistoryPage};
