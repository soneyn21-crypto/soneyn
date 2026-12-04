/* 뚝딱 오피스 — 화이트/다크 모드 선택 + 전체 화면 디자인 정리 */
(()=>{const T=window.TT;if(!T)return;const{$,$$,esc,TOOLS,ICONS}=T;
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const SV=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
 moon:'<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/>',
 auto:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 cog:'<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/>',
 up:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
 check:'<path d="m5 12 4.5 4.5L19 7"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
 box:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>'
};
/* ---------- 1. 테마 ---------- */
const MQ=matchMedia('(prefers-color-scheme: dark)');
const getT=()=>{const t=LS.get('tt_theme','auto');return t==='light'||t==='dark'?t:'auto'};
const eff=()=>{const t=getT();return t==='auto'?(MQ.matches?'dark':'light'):t};
function applyTheme(){const t=getT(),root=document.documentElement;if(t==='auto')delete root.dataset.theme;else root.dataset.theme=t;
 const e=eff();const cm=$('meta[name=color-scheme]');if(cm)cm.content=t==='auto'?'light dark':'only '+t;let m=$('meta[name=theme-color]');if(m)m.content=e==='dark'?'#000000':'#ffffff';
 const b=$('#themeBtn');if(b){b.innerHTML=SV(e==='dark'?IC.moon:IC.sun);b.title=e==='dark'?'다크 모드 (누르면 화이트)':'화이트 모드 (누르면 다크)';b.setAttribute('aria-label',b.title)}
 $$('#thSeg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.th===t?'true':'false'))}
function setTheme(t){document.documentElement.classList.add('th-anim');LS.set('tt_theme',t);applyTheme();setTimeout(()=>document.documentElement.classList.remove('th-anim'),350)}
MQ.addEventListener?.('change',applyTheme);

/* ---------- 2. 스타일 ---------- */
const css=`
:root{--canvas:light-dark(#f6f7f9,#000000);--bg:light-dark(#ffffff,#121417);--panel:light-dark(#f4f5f7,#1b1e23);--line:light-dark(#e3e6ea,#2a2e35);--ink:light-dark(#111111,#ffffff);--mute:light-dark(#5f6b78,#a3acb7);
 --sh1:light-dark(0 1px 2px rgba(17,24,39,.04),0 0 0 transparent);--sh2:light-dark(0 1px 2px rgba(17,24,39,.04),0 6px 24px rgba(17,24,39,.06),0 0 0 transparent);--sh3:light-dark(0 12px 40px rgba(17,24,39,.14),0 12px 40px rgba(0,0,0,.5));--r:16px}
.th-anim,.th-anim *{transition:background-color .3s,border-color .3s,color .2s!important}
body{background:var(--canvas);-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
/* 상단 바 */
.top{position:sticky;top:0;z-index:30;height:64px;padding:0 max(2.4vw,16px);gap:10px;background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:saturate(1.6) blur(14px);-webkit-backdrop-filter:saturate(1.6) blur(14px);border-bottom:1px solid var(--line)}
.logo{font-size:19px;letter-spacing:-.02em;gap:9px}
.logo i{width:32px;height:32px;border-radius:10px;background:linear-gradient(145deg,#ffe57a,#ffcc1f);box-shadow:inset 0 -2px 0 rgba(0,0,0,.08),0 2px 6px rgba(255,196,0,.35);font-weight:900;font-size:16px}
#openPal{margin-left:auto;min-width:min(340px,36vw);justify-content:flex-start;gap:10px;border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:0 10px 0 14px;font-size:14.5px;transition:border-color .15s,background .15s}
#openPal:hover{border-color:color-mix(in srgb,var(--ink) 30%,var(--line))}#openPal::before{content:none!important}
#openPal .ic{display:flex;color:var(--mute)}#openPal b{margin-left:auto;background:var(--bg)}
.tb-ib{display:inline-grid;place-items:center;width:44px;height:44px;flex:none;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;text-decoration:none;transition:background .15s,border-color .15s}
.tb-ib:hover{background:var(--panel)}a.kbd.tb-ib{margin-left:0!important;padding:0!important}
.instb{min-height:40px;border:0;border-radius:12px;padding:0 14px;gap:6px;font-size:14px;background:var(--ink);color:var(--bg)}
.instb svg{width:18px;height:18px}
/* 레이아웃 */
.wrap{max-width:1440px;grid-template-columns:248px minmax(0,1fr)}
nav.side{top:64px;max-height:calc(100vh - 64px);padding:18px 12px 40px;border-right:0;gap:2px;scrollbar-width:thin}
nav.side .grp{font-size:11.5px;font-weight:700;letter-spacing:.04em;color:var(--mute);margin:18px 12px 6px;opacity:.85}
nav.side a{font-size:14.5px;min-height:42px;border-radius:10px;padding:9px 12px;color:color-mix(in srgb,var(--ink) 82%,var(--mute));transition:background .12s}
nav.side a svg{width:19px;height:19px;color:var(--mute)}
nav.side a:hover{background:color-mix(in srgb,var(--ink) 5%,transparent)}
nav.side a[aria-current=page]{background:var(--bg);color:var(--ink);font-weight:700;box-shadow:var(--sh2),inset 3px 0 0 #ffcc1f}
nav.side a[aria-current=page] svg{color:var(--ink)}
main{padding:24px max(2.4vw,16px) 90px}
section.tool{background:var(--bg);border:1px solid var(--line);border-radius:22px;padding:clamp(20px,3vw,40px);box-shadow:var(--sh2);animation:tin .22s ease}
@keyframes tin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#t-home{background:none;border:0;box-shadow:none;padding:0}
/* 도구 머리 */
.crumb{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mute);margin:0 0 12px;font-weight:500}.crumb svg{width:14px;height:14px}
.thd{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.thd .tic{width:52px;height:52px;border-radius:15px;display:grid;place-items:center;flex:none;background:var(--gc-bg);color:var(--gc)}
.thd .tic svg{width:27px;height:27px;stroke:currentColor;fill:none;stroke-width:1.8}
section.tool>h2,.thd h2{font-size:clamp(24px,2.6vw,30px);letter-spacing:-.03em;display:flex;align-items:center;flex-wrap:wrap;gap:4px}
.star{min-width:40px;min-height:40px;border-radius:11px;border:1px solid var(--line);font-size:18px;color:var(--mute)}.star:hover{background:var(--panel)}.star.on{color:var(--yink)}
.lead{font-size:15px;line-height:1.65}
.why-box{display:flex;gap:14px;align-items:flex-start;margin:20px 0 14px;padding:16px 18px;border-radius:16px;border:0!important;background:light-dark(#fff8db,#272311)!important}
.why-box>span:first-child{width:38px;height:38px;border-radius:11px;flex:none;display:grid;place-items:center;background:#ffd84a;color:#191f28;font-size:0!important}
.why-box>span:first-child svg{width:21px;height:21px}
.why-box b{font-size:15.5px}.why-box span:not(:first-child){color:var(--mute);font-size:14px}
/* 공통 요소 */
.btn{min-height:46px;border-radius:12px;border:1px solid var(--line);background:var(--bg);padding:0 18px;font-weight:700;transition:background .12s,border-color .12s,transform .06s;box-shadow:var(--sh1)}
.btn:hover{border-color:color-mix(in srgb,var(--ink) 35%,var(--line));background:var(--panel)}.btn:active{transform:scale(.98)}
.btn.pri{background:var(--ink);color:var(--bg);border-color:var(--ink)}.btn.pri:hover{background:color-mix(in srgb,var(--ink) 88%,var(--bg))}
.btn.yel{background:#ffd84a;border-color:#ffd84a;color:#191f28}.btn.yel:hover{background:#ffcf24}
input,select,textarea{border:1px solid var(--line);border-radius:12px;background:var(--bg);transition:border-color .12s,box-shadow .12s}
input:hover,select:hover,textarea:hover{border-color:color-mix(in srgb,var(--ink) 25%,var(--line))}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--ink);box-shadow:0 0 0 3px color-mix(in srgb,#ffd84a 55%,transparent)}
.chk input{accent-color:var(--ink)}
.card{border:1px solid var(--line);border-radius:18px;background:var(--bg);box-shadow:var(--sh1)}
.drop{border:1.5px dashed color-mix(in srgb,var(--ink) 22%,var(--line));border-radius:18px;padding:28px 20px;background:var(--panel);transition:border-color .15s,background .15s}
.drop:hover,.drop.over{border-color:var(--ink);background:light-dark(#fffbe8,#211f14)}
.drop .dic{width:46px;height:46px;border-radius:14px;margin:0 auto 10px;display:grid;place-items:center;background:var(--bg);box-shadow:var(--sh2);color:var(--ink)}.drop .dic svg{width:22px;height:22px}
.big div{border-radius:16px;padding:16px 18px;background:var(--panel)}
.msg{border-radius:12px}.scroll{border-radius:14px}
th{font-size:13px;color:var(--mute);font-weight:700}
.guide .gs{border-radius:14px!important;background:var(--panel)!important}
#toast{border-radius:14px!important;box-shadow:var(--sh3)!important;font-weight:600}
/* 홈 */
.welcome{background:var(--bg)!important;border:1px solid var(--line)!important;border-radius:22px!important;box-shadow:var(--sh2);padding:24px 26px!important}
.welcome ol{padding-left:0;list-style:none;counter-reset:w;display:grid;gap:10px;margin:14px 0}
.welcome ol li{counter-increment:w;display:block;position:relative;padding-left:38px;line-height:1.55;min-height:26px;color:var(--mute);font-size:15px}.welcome ol li b{display:block;color:var(--ink);font-size:15.5px;margin-bottom:1px;line-height:26px}
.welcome ol li::before{content:counter(w);flex:none;width:26px;height:26px;border-radius:50%;background:#ffd84a;color:#191f28;font-weight:800;font-size:13.5px;display:grid;place-items:center;position:absolute;left:0;top:0}
.tray{border-radius:26px;background:radial-gradient(120% 140% at 100% 0%,#ffe991 0%,transparent 55%),linear-gradient(135deg,#ffe066 0%,#ffd23a 55%,#ffc61a 100%);box-shadow:0 10px 30px rgba(255,190,0,.22);overflow:hidden;isolation:isolate}
.tray::before,.tray::after{content:"";position:absolute;border-radius:50%;z-index:-1;background:rgba(255,255,255,.22)}
.tray::before{width:340px;height:340px;right:-90px;bottom:-160px}.tray::after{width:180px;height:180px;left:38%;top:-110px;background:rgba(255,255,255,.18)}
.tray h1{letter-spacing:-.035em}
.tray .btn{background:#191f28;color:#fff;border-color:#191f28;box-shadow:0 6px 16px rgba(25,31,40,.25)}.tray .btn:hover{background:#2b3442}
.tray .chips span{border:0;background:rgba(255,255,255,.55);font-weight:600;display:inline-flex;align-items:center;gap:5px;padding:5px 11px}
.tray .chips span svg{width:14px;height:14px;stroke-width:2.6}
.hm-h{display:flex;align-items:end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:40px 0 14px}
.hm-h h2{font-size:22px!important;margin:0!important;letter-spacing:-.03em}
.allt{gap:12px}
.allt a{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:16px;gap:14px;box-shadow:var(--sh1);transition:transform .12s,box-shadow .12s,border-color .12s}
.allt a:hover{transform:translateY(-2px);box-shadow:var(--sh2);border-color:color-mix(in srgb,var(--ink) 18%,var(--line))}
.allt a svg{width:42px!important;height:42px!important;padding:10px;border-radius:13px;background:var(--gc-bg);color:var(--gc);stroke:var(--gc)!important;margin-top:0!important;box-sizing:border-box;flex:none}
.allt h3,.allt .agrp{grid-column:1/-1}
.cmd{border:1px solid var(--line)!important;border-radius:22px!important;box-shadow:var(--sh2);padding:20px 22px!important}.cmd:focus-within{border-color:var(--ink)!important;box-shadow:var(--sh2),0 0 0 3px color-mix(in srgb,#ffd84a 45%,transparent)}.cmd textarea{border:0!important;box-shadow:none!important;background:transparent}
.sugg{background:var(--bg);border:1px solid var(--line);border-radius:22px;padding:22px;box-shadow:var(--sh2)}
/* 모바일 */
.mnav{background:color-mix(in srgb,var(--bg) 88%,transparent)!important;backdrop-filter:saturate(1.6) blur(14px);-webkit-backdrop-filter:saturate(1.6) blur(14px);border-top:1px solid var(--line)!important}
.mnav a,.mnav button{color:var(--mute)!important;font-weight:600}.mnav [aria-current=page],.mnav .on{color:var(--ink)!important}
/* 설정 테마 */
.seg{display:inline-flex;padding:4px;border-radius:14px;background:var(--panel);border:1px solid var(--line);gap:4px;margin-top:12px;flex-wrap:wrap}
.seg button{display:inline-flex;align-items:center;gap:7px;min-height:42px;padding:0 16px;border-radius:10px;border:0;background:none;cursor:pointer;font-weight:700;color:var(--mute)}
.seg button[aria-pressed=true]{background:var(--bg);color:var(--ink);box-shadow:var(--sh2)}
.seg button svg{width:18px;height:18px}
.thprev{display:flex;gap:10px;margin-top:14px}
.thprev i{flex:1;height:54px;border-radius:12px;border:1px solid var(--line)}
@media(max-width:860px){.wrap{grid-template-columns:1fr}#openPal .ic{display:flex!important}.top{height:58px}#openPal{min-width:0;padding:0;width:44px;justify-content:center;margin-left:auto}#openPal span:not(.ic),#openPal b{display:none!important}
 main{padding:14px 12px calc(96px + env(safe-area-inset-bottom))}section.tool{border-radius:20px;padding:20px 16px}.tray{border-radius:22px}
 .thd{gap:10px}.thd .tic{width:40px;height:40px;border-radius:12px}.thd .tic svg{width:21px;height:21px}section.tool>.thd h2{font-size:22px}.instb{padding:0 10px}.instb .tx{display:none}}
@media(max-width:600px){.logo{font-size:17px!important}}
`;
const st=document.createElement('style');st.id='tt9css';st.textContent=css;document.body.appendChild(st);

/* 그룹 색 */
const GC={'시작':['#3b6ef5','#e9f0ff','#7da2ff','#18233f'],'현장':['#0e9f8e','#e3f7f4','#4fd1c0','#10302c'],'엑셀':['#17914f','#e5f6ec','#5bd08f','#11301f'],'PDF·이미지':['#e5484d','#fdecec','#ff8589','#3a1719'],'문서':['#3b6ef5','#e9f0ff','#7da2ff','#18233f'],'인사·급여':['#8b5cf6','#f1ebff','#b49bff','#281d44'],'업무관리':['#f08c00','#fff2e0','#ffb547','#3a2a10'],'경영':['#1f3a68','#e6ecf5','#8fb0e6','#1a2436'],'AI':['#c2410c','#fdeee6','#ff9a6b','#3a1d12'],'설정':['#5b6672','#eef1f4','#a5b0bc','#22282f']};
const gvar=g=>{const c=GC[g]||GC['설정'];return`--gc:light-dark(${c[0]},${c[2]});--gc-bg:light-dark(${c[1]},${c[3]})`};
const toolOf=id=>TOOLS.find(t=>t.id===id);

/* ---------- 3. 상단 바 ---------- */
const top=$('.top');
const op=$('#openPal');if(op&&!op.querySelector('.ic')){const i=document.createElement('span');i.className='ic';i.innerHTML=SV(IC.search);op.prepend(i);const sp=op.querySelector('span:not(.ic)');if(sp)sp.textContent='도구 검색 · 하고 싶은 일 입력'}
const gear=$('a.kbd[href="#settings"]');if(gear){gear.classList.add('tb-ib');gear.removeAttribute('style');gear.innerHTML=SV(IC.cog);gear.title='설정'}
const tb=document.createElement('button');tb.type='button';tb.id='themeBtn';tb.className='tb-ib';tb.onclick=()=>setTheme(eff()==='dark'?'light':'dark');
if(gear)gear.before(tb);else top.appendChild(tb);
const ib=$('#instBtn');if(ib){const tx=ib.textContent.replace(/📲\s*/,'');ib.innerHTML=SV(IC.dl)+`<span class="tx">${esc(tx)}</span>`}
applyTheme();

/* ---------- 4. 홈 ---------- */
const chips=$$('#tray .chips span');const cic=[IC.box,IC.bolt,IC.lock];chips.forEach((c,i)=>{if(!c.querySelector('svg'))c.innerHTML=SV(cic[i%3])+esc(c.textContent)});
const allH=[...$$('#t-home > h2')].find(h=>/전체 도구/.test(h.textContent));if(allH&&!allH.parentElement.classList.contains('hm-h')){const w=document.createElement('div');w.className='hm-h';allH.before(w);w.appendChild(allH);const p=allH.parentElement.nextElementSibling;if(p&&p.matches('p.mute')){p.style.margin='0';w.appendChild(p)}allH.removeAttribute('style')}
function tintTiles(){$$('#allTools .allt a,#t-home .allt a').forEach(a=>{if(a.dataset.tc)return;const id=(a.getAttribute('href')||'').replace('#','');const t=toolOf(id);if(!t)return;a.dataset.tc=1;a.setAttribute('style',(a.getAttribute('style')||'')+';'+gvar(t.g))})}
tintTiles();new MutationObserver(tintTiles).observe($('#t-home'),{childList:true,subtree:true});

/* ---------- 5. 도구 머리·안내 ---------- */
function decorate(){TOOLS.forEach(t=>{if(t.id==='home')return;const sec=$('#t-'+t.id);if(!sec)return;
 const h=sec.querySelector(':scope > h2');if(h&&!sec.querySelector('.thd')){const w=document.createElement('div');w.className='thd';w.setAttribute('style',gvar(t.g));h.before(w);if(ICONS[t.id]){const ic=document.createElement('span');ic.className='tic';ic.innerHTML=`<svg viewBox="0 0 24 24">${ICONS[t.id]}</svg>`;w.appendChild(ic)}w.appendChild(h);
  const cr=document.createElement('div');cr.className='crumb';cr.innerHTML=`<span>${esc(t.g||'')}</span>${SV(IC.chev)}<span>${esc(t.n)}</span>`;w.before(cr)}
 const wb=sec.querySelector('.why-box > span:first-child');if(wb&&!wb.querySelector('svg'))wb.innerHTML=SV(IC.bulb);
 sec.querySelectorAll('.drop').forEach(d=>{if(d.querySelector('.dic'))return;const i=document.createElement('div');i.className='dic';i.innerHTML=SV(IC.up);d.prepend(i)})})}
decorate();setTimeout(decorate,600);

/* ---------- 6. 설정: 화면 모드 ---------- */
const z=$('#zBtns');if(z&&!$('#thSeg')){const card=document.createElement('div');card.className='card';card.innerHTML=`<h3>화면 모드</h3><div class="seg" id="thSeg" role="group" aria-label="화면 모드"><button type="button" data-th="light">${SV(IC.sun)}화이트</button><button type="button" data-th="dark">${SV(IC.moon)}다크</button><button type="button" data-th="auto">${SV(IC.auto)}기기 설정 따라가기</button></div><p class="mute small" style="margin-top:10px">상단의 해·달 버튼으로도 바로 바꿀 수 있어요. 고른 모드는 이 기기에 기억돼요.</p>`;
 z.closest('.card').before(card);card.querySelector('#thSeg').onclick=e=>{const b=e.target.closest('[data-th]');if(b){setTheme(b.dataset.th);T.toast(b.textContent.trim()+' 모드로 바꿨어요')}};applyTheme()}

})();
