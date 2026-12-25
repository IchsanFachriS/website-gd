import{u as n,j as e,B as d,P as p}from"./index-YqtOGv9B.js";import"./react-jVyfcstf.js";const c=6;function y({onNavigate:t}){const{t:i,lang:a}=n(),l=Array.from({length:c},(s,r)=>({year:i(`profile.ourHistory.timeline.${r}.year`),event:i(`profile.ourHistory.timeline.${r}.event`)})),o=[{value:"1950",label:i("profile.ourHistory.stats.founded")},{value:"75+",label:i("profile.ourHistory.stats.years")},{value:a==="id"?"3.000+":"3,000+",label:i("profile.ourHistory.stats.alumni")},{value:"4",label:i("profile.ourHistory.stats.groups")}];return e.jsxs("div",{children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:`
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
        .history-timeline-item { background: var(--off-white); border-radius: 14px; padding: 20px 28px; }
        .history-timeline { display: grid; gap: 12px; }
      `}}),e.jsx(d,{items:[{label:i("nav.profile"),page:"profile"},{label:i("profile.ourHistory.title"),page:""}],onNavigate:t}),e.jsx(p,{kicker:i("profile.ourHistory.kicker"),title:i("profile.ourHistory.title"),subtitle:i("profile.ourHistory.subtitle")}),e.jsx("section",{className:"gd-page-section",children:e.jsx("div",{className:"gd-container",children:e.jsxs("div",{className:"history-layout",children:[e.jsxs("div",{children:[e.jsx("p",{className:"gd-section-kicker",children:i("profile.ourHistory.about.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("profile.ourHistory.about.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx("p",{className:"page-text",children:i("profile.ourHistory.about.body1")}),e.jsx("p",{className:"page-text",children:i("profile.ourHistory.about.body2")}),e.jsx("div",{className:"history-stats-grid",children:o.map(s=>e.jsxs("div",{children:[e.jsx("span",{className:"history-stat-value",children:s.value}),e.jsx("span",{className:"history-stat-label",children:s.label})]},s.label))})]}),e.jsx("div",{className:"history-timeline",children:l.map((s,r)=>e.jsxs("div",{className:"history-timeline-item",children:[e.jsx("span",{className:"history-year",children:s.year}),e.jsx("p",{className:"history-event",children:s.event})]},r))})]})})})]})}export{y as OurHistoryPage};
