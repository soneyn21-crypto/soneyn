// ===== 2단계: 솔이네 집(메인) — hubDraw의 첫 화면을 집으로 바꿈. 기존 분류 화면은 '서랍'으로 =====
const HROOMS=[
  {id:'living',n:'거실',bg:'h_living',ar:16/9,hs:[
    {x:12,y:24,w:14,go:['game','puzzle'],t:'그림 퍼즐'},{x:18,y:64,w:22,go:['cat','tale'],t:'이야기 극장'},
    {x:59,y:40,w:10,go:['grow'],t:'키 재기'},{x:86,y:46,w:13,go:['map'],t:'동네 나들이'},
    {em:'🐠',x:44,y:80,w:10,go:['cat','sea'],t:'바다 놀이'},{x:71,y:63,w:9,go:['cat','cook'],t:'요리 놀이'}]},
  {id:'kitchen',n:'주방',bg:'bgkit',ar:1.5,hs:[
    {img:'fr_closed',x:12,y:62,w:17,go:['cat','cook'],t:'요리 놀이'},{em:'🥣',x:58,y:80,w:9,go:['game','meal'],t:'밥 먹이기'},
    {em:'🍼',x:72,y:80,w:8,go:['game','milk'],t:'우유 먹이기'},{em:'🍦',x:88,y:76,w:9,go:['game','icecream'],t:'아이스크림 가게'}]},
  {id:'bath',n:'욕실',bg:'bgbath',ar:1.5,hs:[
    {img:'tb_front',x:26,y:76,w:30,go:['game','bath'],t:'목욕하기'},{img:'b2_brush',x:78,y:56,w:8,go:['game','teeth'],t:'양치하기'},
    {img:'b2_soap',x:84,y:82,w:10,go:['game','dish'],t:'설거지'}]},
  {id:'bed',n:'침실',bg:'h_bed',ar:16/9,hs:[
    {x:22,y:55,w:32,go:['game','sleep'],t:'재우기'},{x:50,y:46,w:13,go:['cat','tale'],t:'이야기 책'},
    {x:93,y:53,w:10,go:['game','dress'],t:'옷장'},{em:'👶',x:68,y:82,w:9,go:['game','diaper'],t:'별이 기저귀'}]},
  {id:'play',n:'놀이방',bg:'h_play',ar:16/9,hs:[
    {x:13,y:62,w:20,go:['cat','play'],t:'팡팡 놀이'},{x:32,y:38,w:12,go:['cat','art'],t:'그림 공방'},
    {x:49,y:45,w:12,go:['cat','learn'],t:'똑똑 놀이'},{x:69,y:47,w:17,go:['game','whack'],t:'별이랑 까꿍'},
    {x:90,y:56,w:13,go:['cat','music'],t:'음악 놀이'},{em:'🧱',x:32,y:82,w:9,go:['game','blocks'],t:'블록 쌓기'}]},
  {id:'yard',n:'마당',bg:'h_yard',ar:16/9,hs:[
    {x:15,y:49,w:20,go:['cat','ani'],t:'동물 친구'},{x:43,y:50,w:16,go:['game','farm'],t:'텃밭 농장'},
    {x:83,y:42,w:13,go:['map'],t:'동네 나들이'},{em:'🚗',x:64,y:80,w:10,go:['cat','ride'],t:'탈것 놀이'},{em:'🛒',x:28,y:82,w:9,go:['cat','life'],t:'생활 놀이'}]}];
const HMAP=[['🏪','마트','game','mart'],['🏥','병원','game','hospital'],['🌾','농장','game','farm'],['🐟','바닷가','cat','sea'],['🎡','놀이공원','game','seek'],['🚒','소방서','cat','ride'],['🍦','아이스크림','game','icecream'],['🌳','공원','game','hide']];
const HSI={h:'st_bread',c:'st_drop',s:'st_moon',m:'st_heart'},hsi=k=>SP[HSI[k]]?`<img src="${SP[HSI[k]]}" alt="">`:HSTAT.find(x=>x[0]===k)[1];
const HSTAT=[['h','🍞','배고파요','kitchen',['meal','milk','c_rice','c_soup','c_salad','c_pizza','c_burger','c_juice','c_pancake','c_kimbap','cake','cookie','lunch','c_berry','c_potsoup','c_tomsal','c_carjuice']],
  ['c','💧','씻고 싶어요','bath',['bath','teeth','diaper']],['s','🌙','졸려요','bed',['sleep']],['m','💗','놀고 싶어요','play',null]];
