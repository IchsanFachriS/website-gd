import{u as x,j as e,B as b,i as d}from"./index-YqtOGv9B.js";import{r as p}from"./react-jVyfcstf.js";function u(o=.1){const r=p.useRef(null),[i,n]=p.useState(!1);return p.useEffect(()=>{const l=r.current;if(!l)return;const t=new IntersectionObserver(([c])=>{c.isIntersecting&&(n(!0),t.disconnect())},{threshold:o});return t.observe(l),()=>t.disconnect()},[]),{ref:r,on:i}}function g({children:o,delay:r=0,dir:i="up",style:n={}}){const{ref:l,on:t}=u(),c=i==="left"?"translateX(-40px)":i==="right"?"translateX(40px)":i==="none"?"none":"translateY(36px)";return e.jsx("div",{ref:l,style:{opacity:t?1:0,transform:t?"translate(0,0)":c,transition:`opacity 0.8s ease ${r}ms, transform 0.9s cubic-bezier(.16,1,.3,1) ${r}ms`,...n},children:o})}const v=[{id:"srig",name:"Sains Rekayasa dan Inovasi Geodesi",shortName:"Geodesy Science & Innovation",image:d("img/kk/srig.png"),accent:"var(--navy)",stat:"12",anchor:"srig"},{id:"stig",name:"Sains dan Teknologi Informasi Geografis",shortName:"Geographic Information Science & Technology",image:d("img/kk/stig.png"),accent:"var(--blue)",stat:"8",anchor:"stig"},{id:"hidro",name:"Hidrografi",shortName:"Hydrography",image:d("img/kk/hidro.png"),accent:"#0e7490",stat:"9",anchor:"hidro"},{id:"siska",name:"Sistem Spasial dan Kadaster",shortName:"Spatial Systems & Cadastre",image:d("img/kk/siska.png"),accent:"#4a7c59",stat:"9",anchor:"siska"}],y=["4","5","40+","200+"],k=["groups","labs","researchers","publications"],j=["I","II","III","IV","V"];function z({onNavigate:o}){const{t:r,lang:i}=x(),[n,l]=p.useState(0),t=v.map(a=>({...a,focus:r(`research.groups.descriptions.${a.id}`),statLabel:r("research.groups.lecturers")})),c=k.map((a,s)=>({value:y[s],label:r(`research.hero.stats.${a}`)})),m=j.map((a,s)=>({num:a,name:r(`research.labs.items.${s}.name`),focus:r(`research.labs.items.${s}.focus`)}));return e.jsxs("main",{id:"main-content",style:{fontFamily:"var(--font-body)",background:"#fff"},children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:`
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
      `}}),e.jsxs("div",{className:"res-root",children:[e.jsx(b,{items:[{label:r("nav.research"),page:"research"}],onNavigate:o}),e.jsxs("section",{className:"res-hero",children:[e.jsxs("div",{className:"res-hero-left",children:[e.jsx("div",{className:"res-hero-kicker",children:r("research.hero.kicker")}),e.jsxs("h1",{className:"res-hero-title",children:[r("research.hero.title"),e.jsx("br",{}),e.jsx("em",{children:r("research.hero.titleItalic")}),e.jsx("br",{}),r("research.hero.titleLine3")]}),e.jsx("p",{className:"res-hero-body",children:r("research.hero.body")}),e.jsx("div",{className:"res-hero-stats",children:c.map((a,s)=>e.jsxs("div",{className:"res-hero-stat",style:s===c.length-1?{borderRight:"none",marginRight:0}:{},children:[e.jsx("div",{className:"res-hero-stat-val",children:a.value}),e.jsx("div",{className:"res-hero-stat-lbl",children:a.label})]},a.label))})]}),e.jsx("div",{className:"res-hero-right",children:e.jsx("img",{src:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=90",alt:"Earth from orbit, geospatial research"})})]}),e.jsxs("section",{className:"res-groups-section",children:[e.jsx("div",{className:"res-groups-tabs",children:t.map((a,s)=>e.jsx("button",{className:`res-groups-tab${n===s?" active":""}`,onClick:()=>l(s),children:e.jsx("span",{className:"res-groups-tab-name",children:i==="id"?a.name:a.shortName})},a.id))}),t.map((a,s)=>e.jsxs("div",{className:"res-group-panel",style:{display:n===s?"grid":"none"},children:[e.jsxs("div",{className:"res-group-img",children:[e.jsx("img",{src:a.image,alt:a.name}),e.jsx("div",{className:"res-group-img-overlay"})]}),e.jsxs("div",{className:"res-group-content",children:[e.jsx("div",{className:"res-group-kicker",children:r("research.groups.tabKicker")}),e.jsx("h2",{className:"res-group-title",children:a.name}),i==="en"&&e.jsx("div",{className:"res-group-subtitle",children:a.shortName}),e.jsx("p",{className:"res-group-desc",children:a.focus}),e.jsx("div",{className:"res-group-meta",children:e.jsxs("div",{className:"res-group-meta-item",children:[e.jsx("span",{className:"res-group-meta-val",children:a.stat}),e.jsx("span",{className:"res-group-meta-lbl",children:a.statLabel})]})}),e.jsxs("button",{className:"res-group-cta",onClick:()=>{o("research-groups"),setTimeout(()=>{const h=document.getElementById(`rg-${a.anchor}`);if(h){const f=h.getBoundingClientRect().top+window.scrollY-(window.innerWidth>1024?80:140);window.scrollTo({top:f,behavior:"smooth"})}},120)},children:[r("research.groups.viewGroup"),e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",clipRule:"evenodd"})})]})]})]},a.id))]}),e.jsx("section",{className:"res-labs-section",children:e.jsxs("div",{className:"gd-container",children:[e.jsx("div",{className:"res-labs-header",children:e.jsx(g,{children:e.jsxs("div",{className:"res-labs-header-grid",children:[e.jsx("div",{className:"res-labs-section-num",children:"02"}),e.jsxs("div",{children:[e.jsx("p",{className:"res-labs-kicker",children:r("research.labs.kicker")}),e.jsxs("h2",{className:"res-labs-title",children:[r("research.labs.title"),e.jsx("br",{}),r("research.labs.titleLine2")]})]}),e.jsx("div",{}),e.jsx("p",{className:"res-labs-desc",children:r("research.labs.desc")})]})})}),e.jsx("div",{className:"res-labs-grid",children:m.map(a=>e.jsxs("div",{className:"res-lab-card",children:[e.jsxs("span",{className:"res-lab-num",children:[r("research.labs.lab")," ",a.num]}),e.jsx("div",{className:"res-lab-name",children:a.name}),e.jsx("p",{className:"res-lab-focus",children:a.focus})]},a.num))})]})}),e.jsxs("section",{className:"res-cta-section",children:[e.jsx("img",{className:"res-cta-bg",src:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80",alt:"","aria-hidden":"true"}),e.jsxs("div",{className:"res-cta-inner",children:[e.jsxs(g,{dir:"left",children:[e.jsx("p",{className:"res-cta-kicker",children:r("research.cta.kicker")}),e.jsxs("h2",{className:"res-cta-title",children:[r("research.cta.title"),e.jsx("br",{}),e.jsx("em",{style:{fontStyle:"italic",fontWeight:300,color:"rgba(255,255,255,0.8)"},children:r("research.cta.titleItalic")})]}),e.jsx("p",{className:"res-cta-body",children:r("research.cta.body")})]}),e.jsx(g,{dir:"right",children:e.jsxs("div",{className:"res-cta-btns",children:[e.jsx("button",{className:"res-cta-btn-primary",onClick:()=>o("research-groups"),children:r("research.cta.btn1")}),e.jsx("button",{className:"res-cta-btn-secondary",onClick:()=>o("contact-us"),children:r("research.cta.btn2")})]})})]})]})]})]})}export{z as ResearchPage};
