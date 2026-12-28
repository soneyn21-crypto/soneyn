// ---------- lift4 (12/24): 요리 도구·음식 그림 교체(제미나이 g_*) — 팬·냄비 통일, 진짜 패티·팬케이크, 차오르는 접시, 쌓는 햄버거, 유리컵, 싱크대 ----------
{const G=k=>SP['g_'+k],I=(k,cl='')=>`<img class="${cl}" src="${G(k)}" alt="" draggable="false">`;
const s=document.createElement('style');s.textContent=`
.ves.pan,.ves.pot{background:none!important;box-shadow:none!important;border:0!important}
.ves.pan::before,.ves.pan::after,.ves.pot::before{display:none!important}
.ves.pan{width:62%;left:43%}.ves.pot{width:62%}
.vart{position:absolute;z-index:-2;pointer-events:none;filter:drop-shadow(0 7px 0 rgba(120,70,20,.2))}
.ves.pan>.vart{left:-.7%;top:-1.3%;width:125.7%}.ves.pot>.vart{left:-16.9%;top:16.3%;width:133.7%}
.ves.pot::after{content:""!important;display:block!important;position:absolute;left:6%!important;top:23%!important;width:88%!important;height:54%!important;border-radius:50%;background:var(--liq,transparent);opacity:.88;z-index:-1;box-shadow:inset 0 6px 10px rgba(0,0,0,.14)}
.ves.pot.spv::after{display:none!important}
.ves.pan>.spvb{inset:auto;left:-2.3%;top:-6.8%;width:127.5%;height:101.4%;clip-path:ellipse(34% 28.5% at 41% 56%)}
.ves.pot>.spvb{inset:auto;left:-17%;top:11.9%;width:134%;height:95.2%;clip-path:ellipse(33.4% 27.6% at 50% 40%)}
.spvb img{object-fit:fill!important}
.fry.gf{background:none!important;box-shadow:none!important;border-radius:0;overflow:visible!important;aspect-ratio:1.43;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35));width:60%!important}
.fry.gf::after,.fry.gf>.edge,.fry.gf>.bb{display:none!important}
.fry.gf img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.fry.gf .f1{opacity:var(--ck)}.fry.gf .f2{opacity:0}.fry.gf.s1 .f2{opacity:1}.fry.gf.s1 .f0,.fry.gf.s1 .f1{opacity:0}
.fry.gf.patty .f1{opacity:calc(var(--ck)*.55)}
.dish.gmd{aspect-ratio:1}.gmd>img.gl{position:absolute;left:0;bottom:14%;width:100%;pointer-events:none;opacity:0;transition:opacity .25s}.gmd>img.gl.on{opacity:1}
.gmd{filter:drop-shadow(0 7px 0 rgba(120,70,20,.16))}.gmd.bw>img.gl{bottom:6%}
.gmd>.di{transition:opacity .2s}.gmd.eatn>.di,.gmd.eatn>.gx{opacity:0}
.gmd .gx{position:absolute;translate:-50% -50%;animation:pop2 .3s;pointer-events:none;z-index:5}.gmd .gsc{position:absolute;width:5%;aspect-ratio:1.3;border-radius:50%;border:3px solid #43a047;background:#d9f2b4;box-sizing:border-box;z-index:4;text-decoration:none}
.dish.burger .ly{background:none!important;box-shadow:none!important;border-radius:0!important;left:50%!important;right:auto!important;translate:-50% 50%;height:auto!important;width:74%}
.dish.burger .ly img{width:100%;display:block;pointer-events:none;filter:drop-shadow(0 3px 1px rgba(90,40,0,.22))}
.dish.burger .ly.lettuce{width:84%}.dish.burger .ly.cheese{width:80%}.dish.burger .ly.tomato{width:64%}.dish.burger .ly.pickle{width:58%}.dish.burger .ly.bun1{width:75%}
.dish.burger .gpl{position:absolute;left:0;bottom:0;width:100%}
.tray .it>.gti2{width:82%;height:82%;object-fit:contain;pointer-events:none}.gfly{width:min(26vmin,130px);pointer-events:none;filter:drop-shadow(0 6px 3px rgba(0,0,0,.2))}
.cupb.gg{inset:0 14%;border:0;border-radius:0;background:url(${G('gl0')}) center/contain no-repeat;box-shadow:none;overflow:visible;aspect-ratio:293/421;inset:auto;left:15%;top:0;width:70%}
.cupb.gg div{background:none!important;height:100%!important;bottom:0;left:0;right:0;overflow:hidden;clip-path:inset(calc(100% - var(--h,0%)) 0 0 0);transition:clip-path 1.2s .5s!important}
.cupb.gg div::before{content:"";position:absolute;inset:0;background:var(--jg) center/100% 100% no-repeat}
.jsink.gs{background:url(${G('sink')}) center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important}
`;document.head.appendChild(s);

// 팬·냄비: 어느 단계든 같은 그림. 재료는 타원 바닥 안에 놓인다
const _v=vessel;vessel=function(wk,kind,st){const v=_v(wk,kind,st);if(kind!=='pan'&&kind!=='pot')return v;const a=E('img','vart',null,v);a.src=G(kind==='pan'?'pane':'pote');a.alt='';
  v.pos=it=>{it.el.style.left=(kind==='pan'?48:50)+Math.cos(it.a)*it.r*100+'%';it.el.style.top=50+Math.sin(it.a)*it.r*(kind==='pan'?72:62)+'%'};st.items.forEach(it=>it.el&&v.pos(it));return v};
const fryArt=(f,what)=>{const pk=what==='pancake';f.classList.add('gf');f.insertAdjacentHTML('beforeend',I(pk?'bat0':'praw','f0')+I(pk?'bat1':'patty','f1')+I(pk?'bat2':'patty','f2'))};
{const _f=STEP.flip;STEP.flip=function(c,st,sc,done,what){_f(c,st,sc,done,what);const f=sc.querySelector('.fry');if(f)fryArt(f,what)}}

// 접시에 담기: 한 번 뜰 때마다 접시가 차오른다
const GMK={rice:'fr',soup:'sp',salad:'fs',potsoup:'ps',tomsal:'ts',pancake:'pk',berry:'pk'};
function gmDish(K){const d=document.createElement('div'),bw=K!=='fr'&&K!=='pk';d.className='dish gmd'+(bw?' bw':'')+(K==='pk'?' pancake':'');d.gmk=K;const L=[bw?'bowl':'plate',...(K==='pk'?['pk1','pk2','pk3']:[K+0,K+1,K+2])];d.innerHTML=L.map((k,i)=>I(k,'gl'+(i?'':' on'))).join('');
  d.lv=n=>[...d.querySelectorAll('.gl')].forEach((m,i)=>m.classList.toggle('on',i===n));d.gmf=q=>{const n=Math.max(0,Math.round((1-q)*3));d.classList.toggle('eatn',n<3);d.lv(n)};return d}
{const _p=STEP.plate;STEP.plate=function(c,st,sc,done,kind){const id=Object.keys(RECIPES).find(k=>RECIPES[k]===st.rcp),K=GMK[id];if(!K||kind==='row')return _p(c,st,sc,done,kind);
  const wk=work(sc),pk=K==='pk',src=vessel(wk,pk?'pan':st.vk||'bowl',pk?{items:[]}:st);if(pk){const f=E('div','fry fr2 pancake s1','',src);fryArt(f,'pancake')}else if(st.spv)spvOn(src,st.spv,K==='sp'?2:3);
  src.classList.add('psrc');src.style.left='24%';src.style.width=pk||src.classList.contains('pan')?'38%':'42%';src.style.top='46%';
  const d=st.dish=gmDish(K),w=E('div','dishw pdst',null,wk,{left:'75%',width:'48%',top:'50%'});w.appendChild(d);let n=0;
  ctip(sc,pk?'팬케이크를 접시로 옮겨요':'숟가락으로 떠서 접시에 담아요');
  tdrag(src,pk?`<div class="gfly">${I('bat2','jw100')}</div>`:K==='fr'&&SP.a_spoonrice?`<img class="jsi" src="${SP.a_spoonrice}" alt="">`:`<img class="gfly" src="${/sp|ps/.test(K)&&SP.a_ladle?SP.a_ladle:SP.a4_fspoon0||SP.a_spoon}" alt="">`,{ok:()=>n<3,drop:p=>{if(!inR(p,w,16))return false;d.lv(++n);d.classList.remove('pop2');void d.offsetWidth;d.classList.add('pop2');S.pop();const q=cen(d);fx(q.x,q.y-20,'✨',44);
    if(n>=3){src.style.opacity=.35;[523,659,784].forEach((f,i)=>tone(f,i*.1,.2,'triangle'));fx(q.x,q.y,'✨',90);K==='fr'?c.after(garnish,500):done()}else ctip(sc,pk?`한 장 더! (${n}/3)`:`한 숟가락 더! (${n}/3)`);return true}});
  function garnish(){ctip(sc,'예쁘게 꾸며 볼까요? 톡톡 눌러 올려요');const tr=E('div','tray',null,sc);let k=0;
    const EG=`<img src="${SP.egg_fry}" alt="" style="width:100%;display:block">`,KT='<svg class="gkt" viewBox="0 0 60 56"><path d="M30 50C8 34 6 18 16 12c7-4 12 0 14 6 2-6 7-10 14-6 10 6 8 22-14 38z" fill="none" stroke="#e53935" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',SC='<i class="gscs">'+'<u></u>'.repeat(9)+'</i>';
    [[`<img class="gti2" src="${SP.egg_fry}" alt="">`,'달걀 프라이',()=>E('div','gx',EG,d,{left:'50%',top:'40%',width:'38%'})],[SC,'송송 썬 파',()=>[[33,52],[67,50],[40,62],[60,63],[50,66],[28,60],[72,60],[45,55],[56,54]].forEach(([x,y],q)=>{const u=E('u','gsc',null,d,{left:x+'%',top:y+'%',translate:'-50% -50%'});u.classList.add('gx');u.style.animationDelay=q*.04+'s'})],[KT,'케첩 하트',()=>E('div','gx',KT,d,{left:'50%',top:'37%',width:'13%',zIndex:6})]].forEach(([ic,nm,put])=>{const it=E('div','it todo gti',ic,tr);it.onclick=()=>{if(it.classList.contains('used'))return;it.classList.add('used');it.classList.remove('todo');put();say(nm);S.drum();const q=cen(d);fx(q.x,q.y-10,'✨',36);
      if(++k>=3){tr.remove();confetti(16);ctip(sc,'와, 예쁜 볶음밥 완성!');c.after(done,900)}}})}}}

// 햄버거 쌓기: 진짜 재료 그림이 층층이
STEP.stack=function(c,st,sc,done){ctip(sc,'재료를 끌어다 차곡차곡 쌓아요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'74%'}),d=st.dish=document.createElement('div');d.className='dish burger';w.appendChild(d);d.innerHTML=I('plate','gpl');let y=33,n=0,z=2;
  const L={bun0:['bun0',9],patty:['patty',9],cheese:['chez',3],lettuce:['lett',4],tomato:['toma',4],pickle:['cucu',4],bun1:['bun1',0]};
  const lay=k=>{const [g,h]=L[k],to=y+(k==='bun1'?5:0),e=E('div','ly '+k,I(g),d,{bottom:'115%',zIndex:z++});requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.bottom=to+'%'));y+=h;c.after(()=>{S.drum();d.animate([{scale:'1 1'},{scale:'1.04 .95'},{scale:'1 1'}],{duration:220})},330)};lay('bun0');
  const tr=E('div','tray',null,sc);['patty','cheese','lettuce','tomato','pickle'].forEach(k=>{const it=E('div','it',I(L[k][0],'gti2'),tr);tdrag(it,`<div class="gfly">${I(L[k][0],'jw100')}</div>`,{ok:()=>!it.classList.contains('used'),drop:p=>{if(!inR(p,w,40))return false;it.classList.add('used');lay(k);if(++n==5){tr.remove();c.after(()=>{lay('bun1');const q=cen(w);fx(q.x,q.y-40,'✨',80);c.after(done,500)},300)}return true}})})};
