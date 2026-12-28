// ---------- lift5 (12/28): 이야기·병원 소품을 점토 그림(p_*)으로, 겹침·배치·옷 통일 ----------
SP.a4_teddy=SP.a4_teddy||SP.p_teddy;window.__A4=k=>A4(k);
{const P=k=>SP['p_'+k],IM=(k,st='')=>`<img src="${P(k)}" alt="" draggable="false" style="width:100%;display:block;${st}">`,LY=(k,st='')=>`<img src="${P(k)}" alt="" draggable="false" style="position:absolute;left:0;top:0;width:100%;height:100%;${st}">`;
const oX=HT.xray;
Object.assign(CP,{
 pitcher:(lv,lem,sl,sp)=>{const y=Math.max(lem?27:41,90-lv*64);return `<div class="pjw">${sp!=null?`<img class="pjs" src="${P('wspoon')}" alt="" style="rotate:${sp}deg">`:''}${IM('pit0')}${lv>.02?LY(lem?'pit2':'pit1',`clip-path:inset(${y}% 0 0 0)`):''}</div>`},
 cup:()=>`<img class="cpi" src="${P('lcup')}" alt="" draggable="false">`,lemon:()=>`<img src="${SP.a4_lemon}" alt="" draggable="false" style="width:100%;display:block">`,sugar:()=>IM('sugar'),spoon:()=>IM('wspoonh'),
 crate:()=>IM('crate','height:100%;object-fit:contain;object-position:50% 100%'),sign:()=>IM('lsign'),coin:()=>IM('coin'),tv:()=>IM('tv'),
 bowl:n=>`<div class="bwl">${Array.from({length:Math.min(n||0,5)},(_,i)=>`<img class="bwc" src="${P('coin')}" alt="" style="left:${16+i*13}%;top:${[-14,-24,-18,-26,-12][i]}%">`).join('')}${IM('wbowl','position:relative;z-index:2')}</div>`});
Object.assign(HT,{thermo:t=>`<div class="thm">${IM('thermo')}<b>${t||'--'}</b></div>`,steth:()=>IM('steth'),tissue:()=>IM('tiss'),bottle:()=>IM('bottle'),mspoon:f=>`<div class="pjw">${IM('msp0')}${f>0?LY('msp1',`opacity:${Math.min(1,f)}`):''}</div>`,patch:()=>IM('patch'),
 xray:on=>`<div class="pjw" style="aspect-ratio:325/231">${on?`<div class="xrb">${oX(true)}</div>`:''}${LY('xray')}</div>`,cotton:()=>IM('cotton2'),roll:()=>IM('roll'),crutch:()=>IM('crutch'),pack:()=>IM('hotpack'),pill:()=>`<img src="${SP.g_gls}" alt="" draggable="false" style="width:80%;margin:auto;display:block">`,badge:()=>IM('medal')});

// 솔이는 이야기 안에서 늘 멜빵바지: 옷 없는 옛 포즈를 옷 입은 포즈로
const OUT={wait:'think',down:'point',up:'ask',jump:'happy',listen:'ask',five:'hi',flag:'cheer',w3:'run',w4:'run',left:'point',right:'point',d1:'hi',d2:'happy',d3:'clap',d4:'cheer2',band:'thumb',cup:'yum'};
{const _c=cine;cine=function(c){const K=_c(c),s0=K.src;K.src=(k,p)=>s0(k,k==='sol'&&OUT[p]&&SOLP[OUT[p]]?OUT[p]:p);return K}}

const s=document.createElement('style');s.textContent=`
.pjw,.bwl,.thm{position:relative;width:100%}.pjw img,.bwl img,.cpi{pointer-events:none}.pjs{position:absolute;left:30%;top:-34%;width:26%!important;height:auto;transform-origin:50% 92%}.cncups .cpi{width:31%;margin-top:-7%;pointer-events:auto;touch-action:none}
.bwc{position:absolute;width:34%;z-index:1}.thm b{position:absolute;left:18%;width:44%;top:30%;height:17%;display:grid;place-items:center;font-size:min(3.4vmin,17px);color:#0f3d17}.xrb{position:absolute;inset:8% 6%;overflow:hidden;border-radius:10px}.xrb svg{width:100%;height:100%;display:block}
.cnscr{left:12.5%!important;top:34%!important;width:63%!important;height:42%!important}
.cnem>img{height:1.15em;width:auto;display:block;pointer-events:none}
.cnshelf{background:url(${P('shelf')}) center/100% 100% no-repeat}.cnmat{background:url(${P('mat')}) center/100% 100% no-repeat}
.cndirt{background:url(${P('soilh')}) 50% 100%/contain no-repeat!important;border-radius:0!important}.cndirt.over{background:url(${P('mud1')}) 0 10%/62% auto no-repeat,url(${P('mud3')}) 100% 30%/64% auto no-repeat,url(${P('mud2')}) 40% 100%/70% auto no-repeat!important}
.cnball{background:url(${P('snowb')}) center/100% 100% no-repeat!important;box-shadow:none!important}
.cnblank{background:url(${P('blanket')}) 50% 0/100% 100% no-repeat!important;border:0!important;border-radius:0!important}
.cndoor{background:url(${P('door0')}) 50% 100%/contain no-repeat!important;border:0!important}.cndoor:after{display:none}.cndoor.open{transform:none!important;background-image:url(${P('door1')})!important}
.cnmachine{background:url(${P('tmach')}) 50% 100%/contain no-repeat!important;border:0!important;border-radius:0!important}.cnmachine i{display:none}.cnmachine b{left:28%!important;right:28%!important;top:auto!important;bottom:8%!important;height:5%!important}.cnmachine.on{animation:tw .25s infinite alternate}
.cnboard{background:url(${P('board')}) center/100% 100% no-repeat!important;border:0!important}.cndesk{background:linear-gradient(#e2ac6c,#c98d4f)!important;border-top:6px solid #f0c48c!important}
.cntbl{background:linear-gradient(#fff8ee 0 15%,transparent 15%),repeating-linear-gradient(90deg,#ff9a92 0 9%,#fff3ee 9% 18%)!important;box-shadow:inset 0 -10px 14px rgba(150,60,40,.18),0 -3px 0 rgba(150,60,40,.12)!important}
.cnhill{background:linear-gradient(#fff,#e3f1fb 40%,#d3e7f6)!important}.cnsled{width:44%!important}
.cncush>img{width:62%;margin:auto;scale:.7;transition:scale .3s;display:block}
.sy.onpatch img{width:100%}
/* 목욕 진흙·기저귀·쿠키 */
.mud{background:url(${P('mud1')}) center/contain no-repeat!important;box-shadow:none!important;border-radius:0!important}.mud:nth-child(2n){background-image:url(${P('mud2')})!important;rotate:80deg}.mud:nth-child(3n){background-image:url(${P('mud3')})!important;rotate:190deg}
.dpv{background:url(${P('dia0')}) center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;opacity:1!important;left:-16%!important;right:-16%!important}.dpv::before,.dpv::after{display:none!important}.dstain{display:none!important}.dwear .dpv{background-image:url(${P('dia1')})!important}
.odp{background:url(${P('dia0')}) center/contain no-repeat!important;box-shadow:none!important;border-radius:0!important}.odp i{display:none}
.ckbd{background:url(${SP.c6_pzboard&&SP.c6_board||P('shelf')}) center/100% 100% no-repeat!important;box-shadow:none!important;inset:0!important}.ckd{background:url(${P('dough0')}) center/100% 100% no-repeat!important;box-shadow:none!important;filter:drop-shadow(0 6px 3px rgba(90,50,0,.25))}.ckd.flat{background-image:url(${P('dough1')})!important}
.ckpin{background:none!important;box-shadow:none!important}.ckpin::before,.ckpin::after{content:none!important}.ckpin>img{position:absolute;left:50%;top:50%;width:var(--pw,240px);translate:-50% -50%;rotate:90deg}
/* 소방·낚시·로켓 */
.f2hyd>img{width:100%;display:block}.fs2dock{background:url(${P('dock')}) 100% 0/100% 100% no-repeat!important;height:auto!important;aspect-ratio:400/130;box-shadow:none!important;border-radius:0!important}
.fs2sea{position:absolute;left:0;right:0;top:36%;bottom:0;background:linear-gradient(rgba(150,225,255,.55),transparent 22%),url(${SP.bk_sea}) center 30%/cover;border-top:5px solid rgba(255,255,255,.75);z-index:0}
.bus4{pointer-events:none}.ev4 .sgn{left:calc(var(--u)*-.58)!important;bottom:calc(var(--u)*.92)!important}.ev4 .sgn::after{height:calc(var(--u)*.8)!important}.ev4 .wf4{z-index:2}.t2fc{z-index:3}.mzh{position:absolute;width:20px;height:20px;translate:-50% -50%;pointer-events:none}.cbar{width:max-content;transform-origin:0 50%!important}.cbar:has(i:nth-child(7)){scale:1}.ffj{position:absolute;translate:-50% -50%;font-size:min(22vmin,110px);line-height:1;z-index:5;pointer-events:none;transition:left .22s,top .22s;rotate:-14deg}.ffj.shk{animation:ffjs .5s}@keyframes ffjs{25%{rotate:-150deg}50%{rotate:-120deg}75%{rotate:-155deg}}.ffh{position:absolute;font-size:min(13vmin,62px);line-height:1;z-index:7;pointer-events:none;animation:hst 1s infinite}.ffd{position:absolute;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd98a,#c8792a);translate:-50% -50%;z-index:2;pointer-events:none}.it.fpk{display:flex!important;flex-direction:column;align-items:center;justify-content:space-between}.it.fpk>:first-child{width:74%!important;aspect-ratio:1;object-fit:contain}.rkmt{top:252px!important}
@media (orientation:landscape) and (max-height:620px){#start{display:grid!important;grid-template-columns:min(34vw,300px) min(48vw,430px);grid-template-rows:auto auto 1fr;justify-content:center;align-content:center;gap:4px 28px!important}#start .cbaby{grid-column:1;grid-row:1/4;width:min(58vh,30vw)!important;height:min(58vh,30vw)!important;place-self:center}#start h1{grid-column:2;font-size:clamp(28px,9vh,48px);text-align:center}#start .whoq{grid-column:2;margin:0 0 4px;text-align:center}#who{grid-column:2;width:100%!important}#start .whob{min-height:min(15vh,64px);font-size:clamp(19px,6vh,28px)}#start .whob.long{font-size:clamp(16px,5vh,22px)}.hnav{top:auto!important;bottom:10px!important;translate:none!important}}
@media (orientation:landscape) and (max-height:620px){.t2rs{left:auto!important;right:2%!important;width:min(21vw,190px)!important;top:104px!important;bottom:10px!important;height:auto!important}.t2cup{width:min(12vw,84px)!important}.fs2dock{width:44%!important}.fs2sol{left:34%!important}.ska[data-d]{left:auto!important;right:8px!important;margin:0!important;bottom:auto!important}.ska[data-d='◀']{left:8px!important;right:auto!important}.ska[data-d='▲']{top:calc(55% - 80px)!important}.ska[data-d='▼']{top:calc(55% + 80px)!important}.trtab{top:122px!important}.m2cart{right:3%!important;translate:0 0!important}.lk[style*="left: 21%"]{left:27%!important}.lk[style*="left: 79%"]{left:73%!important}.rkmt{left:8%!important;right:62%!important;top:62%!important}.rkbt{left:auto!important;right:9%!important;bottom:14%!important;translate:none!important}.f2tank{top:104px!important}.bldg{width:min(62vh,300px)!important;top:50%!important}
 .ear4{bottom:auto!important;right:auto!important;left:50%!important;top:66px!important;translate:-50% 0;scale:.78;transform-origin:50% 0}
 .ska:nth-of-type(n){opacity:.85}}
`;document.head.appendChild(s);

// 놀이별 손질
const after=(name,f)=>{};
{const _s=GAMES.find(x=>x.id==='cookie'),r=_s&&_s.run;}
const patch=(id,f)=>{const g=GAMES.find(x=>x.id===id);if(!g)return;const k=Object.keys(g).find(k=>typeof g[k]==='function');if(!k)return;const o=g[k];g[k]=function(c){const r=o.apply(this,arguments);try{f(c)}catch(e){console.warn(id,e)}return r}};
patch('cookie',c=>{const pin=stage.querySelector('.ckpin'),d=stage.querySelector('.ckd');if(pin){pin.innerHTML=`<img src="${P('pin')}" alt="">`;pin.style.setProperty('--pw',pin.offsetHeight*1.05+'px')}if(d){const ob=new MutationObserver(()=>{if(parseFloat(d.style.width)>58)d.classList.add('flat')});ob.observe(d,{attributes:true,attributeFilter:['style']});c.stops.push(()=>ob.disconnect())}});
patch('fire',()=>{const h=stage.querySelector('.f2hyd');if(h)h.innerHTML=`<img src="${P('hydrant')}" alt="" draggable="false">`});
patch('fish',()=>{const e=document.createElement('div');e.className='fs2sea';stage.insertBefore(e,stage.firstElementChild?stage.firstElementChild.nextSibling:null)});

// 단계 막대가 제목·단추와 겹치면 옆으로 비켜 준다(가로), ⓘ는 빈 자리로(세로)
const tidy=()=>{if(!document.getElementById('game').classList.contains('on'))return;const vis=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden',R4=e=>e.getBoundingClientRect(),hit=(a,b,m=4)=>a.left<b.right+m&&a.right>b.left-m&&a.top<b.bottom&&a.bottom>b.top;
  const bar=stage.querySelector('.cbar'),tt=document.getElementById('ttl');if(bar&&vis(tt)&&innerWidth>innerHeight){const b=R4(bar),t=R4(tt);if(hit(b,t,6)){const nl=t.right+8,rb=[...document.querySelectorAll('#tr .tb')].filter(vis).map(e=>R4(e).left).sort((a,b)=>a-b)[0]||innerWidth-90,w=bar.offsetWidth,sc=Math.min(1,(rb-nl-8)/w);bar.style.left=nl+w*sc/2+'px';bar.style.scale=sc}}
  const pi=document.querySelector('.pinfo');if(pi&&innerWidth<innerHeight){const O=[...document.querySelectorAll('#top .tb,#tr .tb,#tl .tb,#ttl')].filter(vis).map(R4),me=R4(pi);if(!pi.dataset.ok||O.some(o=>hit(me,o,0))){pi.dataset.ok=1;const w=pi.offsetWidth||44;for(const x of [innerWidth-104-w,innerWidth-14-w,innerWidth/2-w/2,104]){const r={left:x,right:x+w,top:30,bottom:64};if(!O.some(o=>hit(r,o,2))){pi.style.setProperty('left',x+'px','important');pi.style.setProperty('top','34px','important');break}}}}};
setInterval(tidy,350);setInterval(()=>{stage.querySelectorAll('.blb.on:not(.hnt),.stz.go:not(.hnt)').forEach(e=>{e.classList.add('hnt');if(e.classList.contains('blb'))e.dataset.ht='hold'});const gt=stage.querySelectorAll('.gtr');if(gt.length&&!stage.querySelector('.gtr.hnt')){gt[0].classList.add('hnt');gt[0].dataset.hto='.gbin'}},500);
// 색칠하기: 그림을 색 칸 위 빈 공간에 꽉 차게(가로 화면에서 손톱만 하게 나오던 것)
let c5;const fitC=()=>{const w=stage.querySelector('.cwrap'),p=stage.querySelector('.cpal'),cv=w&&w.querySelector('canvas');if(!cv||!p)return;const W0=stage.clientWidth,q=cv.width/cv.height,pt=p.offsetTop,wide=W0>stage.clientHeight,tt=document.getElementById('ttl'),pr=wide?Math.max(112,...[...document.querySelectorAll('#top .tb,#tl .tb,#tr .tb,#ttl')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect().right).filter(v=>v<W0*.55))+14:112;
  const o=[[wide?96:104,W0*.94],[16,W0-2*pr]].map(([t,mw])=>{const ww=Math.min(mw,(pt-t-22)*q);return[ww,t]}).sort((a,b)=>b[0]-a[0])[wide?0:0],k=Math.round(o[0])+'|'+Math.round(pt);if(w._k===k)return;w._k=k;w.style.width=o[0]+'px';w.style.top=o[1]+(pt-o[1]-10)/2+'px'};
c5=setInterval(fitC,200)}
