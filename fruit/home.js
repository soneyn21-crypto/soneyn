// 냠냠 디펜스 홈·창
const ov=document.getElementById('ov'),HOME=document.getElementById('home');
let CLOSE=null;
function show(html){CLOSE=null;ov.innerHTML='<div class="pn"><button class="xb" id="xb" aria-label="닫기">✕</button>'+html+'</div>';ov.classList.add('on');document.getElementById('xb').style.display='none'}
function hide(){CLOSE=null;ov.classList.remove('on');ov.innerHTML=''}
function bind(map){for(const id in map){const el=document.getElementById(id);if(el)el.onclick=()=>{au();map[id]()}}
 const c=map.x||map.ok||map.go||map.n||map.h;if(c){CLOSE=()=>{au();c()};const xb=document.getElementById('xb');if(xb){xb.style.display='';xb.onclick=CLOSE}}}
ov.addEventListener('click',e=>{if(e.target===ov&&CLOSE)CLOSE()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(ov.classList.contains('on')){if(CLOSE)CLOSE()}else if(state==='play'&&!paused)pausePanel()}});
function ucv(k,px0){const px=Math.max(64,px0*1.5);const c=document.createElement('canvas');c.width=c.height=px*2;const g=c.getContext('2d');g.imageSmoothingQuality='high';
 if(UART.has(k)){const i=IM['us_'+k];if(i&&i.width){const cw=i.width/4,ch=i.height/2;g.drawImage(i,0,0,cw,ch,0,0,px*2,px*2)}}
 else{const u=U[k],s=px*2;const gr=g.createRadialGradient(s*.4,s*.35,s*.05,s/2,s/2,s*.5);gr.addColorStop(0,'#fff');gr.addColorStop(1,GC[u.g]);g.beginPath();g.arc(s/2,s/2,s*.44,0,7);g.fillStyle=gr;g.fill();g.lineWidth=s*.05;g.strokeStyle='#fff';g.stroke();
  g.font=Math.round(s*.26)+'px Jua';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='rgba(60,30,50,.5)';g.lineWidth=s*.06;const t=u.n.replace(/\s/g,'').slice(0,2);g.strokeText(t,s/2,s/2);g.fillText(t,s/2,s/2)}
 return c}
function mcv(k,px0){const px=Math.max(64,px0*1.5);const c=document.createElement('canvas');c.width=c.height=px*2;const g=c.getContext('2d');g.imageSmoothingQuality='high';const i=IM['ms_'+k];
 if(i&&i.width){const cw=i.width/3;g.drawImage(i,0,cw,cw,cw,0,0,px*2,px*2)}else{const j=IM['m_'+k];if(j&&j.width)g.drawImage(j,0,0,px*2,px*2)}return c}
function slot(id,el){const s=document.getElementById(id);if(s){s.innerHTML='';s.appendChild(el)}}
const curHTML=()=>`<div class="cur"><img src="${src('u_rw_coin')}" alt="">진주 ${fmt(M.pearl)}</div><div class="cur"><img src="${src('u_ic2_drop')}" alt="">보석 ${fmt(M.gem)}</div><div class="cur"><i class="tkt"></i>뽑기 ${M.tk.n}</div><div class="cur"><i class="tkt g"></i>고급 ${M.tk.g}</div><div class="cur"><img src="${src('d_sd_shell')}" alt="">조개 ${fmt(M.shell)}</div>`;

/* ---------- 홈 ---------- */
function home(){state='home';paused=true;hide();HOME.classList.add('on');questDay();
 const run=store.get('fd2_run');const qdot=QUESTS.some(q=>(M.q.p[q.k]||0)>=q.goal&&!M.q.c[q.id])||ACH.some(a=>M.best>=a.r&&!M.ach.includes(a.r));
 HOME.innerHTML=`<div class="top">${curHTML()}</div><div class="logo">냠냠 디펜스</div><div class="sm">최고 라운드 ${M.best} · 정복한 맵 ${M.maps}/10</div>
 <div class="stage" id="stage"></div>
 <div class="menu">
  <button class="mb" id="h_deck"><img src="${src('fr_04')}" alt="">덱·카드</button>
  <button class="mb" id="h_gacha"><span class="mcap"></span>뽑기${M.tk.n+M.tk.g?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_shop"><img src="${src('u_rw_gift')}" alt="">상점${M.free!==today()?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_codex"><img src="${src('u_utrophy')}" alt="">도감</button>
  <button class="mb" id="h_quest"><img src="${src('u_ustar3')}" alt="">퀘스트${qdot?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_mini"><img src="${src('f5')}" alt="">미니게임${M.mini.n<3?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_deco"><img src="${src('d_sd_coral1')}" alt="">꾸미기</button>
  <button class="mb" id="h_how2"><img src="${src('ic_14')}" alt="">방법</button>
 </div>
 ${run?`<button class="go" id="h_cont" style="background:#3cc7a8;box-shadow:0 6px 0 #229a80">이어하기<small>라운드 ${run.r} · ${MAPS[mapOf(run.r)].n}</small></button>`:''}
 <button class="go" id="h_go">출발!<small>${run?'새로 시작하면 이어하기 기록은 사라져요':'과일 서리꾼을 막으러 가요'}</small></button>
 <div style="display:flex;gap:8px;margin-top:6px"><button class="b gray" id="h_snd" style="min-height:36px;font-size:14px">소리 ${M.mute?'켜기':'끄기'}</button></div>`;
 const st=document.getElementById('stage');const r=st.getBoundingClientRect();
 if(new Date().getHours()>=19||new Date().getHours()<6)st.classList.add('night');
 stageAnim(st);
 M.deco.forEach((id,i)=>{const d=DECO.find(x=>x.id===id);if(!d)return;const im=document.createElement('img');im.src=src(d.img);im.style.width='44px';im.style.left=((i*37)%88+2)+'%';im.style.top=(4+(i*23)%34)+'%';st.appendChild(im)});
 bind({h_deck:deckPanel,h_gacha:gachaPanel,h_shop:shopPanel,h_codex:()=>codexPanel('u'),h_quest:questPanel,h_mini:miniPanel,h_deco:decoPanel,h_go:startPanel,h_cont:()=>{loadRun(store.get('fd2_run'));play()},h_how:howPanel,h_how2:howPanel,h_snd:()=>{M.mute=!M.mute;saveMeta();home()}});
}

