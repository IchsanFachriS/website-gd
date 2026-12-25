import{u as g,j as e,B as j,P as w,i as v}from"./index-gRbl1xfF.js";import{r as m}from"./react-wGySg1uH.js";const k=[{abbr:"TUM",logo:"img/partner/tum-germany.svg",accent:"var(--navy)"},{abbr:"TUHH",logo:"img/partner/tuhh-germany.png",accent:"var(--blue)"},{abbr:"HCU",logo:"img/partner/hcu-germany.svg",accent:"#0e7490"},{abbr:"UTM",logo:"img/partner/utm-malaysia.png",accent:"#4a7c59"}],S=[{color:"var(--orange)",icon:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",style:{width:"20px",height:"20px"},children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{strokeLinecap:"round",d:"M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"})]})},{color:"var(--blue)",icon:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",style:{width:"20px",height:"20px"},children:e.jsx("path",{strokeLinecap:"round",d:"M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"})})},{color:"#4a7c59",icon:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",style:{width:"20px",height:"20px"},children:e.jsx("path",{strokeLinecap:"round",d:"M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"})})},{color:"var(--orange)",icon:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",style:{width:"20px",height:"20px"},children:e.jsx("path",{strokeLinecap:"round",d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})})}];function C({semester:a}){const{t:i}=g(),[n,l]=m.useState(a.sem===1),r=a.sem<=1;return e.jsxs("div",{style:{overflow:"hidden",boxShadow:"var(--shadow-sm)",marginBottom:"10px",background:"var(--white)"},children:[e.jsxs("button",{onClick:()=>l(!n),style:{display:"flex",width:"100%",alignItems:"center",padding:"14px 16px",background:n?"var(--off-white)":"var(--white)",cursor:"pointer",gap:"12px",border:"none",transition:"background 0.2s"},children:[e.jsx("div",{style:{borderRadius:"50%",flexShrink:0,width:"32px",height:"32px",background:r?"var(--navy)":"var(--orange)",color:"var(--white)",fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"},children:a.sem}),e.jsxs("div",{style:{flex:1,textAlign:"left",display:"flex",alignItems:"center",gap:"8px",minWidth:0},children:[e.jsxs("span",{style:{fontFamily:"var(--font-body)",fontSize:"15px",fontWeight:700,color:"var(--navy)",whiteSpace:"nowrap"},children:[i("academics.tableLabels.semester")," ",a.sem]}),r&&e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,background:"var(--navy)",color:"var(--white)",padding:"2px 6px",flexShrink:0},children:i("academics.tableLabels.tpb")})]}),e.jsxs("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:r?"var(--navy)":"var(--orange)",marginRight:"8px",flexShrink:0},children:[a.courses.length," ",i("academics.iup.curriculum.coursesLabel")]}),e.jsx("svg",{viewBox:"0 0 12 8",fill:"none",style:{width:"11px",height:"8px",color:"var(--gray-600)",transform:n?"rotate(180deg)":"none",transition:"transform 0.2s",flexShrink:0},children:e.jsx("path",{d:"M1 1l5 5 5-5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})]}),n&&e.jsx("div",{style:{},children:a.courses.map((s,d)=>e.jsx("div",{style:{display:"flex",alignItems:"center",padding:"10px 16px 10px 60px",background:d%2===0?"var(--white)":"var(--off-white)",gap:"10px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--navy)",fontWeight:500},children:s.name})},d))})]})}function z({partner:a}){const[i,n]=m.useState(!1);return e.jsx("div",{style:{width:"72px",height:"48px",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--white)",boxShadow:"var(--shadow-sm)",borderRadius:"2px",overflow:"hidden",flexShrink:0},children:i?e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:800,color:a.accent,letterSpacing:"0.04em",textAlign:"center",lineHeight:1.2,padding:"4px"},children:a.abbr}):e.jsx("img",{src:v(a.logo),alt:`${a.abbr} logo`,onError:()=>n(!0),style:{maxWidth:"60px",maxHeight:"38px",objectFit:"contain"}})})}function F({partner:a}){const{t:i}=g(),[n,l]=m.useState(!1);return e.jsxs("div",{style:{overflow:"hidden",boxShadow:"var(--shadow-sm)",background:"var(--white)"},children:[e.jsxs("button",{onClick:()=>l(!n),style:{display:"flex",width:"100%",alignItems:"flex-start",padding:"20px",background:"none",border:"none",cursor:"pointer",gap:"14px",textAlign:"left"},children:[e.jsx(z,{partner:a}),e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsxs("div",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:a.accent,marginBottom:"3px"},children:[a.country,", ",a.program]}),e.jsx("div",{style:{fontFamily:"var(--font-body)",fontSize:"16px",fontWeight:700,color:"var(--navy)",lineHeight:1.3,marginBottom:"6px"},children:a.name}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",lineHeight:1.65,color:"var(--gray-600)",margin:0},children:a.desc})]}),e.jsxs("div",{style:{flexShrink:0,display:"flex",flexDirection:"column",gap:"4px",alignItems:"flex-end",minWidth:"70px"},children:[e.jsxs("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--gray-600)",whiteSpace:"nowrap"},children:[i("academics.iup.partners.tuitionLabel")," ",e.jsx("span",{style:{color:a.accent},children:a.tuition})]}),e.jsx("svg",{viewBox:"0 0 12 8",fill:"none",style:{width:"11px",height:"8px",color:"var(--gray-600)",transform:n?"rotate(180deg)":"none",transition:"transform 0.2s",marginTop:"4px"},children:e.jsx("path",{d:"M1 1l5 5 5-5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})]})]}),n&&e.jsxs("div",{className:"partner-detail-grid",style:{padding:"20px",background:"var(--off-white)",display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"20px"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:a.accent,marginBottom:"12px"},children:i("academics.iup.partners.sampleCourses")}),a.sample.map((r,s)=>e.jsx("div",{style:{display:"flex",gap:"8px",alignItems:"flex-start",marginBottom:"8px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--navy)",lineHeight:1.5},children:r})},s))]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:a.accent,marginBottom:"12px"},children:i("academics.iup.partners.lifeKicker")}),a.social.map((r,s)=>e.jsx("div",{style:{display:"flex",gap:"8px",alignItems:"flex-start",marginBottom:"8px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",lineHeight:1.5},children:r})},s))]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:a.accent,marginBottom:"12px"},children:i("academics.iup.partners.costKicker")}),e.jsxs("div",{style:{overflow:"hidden",background:"var(--white)",boxShadow:"var(--shadow-sm)",padding:"12px 14px",marginBottom:"10px"},children:[e.jsxs("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--navy)",fontWeight:700,marginBottom:"4px"},children:[i("academics.iup.partners.estimated")," ",a.living]}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",lineHeight:1.5},children:a.cost})]}),e.jsxs("div",{style:{overflow:"hidden",background:"var(--white)",boxShadow:"var(--shadow-sm)",padding:"12px 14px"},children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--gray-600)",marginBottom:"4px"},children:i("academics.iup.partners.exchangeTiming")}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--navy)",fontWeight:600},children:i("academics.iup.partners.semester78")})]})]})]})]})}function N(){const{t:a,tr:i}=g(),n=i("academics.iup.timeline.steps",[]),l=i("academics.iup.timeline.schedule",[]);return e.jsxs("div",{className:"iup-timeline-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"56px",alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"24px"},children:a("academics.iup.timeline.selectionKicker")}),e.jsx("div",{style:{position:"relative"},children:n.map((r,s)=>e.jsxs("div",{style:{display:"flex",alignItems:"flex-start",position:"relative"},children:[e.jsx("div",{style:{flexShrink:0,width:"78px",fontFamily:"var(--font-body)",fontSize:"15px",fontWeight:700,color:"var(--blue)",letterSpacing:"0.06em",paddingTop:"14px",paddingBottom:"14px",lineHeight:1.2},children:r.step}),e.jsx("div",{style:{flex:1,paddingLeft:"14px",paddingTop:"12px",paddingBottom:"12px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"15px",color:"var(--navy)",fontWeight:500,lineHeight:1.5},children:r.label})})]},s))})]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"16px"},children:a("academics.iup.timeline.batchKicker")}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",background:"var(--navy)",padding:"6px 14px",marginBottom:"16px"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"rgba(255,255,255,0.8)"},children:a("academics.iup.timeline.batchLabel")}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:800,color:"var(--white)"},children:"3, 2026"})]}),e.jsxs("div",{style:{boxShadow:"var(--shadow-sm)",overflow:"hidden"},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",background:"var(--navy)",padding:"10px 14px"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"rgba(255,255,255,0.8)"},children:a("academics.iup.timeline.activityHeader")}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"rgba(255,255,255,0.8)",textAlign:"right"},children:a("academics.iup.timeline.dateHeader")})]}),l.map((r,s)=>{const d=s===l.length-1,h=s===l.length-2,c=d||h;return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",padding:"10px 14px",background:c?"rgba(253,83,8,0.04)":s%2===0?"var(--white)":"var(--off-white)",gap:"10px",alignItems:"center"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:c?"var(--navy)":"var(--gray-600)",fontWeight:c?600:400,lineHeight:1.4},children:r.activity}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:c?"var(--orange)":"var(--navy)",whiteSpace:"nowrap",textAlign:"right"},children:r.date})]},s)})]}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",fontStyle:"italic",marginTop:"10px",lineHeight:1.6},children:a("academics.iup.timeline.note")})]})]})}function B({p:a}){const[i,n]=m.useState(!1);return e.jsxs("div",{style:{background:"var(--white)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",padding:"18px 12px"},children:[e.jsx("div",{style:{width:"72px",height:"48px",display:"flex",alignItems:"center",justifyContent:"center"},children:i?e.jsx("div",{style:{width:"72px",height:"48px",background:"var(--off-white)",border:"1px dashed var(--gray-200)",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"2px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:800,color:a.accent,letterSpacing:"0.04em"},children:a.abbr})}):e.jsx("img",{src:v(a.logo),alt:`${a.abbr} logo`,onError:()=>n(!0),style:{maxWidth:"72px",maxHeight:"48px",objectFit:"contain"}})}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:a.accent,display:"block",letterSpacing:"0.08em"},children:a.abbr}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",display:"block",marginTop:"2px"},children:a.country})]})]})}function T({onNavigate:a}){const{t:i,tr:n}=g(),[l,r]=m.useState("overview"),s=[{id:"overview",label:i("academics.iup.subNav.overview")},{id:"timeline",label:i("academics.iup.subNav.timeline")},{id:"tuition",label:i("academics.iup.subNav.tuition")},{id:"admission",label:i("academics.iup.subNav.admission")},{id:"partners",label:i("academics.iup.subNav.partners")},{id:"learning",label:i("academics.iup.subNav.learning")},{id:"curriculum",label:i("academics.iup.subNav.curriculum")}],d=S.map((t,o)=>({...t,title:i(`academics.iup.overview.highlights.${o}.title`),desc:i(`academics.iup.overview.highlights.${o}.desc`)})),c=n("academics.iup.curriculum.semesters",[]).map(t=>({sem:t.sem,courses:t.courses.map(o=>({name:o}))})),f=n("academics.iup.partners.list",[]).map((t,o)=>({...t,...k[o]})),y=n("academics.iup.admission.reqs",[]),u=n("academics.iup.learning.fieldCourses",[]),b=t=>{r(t);const o=document.getElementById(`iup-${t}`);if(o){const x=o.getBoundingClientRect().top+window.scrollY-(window.innerWidth>1024?80:140);window.scrollTo({top:x,behavior:"smooth"})}};return e.jsxs("div",{style:{fontFamily:"var(--font-body)"},children:[e.jsx("style",{children:`
        /* Two-col → single col at 900px */
        .iup-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .iup-two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }

        /* Stat strip 4-col → 2-col */
        .iup-stat-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: var(--white);
          box-shadow: var(--shadow-sm);
          margin-bottom: 48px;
        }
        @media (max-width: 640px) {
          .iup-stat-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Partner logo strip 4-col → 2-col */
        .iup-partner-logo-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: var(--white);
          box-shadow: var(--shadow-sm);
          margin-bottom: 28px;
        }
        @media (max-width: 640px) {
          .iup-partner-logo-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Partner detail 3-col → 1-col */
        .partner-detail-grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr 1fr !important;
          gap: 20px !important;
        }
        @media (max-width: 768px) {
          .partner-detail-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
        }

        /* Admission timeline 2-col → single col */
        .iup-timeline-grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          gap: 56px !important;
          align-items: start;
        }
        @media (max-width: 900px) {
          .iup-timeline-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }

        /* Curriculum credit strip 4-col → 2-col */
        .iup-credit-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: var(--white);
          box-shadow: var(--shadow-sm);
          margin-bottom: 28px;
        }
        @media (max-width: 640px) {
          .iup-credit-strip { grid-template-columns: repeat(2, 1fr); }
        }

        /* Admission req rows */
        .iup-req-row {
          display: flex;
          gap: 0;
          background: var(--white);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        .iup-req-label {
          flex-shrink: 0;
          background: var(--navy);
          color: var(--white);
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 700;
          padding: 14px 14px;
          display: flex;
          align-items: center;
          min-width: 110px;
          justify-content: center;
          text-align: center;
          line-height: 1.4;
        }
        .iup-req-value {
          padding: 14px 16px;
          display: flex;
          align-items: center;
          font-family: var(--font-body);
          font-size: 15px;
          color: var(--navy);
          font-weight: 500;
          line-height: 1.5;
        }
        @media (max-width: 480px) {
          .iup-req-label { min-width: 88px; font-size: 14px; padding: 10px 10px; }
          .iup-req-value { font-size: 14px; padding: 12px 12px; }
        }

        /* Batch schedule: wrap date on tiny screens */
        .iup-schedule-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 10px 14px;
          gap: 10px;
          align-items: center;
        }
        @media (max-width: 420px) {
          .iup-schedule-row { grid-template-columns: 1fr; gap: 3px; }
          .iup-schedule-date { text-align: left !important; font-size: 14px !important; }
        }

        /* Sub-nav scroll */
        .iup-subnav-inner {
          display: flex;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .iup-subnav-inner::-webkit-scrollbar { display: none; }
        .iup-subnav-btn {
          flex-shrink: 0;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 600;
          padding: 16px 20px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .iup-subnav-btn { padding: 13px 12px; font-size: 14px; letter-spacing: 0.04em; }
        }
        @media (max-width: 480px) {
          .iup-subnav-btn { padding: 12px 10px; font-size: 14px; }
        }

        /* Tuition table overflow */
        .iup-tuition-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }

        /* Career grid */
        .iup-career-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: var(--white);
          box-shadow: var(--shadow-sm);
        }
        @media (max-width: 1024px) {
          .iup-career-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .iup-career-grid { grid-template-columns: 1fr; }
        }

        /* Download buttons wrap */
        .iup-downloads { display: flex; gap: 10px; flex-wrap: wrap; }

        /* CTA banner responsive */
        .iup-cta-banner { padding: 40px 48px; }
        @media (max-width: 768px) {
          .iup-cta-banner { padding: 24px 20px !important; }
          .iup-cta-banner-label { font-size: 14px !important; }
          .iup-cta-banner-title { font-size: 16px !important; }
          .iup-cta-banner-btn { font-size: 14px !important; padding: 13px 22px !important; }
        }
      `}),e.jsx(j,{items:[{label:i("academics.iup.kicker"),page:"academics"},{label:i("academics.iup.title"),page:""}],onNavigate:a}),e.jsx(w,{kicker:i("academics.iup.kicker"),title:i("academics.iup.title"),subtitle:i("academics.iup.subtitle")}),e.jsx("div",{style:{position:"sticky",top:"var(--sticky-top)",zIndex:50,background:"var(--blue)"},children:e.jsx("div",{className:"gd-container",children:e.jsx("div",{className:"iup-subnav-inner",children:s.map(t=>e.jsx("button",{className:"iup-subnav-btn",onClick:()=>b(t.id),style:{color:l===t.id?"var(--white)":"rgba(255,255,255,0.88)",borderBottom:l===t.id?"3px solid var(--orange)":"3px solid transparent"},children:t.label},t.id))})})}),e.jsx("section",{id:"iup-overview",className:"gd-page-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.overview.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.overview.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx("div",{className:"iup-stat-strip",children:n("academics.iup.overview.stats",[]).map(t=>e.jsxs("div",{style:{background:"var(--white)",padding:"22px 12px",textAlign:"center"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"clamp(14px, 2.2vw, 16px)",fontWeight:700,color:"var(--orange)",display:"block",marginBottom:"5px"},children:t.value}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:600,color:"var(--gray-600)"},children:t.label})]},t.label))}),e.jsxs("div",{className:"iup-cta-banner",style:{display:"flex",alignItems:"center",gap:"24px",background:"var(--navy)",marginBottom:"40px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:1,minWidth:"200px"},children:[e.jsx("p",{className:"iup-cta-banner-label",style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"6px"},children:i("academics.iup.overview.batchBanner.label")}),e.jsx("p",{className:"iup-cta-banner-title",style:{fontFamily:"var(--font-display)",fontSize:"18px",fontWeight:700,color:"var(--white)",lineHeight:1.3},children:i("academics.iup.overview.batchBanner.title")})]}),e.jsxs("button",{className:"iup-cta-banner-btn",onClick:()=>{window.open("https://admission.itb.ac.id/registration/international","_blank","noreferrer")},style:{borderRadius:"999px",display:"inline-flex",alignItems:"center",gap:"10px",background:"var(--orange)",color:"var(--white)",fontFamily:"var(--font-body)",fontSize:"16px",fontWeight:700,padding:"18px 36px",border:"none",cursor:"pointer",flexShrink:0,transition:"background 0.2s"},onMouseEnter:t=>t.currentTarget.style.background="#e04500",onMouseLeave:t=>t.currentTarget.style.background="var(--orange)",children:[i("academics.iup.overview.batchBanner.btn"),e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",style:{width:"16px",height:"16px"},children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",clipRule:"evenodd"})})]})]}),e.jsxs("div",{className:"iup-two-col",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"16px",lineHeight:1.85,color:"var(--gray-600)",marginBottom:"16px",fontFamily:"var(--font-body)"},children:i("academics.iup.overview.bodyPre")}),e.jsx("p",{style:{fontSize:"16px",lineHeight:1.85,color:"var(--gray-600)",marginBottom:"16px",fontFamily:"var(--font-body)"},children:i("academics.iup.overview.bodyPost")})]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:d.map(t=>e.jsxs("div",{style:{overflow:"hidden",display:"flex",gap:"14px",alignItems:"flex-start",background:"var(--off-white)",boxShadow:"var(--shadow-sm)",padding:"16px 18px"},children:[e.jsx("div",{style:{flexShrink:0,color:t.color,marginTop:"2px"},children:t.icon}),e.jsxs("div",{children:[e.jsx("strong",{style:{fontFamily:"var(--font-body)",fontSize:"15px",fontWeight:700,color:"var(--navy)",display:"block",marginBottom:"4px"},children:t.title}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",lineHeight:1.65,color:"var(--gray-600)",margin:0},children:t.desc})]})]},t.title))})]})]})}),e.jsx("section",{id:"iup-timeline",className:"gd-page-section-alt",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.timeline.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.timeline.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx(N,{})]})}),e.jsx("section",{id:"iup-tuition",className:"gd-page-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.tuition.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.tuition.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx("div",{className:"iup-tuition-scroll",style:{marginBottom:"12px"},children:e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",minWidth:"460px"},children:[e.jsx("thead",{children:e.jsx("tr",{style:{background:"var(--navy)"},children:n("academics.iup.tuition.headers",[]).map(t=>e.jsx("th",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"rgba(255,255,255,0.7)",padding:"14px 16px",textAlign:"left",borderBottom:"2px solid var(--orange)"},children:t},t))})}),e.jsx("tbody",{children:n("academics.iup.tuition.rows",[]).map((t,o)=>e.jsx("tr",{style:{background:"var(--white)"},children:t.map((x,p)=>e.jsx("td",{style:{fontFamily:"var(--font-body)",fontSize:p<2?"14px":"15px",fontWeight:p===1?400:700,color:p===1?"var(--gray-600)":"var(--navy)",padding:"18px 16px"},children:x},p))},o))})]})}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",fontStyle:"italic",marginTop:"8px"},children:i("academics.iup.tuition.note")})]})}),e.jsx("section",{id:"iup-admission",className:"gd-page-section-alt",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.admission.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.admission.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsxs("div",{className:"iup-two-col",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"16px",lineHeight:1.85,color:"var(--gray-600)",marginBottom:"24px"},children:i("academics.iup.admission.body")}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:y.map((t,o)=>e.jsxs("div",{className:"iup-req-row",children:[e.jsx("div",{className:"iup-req-label",children:t.label}),e.jsx("div",{className:"iup-req-value",children:t.value})]},o))})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"14px"},children:[e.jsxs("div",{style:{background:"var(--navy)",padding:"32px",position:"relative",overflow:"hidden"},children:[e.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:`url("data:Image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='400'%3E%3Cg stroke='rgba(255%2C255%2C255%2C0.065)' stroke-width='1' fill='none'%3E%3Cpath d='M-20%2C320 Q80%2C275 180%2C295 Q280%2C315 380%2C270 Q480%2C225 580%2C250 Q650%2C265 720%2C240'/%3E%3Cpath d='M-20%2C290 Q80%2C242 180%2C264 Q280%2C286 380%2C238 Q480%2C190 580%2C216 Q650%2C233 720%2C206'/%3E%3Cpath d='M-20%2C260 Q80%2C209 180%2C233 Q280%2C257 380%2C206 Q480%2C155 580%2C182 Q650%2C200 720%2C172'/%3E%3Cpath d='M-20%2C230 Q80%2C176 180%2C202 Q280%2C228 380%2C174 Q480%2C120 580%2C148 Q650%2C168 720%2C138'/%3E%3Cpath d='M-20%2C200 Q80%2C143 180%2C171 Q280%2C199 380%2C142 Q480%2C85 580%2C114 Q650%2C136 720%2C104'/%3E%3Cpath d='M-20%2C170 Q80%2C110 180%2C140 Q280%2C170 380%2C110 Q480%2C50 580%2C80 Q650%2C104 720%2C70'/%3E%3C/g%3E%3C/svg%3E")`,backgroundSize:"700px 400px",pointerEvents:"none"}}),e.jsxs("div",{style:{position:"relative",zIndex:1},children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"12px"},children:i("academics.iup.admission.ctaKicker")}),e.jsx("h3",{style:{fontFamily:"var(--font-body)",fontSize:"16px",fontWeight:700,color:"var(--white)",lineHeight:1.3,marginBottom:"12px"},children:i("academics.iup.admission.ctaTitle")}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"15px",lineHeight:1.75,color:"rgba(255,255,255,0.8)",marginBottom:"22px"},children:i("academics.iup.admission.ctaBody")}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:e.jsxs("a",{href:"https://admission.itb.ac.id/registration/international",target:"_blank",rel:"noreferrer",style:{borderRadius:"999px",display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--orange)",color:"#fff",fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,padding:"16px 18px",textDecoration:"none"},children:[i("academics.iup.admission.ctaBtn"),e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",style:{width:"14px",height:"14px",flexShrink:0,marginLeft:"8px"},children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",clipRule:"evenodd"})})]})})]})]}),e.jsxs("div",{style:{overflow:"hidden",background:"var(--white)",boxShadow:"var(--shadow-sm)",padding:"18px"},children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--blue)",marginBottom:"10px"},children:i("academics.iup.admission.downloadsKicker")}),e.jsx("div",{className:"iup-downloads",children:[{href:"https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/Geodesy-Handbook.pdf",label:i("academics.iup.admission.downloads.0.label")},{href:"https://fitb.itb.ac.id/wp-content/uploads/sites/5/2026/02/flyer-iup-2025.pdf",label:i("academics.iup.admission.downloads.1.label")}].map(t=>e.jsxs("a",{href:t.href,target:"_blank",rel:"noreferrer",style:{borderRadius:"999px",display:"inline-flex",alignItems:"center",gap:"6px",fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--navy)",background:"var(--off-white)",boxShadow:"var(--shadow-sm)",padding:"8px 12px",textDecoration:"none"},children:[e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",style:{width:"14px",height:"14px"},children:e.jsx("path",{fillRule:"evenodd",d:"M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z",clipRule:"evenodd"})}),t.label]},t.label))})]})]})]})]})}),e.jsx("section",{id:"iup-partners",className:"gd-page-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.partners.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.partners.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx("div",{className:"iup-partner-logo-strip",children:f.map(t=>e.jsx(B,{p:t},t.abbr))}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"16px",lineHeight:1.8,color:"var(--gray-600)",marginBottom:"8px",maxWidth:"720px"},children:i("academics.iup.partners.body")}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:f.map(t=>e.jsx(F,{partner:t},t.abbr))})]})}),e.jsx("section",{id:"iup-learning",className:"gd-page-section-alt",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.learning.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.learning.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsxs("div",{className:"iup-two-col",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"16px",lineHeight:1.85,color:"var(--gray-600)",marginBottom:"24px"},children:i("academics.iup.learning.body")}),n("academics.iup.learning.methods",[]).map((t,o)=>e.jsxs("div",{style:{display:"flex",gap:"14px",alignItems:"flex-start",padding:"16px 0"},children:[e.jsx("div",{style:{borderRadius:"50%",flexShrink:0,width:"32px",height:"32px",background:"var(--orange)",color:"var(--white)",fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"},children:o+1}),e.jsxs("div",{children:[e.jsx("strong",{style:{fontFamily:"var(--font-body)",fontSize:"15px",fontWeight:700,color:"var(--navy)",display:"block",marginBottom:"4px"},children:t.title}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"15px",lineHeight:1.7,color:"var(--gray-600)"},children:t.desc})]})]},o))]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"14px"},children:i("academics.iup.learning.fieldCoursesKicker")}),u.map((t,o)=>e.jsxs("div",{style:{overflow:"hidden",background:"var(--off-white)",boxShadow:"var(--shadow-sm)",padding:"16px 18px",marginBottom:"8px"},children:[e.jsx("strong",{style:{fontFamily:"var(--font-body)",fontSize:"15px",fontWeight:700,color:"var(--navy)",display:"block",marginBottom:"10px"},children:t.title}),t.items.map((x,p)=>e.jsx("div",{style:{display:"flex",gap:"8px",alignItems:"flex-start",marginBottom:"6px"},children:e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",lineHeight:1.5},children:x})},p))]},o))]})]})]})}),e.jsx("section",{id:"iup-curriculum",className:"gd-page-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("p",{className:"gd-section-kicker",children:i("academics.iup.curriculum.kicker")}),e.jsx("h2",{className:"gd-section-title",children:i("academics.iup.curriculum.title")}),e.jsx("div",{className:"gd-section-divider"}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"16px",lineHeight:1.8,color:"var(--gray-600)",marginBottom:"12px",maxWidth:"720px"},children:i("academics.iup.curriculum.body")}),e.jsx("div",{className:"iup-credit-strip",children:n("academics.iup.curriculum.credits",[]).map(t=>e.jsxs("div",{style:{background:"var(--white)",padding:"14px 10px",textAlign:"center"},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"clamp(14px, 2.2vw, 14px)",fontWeight:700,color:"var(--orange)",display:"block",marginBottom:"4px"},children:t.value}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)"},children:t.label})]},t.label))}),e.jsx("p",{style:{fontFamily:"var(--font-body)",fontSize:"14px",color:"var(--gray-600)",fontStyle:"italic",marginBottom:"20px",maxWidth:"720px"},children:i("academics.iup.curriculum.note")}),e.jsx("div",{style:{display:"flex",flexDirection:"column"},children:c.map(t=>e.jsx(C,{semester:t},t.sem))})]})}),e.jsx("div",{className:"gd-page-section",style:{paddingTop:"24px",paddingBottom:"48px"},children:e.jsx("div",{className:"gd-container",children:e.jsxs("button",{className:"gd-btn gd-btn--outline",onClick:()=>a("academics"),children:["← ",i("academics.tableLabels.backToAcademics")]})})})]})}export{T as InternationalUndergraduatePage};
