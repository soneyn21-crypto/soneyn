// ===== 2단계: 솔이네 집(메인) v2 — 방 배경 + 그 방에서 할 수 있는 놀이를 큰 그림 카드로(아이가 바로 알아보게) =====
const HROOMS=[
  {id:'living',n:'거실',bg:'h_living',hs:[
    {em:'🧩',go:['game','puzzle'],t:'그림 퍼즐'},{em:'📖',go:['cat','tale'],t:'이야기'},{img:'hx_door',go:['map'],t:'동네 나들이'},
    {em:'🐠',go:['game','seatown'],t:'바다 마을'},{em:'📏',go:['grow'],t:'키 재기'}]},
  {id:'kitchen',n:'주방',bg:'bgkit',hs:[
    {img:'fr_closed',go:['cat','cook'],t:'요리하기'},{em:'🥣',go:['game','meal'],t:'밥 먹이기'},
    {em:'🍼',go:['game','milk'],t:'우유 먹이기'},{em:'🍦',go:['game','icecream'],t:'아이스크림 가게'}]},
  {id:'bath',n:'욕실',bg:'bgbath',hs:[
    {img:'b2_tub',go:['game','bath'],t:'목욕하기'},{img:'b2_brush',go:['game','teeth'],t:'양치하기'},
    {img:'b2_soap',go:['game','dish'],t:'설거지'},{img:'a4_towels',go:['game','diaper'],t:'별이 기저귀'}]},
  {id:'bed',n:'침실',bg:'h_bed',hs:[
    {img:'lp_lampon',go:['game','sleep'],t:'재우기'},{em:'📚',go:['cat','tale'],t:'이야기 책'},
    {em:'👗',go:['game','dress'],t:'옷 입히기'},{em:'🧹',go:['game','clean'],t:'방 청소'}]},
  {id:'play',n:'놀이방',bg:'h_play',hs:[
    {img:'hx_toybox',go:['cat','play'],t:'팡팡 놀이'},{em:'🧱',go:['game','blocks'],t:'블록 쌓기'},{em:'🎹',go:['cat','music'],t:'음악 놀이'},
    {em:'🎨',go:['cat','art'],t:'그림 그리기'},{em:'🧠',go:['cat','learn'],t:'똑똑 놀이'},{em:'🙈',go:['game','whack'],t:'별이랑 까꿍'}]},
  {id:'yard',n:'마당',bg:'h_yard',hs:[
    {em:'🐶',go:['cat','ani'],t:'동물 친구'},{em:'🌱',go:['game','farm'],t:'텃밭 농장'},
    {em:'🚌',go:['map'],t:'동네 나들이'},{em:'🚗',go:['cat','ride'],t:'탈것 놀이'},{em:'🛒',go:['cat','life'],t:'생활 놀이'}]}];
const HMAP=[['🏪','마트','game','mart'],['🏥','병원','game','hospital'],['🌾','농장','game','farm'],['🐟','바다 마을','game','seatown'],['🎡','놀이공원','game','seek'],['🚒','소방서','cat','ride'],['🍦','아이스크림','game','icecream'],['🌳','공원','game','hide']];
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

