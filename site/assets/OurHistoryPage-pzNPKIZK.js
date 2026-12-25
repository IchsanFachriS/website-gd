import{u as a,j as i,B as n,P as p}from"./index-qIfocpCQ.js";import"./react-jVyfcstf.js";const d=6;function m({onNavigate:o}){const{t:e}=a(),s=Array.from({length:d},(t,r)=>({year:e(`profile.ourHistory.timeline.${r}.year`),event:e(`profile.ourHistory.timeline.${r}.event`)})),l=[{value:"1950",label:e("profile.ourHistory.stats.founded")},{value:"75+",label:e("profile.ourHistory.stats.years")},{value:"3,000+",label:e("profile.ourHistory.stats.alumni")},{value:"4",label:e("profile.ourHistory.stats.groups")}];return i.jsxs("div",{children:[i.jsx("style",{dangerouslySetInnerHTML:{__html:`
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
          margin-top: 32px;
        }
        @media (max-width: 900px) {
          .history-layout { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 480px) {
          .history-stats-grid { gap: 14px; }
        }
        .history-timeline { position: relative; }
        .history-timeline-item { background: var(--off-white); padding: 8px 24px; margin-bottom: 8px; }
      `}}),i.jsx(n,{items:[{label:e("nav.profile"),page:"profile"},{label:e("profile.ourHistory.title"),page:""}],onNavigate:o}),i.jsx(p,{kicker:e("profile.ourHistory.kicker"),title:e("profile.ourHistory.title"),subtitle:e("profile.ourHistory.subtitle")}),i.jsx("section",{className:"gd-page-section",children:i.jsx("div",{className:"gd-container",children:i.jsxs("div",{className:"history-layout",children:[i.jsxs("div",{children:[i.jsx("p",{className:"gd-section-kicker",children:e("profile.ourHistory.about.kicker")}),i.jsx("h2",{className:"gd-section-title",children:e("profile.ourHistory.about.title")}),i.jsx("div",{className:"gd-section-divider"}),i.jsx("p",{style:{fontSize:"16px",lineHeight:1.75,color:"var(--gray-600)",marginBottom:"16px"},children:e("profile.ourHistory.about.body1")}),i.jsx("p",{style:{fontSize:"16px",lineHeight:1.75,color:"var(--gray-600)",marginBottom:"32px"},children:e("profile.ourHistory.about.body2")}),i.jsx("div",{className:"history-stats-grid",children:l.map(t=>i.jsxs("div",{children:[i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(21px, 3.52vw, 30px)",fontWeight:700,color:"var(--blue)",display:"block",lineHeight:1},children:t.value}),i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"14px",color:"var(--gray-600)",marginTop:"4px",display:"block"},children:t.label})]},t.label))})]}),i.jsx("div",{className:"history-timeline",children:s.map((t,r)=>i.jsx("div",{className:"history-timeline-item",children:i.jsxs("div",{style:{paddingTop:"14px",paddingBottom:"14px"},children:[i.jsx("span",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(14px, 2.64vw, 16px)",fontWeight:700,color:"var(--orange)",display:"block",marginBottom:"4px"},children:t.year}),i.jsx("p",{style:{fontSize:"15px",lineHeight:1.65,color:"var(--gray-600)"},children:t.event})]})},r))})]})})})]})}export{m as OurHistoryPage};