/* ---------- 홈 무대 연출: 유닛이 몬스터를 막는 작은 장면 ---------- */
function stageAnim(st){const cvs=document.createElement('canvas');cvs.className='scene';st.appendChild(cvs);
 const R=st.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2.5),W2=R.width,H2=R.height;cvs.width=W2*dpr;cvs.height=H2*dpr;cvs.style.width=W2+'px';cvs.style.height=H2+'px';
 const g=cvs.getContext('2d');g.scale(dpr,dpr);g.imageSmoothingQuality='high';
 const gy=H2*.88,us=Math.min(78,H2*.34),ms=Math.min(70,H2*.3);
 const UN=['u52','u51','u01','u03','u06'].map((k,i)=>({k,x:W2*[.07,.23,.11,.27,.38][i],y:H2*[.92,.85,.74,.68,.8][i],cd:.5+i*.4,at:0,jump:0,cheer:0}));
 const MK=['cat','sdragon','ladybug','axolotl','flame','bean','cryhedge','mossbot'];
 const mons=[],shots=[],fxs=[],txts=[];let spawnT=0,last=performance.now(),T2=0;
 const spawn=()=>{const k=MK[Math.floor(Math.random()*MK.length)];mons.push({k,x:W2+30,y:gy-Math.random()*H2*.22,hp:3+Math.floor(Math.random()*3),hit:0,t:Math.random()*9,kb:0})};
 const cellDraw=(im,col,row,cols,rows,x,y,sz,flip,sx,sy)=>{if(!im||!im.width)return;const cw=im.width/cols,ch=im.height/rows;g.save();g.translate(x,y);g.scale((flip?-1:1)*(sx||1),sy||1);g.drawImage(im,col*cw,row*ch,cw,ch,-sz/2,-sz,sz,sz);g.restore()};
 const loop=t=>{if(!cvs.isConnected||state!=='home')return;const dt=Math.min(.05,(t-last)/1000);last=t;T2+=dt;
  spawnT-=dt;if(spawnT<=0&&mons.length<4){spawn();spawnT=1.6+Math.random()*1.4}
  for(const m of mons){m.t+=dt;m.hit=Math.max(0,m.hit-dt);if(m.kb>0){m.x+=m.kb*dt*60;m.kb=Math.max(0,m.kb-dt*8)}else if(m.hit<=0)m.x-=dt*(26+H2*.02)}
  for(const u of UN){u.cd-=dt;u.at=Math.max(0,u.at-dt);u.jump=Math.max(0,u.jump-dt);u.cheer=Math.max(0,u.cheer-dt);
   const tg=mons.filter(m=>m.hp>0&&m.x<W2-10&&m.x>u.x+20).sort((a,b)=>a.x-b.x)[0];
   if(tg&&u.cd<=0){u.cd=1.1+Math.random()*.6;u.at=.42;shots.push({k:u.k,x:u.x+us*.3,y:u.y-us*.45,t:tg})}
   if(!tg&&u.cd<=0&&Math.random()<.01){u.jump=.5}}
  for(const s of shots){const dx=s.t.x-s.x,dy=(s.t.y-ms*.45)-s.y,d=Math.hypot(dx,dy),v=320*dt;s.ang=Math.atan2(dy,dx);if(d<v+6||s.t.hp<=0){s.done=1;if(s.t.hp>0){s.t.hp--;s.t.hit=.25;s.t.kb=1.2;fxs.push({k:s.k,x:s.t.x,y:s.t.y-ms*.45,t:0});txts.push({s:String(5+Math.floor(Math.random()*20)),x:s.t.x,y:s.t.y-ms,t:0});
    if(s.t.hp<=0){fxs.push({img:'fx_puff',x:s.t.x,y:s.t.y-ms*.4,t:0});txts.push({s:'+'+(1+Math.floor(Math.random()*3)),x:s.t.x,y:s.t.y-ms*1.2,t:0,c:'#ffd23f'});UN.forEach(u=>{if(Math.random()<.5)u.cheer=.6})}}}else{s.x+=dx/d*v;s.y+=dy/d*v}}
  for(let i=shots.length-1;i>=0;i--)if(shots[i].done)shots.splice(i,1);
  for(let i=mons.length-1;i>=0;i--)if(mons[i].hp<=0||mons[i].x<-40)mons.splice(i,1);
  fxs.forEach(f=>f.t+=dt);txts.forEach(f=>{f.t+=dt;f.y-=24*dt});for(const A of [fxs,txts])for(let i=A.length-1;i>=0;i--)if(A[i].t>.6)A.splice(i,1);
  g.clearRect(0,0,W2,H2);
  const ents=[...UN.map(u=>({u,y:u.y})),...mons.map(m=>({m,y:m.y}))].sort((a,b)=>a.y-b.y);
  for(const e of ents){if(e.u){const u=e.u,im=IM['us_'+u.k];const p=u.at/.42,lun=u.at>0?Math.sin((1-p)*Math.PI)*8:0,hop=u.jump>0?Math.sin(u.jump/.5*Math.PI)*14:u.cheer>0?Math.abs(Math.sin(u.cheer*16))*6:0;
     const br=Math.sin(T2*3+u.x),sy=u.at>.3?.9:1+br*.03,sx=u.at>.3?1.1:1-br*.025;
     g.beginPath();g.ellipse(u.x,u.y+2,us*.3,us*.08,0,0,7);g.fillStyle='rgba(60,90,40,.25)';g.fill();
     cellDraw(im,u.at>.12?1:0,0,4,2,u.x+lun,u.y-hop,us,false,sx,sy);
     if(u.at>.32){g.globalAlpha=(u.at-.32)*8;const fi=IM['fx_spark'];if(fi&&fi.width)g.drawImage(fi,u.x+us*.35-10,u.y-us*.5-10,20,20);g.globalAlpha=1}}
   else{const m=e.m,im=IM['ms_'+m.k];const fr=m.hit>0?2:Math.floor(m.t*4)%2,wob=m.hit>0?Math.sin(m.t*60)*2:0,bob=Math.abs(Math.sin(m.t*6))*2;
     g.beginPath();g.ellipse(m.x,m.y+2,ms*.3,ms*.08,0,0,7);g.fillStyle='rgba(60,90,40,.25)';g.fill();
     cellDraw(im,fr,0,3,3,m.x+wob,m.y-bob,ms,true)}}
  for(const s of shots){const im=IM['us_'+s.k];if(!im||!im.width)continue;const cw=im.width/4,ch=im.height/2;g.save();g.translate(s.x,s.y);g.rotate(s.ang);g.drawImage(im,2*cw,ch,cw,ch,-14,-14,28,28);g.restore()}
  for(const f of fxs){const k=f.t/.6;g.globalAlpha=1-k;if(f.img){const im=IM[f.img];if(im&&im.width)g.drawImage(im,f.x-20-k*10,f.y-20-k*10,40+k*20,40+k*20)}else{const im=IM['us_'+f.k];if(im&&im.width){const cw=im.width/4,ch=im.height/2,sz=34+k*18;g.drawImage(im,3*cw,ch,cw,ch,f.x-sz/2,f.y-sz/2,sz,sz)}}g.globalAlpha=1}
  g.font='15px Jua';g.textAlign='center';g.lineJoin='round';for(const t2 of txts){g.globalAlpha=1-t2.t/.6;g.lineWidth=4;g.strokeStyle='rgba(90,40,60,.8)';g.strokeText(t2.s,t2.x,t2.y);g.fillStyle=t2.c||'#fff';g.fillText(t2.s,t2.x,t2.y);g.globalAlpha=1}
  requestAnimationFrame(loop)};
 requestAnimationFrame(loop)}
function play(){HOME.classList.remove('on');hide();state='play';paused=false;speed=1;calcBuffs()}
function startPanel(){const opts=[1];for(let m=1;m<=Math.min(M.maps,9);m++)opts.push(m*100+1);
 show(`<h2>어디서 시작할까요?</h2><p class="sm">정복한 맵은 다음 맵부터 시작할 수 있어요 (지원 코인·유닛 포함)</p><button class="b ${M.autoRec?'yel':'gray'}" id="ar" style="width:100%">✨ 출발할 때 추천 덱 자동 적용: ${M.autoRec?'켜짐':'꺼짐'}</button>${opts.map(o=>`<div class="row"><div class="t">${MAPS[mapOf(o)].n}<small>라운드 ${o}부터</small></div><button class="b" id="s${o}">출발</button></div>`).join('')}<button class="b gray" id="x">닫기</button>`);
 const m={x:hide,ar:()=>{M.autoRec=!M.autoRec;saveMeta();startPanel()}};opts.forEach(o=>m['s'+o]=()=>{if(M.autoRec)applyRecommend(mapOf(o));store.del('fd2_run');newRun(o);play();if(!M.seen1){M.seen1=1;saveMeta();howPanel()}});bind(m)}