const GICON={seatown:'sea_dolphin',guard:'so_sh_happy',sea:'sea_dolphin',fish:'fs_angel',fishfeed:'fs_puff',cook:'fr_closed',meal:'a4_fbowl0',milk:'a4_fbot0',bath:'b2_tub',teeth:'b2_brush',dish:'b2_soap',diaper:'a4_towels',sleep:'lp_lampon',play:'hx_toybox',map:'hx_door',farm:'ig_carrot',ride:'ve_fire',rescue:'ve_amb',fire:'ve_fire',car:'a4_bus',c_kimbap:'kb_pc',c_pizza:'pizza',c_juice:'a_blender',c_rice:'egg_fry',c_salad:'ig_apple',c_soup:'kpot3',c_pancake:'kegg3',c_burger:'burger',icecream:'a4_icecream',maze:'a4_magnify',balloon:'a4_bal0',clean:'a4_vacuum',mart:'a4_cart',memory:'a4_album1',whack:'a4_basket',blocks:'a4_blocks',numbers:'a4_frog',instr:'a4_toypiano',puzzle:'ic1_puzzle',cookie:'jbc1',cake:'jb3',lunch:'jl3',quest:'rw_gift'};
const gimg=(id,em)=>{const k=GICON[id];return k&&SP[k]?`<img src="${SP[k]}" alt="">`:`<i>${em}</i>`};
// 카드 자리(% 좌표): 솔이 둘레에 겹치지 않게
const HSLOT={p:[[22,30],[50,27],[78,30],[16,58],[84,58],[84,77],[16,77]],l:[[13,33],[31,30],[69,30],[87,33],[13,61],[87,61],[31,61]]};
let HIDLE=0;
function houseDraw(){const old=document.getElementById('house');old&&old.remove();clearInterval(window.__hby);clearInterval(window.__hhint);
  const st=hstat(),q=hquests(),rm=HROOMS[HROOM],port=innerHeight>innerWidth;const slots=HSLOT[port?'p':'l'];
  const h=document.createElement('div');h.id='house';h.className='house '+(port?'hoP':'hoL');$('hub').appendChild(h);
  const card=(s,i)=>{const sl=slots[i%slots.length],want=q.ids.includes(s.go[1])&&!q.done.includes(s.go[1]);return `<button class="hcard${want?' want':''}" data-i="${i}" style="left:${sl[0]}%;top:${sl[1]}%;animation-delay:${i*.35}s" aria-label="${s.t}"><span class="hci">${s.img&&SP[s.img]?`<img src="${SP[s.img]}" alt="">`:gimg(s.go[1]||s.go[0],s.em||'⭐')}</span><b>${s.t}</b>${want?'<u>💌</u>':''}</button>`};
  const PB={kitchen:'pbkit',bath:'pbbath'},FL={living:'#fcd39d',bed:'#fcd09b',play:'#fbc99d',yard:'#99ba47'};
  const bgS=port&&PB[rm.id]&&SP[PB[rm.id]]?`background-image:url(${SP[PB[rm.id]]})`:port&&FL[rm.id]?`background:linear-gradient(to bottom,transparent 44%,${FL[rm.id]} 56%),url(${SP[rm.bg]||''}) center top/auto 56% no-repeat,${FL[rm.id]}`:`background-image:url(${SP[rm.bg]||''})`;
  h.innerHTML=`<div class="hbg2" style="${bgS}"></div><div class="hshade"></div>
  <div class="htop"><button class="hpill hav" aria-label="친구 바꾸기"><span>${USER?USER.e:'🙂'}</span>${USER?USER.n:''}</button><div class="hpill hsc">${SP.rw_coin?`<img src="${SP.rw_coin}" alt="">`:'⭐'}<b>${SAVE.stars}</b></div><button class="hpill hset" aria-label="설정">⚙️</button></div>
  <div class="hrow"><div class="hst">${HSTAT.map(([k])=>`<div class="hs1${st[k]<35?' low':''}" data-k="${k}"><i>${hsi(k)}</i><b style="--v:${Math.round(st[k])}%"></b></div>`).join('')}</div></div>
  <div class="hrname">${rm.n}</div>
  ${rm.hs.map(card).join('')}
  <div class="hsol" data-p="idle">${BABY}</div><div class="hbyeol">${friend('bunny','front')}</div><div class="hbub"></div>
  <button class="hnav hnL" aria-label="왼쪽 방">◀</button><button class="hnav hnR" aria-label="오른쪽 방">▶</button>
  <div class="hdots">${HROOMS.map((r,i)=>`<i class="${i===HROOM?'on':''}"></i>`).join('')}</div>
  <div class="hbot2"><div class="hqbox"><small>오늘의 부탁</small><div class="hq">${q.ids.map(id=>{const g=GAMES.find(x=>x.id===id);return `<button class="hqc${q.done.includes(id)?' done':''}" data-id="${id}" aria-label="${g.name}">${gimg(id,g.icon)}${q.done.includes(id)?'<b>✔</b>':''}</button>`}).join('')}</div></div>
   <div class="hqbox hfb"><small>자주 하는 놀이</small><div class="hq">${hfavs().slice(0,port?3:5).map(id=>{const g=GAMES.find(x=>x.id===id);return `<button class="hqc fav" data-id="${id}" aria-label="${g.name}">${gimg(id,g.icon)}</button>`}).join('')}</div></div>
   <button class="hdr" aria-label="놀이 서랍"><i>🗄️</i><b>놀이 서랍</b></button></div>
  <div class="hhand">👆</div>`;
  const sp=h.querySelector('.hsol'),pose=k=>{sp.dataset.p=k};
  const low=HSTAT.filter(([k])=>st[k]<35).sort((a,b)=>st[a[0]]-st[b[0]])[0],bub=h.querySelector('.hbub');
  if(low){bub.innerHTML=`<i>${hsi(low[0])}</i>`;bub.classList.add('on');pose(low[0]==='c'?'cry':low[0]==='m'?'shy':'think');bub.onclick=e=>{e.stopPropagation();S.tap();const ri=HROOMS.findIndex(r=>r.id===low[3]);say(low[2]+'! '+HROOMS[ri].n+'에 가요');if(ri!==HROOM){HROOM=ri;LS.set('hroom',HROOM);houseDraw()}}}
  sp.onclick=()=>{HIDLE=Date.now();const L=[['cheer2','히히, 간지러워!'],['happy','나랑 놀자!'],['peek','까꿍!'],['wow','우와!'],['thumb','최고야!']],x=L[RI(L.length)];pose(x[0]);sp.classList.remove('hop');void sp.offsetWidth;sp.classList.add('hop');S.boing&&S.boing();say(x[1]);clearTimeout(sp._t);sp._t=setTimeout(()=>pose('idle'),1600);if(SAVE.st){SAVE.st.m=Math.min(100,SAVE.st.m+2);save()}};
  h.querySelectorAll('.hcard').forEach(b=>b.onclick=()=>{HIDLE=Date.now();const s=rm.hs[+b.dataset.i];b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');say(s.t);setTimeout(()=>hgo(s.go),300)});
  h.querySelectorAll('.hqc').forEach(b=>b.onclick=()=>{const g=GAMES.find(x=>x.id===b.dataset.id);say(g.name);hgo(['game',g.id])});
  h.querySelectorAll('.hs1').forEach(b=>b.onclick=()=>{const s=HSTAT.find(x=>x[0]===b.dataset.k);S.tap();say(st[s[0]]<35?s[2]:'좋아요!')});
  h.querySelector('.hav').onclick=()=>{S.tap();showStart()};h.querySelector('.hset').onclick=()=>{$('setb').click()};
  h.querySelector('.hdr').onclick=()=>{S.tap();HFROM='drawer';VIEW='__drawer';hubDraw()};
  const mv=d=>{S.tap();HROOM=(HROOM+d+HROOMS.length)%HROOMS.length;LS.set('hroom',HROOM);houseDraw();say(HROOMS[HROOM].n)};
  h.querySelector('.hnL').onclick=()=>mv(-1);h.querySelector('.hnR').onclick=()=>mv(1);
  // 빈 곳을 옆으로 쓱 밀면 방 이동(카드·단추 위에서는 안 함)
  let sx=null,sy=0;h.addEventListener('pointerdown',e=>{if(e.target.closest('button,.hsol,.hbyeol,.hbub'))return;sx=e.clientX;sy=e.clientY},{passive:true});
  h.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)mv(dx<0?1:-1)},{passive:true});
  const by=h.querySelector('.hbyeol');window.__hby=setInterval(()=>{if(!by.isConnected){clearInterval(window.__hby);return}const x=Math.random()<.5?R(10,28):R(72,90);by.style.left=x+'%';by.firstElementChild&&(by.firstElementChild.style.transform=x>50?'scaleX(-1)':'')},5200);
  const bgs=rm.hs.filter(x=>x.go[0]==='game'&&GAMES.find(g=>g.id===x.go[1]));let sug=null;
  const sbub=document.createElement('div');sbub.className='hbysug';by.appendChild(sbub);
  const pickSug=()=>{if(!bgs.length)return;sug=bgs[RI(bgs.length)];sbub.innerHTML=(sug.img&&SP[sug.img]?`<img src="${SP[sug.img]}" alt="">`:(GICON[sug.go[1]]&&SP[GICON[sug.go[1]]]?`<img src="${SP[GICON[sug.go[1]]]}" alt="">`:`<span>${sug.em||'⭐'}</span>`));sbub.classList.add('on')};
  setTimeout(pickSug,2500);window.__hbs=setInterval(()=>{if(!by.isConnected){clearInterval(window.__hbs);return}pickSug()},9000);
  by.onclick=e=>{e.stopPropagation();S.pop();by.classList.remove('hop');void by.offsetWidth;by.classList.add('hop');
    if(sug){const t=sug.t;say('별이랑 '+t+' 하자!','bunny');const sp=by.querySelector('img');if(sp&&FR.byeol&&FR.byeol.yay)sp.src=FR.byeol.yay;setTimeout(()=>hgo(sug.go),900)}else say(['나도 나도!','언니 놀자~'][RI(2)],'bunny')};
  // 처음·가만히 있으면: 솔이가 알려 주고 손가락이 카드를 콕
  HIDLE=Date.now();if(!SAVE.hintro){SAVE.hintro=1;save();setTimeout(()=>say('솔이네 집이에요! 그림을 누르면 놀이가 시작돼요'),500)}
  const hand=h.querySelector('.hhand');window.__hhint=setInterval(()=>{if(!hand.isConnected){clearInterval(window.__hhint);return}if(Date.now()-HIDLE<6000)return;HIDLE=Date.now();const cs=[...h.querySelectorAll('.hcard')];const t=cs.find(c=>c.classList.contains('want'))||cs[RI(cs.length)];if(!t)return;const r=t.getBoundingClientRect();hand.style.left=r.left+r.width*.55+'px';hand.style.top=r.top+r.height*.5+'px';hand.classList.remove('go');void hand.offsetWidth;hand.classList.add('go');t.classList.remove('hop');void t.offsetWidth;t.classList.add('hop');pose('point');setTimeout(()=>pose('idle'),1500);say(t.querySelector('b').textContent+' 해 볼까요?')},1500);
  h.addEventListener('pointerdown',()=>{HIDLE=Date.now()},{passive:true})}