s.textContent+='.jw100{width:100%;display:block}.stmp{position:fixed;width:min(9vmin,46px);aspect-ratio:1;border-radius:50%;background:radial-gradient(rgba(255,255,255,.85),rgba(255,255,255,0) 68%);pointer-events:none;z-index:60;animation:stmp 1.25s ease-out both}@keyframes stmp{from{transform:translate(-50%,0) scale(.4);opacity:0}30%{opacity:1}to{transform:translate(-40%,-90px) scale(1.7);opacity:0}}@media (orientation:portrait){.csc .tray:not(.ktr):has(>.it:nth-child(5)){flex-wrap:nowrap!important;gap:2vw!important;padding-left:2vw!important;padding-right:2vw!important}.csc .tray:not(.ktr):has(>.it:nth-child(5))>.it{width:min(17vw,96px)!important;height:min(17vw,96px)!important;min-width:0!important;flex:none}}';

// 주스 컵: 유리컵에 주스가 차오른다
{const _b=STEP.blend;STEP.blend=function(c,st,sc,done){const ps=st.pieces.slice();_b(c,st,sc,()=>{done()});const J=ps.includes('carrot')?'glc':ps.includes('orange')?'glo':'gls';
  const ob=new MutationObserver(()=>{const b=sc.querySelector('.cupb');if(!b||b.classList.contains('gg'))return;ob.disconnect();b.classList.add('gg');const i=b.firstChild;i.style.setProperty('--jg',`url(${G(J)})`);const m=new MutationObserver(()=>{if(parseFloat(i.style.height)>50){i.style.setProperty('--h','100%');m.disconnect()}});m.observe(i,{attributes:true,attributeFilter:['style']});c.stops.push(()=>m.disconnect())});ob.observe(sc,{childList:true,subtree:true});c.stops.push(()=>ob.disconnect())}}
