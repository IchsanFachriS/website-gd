import{u as w,j as e,B as u}from"./index-BYlLdQtU.js";import{r as l}from"./react-wGySg1uH.js";function v(r=.12){const t=l.useRef(null),[p,g]=l.useState(!1);return l.useEffect(()=>{const o=t.current;if(!o)return;const s=new IntersectionObserver(([n])=>{n.isIntersecting&&(g(!0),s.disconnect())},{threshold:r});return s.observe(o),()=>s.disconnect()},[]),{ref:t,on:p}}function c({children:r,delay:t=0,dir:p="up",style:g={}}){const{ref:o,on:s}=v(),n=p==="left"?"translateX(-32px)":p==="right"?"translateX(32px)":"translateY(32px)";return e.jsx("div",{ref:o,style:{opacity:s?1:0,transform:s?"translate(0,0)":n,transition:`opacity 0.75s ease ${t}ms, transform 0.75s cubic-bezier(.16,1,.3,1) ${t}ms`,...g},children:r})}const b=["established","alumni","groups","accred"],j=["1950","3,000+","4","ASIIN"],m=[{num:"01",img:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90",accent:"#FD5308"},{num:"02",img:"https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1400&q=90",accent:"#1A52A0"}],q=[{img:"img/what-is/what-is-6.jpg"},{img:"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=85"},{img:"img/what-is/what-is-5.jpg"},{img:"img/what-is/what-is-3.jpg"},{img:"img/what-is/what-is-7.jpg"},{img:"img/banner/banner-5.jpg"}];function k({onNavigate:r}){const{t}=w(),[p,g]=l.useState(null),[o,s]=l.useState(null),[n,f]=l.useState(0),x=b.map((i,a)=>({value:j[a],label:t(`profile.whatIsGeodesy.stats.${i}`)})),h=[{...m[0],title:t("profile.whatIsGeodesy.disciplines.geodesy.title"),sub:t("profile.whatIsGeodesy.disciplines.geodesy.sub"),body:t("profile.whatIsGeodesy.disciplines.geodesy.body")},{...m[1],title:t("profile.whatIsGeodesy.disciplines.geomatics.title"),sub:t("profile.whatIsGeodesy.disciplines.geomatics.sub"),body:t("profile.whatIsGeodesy.disciplines.geomatics.body")}],y=Array.from({length:6},(i,a)=>({title:t(`profile.whatIsGeodesy.applications.items.${a}.title`),desc:t(`profile.whatIsGeodesy.applications.items.${a}.desc`)})),d=q.map((i,a)=>({...i,...y[a]}));return e.jsxs("main",{id:"main-content",style:{fontFamily:"'Georgia', 'Times New Roman', serif",background:"#fff"},children:[e.jsx(u,{items:[{label:t("nav.profile"),page:"profile"},{label:t("profile.whatIsGeodesy.breadcrumb"),page:""}],onNavigate:r}),e.jsx("style",{children:`
        .wiq-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc(100vh - 120px);
          position: relative;
        }
        .wiq-hero-text {
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: 72px 64px 64px;
          position: relative;
          overflow: hidden;
        }
        .wiq-hero-photo {
          position: relative;
          overflow: hidden;
        }
        .wiq-hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .wiq-stats {
          display: flex;
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 28px;
          margin-top: auto;
        }
        /* Tablet */
        @media (max-width: 1024px) {
          .wiq-hero {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .wiq-hero-text {
            padding: 56px 40px 48px;
          }
          .wiq-hero-photo {
            height: 400px;
            order: -1;
          }
        }
        /* Mobile */
        @media (max-width: 640px) {
          .wiq-hero-text {
            padding: 40px 24px 40px;
          }
          .wiq-hero-photo {
            height: 280px;
          }
          .wiq-stats {
            flex-wrap: wrap;
            gap: 16px;
          }
          .wiq-stat-item {
            flex: 1 1 40% !important;
          }
        }
      `}),e.jsxs("section",{className:"wiq-hero",children:[e.jsxs("div",{className:"wiq-hero-text",children:[[0,1,2,3,4].map(i=>e.jsx("div",{style:{position:"absolute",top:0,left:`${10+i*18}%`,width:"1px",height:"100%",background:"rgba(255,255,255,0.035)",pointerEvents:"none"}},i)),e.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--orange)",display:"flex",alignItems:"center",gap:"12px",marginBottom:"36px",opacity:0,animation:"wiq-fadein 0.7s ease 0.1s forwards"},children:[e.jsx("span",{style:{display:"block",width:"32px",height:"1px",background:"var(--orange)",flexShrink:0}}),"Profile"]}),e.jsxs("h1",{style:{fontFamily:"var(--font-display)",fontWeight:800,fontSize:"clamp(34px, 4.5vw, 62px)",lineHeight:1.06,color:"#fff",marginBottom:"28px",letterSpacing:"-0.02em",opacity:0,animation:"wiq-fadein 0.7s ease 0.25s forwards"},children:[t("profile.whatIsGeodesy.heroTitle"),e.jsx("br",{}),e.jsx("em",{style:{fontStyle:"italic",fontWeight:400,color:"rgba(255,255,255,0.7)"},children:t("profile.whatIsGeodesy.heroTitleItalic")})]}),e.jsx("p",{style:{fontSize:"clamp(14px, 1.5vw, 17px)",lineHeight:1.8,color:"rgba(255,255,255,0.58)",maxWidth:"420px",marginBottom:"48px",opacity:0,animation:"wiq-fadein 0.7s ease 0.4s forwards"},children:t("profile.whatIsGeodesy.heroSub")}),e.jsx("div",{className:"wiq-stats",style:{opacity:0,animation:"wiq-fadein 0.7s ease 0.55s forwards"},children:x.map((i,a)=>e.jsxs("div",{className:"wiq-stat-item",style:{flex:1,paddingRight:"16px",borderRight:a<x.length-1?"1px solid rgba(255,255,255,0.1)":"none",marginRight:a<x.length-1?"16px":"0"},children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(18px, 2vw, 24px)",fontWeight:700,color:"var(--orange)",lineHeight:1},children:i.value}),e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"10px",fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:"rgba(255,255,255,0.32)",marginTop:"5px"},children:i.label})]},i.label))})]}),e.jsxs("div",{className:"wiq-hero-photo",children:[e.jsx("img",{src:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90",alt:"Satellite view of Earth at night"}),e.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(17,27,54,0.25) 0%, transparent 30%)",pointerEvents:"none"}})]})]}),e.jsx("style",{children:`
        /* ─ Section wrapper ─ */
        .wiq-section-pad { padding: 88px 80px; }
        .wiq-inner       { max-width: 1200px; margin: 0 auto; }

        /* ─ Disciplines header ─ */
        .wiq-disc-header { padding: 72px 80px 48px; border-bottom: 1px solid #e8e8e8; }
        .wiq-disc-header-grid { display: grid; grid-template-columns: auto 1fr; gap: 48px; align-items: end; max-width: 1200px; }
        .wiq-disc-tabnav { display: flex; border-bottom: 1px solid #e8e8e8; padding: 0 80px; overflow-x: auto; }
        .wiq-disc-panel  { display: grid; grid-template-columns: 1fr 1fr; }
        .wiq-disc-img    { overflow: hidden; min-height: 480px; position: relative; }
        .wiq-disc-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .wiq-disc-text   { padding: 64px 72px; background: #fff; display: flex; flex-direction: column; justify-content: center; }

        /* ─ Tech grid ─ */
        .wiq-tech-header { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: end; margin-bottom: 56px; }
        .wiq-tech-grid   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.07); }

        /* ─ Applications ─ */
        .wiq-app-header  { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 48px; }
        .wiq-app-feat-text { position: absolute; top: 0; bottom: 0; left: 0; width: 50%; display: flex; flex-direction: column; justify-content: center; padding: 0 72px; }
        .wiq-app-grid    { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; background: #ddd; }

        /* ─ Quote section ─ */
        .wiq-quote-pad { padding: 88px 80px; }

        /* ─ CTA ─ */
        .wiq-cta-grid { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 80px; }

        /* ══ TABLET (≤ 1024px) ══ */
        @media (max-width: 1024px) {
          .wiq-section-pad  { padding: 64px 40px; }
          .wiq-disc-header  { padding: 56px 40px 40px; }
          .wiq-disc-header-grid { grid-template-columns: 1fr; gap: 24px; }
          .wiq-disc-tabnav  { padding: 0 40px; }
          .wiq-disc-panel   { grid-template-columns: 1fr; }
          .wiq-disc-img     { min-height: 340px; order: 0 !important; }
          .wiq-disc-text    { padding: 48px 40px; order: 1 !important; }
          .wiq-tech-header  { grid-template-columns: 1fr; gap: 20px; }
          .wiq-tech-grid    { grid-template-columns: repeat(2, 1fr); }
          .wiq-inner        { padding: 0 40px; }
          .wiq-app-header   { flex-direction: column; gap: 12px; align-items: flex-start; }
          .wiq-app-feat-text { width: 65%; padding: 0 40px; }
          .wiq-app-grid     { grid-template-columns: repeat(3, 1fr); }
          .wiq-quote-pad    { padding: 64px 40px; }
          .wiq-cta-grid     { grid-template-columns: 1fr; gap: 40px; }
        }

        /* ══ MOBILE (≤ 640px) ══ */
        @media (max-width: 640px) {
          .wiq-section-pad  { padding: 48px 20px; }
          .wiq-disc-header  { padding: 40px 20px 32px; }
          .wiq-disc-tabnav  { padding: 0 20px; }
          .wiq-disc-text    { padding: 36px 20px; }
          .wiq-tech-grid    { grid-template-columns: 1fr 1fr; }
          .wiq-inner        { padding: 0 20px; }
          .wiq-app-feat-text { width: 90%; padding: 0 24px; }
          .wiq-app-grid     { grid-template-columns: 1fr 1fr; }
          .wiq-quote-pad    { padding: 48px 20px; }
        }

        /* ══ SMALL MOBILE (≤ 420px) ══ */
        @media (max-width: 420px) {
          .wiq-tech-grid  { grid-template-columns: 1fr; }
          .wiq-app-grid   { grid-template-columns: 1fr; }
        }
      `}),e.jsxs("section",{style:{background:"#fff"},children:[e.jsx("div",{className:"wiq-disc-header",children:e.jsx(c,{children:e.jsxs("div",{className:"wiq-disc-header-grid",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--orange)",marginBottom:"10px"},children:t("profile.whatIsGeodesy.disciplines.kicker")}),e.jsxs("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(26px, 3.5vw, 48px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,letterSpacing:"-0.02em",margin:0},children:[t("profile.whatIsGeodesy.disciplines.title"),e.jsx("br",{}),t("profile.whatIsGeodesy.disciplines.titleLine2")]})]}),e.jsx("p",{style:{fontSize:"clamp(14px, 1.5vw, 16px)",lineHeight:1.8,color:"#666",paddingLeft:"24px",borderLeft:"3px solid var(--orange)"},children:t("profile.whatIsGeodesy.disciplines.desc")})]})})}),e.jsx("div",{className:"wiq-disc-tabnav",children:h.map((i,a)=>e.jsxs("button",{onClick:()=>f(a),style:{fontFamily:"var(--font-display)",fontSize:"13px",fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",whiteSpace:"nowrap",padding:"20px 28px 18px",color:n===a?"var(--navy)":"#aaa",borderBottom:n===a?"3px solid var(--orange)":"3px solid transparent",borderTop:"none",borderLeft:"none",borderRight:"none",background:"none",cursor:"pointer",transition:"color 0.2s"},children:[e.jsx("span",{style:{color:"var(--orange)",marginRight:"8px",fontSize:"11px"},children:i.num}),i.title]},i.num))}),h.map((i,a)=>e.jsxs("div",{className:"wiq-disc-panel",style:{display:n===a?"grid":"none"},children:[e.jsxs("div",{className:"wiq-disc-img",style:{order:a%2===0?0:1},children:[e.jsx("img",{src:i.img,alt:i.title}),e.jsx("div",{style:{position:"absolute",top:"20px",right:"24px",fontFamily:"var(--font-display)",fontSize:"clamp(60px, 8vw, 120px)",fontWeight:800,color:"rgba(255,255,255,0.1)",lineHeight:1,pointerEvents:"none",fontStyle:"italic"},children:i.num})]}),e.jsxs("div",{className:"wiq-disc-text",style:{order:a%2===0?1:0},children:[e.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--orange)",marginBottom:"12px"},children:[t("profile.whatIsGeodesy.disciplines.discipline")," ",i.num]}),e.jsx("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(24px, 3vw, 40px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,marginBottom:"6px",letterSpacing:"-0.02em"},children:i.title}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"15px",fontWeight:400,fontStyle:"italic",color:"#888",marginBottom:"24px"},children:i.sub}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"14px",marginBottom:"24px"},children:[e.jsx("div",{style:{width:"36px",height:"2px",background:"var(--orange)",flexShrink:0}}),e.jsx("div",{style:{flex:1,height:"1px",background:"#e8e8e8"}})]}),e.jsx("p",{style:{fontSize:"clamp(14px, 1.5vw, 16px)",lineHeight:1.85,color:"#444"},children:i.body})]})]},i.num))]}),e.jsxs("section",{style:{background:"#f5f4f1",paddingTop:"80px",paddingBottom:0},children:[e.jsx("div",{className:"wiq-inner",style:{paddingBottom:0},children:e.jsx("div",{className:"wiq-section-pad",style:{padding:"0 0 48px"},children:e.jsx(c,{children:e.jsxs("div",{className:"wiq-app-header",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--orange)",marginBottom:"10px"},children:t("profile.whatIsGeodesy.applications.kicker")}),e.jsx("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(24px, 3vw, 42px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,letterSpacing:"-0.02em",margin:0},children:t("profile.whatIsGeodesy.applications.title")})]}),e.jsx("p",{style:{fontSize:"14px",color:"#888",maxWidth:"360px",lineHeight:1.7},children:t("profile.whatIsGeodesy.applications.desc")})]})})})}),e.jsx(c,{children:e.jsxs("div",{style:{position:"relative",height:"clamp(280px, 40vw, 440px)",overflow:"hidden",marginBottom:"2px"},children:[e.jsx("img",{src:d[0].img,alt:d[0].title,style:{width:"100%",height:"100%",objectFit:"cover"}}),e.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(17,27,54,0.93) 0%, rgba(17,27,54,0.4) 55%, transparent 100%)"}}),e.jsxs("div",{className:"wiq-app-feat-text",children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--orange)",marginBottom:"12px"},children:"01"}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(20px, 3vw, 34px)",fontWeight:800,color:"#fff",lineHeight:1.1,marginBottom:"12px",letterSpacing:"-0.02em"},children:d[0].title}),e.jsx("p",{style:{fontSize:"clamp(13px, 1.4vw, 15px)",lineHeight:1.75,color:"rgba(255,255,255,0.65)"},children:d[0].desc})]})]})}),e.jsx("div",{className:"wiq-app-grid",children:d.slice(1).map((i,a)=>e.jsxs("div",{style:{position:"relative",overflow:"hidden",cursor:"default"},onMouseEnter:()=>s(a),onMouseLeave:()=>s(null),children:[e.jsx("div",{style:{height:"clamp(200px, 25vw, 300px)",overflow:"hidden"},children:e.jsx("img",{src:i.img,alt:i.title,style:{width:"100%",height:"100%",objectFit:"cover",transform:o===a?"scale(1.07)":"scale(1)",transition:"transform 0.65s cubic-bezier(.16,1,.3,1)"}})}),e.jsx("div",{style:{position:"absolute",inset:0,background:o===a?"linear-gradient(to top, rgba(17,27,54,0.96) 0%, rgba(17,27,54,0.5) 55%, transparent 100%)":"linear-gradient(to top, rgba(17,27,54,0.85) 0%, rgba(17,27,54,0.2) 60%, transparent 100%)",transition:"background 0.4s"}}),e.jsx("div",{style:{position:"absolute",bottom:0,left:0,height:"3px",width:o===a?"100%":"0%",background:"var(--orange)",transition:"width 0.5s cubic-bezier(.16,1,.3,1)"}}),e.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"16px 16px 20px"},children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"10px",fontWeight:700,letterSpacing:"0.15em",color:"var(--orange)",marginBottom:"5px"},children:String(a+2).padStart(2,"0")}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"#fff",lineHeight:1.3},children:i.title}),e.jsx("p",{style:{fontSize:"12px",lineHeight:1.6,color:"rgba(255,255,255,0.65)",maxHeight:o===a?"60px":"0",overflow:"hidden",transition:"max-height 0.4s ease",marginTop:o===a?"6px":"0"},children:i.desc})]})]},i.title))})]}),e.jsxs("section",{style:{position:"relative",overflow:"hidden",background:"var(--navy)"},className:"wiq-section-pad",children:[e.jsx("div",{style:{position:"absolute",top:0,right:"35%",width:"2px",height:"100%",background:"var(--orange)",transform:"skewX(-8deg)",opacity:.5,pointerEvents:"none"}}),e.jsx("div",{className:"wiq-inner",children:e.jsxs("div",{className:"wiq-cta-grid",children:[e.jsxs(c,{dir:"left",children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"11px",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--orange)",marginBottom:"14px"},children:t("profile.whatIsGeodesy.cta.kicker")}),e.jsxs("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(22px, 3vw, 38px)",fontWeight:800,color:"#fff",lineHeight:1.1,letterSpacing:"-0.02em",marginBottom:"14px"},children:[t("profile.whatIsGeodesy.cta.title"),e.jsx("br",{}),t("profile.whatIsGeodesy.cta.titleItalic")]}),e.jsx("p",{style:{fontSize:"clamp(13px, 1.4vw, 15px)",color:"rgba(255,255,255,0.5)",lineHeight:1.75,maxWidth:"480px"},children:t("profile.whatIsGeodesy.cta.desc")})]}),e.jsx(c,{dir:"right",children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px",minWidth:"180px"},children:[e.jsx("button",{onClick:()=>r("academics"),style:{fontFamily:"var(--font-display)",fontSize:"13px",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",background:"var(--orange)",color:"#fff",border:"none",padding:"15px 28px",cursor:"pointer",transition:"background 0.2s"},onMouseEnter:i=>{i.currentTarget.style.background="#e04800"},onMouseLeave:i=>{i.currentTarget.style.background="var(--orange)"},children:t("profile.whatIsGeodesy.cta.exploreBtn")}),e.jsx("button",{onClick:()=>r("our-history"),style:{fontFamily:"var(--font-display)",fontSize:"13px",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",background:"transparent",color:"rgba(255,255,255,0.55)",border:"1px solid rgba(255,255,255,0.2)",padding:"15px 28px",cursor:"pointer",transition:"color 0.2s, border-color 0.2s"},onMouseEnter:i=>{const a=i.currentTarget;a.style.color="#fff",a.style.borderColor="rgba(255,255,255,0.6)"},onMouseLeave:i=>{const a=i.currentTarget;a.style.color="rgba(255,255,255,0.55)",a.style.borderColor="rgba(255,255,255,0.2)"},children:t("profile.whatIsGeodesy.cta.historyBtn")})]})})]})})]}),e.jsx("style",{children:`
        @keyframes wiq-fadein {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `})]})}export{k as WhatIsGeodesyPage};
