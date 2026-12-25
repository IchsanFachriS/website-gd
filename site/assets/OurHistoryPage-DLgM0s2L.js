import{u as d,j as i,B as p,P as n}from"./index-DmnScxGa.js";import"./react-jVyfcstf.js";function u({onNavigate:t}){const{t:s,tr:r}=d(),a=r("profile.ourHistory.timeline",[]),l=["founded","years","alumni","groups"].map(e=>({value:s(`profile.ourHistory.statValues.${e}`),label:s(`profile.ourHistory.stats.${e}`)}));return i.jsxs("div",{children:[i.jsx("style",{dangerouslySetInnerHTML:{__html:`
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
      `}}),i.jsx(p,{items:[{label:s("nav.profile"),page:"profile"},{label:s("profile.ourHistory.title"),page:""}],onNavigate:t}),i.jsx(n,{kicker:s("profile.ourHistory.kicker"),title:s("profile.ourHistory.title"),subtitle:s("profile.ourHistory.subtitle")}),i.jsx("section",{className:"gd-page-section",children:i.jsx("div",{className:"gd-container",children:i.jsxs("div",{className:"history-layout",children:[i.jsxs("div",{children:[i.jsx("p",{className:"gd-section-kicker",children:s("profile.ourHistory.about.kicker")}),i.jsx("h2",{className:"gd-section-title",children:s("profile.ourHistory.about.title")}),i.jsx("div",{className:"gd-section-divider"}),i.jsx("p",{className:"page-text",children:s("profile.ourHistory.about.body1")}),i.jsx("p",{className:"page-text",children:s("profile.ourHistory.about.body2")}),i.jsx("div",{className:"history-stats-grid",children:l.map(e=>i.jsxs("div",{children:[i.jsx("span",{className:"history-stat-value",children:e.value}),i.jsx("span",{className:"history-stat-label",children:e.label})]},e.label))})]}),i.jsx("div",{className:"history-timeline",children:a.map((e,o)=>i.jsxs("div",{className:"history-timeline-item",children:[i.jsx("span",{className:"history-year",children:e.year}),i.jsx("p",{className:"history-event",children:e.event})]},o))})]})})})]})}export{u as OurHistoryPage};