function howPanel(){paused=true;
 show(`<h2>이렇게 해요</h2>
 <div class="row"><img class="ic" src="${src('f4')}" alt=""><div class="t">아래 통에 간식 톡!<small>같은 간식이 닿으면 커지며 코인. 생일케이크 둘 = 잭팟. 보스가 있으면 합친 간식이 보스에게 날아가요</small></div></div>
 <div class="row"><img class="ic" src="${src('u_rw_gift')}" alt=""><div class="t">코인으로 덱에서 랜덤 소환<small>같은 유닛 둘을 끌어 겹치면 윗등급. 유니크·영웅은 먼저 ★2가 되고, ★2 둘이어야 윗등급(영웅→전설 50%). 오른쪽 위 + 표시 = 합칠 짝 있음</small></div></div>
 <div class="row"><img class="ic" src="${src('u_rw_crown')}" alt=""><div class="t">전설 이상은 조합으로<small>신화·초월은 정해진 재료로, 히든은 재료가 비밀(???)</small></div></div>
 <div class="row"><img class="ic" src="${src('fx_star')}" alt=""><div class="t">계열 시너지<small>과일·마법·메카·야생·하늘 서로 다른 유닛을 모을수록 보너스. 비행 몬스터는 하늘 계열로!</small></div></div>
 <div class="row"><img class="ic" src="${src('fx_spark')}" alt=""><div class="t">전설 이상은 스킬 자동 발동<small>공격할수록 게이지가 차요. 패시브는 붙은 칸이나 전체에 효과</small></div></div>
 <div class="row"><i class="tkt big"></i><div class="t">뽑기권·히든 미션<small>5라운드마다·보스 처치 때 뽑기권! 특정 유닛이 판에 모이면 히든 미션 달성(도감 → 미션에서 힌트)</small></div></div>
 <div class="row"><img class="ic" src="${src('f10')}" alt=""><div class="t">간식 성장도<small>통 아래 줄 오른쪽 끝 ! 를 누르면 단계별 보상을 볼 수 있어요. 피자·케이크·생일케이크는 만들 때마다 보상</small></div></div>
 <div class="row"><img class="ic" src="${src('u_utrophy')}" alt=""><div class="t">라운드 1~1000<small>10라운드마다 보스, 100라운드마다 새 맵. 몬스터 100마리 쌓이면 끝</small></div></div>
 <button class="b mint" id="ok">알겠어요</button>`);bind({ok:()=>{hide();paused=state!=='play'}})}

/* ---------- 카드 ---------- */
const FR=g=>'fr_'+String(g).padStart(2,'0');
function cardHTML(k,extra,pre){pre=pre||'c';const u=U[k],own=M.un.includes(k);return`<div class="ucard g${u.g} ${own?'':'lock'} ${own&&(M.sh[k]||0)>=shardNeed(k)?'canup':''} ${extra||''}" id="${pre}_${k}" style="--gc:${GC[u.g]};--hc:hsl(${u.hue},80%,55%)"><span class="uv" id="${pre}v_${k}"></span>${own?`<span class="lv">Lv${ulv(k)}</span>`:''}${own&&(M.sh[k]||0)>=shardNeed(k)?'<span class="up">강화!</span>':''}${own&&M.sh[k]?`<span class="shc">${M.sh[k]}/${shardNeed(k)}</span>`:''}<span class="dotc"></span><b>${u.n}</b></div>`}
function fillCards(list,onTap,pre){pre=pre||'c';list.forEach(k=>{slot(pre+'v_'+k,ucv(k,34));const e=document.getElementById(pre+'_'+k);if(e)e.onclick=()=>{au();onTap(k)}})}
const SKTAG=s=>s.t||{proc:'공격 시',aura:'패시브',act:'스킬',ult:'광역기'}[s.k];
function skLine(s){const d=s.e==='sig'?'고유 스킬':(SKD[s.e]?SKD[s.e](s.p):'');return`<div class="sk ${s.k}"><span>${SKTAG(s)}</span><b>${s.n}</b><small>${d}</small></div>`}
function shardNeed(k){return 2+ulv(k)*2}
function lvCost(k){const g=U[k].g,l=ulv(k);return Math.round([40,70,110,180,350,700,1400,1200][g]*Math.pow(l,1.3))}
function cardPanel(k,back){const u=U[k],own=M.un.includes(k),sh=M.sh[k]||0,rec=RECIPES.find(r=>r.k===k);const secret=u.g===HID&&!M.found.includes(k);
 const dps=Math.round(u.dmg*u.rate*lvMul(k));
 show(`<div class="cardbig g${u.g}" style="--gc:${GC[u.g]};--hc:hsl(${u.hue},80%,55%)"><span id="big"></span></div>
 <h2 style="color:${GC[u.g]};margin:4px 0">${secret?'???':u.n}</h2>
 <div class="chips"><span style="background:${GC[u.g]}">${GN[u.g]}</span><span>${ROLE_N[u.role]}</span><span>${TAGS[u.t].n}</span>${u.aa?'<span>비행 OK</span>':''}${own?`<span>Lv${ulv(k)}</span>`:'<span>미보유</span>'}</div>
 <div class="stats"><div><img src="${src('st_00')}" alt="">공격력<b>${fmt(u.dmg*lvMul(k))}</b></div><div><img src="${src('st_01')}" alt="">공격속도<b>초당 ${u.rate}회</b></div><div><img src="${src('st_02')}" alt="">사거리<b>${u.rng}</b></div><div><img src="${src('st_03')}" alt="">초당 피해<b>${fmt(dps)}</b></div></div>
 <div class="sks">${secret?'<p class="sm">비밀 조합으로 불러내면 공개돼요</p>':u.sks.map(skLine).join('')}</div>
 ${rec&&!secret?`<p class="sm">만드는 법: ${rec.need.map(n=>U[n].n).join(' + ')} (판 위에서 조합)</p>`:''}
 ${own?`<p class="sm">조각 ${sh}/${shardNeed(k)} · 강화하면 공격력 +12%</p><button class="b" id="lvup" ${(sh<shardNeed(k)||M.pearl<lvCost(k))?'disabled':''}>강화 (조각 ${shardNeed(k)} · 진주 ${fmt(lvCost(k))})</button>`:`<p class="sm">${u.g>=LEG&&u.g<HID?'고급 뽑기에서 얻을 수 있어요 (얻은 뒤 판에서 조합 가능)':u.g===HID?'비밀 조합으로 발견해요':'뽑기에서 얻을 수 있어요'}</p>`}
 ${back==='deck'&&own&&u.g<=LEG?`<button class="b sky" id="dk">${M.deck[u.g].includes(k)?'덱에서 빼기':'덱에 넣기'}</button>`:''}
 <button class="b mint" id="x">닫기</button>`);slot('big',ucv(k,62));
 bind({x:()=>back==='deck'?deckPanel(u.g):back==='codex'?codexPanel('u'):hide(),
  lvup:()=>{if(sh<shardNeed(k)||M.pearl<lvCost(k))return;M.sh[k]=sh-shardNeed(k);M.pearl-=lvCost(k);M.lv[k]=ulv(k)+1;SFX.win();saveMeta();cardPanel(k,back)},
  dk:()=>{const d=M.deck[u.g];if(d.includes(k)){if(d.length>1)d.splice(d.indexOf(k),1)}else{if(d.length>=DECK_SLOTS[u.g])d.shift();d.push(k)}saveMeta();SFX.coin();deckPanel(u.g)}})}


/* ---------- 추천 덱: 이번 맵에 맞는 가장 강한 조합 ---------- */
function mapThreat(mi){const lo=mi*100+1,hi=mi*100+100;const ks=Object.keys(MT).filter(k=>MT[k].u<=hi&&MT[k].u>=Math.max(1,lo-150));const n=ks.length||1;
 return{fly:ks.filter(k=>MT[k].fly).length/n,armor:ks.filter(k=>MT[k].armor).length/n,many:ks.filter(k=>MT[k].cnt||MT[k].split).length/n,hide:ks.filter(k=>MT[k].dig||MT[k].stealth).length/n}}
function unitScore(k,th,tagB){const u=U[k];let s=u.dmg*u.rate*lvMul(k);if(u.sp==='multi')s*=u.n2||3;if(['aoe','chain','pierce','burnAoe','poison'].includes(u.sp))s*=1.45+th.many;
 s*=({boss:1,mob:1.1,ctrl:.95,sup:.9})[u.role];if(u.aa||u.t==='sky')s*=1+th.fly*1.5;if(u.sp==='pen'||u.sks.some(x=>x.e==='armor'))s*=1+th.armor;if(u.sp==='under'||u.pas==='reveal')s*=1+th.hide*2;
 s*=1+u.sks.length*.06;if(tagB&&u.t===tagB)s*=1.18;return s}
