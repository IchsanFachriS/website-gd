import{u as x,j as e,B as u,i as p}from"./index-qIfocpCQ.js";import{r as d}from"./react-jVyfcstf.js";function v(t=.1){const a=d.useRef(null),[n,l]=d.useState(!1);return d.useEffect(()=>{const i=a.current;if(!i)return;const o=new IntersectionObserver(([c])=>{c.isIntersecting&&(l(!0),o.disconnect())},{threshold:t});return o.observe(i),()=>o.disconnect()},[]),{ref:a,on:n}}function g({children:t,delay:a=0,dir:n="up",style:l={}}){const{ref:i,on:o}=v(),c=n==="left"?"translateX(-40px)":n==="right"?"translateX(40px)":n==="none"?"none":"translateY(36px)";return e.jsx("div",{ref:i,style:{opacity:o?1:0,transform:o?"translate(0,0)":c,transition:`opacity 0.8s ease ${a}ms, transform 0.9s cubic-bezier(.16,1,.3,1) ${a}ms`,...l},children:t})}const y=[{id:"srig",abbr:"SRIG",name:"Sains Rekayasa dan Inovasi Geodesi",shortName:"Geodesy Science & Innovation",image:p("img/kk/srig.png"),accent:"var(--navy)",stat:"12",anchor:"srig"},{id:"stig",abbr:"STIG",name:"Sains dan Teknologi Informasi Geografis",shortName:"Geographic Information Science & Technology",image:p("img/kk/stig.png"),accent:"var(--blue)",stat:"8",anchor:"stig"},{id:"hidro",abbr:"HIDRO",name:"Hidrografi",shortName:"Hydrography",image:p("img/kk/hidro.png"),accent:"#0e7490",stat:"9",anchor:"hidro"},{id:"siska",abbr:"SISKA",name:"Sistem Spasial dan Kadaster",shortName:"Spatial Systems & Cadastre",image:p("img/kk/siska.png"),accent:"#4a7c59",stat:"9",anchor:"siska"}],k=["4","5","40+","200+"],j=["groups","labs","researchers","publications"],w=["I","II","III","IV","V"];function z({onNavigate:t}){const{t:a}=x(),[n,l]=d.useState(null),[i,o]=d.useState(0),c=y.map(r=>({...r,focus:a(`research.groups.descriptions.${r.id}`),statLabel:a("research.groups.lecturers")})),h=j.map((r,s)=>({value:k[s],label:a(`research.hero.stats.${r}`)})),f=w.map((r,s)=>({num:r,name:a(`research.labs.items.${s}.name`),focus:a(`research.labs.items.${s}.focus`)}));return e.jsxs("main",{id:"main-content",style:{fontFamily:"var(--font-body)",background:"#fff"},children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:`
        .res-root { --easing: cubic-bezier(.16,1,.3,1); }

        /* ── HERO ── */
        .res-hero {
          position: relative;
          min-height: calc(100vh - var(--header-h, 116px));
          background: var(--navy);
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .res-hero-left {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px 64px 80px 72px;
        }
        .res-hero-right {
          position: relative;
          overflow: hidden;
        }
        .res-hero-right img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          filter: saturate(0.75) brightness(0.8);
        }
        .res-hero-right::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(11,36,71,0.65) 0%, transparent 40%);
        }
        .res-hero-rule {
          width: 48px; height: 2px;
          background: var(--orange);
          margin-bottom: 28px;
          animation: res-rule-in 0.9s var(--easing, ease) 0.1s both;
        }
        @keyframes res-rule-in { from { width: 0; opacity: 0; } to { width: 48px; opacity: 1; } }
        .res-hero-kicker {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--orange); margin-bottom: 16px;
          opacity: 0; animation: res-fade-up 0.7s ease 0.2s both;
        }
        .res-hero-title {
          font-family: var(--font-display);
          font-size: clamp(35px, 4.84vw, 63px);
          font-weight: 800; color: #fff;
          line-height: 1.0; letter-spacing: -0.03em;
          margin-bottom: 28px;
          opacity: 0; animation: res-fade-up 0.8s ease 0.35s both;
        }
        .res-hero-title em {
          font-style: normal;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }
        .res-hero-body {
          font-family: var(--font-body);
          font-size: 16px; line-height: 1.8;
          color: rgba(255,255,255,0.58); max-width: 420px;
          opacity: 0; animation: res-fade-up 0.8s ease 0.5s both;
        }
        .res-hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 28px;
          margin-top: 36px;
          opacity: 0; animation: res-fade-up 0.7s ease 0.65s both;
        }
        .res-hero-stat {
          padding-right: 16px;
          border-right: 1px solid rgba(255,255,255,0.1);
          margin-right: 16px;
        }
        .res-hero-stat:last-child { border-right: none; }
        .res-hero-stat-val {
          font-family: var(--font-display);
          font-size: 19px; font-weight: 700;
          color: var(--orange); line-height: 1;
        }
        .res-hero-stat-lbl {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 600;
          color: rgba(255,255,255,0.32); margin-top: 5px;
        }
        @keyframes res-fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .res-hero::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          z-index: 1; pointer-events: none;
        }

        /* ── RESEARCH GROUPS SELECTOR ── */
        .res-groups-section { background: var(--off-white); padding: 0; }
        .res-groups-tabs {
          display: flex;
          background: var(--navy-dark, #0b2447);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          overflow-x: auto; scrollbar-width: none;
        }
        .res-groups-tabs::-webkit-scrollbar { display: none; }
        .res-groups-tab {
          flex-shrink: 0;
          display: flex; flex-direction: column;
          padding: 20px 32px 18px;
          cursor: pointer; background: none; border: none;
          border-bottom: 3px solid transparent;
          transition: border-color 0.2s, background 0.2s;
        }
        .res-groups-tab.active { border-bottom-color: var(--orange); background: rgba(255,255,255,0.04); }
        .res-groups-tab:hover:not(.active) { background: rgba(255,255,255,0.03); }
        .res-groups-tab-abbr {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: rgba(255,255,255,0.35); margin-bottom: 4px; text-align: left;
        }
        .res-groups-tab.active .res-groups-tab-abbr { color: var(--orange); }
        .res-groups-tab-name {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          letter-spacing: 0.04em;
          color: rgba(255,255,255,0.6); text-align: left;
        }
        .res-groups-tab.active .res-groups-tab-name { color: #fff; }

        /* ── GROUP PANEL ── */
        .res-group-panel {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 520px;
        }
        .res-group-img {
          position: relative; overflow: hidden;
        }
        .res-group-img img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.9s cubic-bezier(.16,1,.3,1);
        }
        .res-group-img:hover img { transform: scale(1.04); }
        .res-group-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(11,36,71,0.35) 0%, transparent 60%);
        }
        .res-group-abbr-badge {
          position: absolute;
          top: 28px; left: 28px;
          font-family: var(--font-display);
          font-size: 63px; font-weight: 800;
          color: rgba(255,255,255,0.1);
          line-height: 1; pointer-events: none; user-select: none;
        }
        .res-group-content {
          background: #fff; padding: 64px 60px;
          display: flex; flex-direction: column;
          justify-content: center;
        }
        .res-group-kicker {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--orange); margin-bottom: 10px;
        }
        .res-group-title {
          font-family: var(--font-display);
          font-size: clamp(18px, 2.2vw, 26px);
          font-weight: 700; color: var(--navy);
          line-height: 1.2; margin-bottom: 4px;
        }
        .res-group-subtitle {
          font-family: var(--font-body);
          font-size: 15px; font-weight: 400;
          font-style: italic; color: rgba(15,47,92,0.45);
          margin-bottom: 24px;
        }
        .res-group-rule {
          width: 36px; height: 2px;
          background: var(--orange); margin-bottom: 22px;
        }
        .res-group-desc {
          font-family: var(--font-body);
          font-size: 16px; line-height: 1.8;
          color: #5a5a5a; margin-bottom: 32px;
        }
        .res-group-meta {
          display: flex; gap: 32px; margin-bottom: 32px;
          padding: 18px 0;
          border-top: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
        }
        .res-group-meta-item { display: flex; flex-direction: column; gap: 3px; }
        .res-group-meta-val {
          font-family: var(--font-display);
          font-size: 18px; font-weight: 700;
          color: var(--navy); letter-spacing: -0.01em;
        }
        .res-group-meta-lbl {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 600;
          color: #9a9a9a;
        }
        .res-group-cta {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--navy); background: none;
          border: 2px solid var(--navy);
          padding: 12px 24px; cursor: pointer;
          transition: background 0.2s, color 0.2s;
          align-self: flex-start;
        }
        .res-group-cta:hover { background: var(--navy); color: #fff; }
        .res-group-cta svg { width: 14px; height: 14px; }

        /* ── LABS SECTION ── */
        .res-labs-section {
          background: #fff; padding: 96px 0;
        }
        .res-labs-header {
          padding: 0 0 56px; max-width: 1200px;
        }
        .res-labs-header-grid {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 60px; align-items: end;
        }
        .res-labs-section-num {
          font-family: var(--font-display);
          font-size: 120px; font-weight: 800;
          color: rgba(15,47,92,0.05);
          line-height: 0.85; user-select: none;
        }
        .res-labs-kicker {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--orange); margin-bottom: 10px;
        }
        .res-labs-title {
          font-family: var(--font-display);
          font-size: clamp(25px, 3.08vw, 39px);
          font-weight: 800; color: var(--navy);
          line-height: 1.05; letter-spacing: -0.01em;
        }
        .res-labs-desc {
          font-family: var(--font-body);
          font-size: 15px; line-height: 1.8;
          color: #666; max-width: 400px;
          padding-left: 20px;
        }
        .res-labs-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          background: var(--gray-200);
          box-shadow: var(--shadow-sm);
          max-width: 1200px;
        }
        .res-lab-card {
          background: var(--white);
          padding: 32px 24px;
          border-top: 3px solid transparent;
          display: flex; flex-direction: column; gap: 14px;
          transition: border-top-color 0.25s, background 0.25s;
          cursor: default;
        }
        .res-lab-card:hover {
          border-top-color: var(--orange);
          background: var(--off-white);
        }
        .res-lab-num {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--orange);
        }
        .res-lab-name {
          font-family: var(--font-body);
          font-size: 15px; font-weight: 700;
          color: var(--navy); line-height: 1.35;
        }
        .res-lab-focus {
          font-family: var(--font-body);
          font-size: 14px; line-height: 1.65;
          color: #888;
          flex: 1;
        }
        .res-lab-divider {
          width: 24px; height: 2px;
          background: var(--gray-200);
          margin-top: 4px;
          transition: background 0.25s, width 0.3s;
        }
        .res-lab-card:hover .res-lab-divider {
          background: var(--orange); width: 36px;
        }

        /* ── COLLABORATION CTA ── */
        .res-cta-section {
          position: relative; overflow: hidden;
          background: var(--navy); padding: 96px 0;
        }
        .res-cta-bg {
          position: absolute; inset: 0;
          object-fit: cover; width: 100%; height: 100%;
          opacity: 0.07; filter: grayscale(1);
        }
        .res-cta-accent {
          position: absolute; top: 0; bottom: 0;
          left: 42%; width: 2px;
          background: var(--orange);
          transform: skewX(-6deg); opacity: 0.4;
        }
        .res-cta-inner {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto;
          padding: 0 80px;
          display: grid; grid-template-columns: 1fr auto;
          gap: 80px; align-items: center;
        }
        .res-cta-kicker {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          color: var(--orange); margin-bottom: 14px;
        }
        .res-cta-title {
          font-family: var(--font-display);
          font-size: clamp(21px, 2.64vw, 35px);
          font-weight: 800; color: #fff;
          line-height: 1.15; letter-spacing: -0.01em;
          margin-bottom: 16px;
        }
        .res-cta-body {
          font-family: var(--font-body);
          font-size: 15px; line-height: 1.8;
          color: rgba(255,255,255,0.5); max-width: 480px;
        }
        .res-cta-btns {
          display: flex; flex-direction: column;
          gap: 12px; min-width: 200px;
        }
        .res-cta-btn-primary {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          background: var(--orange); color: #fff;
          border: none; padding: 16px 28px;
          cursor: pointer; transition: background 0.2s;
          text-align: center;
        }
        .res-cta-btn-primary:hover { background: #e04500; }
        .res-cta-btn-secondary {
          font-family: var(--font-body);
          font-size: 14px; font-weight: 700;
          background: transparent; color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 16px 28px; cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }
        .res-cta-btn-secondary:hover { color: #fff; border-color: rgba(255,255,255,0.6); }

        /* ── RESPONSIVE ── */
        @media (max-width: 1100px) {
          .res-labs-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 1024px) {
          .res-hero { grid-template-columns: 1fr; }
          .res-hero-right { display: none; }
          .res-hero-left { padding: 64px 40px; }
          .res-group-panel { grid-template-columns: 1fr; }
          .res-group-img { height: 320px; }
          .res-group-content { padding: 48px 40px; border-left: none; border-top: none; }
          .res-labs-header-grid { grid-template-columns: 1fr; gap: 20px; }
          .res-labs-section-num { display: none; }
          .res-cta-inner { grid-template-columns: 1fr; gap: 40px; padding: 0 40px; }
          .res-hero-stats { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        @media (max-width: 768px) {
          .res-labs-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .res-hero-left { padding: 48px 24px; }
          .res-groups-tab { padding: 16px 20px 14px; }
          .res-group-content { padding: 36px 24px; }
          .res-labs-grid { grid-template-columns: 1fr; }
          .res-cta-inner { padding: 0 24px; }
        }
      `}}),e.jsxs("div",{className:"res-root",children:[e.jsx(u,{items:[{label:a("nav.research"),page:"research"}],onNavigate:t}),e.jsxs("section",{className:"res-hero",children:[e.jsxs("div",{className:"res-hero-left",children:[e.jsx("div",{className:"res-hero-kicker",children:a("research.hero.kicker")}),e.jsxs("h1",{className:"res-hero-title",children:[a("research.hero.title"),e.jsx("br",{}),e.jsx("em",{children:a("research.hero.titleItalic")}),e.jsx("br",{}),a("research.hero.titleLine3")]}),e.jsx("p",{className:"res-hero-body",children:a("research.hero.body")}),e.jsx("div",{className:"res-hero-stats",children:h.map((r,s)=>e.jsxs("div",{className:"res-hero-stat",style:s===h.length-1?{borderRight:"none",marginRight:0}:{},children:[e.jsx("div",{className:"res-hero-stat-val",children:r.value}),e.jsx("div",{className:"res-hero-stat-lbl",children:r.label})]},r.label))})]}),e.jsx("div",{className:"res-hero-right",children:e.jsx("img",{src:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90",alt:"Earth from orbit, geospatial research"})})]}),e.jsxs("section",{className:"res-groups-section",children:[e.jsx("div",{className:"res-groups-tabs",children:c.map((r,s)=>e.jsxs("button",{className:`res-groups-tab${i===s?" active":""}`,onClick:()=>o(s),children:[e.jsx("span",{className:"res-groups-tab-abbr",children:r.abbr}),e.jsx("span",{className:"res-groups-tab-name",children:r.shortName})]},r.id))}),c.map((r,s)=>e.jsxs("div",{className:"res-group-panel",style:{display:i===s?"grid":"none"},children:[e.jsxs("div",{className:"res-group-img",children:[e.jsx("img",{src:r.image,alt:r.name}),e.jsx("div",{className:"res-group-img-overlay"}),e.jsx("div",{className:"res-group-abbr-badge",children:r.abbr})]}),e.jsxs("div",{className:"res-group-content",children:[e.jsxs("div",{className:"res-group-kicker",children:[a("research.groups.tabKicker")," ",r.abbr]}),e.jsx("h2",{className:"res-group-title",children:r.name}),e.jsx("div",{className:"res-group-subtitle",children:r.shortName}),e.jsx("p",{className:"res-group-desc",children:r.focus}),e.jsx("div",{className:"res-group-meta",children:e.jsxs("div",{className:"res-group-meta-item",children:[e.jsx("span",{className:"res-group-meta-val",children:r.stat}),e.jsx("span",{className:"res-group-meta-lbl",children:r.statLabel})]})}),e.jsxs("button",{className:"res-group-cta",onClick:()=>{t("research-groups"),setTimeout(()=>{const m=document.getElementById(`rg-${r.anchor}`);if(m){const b=m.getBoundingClientRect().top+window.scrollY-(window.innerWidth>1024?80:140);window.scrollTo({top:b,behavior:"smooth"})}},120)},children:[a("research.groups.viewGroup"),e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",clipRule:"evenodd"})})]})]})]},r.id))]}),e.jsx("section",{className:"res-labs-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("div",{className:"res-labs-header",children:e.jsx(g,{children:e.jsxs("div",{className:"res-labs-header-grid",children:[e.jsx("div",{className:"res-labs-section-num",children:"02"}),e.jsxs("div",{children:[e.jsx("p",{className:"res-labs-kicker",children:a("research.labs.kicker")}),e.jsxs("h2",{className:"res-labs-title",children:[a("research.labs.title"),e.jsx("br",{}),a("research.labs.titleLine2")]})]}),e.jsx("div",{}),e.jsx("p",{className:"res-labs-desc",children:a("research.labs.desc")})]})})}),e.jsx("div",{className:"res-labs-grid",children:f.map((r,s)=>e.jsxs("div",{className:"res-lab-card",onMouseEnter:()=>l(s),onMouseLeave:()=>l(null),children:[e.jsxs("span",{className:"res-lab-num",children:[a("research.labs.lab")," ",r.num]}),e.jsx("div",{className:"res-lab-name",children:r.name}),e.jsx("p",{className:"res-lab-focus",children:r.focus})]},r.num))})]})}),e.jsxs("section",{className:"res-cta-section",children:[e.jsx("img",{className:"res-cta-bg",src:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80",alt:"","aria-hidden":"true"}),e.jsxs("div",{className:"res-cta-inner",children:[e.jsxs(g,{dir:"left",children:[e.jsx("p",{className:"res-cta-kicker",children:a("research.cta.kicker")}),e.jsxs("h2",{className:"res-cta-title",children:[a("research.cta.title"),e.jsx("br",{}),e.jsx("em",{style:{fontStyle:"italic",fontWeight:300,color:"rgba(255,255,255,0.8)"},children:a("research.cta.titleItalic")})]}),e.jsx("p",{className:"res-cta-body",children:a("research.cta.body")})]}),e.jsx(g,{dir:"right",children:e.jsxs("div",{className:"res-cta-btns",children:[e.jsx("button",{className:"res-cta-btn-primary",onClick:()=>t("research-groups"),children:a("research.cta.btn1")}),e.jsx("button",{className:"res-cta-btn-secondary",onClick:()=>t("contact-us"),children:a("research.cta.btn2")})]})})]})]})]})]})}export{z as ResearchPage};