const HQ=['puzzle','guard','c_kimbap','seek','blocks','fish','mart','hospital','farm','balloon','memory','rescue','c_pancake','bath','meal','sleep','t_lemon','t_snow','q_color','smash','maze','icecream','cake','draw'];
let HROOM=+LS.get('hroom',0)||0,HFROM=null;
const hday=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function hstat(){const now=Date.now();const st=SAVE.st||(SAVE.st={h:80,c:80,s:80,m:80,t:now});const hr=Math.min(48,(now-st.t)/36e5);if(hr>0.02){st.h=Math.max(10,st.h-hr*8);st.c=Math.max(10,st.c-hr*5);st.s=Math.max(10,st.s-hr*6);st.m=Math.max(10,st.m-hr*4);st.t=now}return st}
function hquests(){if(!SAVE.q||SAVE.q.d!==hday()){const ok=HQ.filter(id=>GAMES.find(g=>g.id===id));SAVE.q={d:hday(),ids:shuf(ok).slice(0,3),done:[]};save()}return SAVE.q}
function hfavs(){const lg=SAVE.plog||{},lim=Date.now()-14*864e5,sc=Object.entries(lg).map(([k,v])=>[k,(v||[]).filter(t=>t>lim).length]).filter(x=>x[1]&&GAMES.find(g=>g.id===x[0])).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const d=['puzzle','guard','c_kimbap','seek','t_lemon'];for(const x of d)if(sc.length<5&&!sc.includes(x))sc.push(x);return sc.slice(0,5)}
function hgo(go){S.tap();if(go[0]==='game'){HFROM='house';open(go[1])}else if(go[0]==='cat'){HFROM='house';VIEW=go[1];hubDraw();$('hub').scrollTop=0}else if(go[0]==='map')hmap();else if(go[0]==='grow')hgrow()}
function hgrow(){const n=Object.values(SAVE.clear||{}).reduce((a,b)=>a+b,0),cm=80+Math.min(40,Math.floor(n/3));const b=pop(`<div class="rib c-pink">📏 솔이 키 재기</div><div class="hgw"><div class="hgr">${BABY}</div><div class="hgm"><b>${cm}cm</b><span>놀이를 ${n}번 했어요!</span><span>3번 더 하면 1cm 자라요</span></div></div><div class="row2" style="margin-top:12px"><button class="k3 pill c-green" id="hgx">✔ 좋아요</button></div>`);$('popb').classList.add('wr');b.querySelector('.hgr').dataset.p='cheer2';S.cheer&&S.cheer();say('우와, 솔이가 '+cm+'센티미터나 컸어요!');b.querySelector('#hgx').onclick=()=>{S.tap();unpop()}}
function hmap(){const b=pop(`<div class="rib c-green">🚌 붕이 버스 타고 어디 갈까?</div><div class="hmap">${HMAP.map(([e,n,k,id],i)=>`<button class="k3 hmb c-white" data-i="${i}"><i>${e}</i><span>${n}</span></button>`).join('')}</div><div class="row2" style="margin-top:14px"><button class="k3 pill c-pink" id="hmx">🏠 집에 있을래</button></div>`);$('popb').classList.add('wr');say('붕이 버스 타고 어디 갈까요?');
  b.querySelector('#hmx').onclick=()=>{S.tap();unpop()};b.querySelectorAll('.hmb').forEach(x=>x.onclick=()=>{const m=HMAP[+x.dataset.i];unpop();S.tap();say(m[1]+'에 가요! 빵빵!');hgo([m[2],m[3]])})}