function recommendDeck(mi){const th=mapThreat(mi),own=k=>M.un.includes(k);
 const first=[0,1,2,3,4].map(g=>UD.filter(u=>u.g===g&&own(u.id)).map(u=>u.id).sort((a,b)=>unitScore(b,th)-unitScore(a,th)).slice(0,DECK_SLOTS[g]));
 const tc={};first.flat().forEach(k=>tc[U[k].t]=(tc[U[k].t]||0)+1);const tag=Object.keys(tc).sort((a,b)=>tc[b]-tc[a])[0];
 const deck=[0,1,2,3,4].map(g=>{const list=UD.filter(u=>u.g===g&&own(u.id)).map(u=>u.id).sort((a,b)=>unitScore(b,th,tag)-unitScore(a,th,tag));const pick=list.slice(0,DECK_SLOTS[g]);
  if(pick.length>=2&&new Set(pick.map(k=>U[k].role)).size===1){const alt=list.find(k=>!pick.includes(k)&&U[k].role!==U[pick[0]].role);if(alt)pick[pick.length-1]=alt}
  return pick.length?pick:M.deck[g]});
 return{deck,tag,th}}
function applyRecommend(mi){const r=recommendDeck(mi);M.deck=r.deck.map(d=>d.slice());saveMeta();SFX.win();
 const tips=[];if(r.th.fly>.15)tips.push('비행 몹 대비 하늘 유닛');if(r.th.armor>.15)tips.push('단단한 몹 대비 관통');if(r.th.many>.15)tips.push('떼몹 대비 광역');if(r.th.hide>.1)tips.push('숨는 몹 대비');
 return `${MAPS[mi].n} 맞춤 · ${TAGS[r.tag]?TAGS[r.tag].n+' 시너지 중심':''}${tips.length?' · '+tips.join(', '):''}`}
/* ---------- 덱 ---------- */
function deckPanel(g0,msg){let g=g0||0;const nextMap=Math.min(M.maps,9);const draw=()=>{const list=UD.filter(u=>u.g===g).sort((a,b)=>(M.un.includes(b.id)-M.un.includes(a.id))).map(u=>u.id);
 show(`<h2>덱 편성</h2><button class="b yel" id="rec" style="width:100%;margin:2px 0 4px">✨ 추천 덱 한 번에 넣기 <small style="font-size:12px;opacity:.85">(${MAPS[nextMap].n})</small></button>${msg?`<p class="sm" style="color:#e2557f">${msg}</p>`:'<p class="sm">추천 후에도 카드를 눌러 마음대로 바꿀 수 있어요</p>'}
 <div class="tabs">${[0,1,2,3,4].map(i=>`<button id="t${i}" class="${i===g?'on':''}" style="${i===g?'background:'+GC[i]:''}">${GN[i]} ${M.deck[i].length}/${DECK_SLOTS[i]}</button>`).join('')}</div>
 <div class="deckrow">${M.deck[g].map(k=>cardHTML(k,'sel','d')).join('')}</div>
 <div class="cgrid">${list.map(k=>cardHTML(k,M.deck[g].includes(k)?'sel':'')).join('')}</div>
 <p class="sm">덱 시너지: ${[...new Set([0,1,2,3,4].flatMap(i=>M.deck[i]).map(k=>TAGS[U[k].t].n))].join(' · ')}</p><button class="b mint" id="x">완료</button>`);
 fillCards(list,k=>cardPanel(k,'deck'));fillCards(M.deck[g],k=>cardPanel(k,'deck'),'d');
 const m={x:()=>{hide();home()},rec:()=>{msg=applyRecommend(nextMap);draw()}};[0,1,2,3,4].forEach(i=>m['t'+i]=()=>{g=i;draw()});bind(m)};draw()}

/* ---------- 뽑기 ---------- */
function rollGacha(type){const p=GACHA[type].p;let r=Math.random()*p.reduce((a,b)=>a+b,0),g=0;for(;g<p.length;g++){if((r-=p[g])<0)break}g=Math.min(g,p.length-1);
 const pool=UD.filter(u=>u.g===g&&u.g<HID);const u=(pool.length?pool:UD.filter(x=>x.g===g))[Math.floor(Math.random()*(pool.length||1))];
 const isNew=!M.un.includes(u.id);if(isNew)M.un.push(u.id);else M.sh[u.id]=(M.sh[u.id]||0)+SHARD_DUP[u.g];return{k:u.id,isNew}}
function gachaPanel(){const draw=()=>show(`<div class="gbg gacha"><i></i><i></i><i></i></div><h2>캡슐 뽑기</h2>
 <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${curHTML()}</div>
 <div class="row"><i class="tkt big"></i><div class="t">뽑기권<small>일반 48% · 희귀 28% · 유니크 13% · 영웅 7% · 전설 4%</small></div></div><div class="gbtns">${[1,5,10].map(n=>`<button class="b ${n===10?'yel':''}" id="gn${n}" ${(n===10?M.tk.n<1:M.tk.n<n)?'disabled':''}>${n===10?'최대 '+Math.max(1,Math.min(10,M.tk.n)):n}회</button>`).join('')}</div>
 <div class="row"><i class="tkt big g"></i><div class="t">고급 뽑기권<small>희귀 22% · 유니크 30% · 영웅 30% · 전설 15% · 신화 2.5% · 초월 0.5%</small></div></div><div class="gbtns">${[1,5,10].map(n=>`<button class="b sky" id="gg${n}" ${(n===10?M.tk.g<1:M.tk.g<n)?'disabled':''}>${n===10?'최대 '+Math.max(1,Math.min(10,M.tk.g)):n}회</button>`).join('')}</div>
 <p class="sm">뽑기권은 3라운드마다·보스를 잡을 때·히든 미션·간식 완성·상점에서 받아요. 이미 있는 유닛은 조각이 되어 강화에 써요. 전설 이상은 뽑기로 얻은 카드만 쓸 수 있어요. 신화·초월은 뽑은 뒤 판 위 조합으로도 불러낼 수 있어요!</p>
 <button class="b mint" id="x">닫기</button>`)||bind({x:()=>{hide();home()},gn1:()=>go('n',1),gn5:()=>go('n',5),gn10:()=>go('n',10),gg1:()=>go('g',1),gg5:()=>go('g',5),gg10:()=>go('g',10)});
 const go=(t,n)=>{const have=t==='n'?M.tk.n:M.tk.g;if(have<1)return;n=Math.min(n,have);if(t==='n')M.tk.n-=n;else M.tk.g-=n;const res=[];for(let i=0;i<n;i++)res.push(rollGacha(t));saveMeta();anim(res)};
 const anim=res=>{const best=Math.max(...res.map(r=>U[r.k].g)),bc=best>LEG?'#ff7ab0':GC[best];
  show(`<div class="capstage" style="--bc:${bc}"><div class="rays"></div><div class="cap roll" id="cap"><div class="ct" style="background:radial-gradient(circle at 35% 30%,#fff 0 8%,${bc} 45%,${bc} 100%)"></div><div class="cb"></div><div class="cr"></div></div><div class="spark" id="spk"></div></div><p class="sm" id="capt">두근두근…</p>`);
  const cap=document.getElementById('cap'),stg=cap.parentNode,txt=document.getElementById('capt');SFX.drop();
  setTimeout(()=>{cap.className='cap shake';txt.textContent='흔들흔들…';SFX.pop(2)},650);
  setTimeout(()=>{cap.className='cap glow';stg.classList.add('lit');txt.textContent=best>=LEG?'앗, 빛이 심상치 않아요!':best>=3?'반짝반짝!':'열린다!';best>=3?SFX.win():SFX.pop(5)},1450);
  setTimeout(()=>{cap.className='cap open';stg.classList.add('burst');const sp=document.getElementById('spk');for(let i=0;i<18;i++){const s=document.createElement('i');const a=i/18*Math.PI*2,d=90+Math.random()*60;s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.background=i%3?bc:'#fff';sp.appendChild(s)}},2050);
  setTimeout(()=>reveal(res),2700)};
 const reveal=res=>{show(`<h2>${res.length>1?res.length+'연 결과':'결과'}</h2><div class="cgrid res ${res.length===1?'one':''}">${res.map((r,i)=>`<div class="rv g${U[r.k].g}" style="animation-delay:${i*.08}s;--gc:${GC[U[r.k].g]}">${cardHTML(r.k)}${r.isNew?'<span class="new">NEW</span>':`<span class="new sh">조각+${SHARD_DUP[U[r.k].g]}</span>`}</div>`).join('')}</div><button class="b" id="again">또 뽑기</button><button class="b mint" id="x">닫기</button>`);
  fillCards(res.map(r=>r.k),k=>cardPanel(k));bind({x:()=>{hide();home()},again:gachaPanel})};
 draw()}