SP.bush=G('bushw');
s.textContent+='@media (orientation:landscape) and (max-height:620px){.csc:has(.tray)>.big{left:77%!important;bottom:104px!important}#stage:has(.hc) .say,.csc:has(.hc) .say{left:18%!important;top:112px!important;max-width:33vw!important;white-space:normal!important}}';
// 숨은 별이 누르거나 끄는 것 위에 겹치면 빈 곳으로 비켜 준다
const bad=(x,y,e)=>[...stage.querySelectorAll('.mme,.mit,.hnt,.bus4,.ob4')].some(n=>{const r=n.getBoundingClientRect();return r.width&&r.width*r.height<innerWidth*innerHeight*.3&&x>r.left-16&&x<r.right+16&&y>r.top-16&&y<r.bottom+16})||document.elementsFromPoint(x,y).some(n=>{if(n===e||e.contains(n)||n===stage||!stage.contains(n)&&!n.closest('#tr,#tl,.tb'))return false;const r=n.getBoundingClientRect();if(r.width*r.height>innerWidth*innerHeight*.3&&!n.matches('.cnv'))return false;return n._h||n._c||n.matches('.mme,.hnt,.todo,.cncap,.qq4,.qt4,.wn4,.cnv,button,.it,.tray,.todo,.spr,[data-to],img,.cbar')});
setInterval(()=>{const e=document.querySelector('#stage .hstar');if(!e||e.got)return;const cp=document.querySelector('#stage .cn .cncap'),cq=document.querySelector('#stage .cnv');if(cp&&cq){const q=stage.getBoundingClientRect(),a=cp.getBoundingClientRect(),sd=a.left>cq.getBoundingClientRect().right-8;e.dataset.x||(e.dataset.x=R(.12,.88));const x=sd?a.left+a.width*(.15+.6*e.dataset.x)-q.left:q.width*e.dataset.x,y=sd?a.top-q.top-34:(a.bottom-q.top+q.height)/2;e.style.left=x+'px';e.style.top=Math.min(y,q.height-22)+'px';return}const hit=(x,y)=>[[0,0],[-24,-24],[24,-24],[-24,24],[24,24]].some(([a,b])=>bad(x+a,y+b,e)),r=e.getBoundingClientRect();if(!hit(r.left+r.width/2,r.top+r.height/2))return;const q=stage.getBoundingClientRect();for(let i=0;i<24;i++){const x=q.left+q.width*R(.06,.94),y=q.top+q.height*R(.3,.94);if(!hit(x,y)){e.style.left=(x-q.left)/q.width*100+'%';e.style.top=(y-q.top)/q.height*100+'%';return}}},300)}
// 작은 창·낮은 가로 화면에서 겹치던 것들
{const s=document.createElement('style');s.textContent=`
@media (max-height:620px){.f3rec{top:12px!important;right:112px!important}.smt{flex-wrap:nowrap!important;gap:8px!important;padding:10px 8px!important}.smt .it{width:min(10.6vw,72px)!important;height:min(10.6vw,72px)!important;min-width:0!important;flex:none;font-size:min(6.4vw,42px)!important}.smt .it.sel{outline-width:4px}}
@media (max-height:620px) and (max-width:700px){.qq4{margin-top:8px;font-size:18px!important;padding:6px 16px!important}.ear4{bottom:auto!important;right:auto!important;left:50%!important;top:92px!important;translate:-50% 0;scale:.8;transform-origin:50% 0}.trtab{top:134px!important;left:4px!important}.trtab button{width:66px!important;min-width:0!important;padding:8px 2px!important;font-size:15px!important;white-space:normal!important;line-height:1.2;height:auto!important;min-height:52px}}
#stage:has(.f3rec) .sun{top:1%!important;left:34%!important;right:auto!important;scale:.72;transform-origin:50% 0}

@media (orientation:portrait) and (min-height:621px){.trtab{top:156px!important}.trtab~.say{top:216px!important}}
`;document.head.appendChild(s)}
// ---------- 터치 진동: 손끝 느낌을 동작마다 다르게 ----------
{if(SET.vib===undefined)SET.vib=true;
let lastT=0,busyTo=0,pri=0,sw=null;const IOS=!navigator.vibrate&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&'ontouchend'in document;
if(IOS){sw=document.createElement('label');sw.setAttribute('aria-hidden','true');sw.style.cssText='position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';sw.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.appendChild(sw)}
// p=세기 순위: 센 진동이 울리는 동안 약한 진동이 끊지 않게
const buzz=(v,p=0)=>{if(!SET.vib||document.hidden)return;const n=performance.now();if(n<busyTo&&p<=pri)return;try{if(navigator.vibrate){if(!navigator.vibrate(v))return}else if(sw&&p>0)sw.click();else return}catch(e){return}pri=p;busyTo=n+(Array.isArray(v)?v.reduce((a,b)=>a+b,0):v)+25;(window.__vb=window.__vb||[]).length<200&&window.__vb.push(v)};window.__buzz=buzz;
addEventListener('pointerdown',e=>{if(!e.isPrimary)return;lastT=performance.now();const t=e.target;if(!(t instanceof Element))return;const b=t.closest('button,.it,.todo,.spr,.hcard,[data-to],[data-lock]')||(t._h||t._c?t:null);buzz(b?22:10)},{capture:true,passive:true});
addEventListener('pointermove',e=>{if(e.isPrimary&&(e.buttons||e.pointerType==='touch'))lastT=performance.now()},{capture:true,passive:true});
addEventListener('click',()=>{if(sw)buzz(10,1)},{capture:true});
// 소리와 짝을 이루는 진동. 손을 댄 지 얼마 안 됐을 때만(저절로 나는 소리에는 울리지 않음)
const V={pop:[20,1,600],scrub:[14,1,250],drum:[26,2,600],chop:[24,2,600],splash:[18,1,600],squeak:[16,1,500],boing:[[22,35,22],2,900],ding:[[24,45,36],3,2500],cheer:[[25,50,25,50,60],4,6000]};let sc=0;
for(const k in V)if(S[k]){const f=S[k],[v,p,w]=V[k];S[k]=function(...a){const n=performance.now();if(n-lastT<w&&(k!=='scrub'||n-sc>110)){if(k==='scrub')sc=n;buzz(v,p)}return f.apply(this,a)}}
const _w=win;win=function(msg,c){const cc=c||RUN,go=cc&&cc.alive&&!cc.won;_w(msg,c);if(go&&cc.won)buzz([35,60,35,60,90],5)};
const _st=settings;settings=function(){_st();const t=document.querySelector('.set .tg');if(!t)return;const l=document.createElement('label');l.innerHTML=`👆 터치 진동 <span class="tg${SET.vib?' on':''}" data-k="vib"></span>`;t.closest('label').after(l);l.querySelector('.tg').onclick=e=>{SET.vib=!SET.vib;e.target.classList.toggle('on',SET.vib);saveSet();buzz(40,9)}};$('setb').onclick=()=>settings()}