function hpan(scn,px){const W=innerWidth,sw=scn.offsetWidth;px=Math.max(W-sw,Math.min(0,px));scn._px=px;scn.style.transform=`translateX(${px}px)`}
function hlay(h,rm){const scn=h.querySelector('.hscn'),W=h.clientWidth,H=h.clientHeight;let w=W,hh=W/rm.ar;if(hh<H){hh=H;w=H*rm.ar}scn.style.width=w+'px';scn.style.height=hh+'px';scn.style.top=(H-hh)*.6+'px';scn._pan=w>W+20;hpan(scn,(W-w)/2);
  const pm=h.querySelector('.hpm');pm&&pm.remove();if(scn._pan){const p=E('div','hpm','👈 밀어서 구경 👉',h);setTimeout(()=>p.remove(),2600)}}
function hpos(){const h0=document.getElementById('house');if(h0){h0.style.top='0px';return}const hb=$('hbody'),hh=document.querySelector('#hub .hh');const t=hh?hh.getBoundingClientRect().bottom:0;const h=document.getElementById('house');if(h)h.style.top=Math.max(0,t)+'px'}
function houseDraw(){const old=document.getElementById('house');old&&old.remove();const st=hstat(),q=hquests(),rm=HROOMS[HROOM],port=innerHeight>innerWidth*1.05;
  const h=E('div','',null,$('hub'));h.id='house';h.className='house'+(rm.yard?' yard':'');
  h.innerHTML=`<div class="hscn"><img class="hbgi" src="${SP[rm.bg]||''}" alt=""><div class="hspots">${rm.hs.map((s,i)=>`<button class="hsp${s.img||s.em?'':' inv'}${q.ids.includes(s.go[1])&&!q.done.includes(s.go[1])?' want':''}" data-i="${i}" style="--x:${s.x}%;--y:${s.y}%;--w:${s.w}" aria-label="${s.t}">${s.img&&SP[s.img]?`<img src="${SP[s.img]}" alt="">`:s.em?`<i>${s.em}</i>`:''}<span>${s.t}</span></button>`).join('')}</div></div>
  <div class="htop"><button class="k3 hav c-white" aria-label="친구 바꾸기">${USER?USER.e:'🙂'}<small>${USER?USER.n:''}</small></button><div class="hsc">${SP.rw_coin?`<img src="${SP.rw_coin}" alt="">`:'⭐'} ${SAVE.stars}</div><button class="k3 cb3 c-green hset" aria-label="설정">⚙️</button></div>
  <div class="hfav">${hfavs().map(id=>{const g=GAMES.find(x=>x.id===id);return `<button class="k3 hfv c-white" data-id="${id}" aria-label="${g.name}"><i>${g.icon}</i></button>`}).join('')}</div>
  <div class="hst">${HSTAT.map(([k,e,n])=>`<div class="hs1${st[k]<35?' low':''}" data-k="${k}"><i>${hsi(k)}</i><b style="--v:${Math.round(st[k])}%"></b></div>`).join('')}</div>
  <div class="hrn k3 pill c-white">${rm.n}</div>
  <div class="hsol">${BABY}</div><div class="hbyeol">${friend('bunny','front')}</div><div class="hbub"></div>
  <button class="k3 cb3 c-white hnav hl" aria-label="왼쪽 방">◀</button><button class="k3 cb3 c-white hnav hr" aria-label="오른쪽 방">▶</button>
  <div class="hbar"><div class="hq">${q.ids.map(id=>{const g=GAMES.find(x=>x.id===id);return `<button class="k3 hqc c-${q.done.includes(id)?'green':'yellow'}" data-id="${id}"><i>${g.icon}</i>${q.done.includes(id)?'<b>✔</b>':''}</button>`}).join('')}</div><button class="k3 hdr c-purple" aria-label="모든 놀이 서랍"><i>🗄️</i><span>서랍</span></button></div>
  <div class="hdots">${HROOMS.map((r,i)=>`<i class="${i===HROOM?'on':''}"></i>`).join('')}</div>`;
  h.querySelector('.hav').onclick=()=>{S.tap();showStart()};h.querySelector('.hset').onclick=()=>{$('setb').click()};hpos();hlay(h,rm);const sol=h.querySelector('.hsol .baby')||h.querySelector('.hsol svg');
  // 상태가 낮으면 솔이 머리 위에 부탁 말풍선
  const low=HSTAT.filter(([k])=>st[k]<35).sort((a,b)=>st[a[0]]-st[b[0]])[0],bub=h.querySelector('.hbub');
  if(low){bub.innerHTML=`<i>${hsi(low[0])}</i>`;bub.classList.add('on');bub.onclick=()=>{S.tap();say(low[2]+'! '+HROOMS.find(r=>r.id===low[3]).n+'에 가 볼까요?');const ri=HROOMS.findIndex(r=>r.id===low[3]);if(ri!==HROOM){HROOM=ri;LS.set('hroom',HROOM);houseDraw()}}}
  const sp=h.querySelector('.hsol');const pose=k=>{const b=sp.querySelector('svg')?.parentElement||sp;sp.dataset.p=k};pose(low?(low[0]==='s'?'think':low[0]==='h'?'think':low[0]==='c'?'cry':'shy'):'idle');
  sp.onclick=()=>{const L=[['cheer2','히히, 간지러워!'],['happy','나랑 놀자!'],['peek','까꿍!'],['wow','우와!'],['thumb','최고야!'],['run','달리기 시합!']],x=L[RI(L.length)];pose(x[0]);sp.classList.remove('hop');void sp.offsetWidth;sp.classList.add('hop');S.boing&&S.boing();say(x[1]);clearTimeout(sp._t);sp._t=setTimeout(()=>pose('idle'),1600);if(SAVE.st){SAVE.st.m=Math.min(100,SAVE.st.m+2);save()}};
  h.querySelectorAll('.hsp').forEach(b=>b.onclick=()=>{const s=rm.hs[+b.dataset.i];b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');say(s.t);setTimeout(()=>hgo(s.go),280)});
  h.querySelectorAll('.hfv,.hqc').forEach(b=>b.onclick=()=>{const g=GAMES.find(x=>x.id===b.dataset.id);say(g.name);hgo(['game',g.id])});
  h.querySelectorAll('.hs1').forEach(b=>b.onclick=()=>{const s=HSTAT.find(x=>x[0]===b.dataset.k);S.tap();say(st[s[0]]<35?s[2]:'좋아요!')});
  const mv=d=>{S.tap();HROOM=(HROOM+d+HROOMS.length)%HROOMS.length;LS.set('hroom',HROOM);houseDraw();say(HROOMS[HROOM].n)};
  h.querySelector('.hl').onclick=()=>mv(-1);h.querySelector('.hr').onclick=()=>mv(1);
  h.querySelector('.hdr').onclick=()=>{S.tap();HFROM='drawer';VIEW='__drawer';hubDraw()};
  let sx=null,px0=0,moved=false;const scn=h.querySelector('.hscn');h.addEventListener('pointerdown',e=>{if(e.target.closest('.htop,.hbar,.hnav,.hfav,.hsol,.hbyeol'))return;sx=e.clientX;px0=scn._px||0;moved=false});
  h.addEventListener('pointermove',e=>{if(sx==null||!scn._pan)return;const dx=e.clientX-sx;if(Math.abs(dx)>8)moved=true;hpan(scn,px0+dx)});
  h.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(!scn._pan&&Math.abs(dx)>70&&!e.target.closest('.hsp'))mv(dx<0?1:-1)});
  h.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  // 별이는 혼자 왔다 갔다
  const by=h.querySelector('.hbyeol');let bx=24;clearInterval(window.__hby);window.__hby=setInterval(()=>{if(!by.isConnected){clearInterval(window.__hby);return}bx=Math.random()<.5?R(8,30):R(62,86);by.style.left=bx+'%';by.firstElementChild&&(by.firstElementChild.style.transform=bx>50?'scaleX(-1)':'')},5200);
  by.onclick=()=>{S.pop();by.classList.remove('hop');void by.offsetWidth;by.classList.add('hop');say(['나도 나도!','언니 놀자~','우와~'][RI(3)],'bunny')}}