/* ---------- 상점 ---------- */
const SHOP=[{id:'free',n:'매일 무료 뽑기권 3장',d:'하루 한 번 · 보석 2개 덤',ic:'pd_04',cost:null,get:()=>{M.tk.n+=3;M.gem+=2;M.free=today()}},
 {id:'t1',n:'뽑기권 1장',d:'진주 80',ic:'pd_04',pearl:80,get:()=>M.tk.n++},{id:'t5',n:'뽑기권 12장',d:'진주 800 (2장 덤)',ic:'pd_04',pearl:800,get:()=>M.tk.n+=12},
 {id:'g1',n:'고급 뽑기권',d:'보석 12',ic:'pd_05',gem:12,get:()=>M.tk.g++},{id:'g5',n:'고급 뽑기권 5장',d:'보석 55',ic:'pd_05',gem:55,get:()=>M.tk.g+=5},{id:'pg',n:'보석 5개',d:'진주 400',ic:'u_ic2_drop',pearl:400,get:()=>M.gem+=5}];
function shopPanel(){const draw=()=>{show(`<div class="gbg shop"><i></i><i></i><i></i></div><h2>과일 가게</h2><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${curHTML()}</div>
 ${SHOP.map(s=>{const free=s.id==='free',can=free?M.free!==today():(s.pearl?M.pearl>=s.pearl:M.gem>=s.gem);return`<div class="row">${s.ic==='pd_04'?'<i class="tkt big"></i>':s.ic==='pd_05'?'<i class="tkt big g"></i>':'<img class="ic" src="'+src(s.ic)+'" alt="">'}<div class="t">${s.n}<small>${s.d}</small></div><button class="b ${free?'yel':''}" id="s_${s.id}" ${can?'':'disabled'}>${free?(can?'받기':'내일 또'):'사기'}</button></div>`}).join('')}
 <p class="sm">진주는 판을 끝내면, 보석은 보스·맵 정복·히든 미션으로 받아요. 유닛 강화는 덱·카드에서!</p><button class="b mint" id="x">닫기</button>`);
 const m={x:()=>{hide();home()}};SHOP.forEach(s=>m['s_'+s.id]=()=>{if(s.id==='free'){if(M.free===today())return}else if(s.pearl){if(M.pearl<s.pearl)return;M.pearl-=s.pearl}else{if(M.gem<s.gem)return;M.gem-=s.gem}s.get();saveMeta();SFX.coin();draw()});bind(m)};draw()}

/* ---------- 간식 성장도 ---------- */
function fruitPanel(){paused=true;show(`<h2>간식 성장도</h2><p class="sm">같은 간식 둘이 닿으면 다음 간식! 위의 세 단계는 만들 때마다 보상</p>
 <div class="fchart">${FD.map((f,t)=>`<div class="fc ${t>=8?'top':''} ${G&&G.made&&G.made[t]?'done':''}"><img src="${src('f'+t)}" alt=""><b>${f.n}</b><small>+${FCOIN[t]}코인</small></div>`).join('<i>›</i>')}</div>
 ${[8,9,10].map(t=>{const r=FRUIT_RW[t];return`<div class="row"><img class="ic" src="${src('f'+t)}" alt=""><div class="t">${FD[t].n} ${'★'.repeat(t-7)}<small>코인 +${r.coin}(라운드 비례) · ${GN[r.unit]} 소환 · 스킬 게이지 +${r.mana}${r.tk?' · 판마다 첫 완성 뽑기권 +'+r.tk:''}${r.gtk?' · 판마다 첫 완성 고급 뽑기권 +'+r.gtk:''}</small></div></div>`}).join('')}
 <p class="sm">생일케이크 둘을 합치면 잭팟! 보스가 있으면 합친 간식이 보스에게 날아가요</p><button class="b mint" id="ok">계속</button>`);bind({ok:resume})}
