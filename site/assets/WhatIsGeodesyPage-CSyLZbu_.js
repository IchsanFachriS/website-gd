import{u as w,j as e,B as v}from"./index-CEej9GtQ.js";import{r as l}from"./react-wGySg1uH.js";function u(n=.12){const i=l.useRef(null),[p,x]=l.useState(!1);return l.useEffect(()=>{const s=i.current;if(!s)return;const o=new IntersectionObserver(([r])=>{r.isIntersecting&&(x(!0),o.disconnect())},{threshold:n});return o.observe(s),()=>o.disconnect()},[]),{ref:i,on:p}}function c({children:n,delay:i=0,dir:p="up",style:x={}}){const{ref:s,on:o}=u(),r=p==="left"?"translateX(-32px)":p==="right"?"translateX(32px)":"translateY(32px)";return e.jsx("div",{ref:s,style:{opacity:o?1:0,transform:o?"translate(0,0)":r,transition:`opacity 0.75s ease ${i}ms, transform 0.75s cubic-bezier(.16,1,.3,1) ${i}ms`,...x},children:n})}const b=["established","alumni","groups","accred"],j=["1950","3,000+","4","ASIIN"],m=[{num:"01",img:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90",accent:"#FD5308"},{num:"02",img:"https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1400&q=90",accent:"#1A52A0"}],q=[{img:"img/what-is/what-is-6.jpg"},{img:"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=85"},{img:"img/what-is/what-is-5.jpg"},{img:"img/what-is/what-is-3.jpg"},{img:"img/what-is/what-is-7.jpg"},{img:"img/banner/banner-5.jpg"}];function k({onNavigate:n}){const{t:i}=w(),[p,x]=l.useState(null),[s,o]=l.useState(null),[r,f]=l.useState(0),g=b.map((t,a)=>({value:j[a],label:i(`profile.whatIsGeodesy.stats.${t}`)})),h=[{...m[0],title:i("profile.whatIsGeodesy.disciplines.geodesy.title"),sub:i("profile.whatIsGeodesy.disciplines.geodesy.sub"),body:i("profile.whatIsGeodesy.disciplines.geodesy.body")},{...m[1],title:i("profile.whatIsGeodesy.disciplines.geomatics.title"),sub:i("profile.whatIsGeodesy.disciplines.geomatics.sub"),body:i("profile.whatIsGeodesy.disciplines.geomatics.body")}],y=Array.from({length:6},(t,a)=>({title:i(`profile.whatIsGeodesy.applications.items.${a}.title`),desc:i(`profile.whatIsGeodesy.applications.items.${a}.desc`)})),d=q.map((t,a)=>({...t,...y[a]}));return e.jsxs("main",{id:"main-content",style:{fontFamily:"var(--font-body)",background:"#fff"},children:[e.jsx(v,{items:[{label:i("nav.profile"),page:"profile"},{label:i("profile.whatIsGeodesy.breadcrumb"),page:""}],onNavigate:n}),e.jsx("style",{children:`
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
      `}),e.jsxs("section",{className:"wiq-hero",children:[e.jsxs("div",{className:"wiq-hero-text",children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--orange)",display:"flex",alignItems:"center",gap:"12px",marginBottom:"36px",opacity:0,animation:"wiq-fadein 0.7s ease 0.1s forwards"},children:"Profile"}),e.jsxs("h1",{style:{fontFamily:"var(--font-display)",fontWeight:800,fontSize:"clamp(30px, 3.96vw, 55px)",lineHeight:1.06,color:"#fff",marginBottom:"28px",letterSpacing:"-0.02em",opacity:0,animation:"wiq-fadein 0.7s ease 0.25s forwards"},children:[i("profile.whatIsGeodesy.heroTitle"),e.jsx("br",{}),e.jsx("em",{style:{fontStyle:"italic"},children:i("profile.whatIsGeodesy.heroTitleItalic")})]}),e.jsx("p",{style:{fontSize:"18px",lineHeight:1.6,color:"var(--white)",maxWidth:"420px",marginBottom:"48px",opacity:0,animation:"wiq-fadein 0.7s ease 0.4s forwards"},children:i("profile.whatIsGeodesy.heroSub")}),e.jsx("div",{className:"wiq-stats",style:{opacity:0,animation:"wiq-fadein 0.7s ease 0.55s forwards"},children:g.map((t,a)=>e.jsxs("div",{className:"wiq-stat-item",style:{flex:1,paddingRight:"16px",marginRight:a<g.length-1?"16px":"0"},children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(16px, 1.76vw, 21px)",fontWeight:700,color:"var(--orange)",lineHeight:1},children:t.value}),e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:600,color:"var(--white)",marginTop:"5px"},children:t.label})]},t.label))})]}),e.jsxs("div",{className:"wiq-hero-photo",children:[e.jsx("img",{src:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90",alt:"Satellite view of Earth at night"}),e.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(11,36,71,0.25) 0%, transparent 30%)",pointerEvents:"none"}})]})]}),e.jsx("style",{children:`
        /* ─ Section wrapper ─ */
        .wiq-section-pad { padding: 88px 80px; }
        .wiq-inner       { max-width: 1200px; margin: 0 auto; }

        /* ─ Disciplines header ─ */
        .wiq-disc-header { padding: 72px 80px 48px; }
        .wiq-disc-header-grid { display: grid; grid-template-columns: auto 1fr; gap: 48px; align-items: end; max-width: 1200px; }
        .wiq-disc-tabnav { display: flex; padding: 0 80px; overflow-x: auto; }
        .wiq-disc-panel  { display: grid; grid-template-columns: 1fr 1fr; }
        .wiq-disc-img    { overflow: hidden; min-height: 480px; position: relative; }
        .wiq-disc-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .wiq-disc-text   { padding: 64px 72px; background: #fff; display: flex; flex-direction: column; justify-content: center; }

        /* ─ Tech grid ─ */
        .wiq-tech-header { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: end; margin-bottom: 56px; }
        .wiq-tech-grid   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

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
      `}),e.jsxs("section",{style:{background:"#fff"},children:[e.jsx("div",{className:"wiq-disc-header",children:e.jsx(c,{children:e.jsxs("div",{className:"wiq-disc-header-grid",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--blue)",marginBottom:"10px"},children:i("profile.whatIsGeodesy.disciplines.kicker")}),e.jsxs("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(23px, 3.08vw, 42px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,letterSpacing:"-0.02em",margin:0},children:[i("profile.whatIsGeodesy.disciplines.title"),e.jsx("br",{}),i("profile.whatIsGeodesy.disciplines.titleLine2")]})]}),e.jsx("p",{style:{fontSize:"16px",lineHeight:1.8,color:"var(--gray-600)",paddingLeft:"24px"},children:i("profile.whatIsGeodesy.disciplines.desc")})]})})}),e.jsx("div",{className:"wiq-disc-tabnav",children:h.map((t,a)=>e.jsx("button",{className:`wiq-disc-tab ${r===a?"active":""}`,onClick:()=>f(a),children:t.title},t.num))}),h.map((t,a)=>e.jsxs("div",{className:"wiq-disc-panel",style:{display:r===a?"grid":"none"},children:[e.jsxs("div",{className:"wiq-disc-img",style:{order:a%2===0?0:1},children:[e.jsx("img",{src:t.img,alt:t.title}),e.jsx("div",{style:{position:"absolute",top:"20px",right:"24px",fontFamily:"var(--font-display)",fontSize:"clamp(53px, 7.04vw, 120px)",fontWeight:800,color:"rgba(255,255,255,0.1)",lineHeight:1,pointerEvents:"none",fontStyle:"italic"},children:t.num})]}),e.jsxs("div",{className:"wiq-disc-text",style:{order:a%2===0?1:0},children:[e.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"12px"},children:[i("profile.whatIsGeodesy.disciplines.discipline")," ",t.num]}),e.jsx("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(21px, 2.64vw, 35px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,marginBottom:"6px",letterSpacing:"-0.02em"},children:t.title}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"16px",fontWeight:400,fontStyle:"italic",color:"var(--gray-600)",marginBottom:"24px"},children:t.sub}),e.jsx("p",{style:{fontSize:"16px",lineHeight:1.85,color:"#444"},children:t.body})]})]},t.num))]}),e.jsxs("section",{style:{background:"var(--off-white)",paddingTop:"80px",paddingBottom:0},children:[e.jsx("div",{className:"wiq-inner",style:{paddingBottom:0},children:e.jsx("div",{className:"wiq-section-pad",style:{padding:"0 0 48px"},children:e.jsx(c,{children:e.jsxs("div",{className:"wiq-app-header",children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--blue)",marginBottom:"10px"},children:i("profile.whatIsGeodesy.applications.kicker")}),e.jsx("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(21px, 2.64vw, 37px)",fontWeight:800,color:"var(--navy)",lineHeight:1.1,letterSpacing:"-0.02em",margin:0},children:i("profile.whatIsGeodesy.applications.title")})]}),e.jsx("p",{style:{fontSize:"15px",color:"var(--gray-600)",maxWidth:"360px",lineHeight:1.7},children:i("profile.whatIsGeodesy.applications.desc")})]})})})}),e.jsx(c,{children:e.jsxs("div",{style:{position:"relative",height:"clamp(280px, 40vw, 440px)",overflow:"hidden",marginBottom:"2px"},children:[e.jsx("img",{src:d[0].img,alt:d[0].title,style:{width:"100%",height:"100%",objectFit:"cover"}}),e.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(11,36,71,0.93) 0%, rgba(11,36,71,0.4) 55%, transparent 100%)"}}),e.jsxs("div",{className:"wiq-app-feat-text",children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"12px"},children:"01"}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(18px, 2.64vw, 30px)",fontWeight:800,color:"#fff",lineHeight:1.1,marginBottom:"12px",letterSpacing:"-0.02em"},children:d[0].title}),e.jsx("p",{style:{fontSize:"16px",lineHeight:1.75,color:"rgba(255,255,255,0.8)"},children:d[0].desc})]})]})}),e.jsx("div",{className:"wiq-app-grid",children:d.slice(1).map((t,a)=>e.jsxs("div",{style:{position:"relative",overflow:"hidden",cursor:"default"},onMouseEnter:()=>o(a),onMouseLeave:()=>o(null),children:[e.jsx("div",{style:{height:"clamp(200px, 25vw, 300px)",overflow:"hidden"},children:e.jsx("img",{src:t.img,alt:t.title,style:{width:"100%",height:"100%",objectFit:"cover",transform:s===a?"scale(1.07)":"scale(1)",transition:"transform 0.65s cubic-bezier(.16,1,.3,1)"}})}),e.jsx("div",{style:{position:"absolute",inset:0,background:s===a?"linear-gradient(to top, rgba(11,36,71,0.96) 0%, rgba(11,36,71,0.5) 55%, transparent 100%)":"linear-gradient(to top, rgba(11,36,71,0.85) 0%, rgba(11,36,71,0.2) 60%, transparent 100%)",transition:"background 0.4s"}}),e.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"16px 16px 20px"},children:[e.jsx("div",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,letterSpacing:"0.15em",color:"var(--orange)",marginBottom:"5px"},children:String(a+2).padStart(2,"0")}),e.jsx("h3",{style:{fontFamily:"var(--font-display)",fontSize:"15px",fontWeight:700,color:"#fff",lineHeight:1.3},children:t.title}),e.jsx("p",{style:{fontSize:"14px",lineHeight:1.6,color:"rgba(255,255,255,0.8)",maxHeight:s===a?"60px":"0",overflow:"hidden",transition:"max-height 0.4s ease",marginTop:s===a?"6px":"0"},children:t.desc})]})]},t.title))})]}),e.jsx("section",{style:{position:"relative",overflow:"hidden",background:"var(--navy)"},className:"wiq-section-pad",children:e.jsx("div",{className:"wiq-inner",children:e.jsxs("div",{className:"wiq-cta-grid",children:[e.jsxs(c,{dir:"left",children:[e.jsx("p",{style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,color:"var(--orange)",marginBottom:"14px"},children:i("profile.whatIsGeodesy.cta.kicker")}),e.jsxs("h2",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(19px, 2.64vw, 33px)",fontWeight:800,color:"#fff",lineHeight:1.1,letterSpacing:"-0.02em",marginBottom:"14px"},children:[i("profile.whatIsGeodesy.cta.title"),e.jsx("br",{}),i("profile.whatIsGeodesy.cta.titleItalic")]}),e.jsx("p",{style:{fontSize:"16px",color:"rgba(255,255,255,0.8)",lineHeight:1.75,maxWidth:"480px"},children:i("profile.whatIsGeodesy.cta.desc")})]}),e.jsx(c,{dir:"right",children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px",minWidth:"180px"},children:[e.jsx("button",{onClick:()=>n("academics"),style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,borderRadius:"999px",background:"var(--orange)",color:"var(--navy-dark)",border:"none",padding:"18px 40px",cursor:"pointer",transition:"background 0.2s"},onMouseEnter:t=>{t.currentTarget.style.background="#e04800"},onMouseLeave:t=>{t.currentTarget.style.background="var(--orange)"},children:i("profile.whatIsGeodesy.cta.exploreBtn")}),e.jsx("button",{onClick:()=>n("our-history"),style:{fontFamily:"var(--font-display)",fontSize:"14px",fontWeight:700,borderRadius:"999px",background:"transparent",color:"var(--white)",border:"2px solid var(--white)",padding:"16px 38px",cursor:"pointer",transition:"color 0.2s, border-color 0.2s"},onMouseEnter:t=>{const a=t.currentTarget;a.style.color="var(--orange)",a.style.borderColor="var(--orange)"},onMouseLeave:t=>{const a=t.currentTarget;a.style.color="var(--white)",a.style.borderColor="var(--white)"},children:i("profile.whatIsGeodesy.cta.historyBtn")})]})})]})})}),e.jsx("style",{children:`
        @keyframes wiq-fadein {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `})]})}export{k as WhatIsGeodesyPage};