// hubDraw 감싸기: VIEW 없으면 집, '__drawer'면 예전 분류 화면(서랍)
{const _hd=hubDraw;hubDraw=function(){const h=document.getElementById('house');
  if(!VIEW){_hd();houseDraw();return}h&&h.remove();clearInterval(window.__hby);
  if(VIEW==='__drawer'){VIEW=null;_hd();VIEW='__drawer';const hb=$('hbody');const bk=document.createElement('div');bk.className='ctitle';bk.innerHTML='<button class="k3 cb3 c-white" id="hback" aria-label="집으로">🏠</button><div class="k3 pill c-purple">🗄️ 모든 놀이 서랍</div>';hb.prepend(bk);$('hback').onclick=()=>{S.tap();VIEW=null;HFROM=null;hubDraw()};
    hb.querySelectorAll('.tile[data-c]').forEach(t=>t.addEventListener('click',()=>{HFROM='drawer'},true));return}
  _hd();const b=$('back');if(b)b.onclick=()=>{S.tap();VIEW=HFROM==='drawer'?'__drawer':null;hubDraw()}};}
addEventListener('resize',()=>{if(document.getElementById('house')){clearTimeout(window.__hrs);window.__hrs=setTimeout(()=>{if(!VIEW&&$('hub').classList.contains('on'))houseDraw()},250)}});
// 놀이를 끝내면: 상태 회복 + 오늘의 부탁 체크 + 놀이 기록(자주 하는 놀이)
{const _w=win;win=function(msg,c){try{if(CUR&&c&&!c.won){const id=CUR.id,st=hstat();(SAVE.plog=SAVE.plog||{})[id]=((SAVE.plog[id]||[]).concat(Date.now())).slice(-30);
  HSTAT.forEach(([k,e,n,r,ids])=>{if(ids&&ids.includes(id))st[k]=Math.min(100,st[k]+45)});st.m=Math.min(100,st.m+15);
  const q=hquests();if(q.ids.includes(id)&&!q.done.includes(id)){q.done.push(id);SAVE.stars+=1;give('quest',1,'💌');if(q.done.length===3){SAVE.stars+=3;give('quest3',3,'🎁')}}save()}}catch(e){console.error(e)}return _w(msg,c)}}
{const s=document.createElement('style');s.textContent=`
.house{position:fixed;left:0;right:0;bottom:0;z-index:2;overflow:hidden;touch-action:none;user-select:none}
.house .hbg{position:absolute;inset:0;background-size:cover;background-position:center 60%}
.house.yard{background:linear-gradient(#9fdcff 0,#d6f1ff 45%,#8fdc6a 45%,#6cc24a 100%)}.hyard .hfence{position:absolute;left:0;right:0;top:36%;height:12%;background:repeating-linear-gradient(90deg,#fff 0 22px,transparent 22px 40px);border-bottom:10px solid #fff;opacity:.9}
.hfav{position:absolute;left:50%;top:84px;translate:-50% 0;display:flex;gap:8px;z-index:5}
.hfv{width:min(13vw,72px);height:min(13vw,72px);border-radius:20px;padding:0}.hfv i{font-size:min(8vw,42px);font-style:normal}
.hst{position:absolute;left:10px;top:calc(min(13vw,72px) + 96px);display:flex;flex-direction:column;gap:6px;z-index:5}
.hs1{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.85);border-radius:20px;padding:4px 10px 4px 6px;box-shadow:0 3px 0 rgba(0,0,0,.08)}.hs1 i{font-size:24px;font-style:normal}.hs1 b{width:56px;height:12px;border-radius:6px;background:linear-gradient(90deg,#7bd88f var(--v),#e8e8e8 0)}.hs1.low{animation:pulse2 1s infinite}.hs1.low b{background:linear-gradient(90deg,#ff8a8a var(--v),#eee 0)}
.hrn{position:absolute;right:10px;top:calc(min(13vw,72px) + 96px);z-index:5;font-size:22px;padding:4px 18px;height:auto}
.hspots .hsp{position:absolute;translate:-50% -50%;width:calc(var(--s)*1vmin + 30px);min-width:80px;aspect-ratio:1;background:none;border:0;padding:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;filter:drop-shadow(0 6px 6px rgba(0,0,0,.18))}
.hsp img{width:100%;height:100%;object-fit:contain}.hsp i{font-size:calc(var(--s)*.85vmin + 26px);font-style:normal;line-height:1}
.hsp span{position:absolute;bottom:-8px;white-space:nowrap;background:#fff;border-radius:12px;padding:1px 10px;font-size:15px;color:#7a4a6a;box-shadow:0 2px 0 #e8c6d8;opacity:.9}
.hsp.want::before{content:"";position:absolute;inset:-10%;border-radius:50%;box-shadow:0 0 0 5px #fff,0 0 26px 12px #fff38a;animation:pulse2 1s infinite;z-index:-1}
.hsp.hop,.hsol.hop,.hbyeol.hop{animation:hhop .4s}@keyframes hhop{40%{scale:1.15 .88;translate:-50% calc(-50% - 10px)}}
.hsol{position:absolute;left:50%;bottom:calc(min(16vh,120px) + 2%);translate:-50% 0;width:min(46vw,36vh,330px);z-index:4}.hsol.hop{animation:hhop2 .4s}@keyframes hhop2{40%{translate:-50% -16px;scale:1.06 .94}}
.hsol svg{width:100%;display:block}
.hbyeol{position:absolute;left:24%;bottom:calc(min(16vh,120px) + 3%);width:min(18vw,15vh,140px);z-index:4;transition:left 2.4s ease-in-out;translate:-50% 0}.hbyeol img{width:100%;transition:transform .3s}
.hbub{position:absolute;left:calc(50% + min(14vw,11vh,100px));bottom:calc(min(16vh,120px) + min(40vw,32vh,300px));z-index:6;width:76px;height:66px;border-radius:50%;background:#fff;box-shadow:0 4px 0 #e8c6d8;display:none;align-items:center;justify-content:center;animation:hbub 1.4s ease-in-out infinite}
.hbub::after{content:"";position:absolute;left:12px;bottom:-12px;border:10px solid transparent;border-top-color:#fff}.hbub.on{display:flex}.hbub i{font-size:38px;font-style:normal}@keyframes hbub{50%{translate:0 -6px}}
.hnav{position:absolute;top:50%;translate:0 -50%;z-index:5;width:72px;height:72px;font-size:30px}.hnav.hl{left:8px}.hnav.hr{right:8px}
.hbar{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;align-items:flex-end;gap:12px;z-index:6;padding:0 10px}
.hq{display:flex;gap:8px;background:rgba(255,255,255,.7);border-radius:26px;padding:8px}.hqc{width:min(17vw,84px);height:min(17vw,84px);border-radius:22px;position:relative;padding:0}.hqc i{font-size:min(9vw,44px);font-style:normal}.hqc b{position:absolute;right:-4px;top:-6px;background:#fff;color:#2f9e4a;border-radius:50%;width:28px;height:28px;font-size:18px;line-height:28px}
.hdr{width:min(19vw,96px);height:min(19vw,96px);border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0}.hdr i{font-size:min(9vw,44px);font-style:normal}.hdr span{font-size:16px}
.hdots{position:absolute;left:50%;bottom:calc(min(17vw,84px) + 34px);translate:-50% 0;display:flex;gap:8px;z-index:6}.hdots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.6)}.hdots i.on{background:#ff8fbd;width:24px;border-radius:6px}
.hmap{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}.hmb{height:110px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px}.hmb i{font-size:48px;font-style:normal}.hmb span{font-size:16px}
@media (orientation:portrait){.hmap{grid-template-columns:repeat(2,1fr)}}
#hub:has(#house) #hbody,#hub:has(#house) .hh{display:none}
.htop{position:absolute;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;align-items:center;z-index:6;pointer-events:none}.htop>*{pointer-events:auto}
.hav{height:64px;border-radius:32px;padding:0 14px 0 8px;font-size:34px;display:flex;align-items:center;gap:6px}.hav small{font-size:18px}
.hsc{background:#fff;border-radius:24px;padding:6px 14px;font-size:22px;box-shadow:0 3px 0 #e8c6d8;margin-left:auto;margin-right:8px}.hset{width:60px;height:60px;font-size:28px}
`;document.head.appendChild(s)}
hubDraw();

