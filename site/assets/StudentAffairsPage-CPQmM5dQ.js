import{u as n,j as s,B as d,P as l}from"./index-YqtOGv9B.js";import"./react-jVyfcstf.js";const h=5,m=6;function o({onNavigate:t}){const{t:e}=n(),r=Array.from({length:h},(i,a)=>e(`studentAffairs.scholarships.items.${a}`)),c=Array.from({length:m},(i,a)=>e(`studentAffairs.career.employers.${a}`));return s.jsxs("div",{children:[s.jsx("style",{dangerouslySetInnerHTML:{__html:`
        .sa-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
        }
        @media (max-width: 900px) {
          .sa-grid { grid-template-columns: 1fr; gap: 36px; }
        }
        @media (max-width: 480px) {
          .sa-grid { gap: 28px; }
        }
      `}}),s.jsx(d,{items:[{label:e("nav.studentAffairs"),page:"student-affairs"}],onNavigate:t}),s.jsx(l,{kicker:e("studentAffairs.kicker"),title:e("studentAffairs.title"),subtitle:e("studentAffairs.subtitle")}),s.jsx("section",{className:"gd-page-section-alt",children:s.jsx("div",{className:"gd-container",children:s.jsxs("div",{className:"sa-grid",children:[s.jsxs("div",{children:[s.jsx("p",{className:"gd-section-kicker",children:e("studentAffairs.scholarships.kicker")}),s.jsx("h2",{className:"gd-section-title",children:e("studentAffairs.scholarships.title")}),s.jsx("div",{className:"gd-section-divider"}),s.jsx("p",{className:"page-text",children:e("studentAffairs.scholarships.body")}),s.jsx("ul",{className:"sa-list",children:r.map(i=>s.jsx("li",{children:i},i))})]}),s.jsxs("div",{children:[s.jsx("p",{className:"gd-section-kicker",children:e("studentAffairs.career.kicker")}),s.jsx("h2",{className:"gd-section-title",children:e("studentAffairs.career.title")}),s.jsx("div",{className:"gd-section-divider"}),s.jsx("p",{className:"page-text",children:e("studentAffairs.career.body")}),s.jsx("ul",{className:"sa-list",children:c.map(i=>s.jsx("li",{children:i},i))})]})]})})}),s.jsx("section",{className:"gd-page-section",children:s.jsx("div",{className:"gd-container",children:s.jsxs("div",{className:"sa-banner",children:[s.jsxs("div",{children:[s.jsx("p",{className:"sa-banner-kicker",children:e("studentAffairs.achievements.kicker")}),s.jsx("h2",{children:e("studentAffairs.achievements.title")})]}),s.jsx("button",{onClick:()=>t("student-achievements"),className:"gd-btn gd-btn--primary",children:e("studentAffairs.achievements.title")})]})})})]})}export{o as StudentAffairsPage};