/* ---------- 도감 ---------- */
function codexPanel(tab){const draw=()=>{let body='';
 if(tab==='u')body=`<p class="sm">모은 카드 ${M.un.length}/${UD.length}</p><div class="cgrid">${UD.filter(u=>!(u.g===HID&&!M.found.includes(u.id))).map(u=>cardHTML(u.id)).join('')}${UD.filter(u=>u.g===HID&&!M.found.includes(u.id)).map(()=>`<div class="ucard lock"><b>???</b></div>`).join('')}</div>`;
 if(tab==='q')body=MISSIONS.map(ms=>{const f=(M.msFound||{})[ms.id];return`<div class="row"><img class="ic" src="${src(f?'u_ustar3':'ic_14')}" alt=""><div class="t">${f?ms.n:'???'}<small>${f?ms.h+' (달성!)':'힌트: '+ms.h}</small></div></div>`}).join('');
 if(tab==='r')body=RECIPES.map(r=>`<div class="row" style="flex-direction:column;align-items:stretch"><div class="recipe">${r.hid&&!M.found.includes(r.k)?'<span>???</span><b>+</b><span>???</span><b>+</b><span>???</span>':r.need.map(n=>`<span><i id="r_${r.k}_${n}"></i>${U[n].n}</span>`).join('<b>+</b>')}<b>=</b><span><i id="r_${r.k}"></i>${r.hid&&!M.found.includes(r.k)?'히든':U[r.k].n}</span></div><p class="sm" style="margin:2px 0">${r.hid&&!M.found.includes(r.k)?'재료는 비밀! 판 위에 모이면 조합창에 나타나요':U[r.k].d+' · 코인 '+r.c}</p></div>`).join('');
 if(tab==='m')body=`<div class="grid">${Object.keys(MT).map(k=>`<div class="card ${M.seenMon[k]?'':'lock'}"><span id="m_${k}"></span>${MT[k].n}<br><small style="color:#9a7480">${M.seenMon[k]?MT[k].d:'라운드 '+MT[k].u+'부터'}</small></div>`).join('')}</div>`;
 if(tab==='b')body=MAPS.map((mp,mi)=>`<p style="margin:8px 0 2px;font-weight:700">${mp.n}</p><div class="grid">${BOSS_MAP[mi].map((k,j)=>{const b=BOSS[k],seen=(M.seenBoss||{})[k],lord=j===BOSS_MAP[mi].length-1;return`<div class="card ${seen?'':'lock'}"><span id="m_${k}"></span>${lord?'👑 ':''}${b.n}<br><small style="color:#9a7480">${seen?{dash:'돌진',dive:'땅속 잠수',shell:'무적 방어',stun:'유닛 기절',web:'유닛 묶기'}[b.sk]:lord?'라운드 '+(mi*100+100):'라운드 '+(mi*100+10)+'~'}</small></div>`}).join('')}</div>`).join('');
 if(tab==='s')body=Object.keys(TAGS).map(t=>`<div class="row"><img class="ic" src="${src(TAGS[t].ic)}" alt=""><div class="t">${TAGS[t].n}<small>${TAGS[t].th.map((n,i)=>n+'종: '+TAGS[t].d[i]).join(' / ')}</small></div></div>`).join('');
 show(`<h2>도감</h2><div class="tabs">${[['u','카드'],['r','조합법'],['q','미션'],['m','몬스터'],['b','보스'],['s','시너지']].map(([k,n])=>`<button id="t${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${body}<button class="b mint" id="x">닫기</button>`);
 if(tab==='u')fillCards(UD.filter(u=>!(u.g===HID&&!M.found.includes(u.id))).map(u=>u.id),k=>cardPanel(k,'codex'));
 if(tab==='r')RECIPES.forEach(r=>{if(!(r.hid&&!M.found.includes(r.k))){r.need.forEach(n=>slot('r_'+r.k+'_'+n,ucv(n,23)));slot('r_'+r.k,ucv(r.k,23))}});
 if(tab==='m')Object.keys(MT).forEach(k=>slot('m_'+k,mcv(k,40)));
 if(tab==='b')Object.keys(BOSS).forEach(k=>slot('m_'+k,mcv(k,40)));
 bind({x:()=>{hide();home()},tu:()=>{tab='u';draw()},tr:()=>{tab='r';draw()},tm:()=>{tab='m';draw()},tq:()=>{tab='q';draw()},tb:()=>{tab='b';draw()},ts:()=>{tab='s';draw()}})};draw()}
function alertUnit(k){const u=U[k];show(`<span id="big"></span><h2 style="color:${GC[u.g]}">${u.n}</h2><p>${GN[u.g]} · ${TAGS[u.t].n} 계열</p><p class="sm">${u.d}</p><p class="sm">공격력 ${u.dmg} · 초당 ${u.rate}회 · 사거리 ${u.rng}${u.aa?' · 비행 정상 피해':''}</p><button class="b mint" id="x">닫기</button>`);slot('big',ucv(k,70));bind({x:()=>codexPanel('u')})}

/* ---------- 퀘스트 ---------- */
function questPanel(){questDay();const draw=()=>{
 show(`<h2>퀘스트</h2><p class="sm">매일 새로 바뀌어요</p>${QUESTS.map(q=>{const p=Math.min(q.goal,M.q.p[q.k]||0),done=p>=q.goal,got=M.q.c[q.id];const rw=Object.entries(q.r).map(([k,v])=>({pearl:'진주',gem:'보석',shell:'조개'}[k]+' '+v)).join(' ');
  return`<div class="row"><div class="t">${q.n}<small>${p}/${q.goal} · 보상 ${rw}</small></div><button class="b ${got?'gray':'yel'}" id="q_${q.id}" ${!done||got?'disabled':''}>${got?'완료':'받기'}</button></div>`}).join('')}
 <h2 style="font-size:20px;margin-top:12px">업적</h2>${ACH.map(a=>{const got=M.ach.includes(a.r),ok=M.best>=a.r;return`<div class="row"><div class="t">라운드 ${a.r} 도달<small>보석 ${a.gem}</small></div><button class="b ${got?'gray':'yel'}" id="a_${a.r}" ${!ok||got?'disabled':''}>${got?'완료':'받기'}</button></div>`}).join('')}
 <button class="b mint" id="x">닫기</button>`);
 const m={x:()=>{hide();home()}};QUESTS.forEach(q=>m['q_'+q.id]=()=>{for(const k in q.r)M[k]+=q.r[k];M.q.c[q.id]=1;saveMeta();SFX.coin();draw()});ACH.forEach(a=>m['a_'+a.r]=()=>{M.gem+=a.gem;M.ach.push(a.r);saveMeta();SFX.win();draw()});bind(m)};draw()}

/* ---------- 미니게임: 짝맞추기 ---------- */
function miniPanel(){questDay();
 show(`<h2>미니게임</h2><p class="sm">보상은 하루 3번까지 · 오늘 ${M.mini.n}/3 (다 써도 연습은 가능)</p>
 <div class="row"><img class="ic" src="${src('d_sd_shell')}" alt=""><div class="t">조개 짝맞추기<small>같은 친구 둘을 찾아요</small></div><button class="b" id="m1">하기</button></div>
 <div class="row"><img class="ic" src="${src('f6')}" alt=""><div class="t">간식 테트리스<small>줄을 지울수록 조개·진주! 최고 ${M.tetBest||0}줄</small></div><button class="b yel" id="m2">하기</button></div>
 <button class="b mint" id="x">닫기</button>`);bind({x:()=>{hide();home()},m1:memoryGame,m2:tetrisGame})}
function memoryGame(){
 const pool=UD.filter(u=>UART.has(u.id)&&u.id[0]==='u').sort(()=>Math.random()-.5).slice(0,8).map(u=>u.id);const deck=[...pool,...pool].sort(()=>Math.random()-.5);
 let open=[],done=new Set(),moves=0,t0=performance.now(),lock=false;
 show(`<h2>조개 짝맞추기</h2><p class="sm">같은 친구 둘을 찾아요 · 오늘 ${M.mini.n}/3번</p><div class="mini">${deck.map((k,i)=>`<button id="g${i}"><span id="gv${i}"></span></button>`).join('')}</div><p class="sm" id="mm">뒤집은 횟수 0</p><button class="b gray" id="x">그만하기</button>`);
 deck.forEach((k,i)=>{slot('gv'+i,ucv(k,30));const b=document.getElementById('g'+i);b.onclick=()=>{au();if(lock||done.has(i)||open.includes(i))return;b.classList.add('up');open.push(i);SFX.drop();
  if(open.length===2){moves++;document.getElementById('mm').textContent='뒤집은 횟수 '+moves;const[a,c]=open;if(deck[a]===deck[c]){done.add(a);done.add(c);open=[];SFX.pop(3);
   if(done.size===16){const sec=(performance.now()-t0)/1000,rw=M.mini.n<3?Math.max(15,Math.round(60-moves*1.5-sec*.3)):0;M.shell+=rw;M.pearl+=rw;M.mini.n++;qadd('minis',1);saveMeta();SFX.win();
    setTimeout(()=>{show(`<h2>성공!</h2><p>${moves}번 만에 다 찾았어요</p><p>조개 +${rw} · 진주 +${rw}</p><button class="b mint" id="x">좋아요</button>`);bind({x:()=>{hide();home()}})},500)}}
   else{lock=true;setTimeout(()=>{document.getElementById('g'+a).classList.remove('up');document.getElementById('g'+c).classList.remove('up');open=[];lock=false},700)}}}});
 bind({x:()=>{hide();home()}})}


/* ---------- 간식 테트리스 ---------- */
function tetrisGame(){const CW2=10,RH=18,SZ=22;const bd=Array.from({length:RH},()=>Array(CW2).fill(-1));
 const SH=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]]];
 const COL=['#7ab8ff','#ffd23f','#c48cff','#4aa3ff','#ffa94d','#6fe3c0','#ff6b8a'],FR=[2,3,5,1,3,1,0];
 let cur,nx=Math.floor(Math.random()*7),lines=0,score=0,over=false,dropT=0,spd=.8,last=performance.now(),raf;
 show(`<h2>간식 테트리스</h2><p class="sm" id="ts">줄 0 · 점수 0</p><canvas id="tc" width="${CW2*SZ*2}" height="${RH*SZ*2}" style="width:${CW2*SZ}px;height:${RH*SZ}px;border-radius:14px;background:#fff6e6;box-shadow:inset 0 0 0 3px #ffd9a8;touch-action:none"></canvas>
 <div class="tpad"><button class="b gray" id="tl">◀</button><button class="b sky" id="tr2">↻</button><button class="b gray" id="tR">▶</button><button class="b" id="td">▼</button><button class="b yel" id="tD">⤓</button></div><button class="b mint" id="x">그만하기</button>`);
 const cv2=document.getElementById('tc'),g=cv2.getContext('2d');g.scale(2,2);
 const spawn=()=>{cur={t:nx,c:SH[nx].map(p=>p.slice()),x:3,y:0};nx=Math.floor(Math.random()*7);if(hit(cur.c,cur.x,cur.y))end()};
 const hit=(c,x,y)=>c.some(([a,b])=>{const X=a+x,Y=b+y;return X<0||X>=CW2||Y>=RH||(Y>=0&&bd[Y][X]>=0)});
 const rot=()=>{if(cur.t===1)return;const c=cur.c.map(([a,b])=>[2-b,a]);for(const k of [0,-1,1,-2,2])if(!hit(c,cur.x+k,cur.y)){cur.c=c;cur.x+=k;SFX.drop();return}};
 const mv=d=>{if(!hit(cur.c,cur.x+d,cur.y)){cur.x+=d}};
 const lock=()=>{cur.c.forEach(([a,b])=>{if(b+cur.y>=0)bd[b+cur.y][a+cur.x]=cur.t});let n=0;for(let y=RH-1;y>=0;y--){if(bd[y].every(v=>v>=0)){bd.splice(y,1);bd.unshift(Array(CW2).fill(-1));n++;y++}}
  if(n){lines+=n;score+=[0,100,300,500,800][n];SFX.pop(3+n*2);spd=Math.max(.15,.8-lines*.025)}else SFX.drop();document.getElementById('ts').textContent='줄 '+lines+' · 점수 '+score;spawn()};
 const down=()=>{if(!hit(cur.c,cur.x,cur.y+1))cur.y++;else lock()};
 const hard=()=>{while(!hit(cur.c,cur.x,cur.y+1))cur.y++;lock()};
 const cell=(x,y,t,a)=>{const X=x*SZ,Y=y*SZ;g.globalAlpha=a||1;g.fillStyle=COL[t];g.beginPath();g.roundRect(X+1,Y+1,SZ-2,SZ-2,6);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.roundRect(X+4,Y+3,SZ-10,6,3);g.fill();
  const im=IM['f'+FR[t]];if(im&&im.width)g.drawImage(im,X+4,Y+4,SZ-8,SZ-8);g.globalAlpha=1};
 const draw=()=>{g.clearRect(0,0,CW2*SZ,RH*SZ);for(let y=0;y<RH;y++)for(let x=0;x<CW2;x++)if(bd[y][x]>=0)cell(x,y,bd[y][x]);
  if(cur){let gy=cur.y;while(!hit(cur.c,cur.x,gy+1))gy++;cur.c.forEach(([a,b])=>cell(a+cur.x,b+gy,cur.t,.22));cur.c.forEach(([a,b])=>{if(b+cur.y>=0)cell(a+cur.x,b+cur.y,cur.t)})}};
 const loop=t=>{if(over||!document.getElementById('tc'))return;const dt=(t-last)/1000;last=t;dropT+=dt;if(dropT>spd){dropT=0;down()}draw();raf=requestAnimationFrame(loop)};
 const key=e=>{if(over)return;const k=e.key;if(k==='ArrowLeft')mv(-1);else if(k==='ArrowRight')mv(1);else if(k==='ArrowUp')rot();else if(k==='ArrowDown')down();else if(k===' ')hard();else return;e.preventDefault();draw()};
 addEventListener('keydown',key);
 let tx0=null,ty0=null,moved=false;cv2.addEventListener('pointerdown',e=>{tx0=e.clientX;ty0=e.clientY;moved=false});
 cv2.addEventListener('pointermove',e=>{if(tx0==null)return;const dx=e.clientX-tx0,dy=e.clientY-ty0;if(Math.abs(dx)>SZ){mv(dx>0?1:-1);tx0=e.clientX;moved=true}if(dy>SZ){down();ty0=e.clientY;moved=true}});
 cv2.addEventListener('pointerup',e=>{if(!moved&&tx0!=null)rot();if(e.clientY-ty0>SZ*3)hard();tx0=null;draw()});
 const end=()=>{over=true;removeEventListener('keydown',key);const rw=M.mini.n<3?Math.min(80,lines*3+Math.floor(score/200)):0;M.shell+=rw;M.pearl+=rw;if(lines>(M.tetBest||0))M.tetBest=lines;M.mini.n++;qadd('minis',1);saveMeta();SFX.win();
  setTimeout(()=>{show(`<h2>끝!</h2><p>${lines}줄 · ${score}점</p><p>${rw?'조개 +'+rw+' · 진주 +'+rw:'오늘 보상은 다 받았어요 (연습 모드)'}</p><button class="b yel" id="again">한 판 더</button><button class="b mint" id="x">닫기</button>`);bind({again:tetrisGame,x:()=>{hide();home()}})},400)};
 bind({x:()=>{over=true;removeEventListener('keydown',key);hide();home()},tl:()=>{mv(-1);draw()},tR:()=>{mv(1);draw()},tr2:()=>{rot();draw()},td:()=>{down();draw()},tD:()=>{hard();draw()}});
 spawn();raf=requestAnimationFrame(loop)}