{const s=document.createElement('style');s.textContent=`@media (orientation:landscape) and (max-height:520px){.hfav{top:8px}.hst,.hrn{top:84px}.hst .hs1 b{width:40px}}`;document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`
.hspots .hsp{left:var(--x);top:var(--y);width:calc(var(--s)*1.1vmin + 46px);min-width:96px}
.hsp i{font-size:calc(var(--s)*1vmin + 40px)}
.hst{left:50%;translate:-50% 0;top:calc(min(13vw,72px) + 96px);flex-direction:row;gap:6px}.hst .hs1{padding:3px 8px 3px 5px}.hst .hs1 b{width:34px}.hst .hs1 i{font-size:22px}
.hrn{right:auto;left:50%;translate:-50% 0;top:auto;bottom:calc(min(17vw,84px) + 50px);font-size:20px}
.hdots{bottom:calc(min(17vw,84px) + 30px)}
@media (orientation:landscape){.hspots .hsp{top:calc(16% + var(--y)*.66)}.hsol{width:min(30vw,44vh,330px);bottom:calc(min(12vh,90px) + 4%)}.hbyeol{width:min(12vw,20vh,140px);bottom:calc(min(12vh,90px) + 5%)}
 .hqc{width:min(11vh,72px);height:min(11vh,72px)}.hdr{width:min(12vh,80px);height:min(12vh,80px)}.hbar{bottom:6px}.hrn{bottom:calc(min(11vh,72px) + 34px)}.hdots{bottom:calc(min(11vh,72px) + 20px)}
 .hbub{bottom:calc(min(12vh,90px) + min(28vw,40vh,300px));left:calc(50% + min(10vw,14vh,100px))}}
@media (orientation:landscape) and (max-height:520px){.hst{top:84px;left:auto;right:10px;translate:none}}
`;document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`
.house .hscn{position:absolute;left:0;top:0;z-index:1;transition:transform .05s linear}.house .hbgi{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.house .hspots{position:absolute;inset:0}
.house .hspots .hsp{left:var(--x)!important;top:var(--y)!important;width:calc(var(--w)*1%);min-width:84px;aspect-ratio:1}
.house .hsp.inv{border-radius:24px}.house .hsp.inv::after{content:"";position:absolute;inset:4%;border-radius:22px;border:4px dashed rgba(255,255,255,.75);animation:hinv 2.4s ease-in-out infinite}
@keyframes hinv{0%,100%{opacity:.35}50%{opacity:1;box-shadow:0 0 20px 6px rgba(255,255,200,.7)}}
.house .hsp i{font-size:min(9vmin,64px)}
.hpm{position:absolute;left:50%;top:50%;translate:-50% -50%;z-index:20;background:rgba(0,0,0,.45);color:#fff;font-size:22px;padding:8px 18px;border-radius:20px;pointer-events:none;animation:gyum 2.6s both}
.hgw{display:flex;align-items:center;gap:18px;justify-content:center}.hgr{width:160px}.hgr svg{width:100%}.hgm{display:flex;flex-direction:column;gap:6px;font-size:18px}.hgm b{font-size:44px;color:#ff6f91}
@media (orientation:landscape){.house .hspots .hsp{top:var(--y)!important}.hrn{top:84px;bottom:auto;left:auto;right:10px;translate:none}.hst{top:150px!important}}
`;document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`.hs1 i img{width:26px;height:26px;object-fit:contain;display:block}.hbub i img{width:46px;height:46px;object-fit:contain}.hsc{display:flex;align-items:center;gap:6px}.hsc img{width:30px;height:30px}#wgive img{height:1.4em!important;width:auto!important;vertical-align:middle}`;document.head.appendChild(s)}