// hubDraw 감싸기: VIEW 없으면 집, '__drawer'면 예전 분류 화면(서랍)
{const _hd=hubDraw;hubDraw=function(){const h=document.getElementById('house');
  if(!VIEW){_hd();houseDraw();return}h&&h.remove();clearInterval(window.__hby);
  if(VIEW==='__drawer'){VIEW=null;_hd();VIEW='__drawer';const hb=$('hbody');const bk=document.createElement('div');bk.className='ctitle';bk.innerHTML='<button class="k3 cb3 c-white" id="hback" aria-label="집으로">🏠</button><div class="k3 pill c-purple">🗄️ 놀이 서랍</div>';hb.prepend(bk);$('hback').onclick=()=>{S.tap();VIEW=null;HFROM=null;hubDraw()};
    hb.querySelectorAll('.tile[data-c]').forEach(t=>t.addEventListener('click',()=>{HFROM='drawer'},true));return}
  _hd();const b=$('back');if(b)b.onclick=()=>{S.tap();VIEW=HFROM==='drawer'?'__drawer':null;hubDraw()}};}
let HW0=innerWidth,HO0=innerWidth>innerHeight;addEventListener('resize',()=>{const o=innerWidth>innerHeight;if(Math.abs(innerWidth-HW0)<60&&o===HO0)return;HW0=innerWidth;HO0=o;if(document.getElementById('house')){clearTimeout(window.__hrs);window.__hrs=setTimeout(()=>{if(!VIEW&&$('hub').classList.contains('on'))houseDraw()},300)}});
// 놀이를 끝내면: 상태 회복 + 오늘의 부탁 체크 + 놀이 기록(자주 하는 놀이)
{const _w=win;win=function(msg,c){try{if(CUR&&c&&!c.won){const id=CUR.id,st=hstat();(SAVE.plog=SAVE.plog||{})[id]=((SAVE.plog[id]||[]).concat(Date.now())).slice(-30);
  HSTAT.forEach(([k,e,n,r,ids])=>{if(ids&&ids.includes(id))st[k]=Math.min(100,st[k]+45)});st.m=Math.min(100,st.m+15);
  const q=hquests();if(q.ids.includes(id)&&!q.done.includes(id)){q.done.push(id);SAVE.stars+=1;give('quest',1,'💌');if(q.done.length===3){SAVE.stars+=3;give('quest3',3,'🎁')}}save()}}catch(e){console.error(e)}return _w(msg,c)}}