/* ---------- 꾸미기 ---------- */
function decoPanel(){const draw=()=>{show(`<h2>기지 꾸미기</h2><p class="sm">꾸미기 소품은 홈에 놓이고, 하나하나 작은 영구 효과가 있어요</p><div style="display:flex;justify-content:center">${curHTML().split('</div>')[2]}</div></div>
 ${DECO.map(d=>{const own=M.deco.includes(d.id);return`<div class="row"><img class="ic" src="${src(d.img)}" alt=""><div class="t">${d.n}<small>${d.d}</small></div><button class="b ${own?'gray':'yel'}" id="d_${d.id}" ${own||M.shell<d.c?'disabled':''}>${own?'보유':'조개 '+d.c}</button></div>`}).join('')}<button class="b mint" id="x">닫기</button>`);
 const m={x:()=>{hide();home()}};DECO.forEach(d=>m['d_'+d.id]=()=>{if(M.shell<d.c)return;M.shell-=d.c;M.deco.push(d.id);saveMeta();SFX.win();draw()});bind(m)};draw()}

/* ---------- 전투 중 창 ---------- */
function unitInfo(i){const c=G.cells[i];if(!c)return;const u=U[c.k];paused=true;const same=G.cells.filter(o=>o&&o.k===c.k).length;
 show(`<span id="big"></span><h2 style="color:${GC[u.g]}">${u.n}</h2><div class="chips"><span style="background:${GC[u.g]}">${GN[u.g]}</span><span>${ROLE_N[u.role]}</span><span>${TAGS[u.t].n}</span><span>Lv${ulv(c.k)}</span></div>
 <p class="sm">공격력 ${fmt(unitDmg(i))} · 초당 ${unitRate(i).toFixed(2)}회 · 같은 유닛 ${same}마리${u.hasMana?' · 게이지 '+Math.round(c.mana)+'%':''}</p>
 <div class="sks">${u.sks.map(skLine).join('')}</div>
 <p class="sm">${u.g<LEG?'같은 유닛끼리 끌어서 겹치면 합성 ('+(u.g===LEG-1?'성공 50%':'성공 100%')+')':'조합 재료로 쓰여요'}</p>
 <button class="b gray" id="sell">팔기 +${sellVal(u.g)}</button><button class="b mint" id="ok">닫기</button>`);slot('big',ucv(c.k,60));
 bind({sell:()=>{G.cells[i]=null;G.coins+=sellVal(u.g);SFX.coin();hide();paused=false},ok:()=>{hide();paused=false}})}
function upgPanel(){paused=true;const names=['일반·희귀','유니크·영웅','전설 이상'];const draw=()=>{
 show(`<h2>강화</h2><p class="sm">이번 판 동안 등급 묶음 공격력 ×1.1씩 (곱연산) · 코인 ${fmt(G.coins)}</p>${names.map((n,i)=>`<div class="row"><div class="t">${n} <b>Lv.${G.upg[i]}</b><small>공격력 ×${fmt(Math.pow(1.1,G.upg[i])*100)/100>=100?fmt(Math.pow(1.1,G.upg[i])):Math.pow(1.1,G.upg[i]).toFixed(2)}</small></div><button class="b" id="u${i}" ${G.coins<upgCost(i)?'disabled':''}>${fmt(upgCost(i))}</button></div>`).join('')}<button class="b mint" id="ok">닫기</button>`);
 bind({u0:()=>buy(0),u1:()=>buy(1),u2:()=>buy(2),ok:()=>{hide();paused=false}})};const buy=i=>{if(G.coins<upgCost(i))return;G.coins-=upgCost(i);G.upg[i]++;SFX.coin();draw()};draw()}