{const s=document.createElement('style');s.textContent=`
#hub:has(#house) #hbody,#hub:has(#house) .hh{display:none}
.house{position:fixed;inset:0;z-index:2;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;font-family:inherit}
.house .hbg2{position:absolute;inset:0;background-size:cover;background-position:center}
.house .hshade{position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.35),rgba(255,255,255,0) 22%,rgba(255,255,255,0) 72%,rgba(255,240,248,.55));pointer-events:none}
.htop{position:absolute;left:10px;right:10px;top:max(10px,env(safe-area-inset-top));display:flex;align-items:center;gap:8px;z-index:6}
.hpill{height:56px;border:0;border-radius:28px;background:#fff;box-shadow:0 4px 0 #ebc9da;display:flex;align-items:center;gap:6px;padding:0 16px;font:inherit;font-size:22px;color:#6b3f5c}
.hav span{font-size:32px}.hsc{margin-left:auto}.hsc img{width:32px;height:32px}.hset{width:56px;padding:0;justify-content:center;font-size:28px}
.hrow{position:absolute;left:0;right:0;top:calc(max(10px,env(safe-area-inset-top)) + 66px);display:flex;justify-content:center;z-index:6;pointer-events:none}
.hst{display:flex;gap:6px;pointer-events:auto}.hs1{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.92);border-radius:18px;padding:4px 9px 4px 5px;box-shadow:0 3px 0 rgba(0,0,0,.06)}
.hs1 i{display:block;width:28px;height:28px}.hs1 i img{width:100%;height:100%;object-fit:contain}.hs1 b{width:38px;height:10px;border-radius:5px;background:linear-gradient(90deg,#7bd88f var(--v),#e6e6e6 0)}.hs1.low{animation:pulse2 1s infinite}.hs1.low b{background:linear-gradient(90deg,#ff8a8a var(--v),#eee 0)}
.hrname{position:absolute;left:50%;translate:-50% 0;top:calc(max(10px,env(safe-area-inset-top)) + 112px);z-index:5;background:rgba(255,255,255,.85);border-radius:16px;padding:2px 14px;font-size:18px;color:#8a5274;pointer-events:none}
.hcard{position:absolute;translate:-50% -50%;width:min(25vw,15.5vh,150px);border:0;background:none;padding:0;z-index:4;display:flex;flex-direction:column;align-items:center;gap:4px;animation:hbob 3s ease-in-out infinite;font:inherit}
.hcard .hci{width:100%;aspect-ratio:1;border-radius:26%;background:rgba(255,255,255,.88);box-shadow:0 6px 0 rgba(214,160,190,.55),0 10px 18px rgba(120,60,100,.18);display:flex;align-items:center;justify-content:center;overflow:hidden;border:4px solid #fff}
.hcard .hci img{width:84%;height:84%;object-fit:contain}.hcard .hci i{font-size:min(14vw,9vh,84px);font-style:normal;line-height:1}
.hcard b{background:#fff;color:#7a4566;border-radius:14px;padding:1px 10px;font-size:min(4.2vw,17px);font-weight:normal;box-shadow:0 2px 0 #ebc9da;white-space:nowrap}
.hcard.want .hci{box-shadow:0 0 0 5px #fff36b,0 0 26px 10px rgba(255,240,120,.9);animation:pulse2 1s infinite}.hcard u{position:absolute;right:-6px;top:-8px;font-size:28px;text-decoration:none}
.hcard.hop{animation:hhop .45s}@keyframes hhop{40%{scale:1.15 .88}}@keyframes hbob{50%{translate:-50% calc(-50% - 6px)}}
.hsol{position:absolute;left:50%;bottom:calc(min(19vh,150px) + 10px);translate:-50% 0;width:min(46vw,30vh,300px);z-index:5}
.hsol svg{width:100%;display:block;overflow:visible}.hsol.hop{animation:hhop2 .4s}@keyframes hhop2{40%{translate:-50% -16px}}
.hbyeol{position:absolute;left:22%;bottom:calc(min(19vh,150px) + 12px);width:min(17vw,11vh,110px);z-index:5;translate:-50% 0;transition:left 2.4s ease-in-out}.hbyeol img{width:100%;display:block;transition:transform .3s}.hbyeol.hop{animation:hhop2 .4s}
.hbysug{position:absolute;left:50%;bottom:100%;translate:-50% -6px;width:min(15vw,10vh,84px);aspect-ratio:1;background:#fff;border-radius:50%;box-shadow:0 4px 10px #0003;display:grid;place-items:center;scale:0;transition:scale .35s cubic-bezier(.3,1.6,.6,1);pointer-events:none}
.hbysug.on{scale:1;animation:hbys 1.6s ease-in-out infinite}
.hbysug::after{content:'';position:absolute;left:50%;bottom:-7px;translate:-50% 0;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
.hbysug img{width:74%;height:74%;object-fit:contain}.hbysug span{font-size:min(8vw,5vh,44px)}
@keyframes hbys{50%{translate:-50% -12px}}
.hsol svg{filter:drop-shadow(0 6px 6px rgba(90,50,30,.28)) drop-shadow(0 0 1.5px rgba(90,50,30,.35))}
.hbyeol img{filter:drop-shadow(0 4px 4px rgba(90,50,30,.28))}
.hbub{position:absolute;left:calc(50% + min(15vw,10vh,95px));bottom:calc(min(19vh,150px) + min(40vw,26vh,260px));z-index:7;width:78px;height:68px;border-radius:50%;background:#fff;box-shadow:0 4px 0 #ebc9da;display:none;align-items:center;justify-content:center;animation:hbubb 1.4s ease-in-out infinite}
.hbub::after{content:"";position:absolute;left:12px;bottom:-12px;border:10px solid transparent;border-top-color:#fff}.hbub.on{display:flex}.hbub i{display:block;width:46px;height:46px}.hbub img{width:100%;height:100%;object-fit:contain}@keyframes hbubb{50%{translate:0 -6px}}
.hnav{position:absolute;top:46%;translate:0 -50%;z-index:6;width:64px;height:64px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 4px 0 #ebc9da;font-size:26px;color:#6b3f5c}.hnav.hnL{left:6px}.hnav.hnR{right:6px}
.hdots{position:absolute;left:50%;translate:-50% 0;bottom:calc(min(19vh,150px) - 4px);display:flex;gap:7px;z-index:6;pointer-events:none}.hdots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.75)}.hdots i.on{background:#ff8fbd;width:24px;border-radius:6px}
.hbot2{position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));display:flex;justify-content:center;align-items:flex-end;gap:8px;z-index:6;padding:0 8px}
.hqbox{background:rgba(255,255,255,.88);border-radius:22px;padding:4px 8px 8px;box-shadow:0 4px 0 #ebc9da;display:flex;flex-direction:column;align-items:center}.hqbox small{font-size:14px;color:#8a5274;line-height:1.4}
.hq{display:flex;gap:6px}.hqc{width:min(15vw,10vh,76px);height:min(15vw,10vh,76px);border-radius:18px;border:3px solid #fff;background:#fff3c4;position:relative;padding:0;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 0 #f0c869}
.hqc img{width:82%;height:82%;object-fit:contain}.hqc i{font-size:min(9vw,6vh,44px);font-style:normal;line-height:1}.hqc.done{background:#d5f5dc;box-shadow:0 3px 0 #8ed39d}.hqc.fav{background:#fff;box-shadow:0 3px 0 #ebc9da}.hqc b{position:absolute;right:-6px;top:-8px;background:#2fb35a;color:#fff;border-radius:50%;width:26px;height:26px;font-size:16px;line-height:26px}
.hdr{width:min(19vw,12vh,92px);height:calc(min(15vw,10vh,76px) + 30px);border-radius:22px;border:0;background:#b69cff;box-shadow:0 4px 0 #7a5ddb;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0;color:#fff;font:inherit}
.hdr i{font-size:min(9vw,6vh,42px);font-style:normal;line-height:1}.hdr b{font-size:15px;font-weight:normal;white-space:nowrap}
.hoP .hfb{display:none}
.hhand{position:fixed;z-index:30;font-size:56px;pointer-events:none;opacity:0;translate:-30% -10%}.hhand.go{animation:hhand 1.4s ease-out}@keyframes hhand{0%{opacity:0;transform:translate(30px,40px)}25%{opacity:1;transform:none}45%{transform:scale(.85)}60%{transform:none}85%{opacity:1}100%{opacity:0}}
 .hoL .hcard{width:min(14vw,22vh,150px)} .hoL .hsol{width:min(26vw,40vh,300px);bottom:calc(min(22vh,130px) + 4px)} .hoL .hbyeol{bottom:calc(min(22vh,130px) + 6px);width:min(10vw,16vh,110px)} .hoL .hdots{bottom:calc(min(22vh,130px) - 8px)}
 .hoL .hqc{width:min(9vw,13vh,72px);height:min(9vw,13vh,72px)} .hoL .hdr{height:calc(min(9vw,13vh,72px) + 28px);width:min(11vw,16vh,90px)}
 .hoL .hbub{bottom:calc(min(22vh,130px) + min(24vw,36vh,270px));left:calc(50% + min(9vw,14vh,90px))}
@media (orientation:landscape) and (max-height:500px){.hrname{display:none}.hrow{top:12px;left:auto;right:auto;margin:0 auto;width:max-content;left:50%;translate:-50% 0} .hoL .hcard b{font-size:14px}}
`;document.head.appendChild(s)}

hubDraw();