function recipePanel(){paused=true;const draw=()=>{const vis=RECIPES.filter(r=>!r.hid||M.found.includes(r.k)||canCraft(Object.assign({},r,{c:0})));
 show(`<h2>조합</h2><p class="sm">재료가 판 위에 모두 있으면 만들 수 있어요 · 코인 ${fmt(G.coins)}</p>${vis.map((r,ri)=>{const ok=!!canCraft(r)&&recipeOK(r),secret=r.hid&&!M.found.includes(r.k);
  return`<div class="row" style="flex-direction:column;align-items:stretch"><div class="recipe">${r.need.map(n=>`<span class="${G.cells.some(c=>c&&c.k===n)?'ok':''}"><i id="r${ri}_${n}"></i>${U[n].n}</span>`).join('<b>+</b>')}<b>=</b><span class="${ok?'ok':''}"><i id="r${ri}"></i>${secret?'???':U[r.k].n}</span></div>
  <p class="sm" style="margin:2px 0 4px">${secret?'무언가 일어날 것 같아요…':U[r.k].d}${!recipeOK(r)?' (상점에서 개방 필요)':''}</p><button class="b yel" id="c${ri}" ${ok?'':'disabled'}>${secret?'비밀 조합 시도':'만들기'} · 코인 ${r.c}</button></div>`}).join('')}<button class="b mint" id="ok">닫기</button>`);
 vis.forEach((r,ri)=>{r.need.forEach(n=>slot('r'+ri+'_'+n,ucv(n,23)));if(!(r.hid&&!M.found.includes(r.k)))slot('r'+ri,ucv(r.k,23))});
 const m={ok:()=>{hide();paused=false}};vis.forEach((r,ri)=>m['c'+ri]=()=>{craft(r);hide();paused=false});bind(m)};draw()}
function synPanel(){paused=true;calcBuffs();show(`<h2>계열 시너지</h2><p class="sm">판 위의 서로 다른 유닛 수로 발동해요</p>${Object.keys(TAGS).map(t=>{const s=G.B.syn[t],T2=TAGS[t];return`<div class="row" style="${s.l?'outline:3px solid '+T2.c:''}"><img class="ic" src="${src(T2.ic)}" alt=""><div class="t">${T2.n} ${s.n}종 ${s.l?'· 단계 '+s.l:''}<small>${T2.th.map((n,i)=>`<span style="${s.l>i?'color:'+T2.c:''}">${n}종 ${T2.d[i]}</span>`).join(' / ')}</small></div></div>`}).join('')}<button class="b mint" id="ok">닫기</button>`);bind({ok:()=>{hide();paused=false}})}
function pausePanel(){paused=true;saveRun();saveMeta();
 show(`<h2>잠깐 멈췄어요</h2><p>라운드 ${G.r} · 처치 ${fmt(G.kills)}<br><span class="sm">화면을 벗어나도 여기서 그대로 기다려요</span></p><button class="b mint" id="go" style="font-size:22px;padding:14px 40px">▶ 계속하기</button><br><button class="b gray" id="how">방법</button><button class="b gray" id="snd">소리 ${M.mute?'켜기':'끄기'}</button><br><button class="b" id="gohome">홈으로 (저장됨)</button><button class="b gray" id="quit">포기하고 정산</button>`);
 bind({go:resume,how:()=>{howPanel()},snd:()=>{M.mute=!M.mute;saveMeta();pausePanel()},gohome:()=>{saveRun();saveMeta();home()},quit:()=>endRun(false)})}
function endRun(win){if(state!=='play')return;state='over';paused=true;store.del('fd2_run');
 const cl=Math.max(0,G.r-(G.boss?1:0)-G.startR+1),pearl=Math.round((cl*6+Math.pow(cl,1.25))*(1+decoV('pearl')));
 const newMaps=Math.floor((G.r-(G.boss?1:0))/100);if(newMaps>M.maps)M.maps=Math.min(10,newMaps);
 M.pearl+=pearl;M.gem+=G.st.gems;M.best=Math.max(M.best,G.r);M.runs++;qadd('runs',1);qadd('merges',G.st.merges);qadd('summons',G.st.summons);qadd('bosses',G.st.bosses);saveMeta();
 win?SFX.win():SFX.boom();
 show(`<span id="big"></span><h2>${win?'1000라운드 정복!':'서리꾼에게 간식을 뺏겼어요'}</h2><p>라운드 <b>${G.r}</b> · 처치 <b>${fmt(G.kills)}</b></p>
 <div class="row"><img class="ic" src="${src('u_rw_coin')}" alt=""><div class="t">진주 +${fmt(pearl)}<small>깬 라운드 ${cl}</small></div></div>${G.st.gems?`<div class="row"><img class="ic" src="${src('u_ic2_drop')}" alt=""><div class="t">보석 +${G.st.gems}</div></div>`:''}
 ${G.st.tk||G.st.gtk?`<div class="row"><i class="tkt big"></i><div class="t">뽑기권 +${G.st.tk}${G.st.gtk?' · 고급 +'+G.st.gtk:''}<small>홈의 뽑기에서 새 유닛을!</small></div></div>`:''}<p class="sm">뽑기로 유닛을 모으고, 카드에서 강화·덱을 바꿔 다시 도전해요</p><button class="b" id="h">홈으로</button>`);slot('big',ucv(M.deck[4][0]||'u31',50));bind({h:home})}

function eventGift(){const pick=g=>UD.filter(u=>u.g===g&&!M.un.includes(u.id)).sort(()=>Math.random()-.5).slice(0,2).map(u=>u.id);const got=[...pick(LEG),...pick(3)];
 got.forEach(k=>{M.un.push(k);const gg=U[k].g;M.deck[gg]=M.deck[gg].filter(x=>M.un.includes(x));if(M.deck[gg].length>=DECK_SLOTS[gg])M.deck[gg].shift();M.deck[gg].push(k)});M.evt1=1;saveMeta();SFX.win();
 show(`<div class="gbg gacha"><i></i><i></i><i></i></div><h2>오픈 기념 이벤트!</h2><p>전설 2마리 + 영웅 2마리를 선물로 드려요<br><span class="sm">덱에 바로 넣어 두었어요 · 영웅 이상은 뽑기로 얻은 카드만 쓸 수 있어요</span></p><div class="cgrid" style="grid-template-columns:repeat(2,110px);justify-content:center">${got.map(k=>cardHTML(k,'','e')).join('')}</div><button class="b yel" id="x">고마워요!</button>`);
 fillCards(got,k=>cardPanel(k),'e');bind({x:()=>{hide();home()}})}
function contPrompt(run){show(`<h2>하던 판이 있어요</h2><p>라운드 <b>${run.r}</b> · ${MAPS[mapOf(run.r)].n}</p><button class="b mint" id="y" style="font-size:22px;padding:14px 40px">▶ 이어하기</button><br><button class="b gray" id="n">나중에</button>`);bind({y:()=>{loadRun(store.get('fd2_run'));play();paused=false},n:home})}
function resume(){hide();paused=false}
/* ---------- 시작 ---------- */
addEventListener('resize',()=>{fit();if(state==='home')home()});
fit();
loadAll(p=>{const e=document.getElementById('lp');if(e)e.textContent=Math.round(p*100)}).then(()=>{document.getElementById('load').remove();questDay();home();requestAnimationFrame(loop);const rr0=store.get('fd2_run');if(!M.evt1)eventGift();else if(rr0&&rr0.r)contPrompt(rr0)});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{});
window.__G=()=>G;window.__D={step(n,dt){for(let i=0;i<n&&state==='play';i++)update(dt||1/30)},summon,mergeAt,craft,canCraft,RECIPES,U,dropFruit,upgCost,st:()=>state,newRun,play,M:()=>M};
