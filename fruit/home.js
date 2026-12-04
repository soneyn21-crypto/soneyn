// 냠냠 디펜스 홈·창
const ov=document.getElementById('ov'),HOME=document.getElementById('home');
function show(html){ov.innerHTML='<div class="pn">'+html+'</div>';ov.classList.add('on')}
function hide(){ov.classList.remove('on');ov.innerHTML=''}
function bind(map){for(const id in map){const el=document.getElementById(id);if(el)el.onclick=()=>{au();map[id]()}}}
function ucv(k,px){const c=document.createElement('canvas');c.width=c.height=px*2;const g=c.getContext('2d');
 if(UART.has(k)){const i=IM['us_'+k];if(i&&i.width){const cw=i.width/4,ch=i.height/2;g.drawImage(i,2*cw,0,cw,ch,0,0,px*2,px*2)}}
 else{const u=U[k],s=px*2;const gr=g.createRadialGradient(s*.4,s*.35,s*.05,s/2,s/2,s*.5);gr.addColorStop(0,'#fff');gr.addColorStop(1,GC[u.g]);g.beginPath();g.arc(s/2,s/2,s*.44,0,7);g.fillStyle=gr;g.fill();g.lineWidth=s*.05;g.strokeStyle='#fff';g.stroke();
  g.font=Math.round(s*.26)+'px Jua';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='rgba(60,30,50,.5)';g.lineWidth=s*.06;const t=u.n.replace(/\s/g,'').slice(0,2);g.strokeText(t,s/2,s/2);g.fillText(t,s/2,s/2)}
 return c}
function mcv(k,px){const c=document.createElement('canvas');c.width=c.height=px*2;const g=c.getContext('2d');const i=IM['ms_'+k];
 if(i&&i.width){const cw=i.width/3;g.drawImage(i,0,cw,cw,cw,0,0,px*2,px*2)}else{const j=IM['m_'+k];if(j&&j.width)g.drawImage(j,0,0,px*2,px*2)}return c}
function slot(id,el){const s=document.getElementById(id);if(s){s.innerHTML='';s.appendChild(el)}}
const curHTML=()=>`<div class="cur"><img src="${src('u_rw_coin')}" alt="">진주 ${fmt(M.pearl)}</div><div class="cur"><img src="${src('u_ic2_drop')}" alt="">보석 ${fmt(M.gem)}</div><div class="cur"><img src="${src('d_sd_shell')}" alt="">조개 ${fmt(M.shell)}</div>`;

/* ---------- 홈 ---------- */
function home(){state='home';paused=true;hide();HOME.classList.add('on');questDay();
 const run=store.get('fd2_run');const qdot=QUESTS.some(q=>(M.q.p[q.k]||0)>=q.goal&&!M.q.c[q.id])||ACH.some(a=>M.best>=a.r&&!M.ach.includes(a.r));
 HOME.innerHTML=`<div class="top">${curHTML()}</div><div class="logo">냠냠 디펜스</div><div class="sm">최고 라운드 ${M.best} · 정복한 맵 ${M.maps}/10</div>
 <div class="stage" id="stage"></div>
 <div class="menu">
  <button class="mb" id="h_deck"><span id="i_deck"></span>덱</button>
  <button class="mb" id="h_shop"><img src="${src('u_rw_gift')}" alt="">상점</button>
  <button class="mb" id="h_codex"><img src="${src('u_utrophy')}" alt="">도감</button>
  <button class="mb" id="h_quest"><img src="${src('u_ustar3')}" alt="">퀘스트${qdot?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_mini"><img src="${src('f5')}" alt="">미니게임${M.mini.n<3?'<span class="dot"></span>':''}</button>
  <button class="mb" id="h_deco"><img src="${src('d_sd_coral1')}" alt="">꾸미기</button>
 </div>
 ${run?`<button class="go" id="h_cont" style="background:#3cc7a8;box-shadow:0 6px 0 #229a80">이어하기<small>라운드 ${run.r} · ${MAPS[mapOf(run.r)].n}</small></button>`:''}
 <button class="go" id="h_go">출발!<small>${run?'새로 시작하면 이어하기 기록은 사라져요':'과일 서리꾼을 막으러 가요'}</small></button>
 <div style="display:flex;gap:8px;margin-top:6px"><button class="b gray" id="h_how" style="min-height:36px;font-size:14px">방법</button><button class="b gray" id="h_snd" style="min-height:36px;font-size:14px">소리 ${M.mute?'켜기':'끄기'}</button></div>`;
 slot('i_deck',ucv(M.deck[3][0]||'u31',19));
 const st=document.getElementById('stage');const r=st.getBoundingClientRect();
 const show2=[...M.deck[3],...M.deck[2],M.deck[0][0]].slice(0,5);show2.forEach((k,i)=>{const c=ucv(k,Math.min(46,r.height*.32));c.style.left=(8+i*19)+'%';c.style.bottom=(i%2?18:6)+'%';c.style.width=c.style.height=Math.min(92,r.height*.62)+'px';c.style.animation='none';st.appendChild(c)});
 M.deco.forEach((id,i)=>{const d=DECO.find(x=>x.id===id);if(!d)return;const im=document.createElement('img');im.src=src(d.img);im.style.width='44px';im.style.left=((i*37)%88+2)+'%';im.style.top=(4+(i*23)%34)+'%';st.appendChild(im)});
 bind({h_deck:deckPanel,h_shop:shopPanel,h_codex:()=>codexPanel('u'),h_quest:questPanel,h_mini:miniPanel,h_deco:decoPanel,h_go:startPanel,h_cont:()=>{loadRun(store.get('fd2_run'));play();if(G)G.cnt=1.5},h_how:howPanel,h_snd:()=>{M.mute=!M.mute;saveMeta();home()}});
}
function play(){HOME.classList.remove('on');hide();state='play';paused=false;speed=1;calcBuffs()}
function startPanel(){const opts=[1];for(let m=1;m<=Math.min(M.maps,9);m++)opts.push(m*100+1);
 show(`<h2>어디서 시작할까요?</h2><p class="sm">정복한 맵은 다음 맵부터 시작할 수 있어요 (지원 코인·유닛 포함)</p>${opts.map(o=>`<div class="row"><div class="t">${MAPS[mapOf(o)].n}<small>라운드 ${o}부터</small></div><button class="b" id="s${o}">출발</button></div>`).join('')}<button class="b gray" id="x">닫기</button>`);
 const m={x:hide};opts.forEach(o=>m['s'+o]=()=>{store.del('fd2_run');newRun(o);play();if(!M.seen1){M.seen1=1;saveMeta();howPanel()}});bind(m)}
function howPanel(){paused=true;
 show(`<h2>이렇게 해요</h2>
 <div class="row"><img class="ic" src="${src('f4')}" alt=""><div class="t">아래 통에 간식 톡!<small>같은 간식이 닿으면 커지며 코인. 생일케이크 둘 = 잭팟. 보스가 있으면 합친 간식이 보스에게 날아가요</small></div></div>
 <div class="row"><img class="ic" src="${src('u_rw_gift')}" alt=""><div class="t">코인으로 덱에서 랜덤 소환<small>같은 유닛 둘을 끌어 겹치면 윗등급(영웅→전설은 50% 확률)</small></div></div>
 <div class="row"><img class="ic" src="${src('u_rw_crown')}" alt=""><div class="t">전설 이상은 조합으로<small>신화·초월은 정해진 재료로, 히든은 재료가 비밀(???)</small></div></div>
 <div class="row"><img class="ic" src="${src('fx_star')}" alt=""><div class="t">계열 시너지<small>과일·마법·메카·야생·하늘 서로 다른 유닛을 모을수록 보너스. 비행 몬스터는 하늘 계열로!</small></div></div>
 <div class="row"><img class="ic" src="${src('fx_spark')}" alt=""><div class="t">전설 이상은 스킬 자동 발동<small>공격할수록 게이지가 차요. 패시브는 붙은 칸이나 전체에 효과</small></div></div>
 <div class="row"><img class="ic" src="${src('u_utrophy')}" alt=""><div class="t">라운드 1~1000<small>10라운드마다 보스, 100라운드마다 새 맵. 몬스터 100마리 쌓이면 끝</small></div></div>
 <button class="b mint" id="ok">알겠어요</button>`);bind({ok:()=>{hide();paused=state!=='play'}})}

/* ---------- 덱 ---------- */
function deckPanel(){let g=0;const draw=()=>{const list=UD.filter(u=>u.g===g);
 show(`<h2>덱 편성</h2><p class="sm">소환은 덱에 넣은 유닛 중에서만 나와요. ${GN[g]} ${DECK_SLOTS[g]}칸</p>
 <div class="tabs">${[0,1,2,3].map(i=>`<button id="t${i}" class="${i===g?'on':''}">${GN[i]} ${M.deck[i].length}/${DECK_SLOTS[i]}</button>`).join('')}</div>
 <div class="grid">${list.map(u=>`<div class="card ${M.deck[g].includes(u.id)?'sel':''} ${M.un.includes(u.id)?'':'lock'}" id="c_${u.id}"><span class="lv">Lv${ulv(u.id)}</span><span id="v_${u.id}"></span>${u.n}</div>`).join('')}</div>
 <p class="sm">시너지: ${[...new Set([0,1,2,3].flatMap(i=>M.deck[i]).map(k=>TAGS[U[k].t].n))].join(' · ')}</p><button class="b mint" id="x">완료</button>`);
 list.forEach(u=>{slot('v_'+u.id,ucv(u.id,40));document.getElementById('c_'+u.id).onclick=()=>{if(!M.un.includes(u.id)){shopPanel(u.id);return}const d=M.deck[g];
  if(d.includes(u.id)){if(d.length>1)d.splice(d.indexOf(u.id),1)}else{if(d.length>=DECK_SLOTS[g])d.shift();d.push(u.id)}saveMeta();draw()}});
 const m={x:()=>{hide();home()}};[0,1,2,3].forEach(i=>m['t'+i]=()=>{g=i;draw()});bind(m)};draw()}

/* ---------- 상점(개방·강화) ---------- */
function lvCost(k){const g=U[k].g,l=ulv(k);return Math.round([40,80,160,320,600,1000,800][g]*Math.pow(l,1.35))}
function shopPanel(focus){let g=focus?U[focus].g:0;const draw=()=>{const list=UD.filter(u=>u.g===g&&!(u.g===6&&!M.found.includes(u.id)));
 show(`<h2>상점</h2><div style="display:flex;gap:6px;justify-content:center">${curHTML()}</div>
 <div class="tabs">${GN.map((n,i)=>`<button id="t${i}" class="${i===g?'on':''}">${n}</button>`).join('')}</div>
 ${list.map(u=>{const un=M.un.includes(u.id),uc=UNLOCK_COST[u.g];return`<div class="row" ${focus===u.id?'style="outline:3px solid #ff7aa2"':''}><span id="v_${u.id}"></span><div class="t"><span style="color:${GC[u.g]}">${u.n}</span> ${un?'Lv'+ulv(u.id):''}<small>${TAGS[u.t].n} · ${u.d}</small></div>
  ${un?`<button class="b" id="b_${u.id}" ${M.pearl<lvCost(u.id)?'disabled':''}>강화 ${fmt(lvCost(u.id))}</button>`:u.g>=4?`<button class="b yel" id="b_${u.id}" ${M.gem<uc[1]?'disabled':''}>개방 보석${uc[1]}</button>`:`<button class="b sky" id="b_${u.id}" ${(M.pearl<uc[0]||M.gem<uc[1])?'disabled':''}>개방 ${uc[0]?'진주'+uc[0]:'보석'+uc[1]}</button>`}</div>`}).join('')||'<p class="sm">히든 유닛은 조합을 발견하면 나타나요</p>'}
 <p class="sm">강화: 레벨마다 공격력 +12% (영구) · 신화·초월은 개방해야 조합 가능</p><button class="b mint" id="x">닫기</button>`);
 list.forEach(u=>{slot('v_'+u.id,ucv(u.id,24));const b=document.getElementById('b_'+u.id);if(b)b.onclick=()=>{au();
  if(M.un.includes(u.id)){const c=lvCost(u.id);if(M.pearl<c)return;M.pearl-=c;M.lv[u.id]=ulv(u.id)+1;SFX.coin()}
  else{const uc=UNLOCK_COST[u.g];if(M.pearl<uc[0]||M.gem<uc[1])return;M.pearl-=uc[0];M.gem-=uc[1];M.un.push(u.id);SFX.win()}saveMeta();draw()}});
 const m={x:()=>{hide();home()}};GN.forEach((n,i)=>m['t'+i]=()=>{g=i;focus=null;draw()});bind(m)};draw()}

/* ---------- 도감 ---------- */
function codexPanel(tab){const draw=()=>{let body='';
 if(tab==='u')body=`<div class="grid">${UD.filter(u=>!(u.g===6&&!M.found.includes(u.id))).map(u=>`<div class="card ${M.un.includes(u.id)?'':'lock'}" id="c_${u.id}"><span id="v_${u.id}"></span><span style="color:${GC[u.g]}">${GN[u.g]}</span><br>${u.n}</div>`).join('')}${UD.filter(u=>u.g===6&&!M.found.includes(u.id)).map(()=>`<div class="card lock"><div style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:30px">?</div>???</div>`).join('')}</div>`;
 if(tab==='r')body=RECIPES.map(r=>`<div class="row" style="flex-direction:column;align-items:stretch"><div class="recipe">${r.hid&&!M.found.includes(r.k)?'<span>???</span><b>+</b><span>???</span><b>+</b><span>???</span>':r.need.map(n=>`<span><i id="r_${r.k}_${n}"></i>${U[n].n}</span>`).join('<b>+</b>')}<b>=</b><span><i id="r_${r.k}"></i>${r.hid&&!M.found.includes(r.k)?'히든':U[r.k].n}</span></div><p class="sm" style="margin:2px 0">${r.hid&&!M.found.includes(r.k)?'재료는 비밀! 판 위에 모이면 조합창에 나타나요':U[r.k].d+' · 코인 '+r.c}</p></div>`).join('');
 if(tab==='m')body=`<div class="grid">${Object.keys(MT).map(k=>`<div class="card ${M.seenMon[k]?'':'lock'}"><span id="m_${k}"></span>${MT[k].n}<br><small style="color:#9a7480">${M.seenMon[k]?MT[k].d:'라운드 '+MT[k].u+'부터'}</small></div>`).join('')}</div>`;
 if(tab==='b')body=MAPS.map((mp,mi)=>`<p style="margin:8px 0 2px;font-weight:700">${mp.n}</p><div class="grid">${BOSS_MAP[mi].map((k,j)=>{const b=BOSS[k],seen=(M.seenBoss||{})[k],lord=j===BOSS_MAP[mi].length-1;return`<div class="card ${seen?'':'lock'}"><span id="m_${k}"></span>${lord?'👑 ':''}${b.n}<br><small style="color:#9a7480">${seen?{dash:'돌진',dive:'땅속 잠수',shell:'무적 방어',stun:'유닛 기절',web:'유닛 묶기'}[b.sk]:lord?'라운드 '+(mi*100+100):'라운드 '+(mi*100+10)+'~'}</small></div>`}).join('')}</div>`).join('');
 if(tab==='s')body=Object.keys(TAGS).map(t=>`<div class="row"><img class="ic" src="${src(TAGS[t].ic)}" alt=""><div class="t">${TAGS[t].n}<small>${TAGS[t].th.map((n,i)=>n+'종: '+TAGS[t].d[i]).join(' / ')}</small></div></div>`).join('');
 show(`<h2>도감</h2><div class="tabs">${[['u','유닛'],['r','조합법'],['m','몬스터'],['b','보스'],['s','시너지']].map(([k,n])=>`<button id="t${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${body}<button class="b mint" id="x">닫기</button>`);
 if(tab==='u')UD.forEach(u=>{slot('v_'+u.id,ucv(u.id,40));const c=document.getElementById('c_'+u.id);if(c)c.onclick=()=>alertUnit(u.id)});
 if(tab==='r')RECIPES.forEach(r=>{if(!(r.hid&&!M.found.includes(r.k))){r.need.forEach(n=>slot('r_'+r.k+'_'+n,ucv(n,23)));slot('r_'+r.k,ucv(r.k,23))}});
 if(tab==='m')Object.keys(MT).forEach(k=>slot('m_'+k,mcv(k,40)));
 if(tab==='b')Object.keys(BOSS).forEach(k=>slot('m_'+k,mcv(k,40)));
 bind({x:()=>{hide();home()},tu:()=>{tab='u';draw()},tr:()=>{tab='r';draw()},tm:()=>{tab='m';draw()},tb:()=>{tab='b';draw()},ts:()=>{tab='s';draw()}})};draw()}
function alertUnit(k){const u=U[k];show(`<span id="big"></span><h2 style="color:${GC[u.g]}">${u.n}</h2><p>${GN[u.g]} · ${TAGS[u.t].n} 계열</p><p class="sm">${u.d}</p><p class="sm">공격력 ${u.dmg} · 초당 ${u.rate}회 · 사거리 ${u.rng}${u.aa?' · 비행 정상 피해':''}</p><button class="b mint" id="x">닫기</button>`);slot('big',ucv(k,70));bind({x:()=>codexPanel('u')})}

/* ---------- 퀘스트 ---------- */
function questPanel(){questDay();const draw=()=>{
 show(`<h2>퀘스트</h2><p class="sm">매일 새로 바뀌어요</p>${QUESTS.map(q=>{const p=Math.min(q.goal,M.q.p[q.k]||0),done=p>=q.goal,got=M.q.c[q.id];const rw=Object.entries(q.r).map(([k,v])=>({pearl:'진주',gem:'보석',shell:'조개'}[k]+' '+v)).join(' ');
  return`<div class="row"><div class="t">${q.n}<small>${p}/${q.goal} · 보상 ${rw}</small></div><button class="b ${got?'gray':'yel'}" id="q_${q.id}" ${!done||got?'disabled':''}>${got?'완료':'받기'}</button></div>`}).join('')}
 <h2 style="font-size:20px;margin-top:12px">업적</h2>${ACH.map(a=>{const got=M.ach.includes(a.r),ok=M.best>=a.r;return`<div class="row"><div class="t">라운드 ${a.r} 도달<small>보석 ${a.gem}</small></div><button class="b ${got?'gray':'yel'}" id="a_${a.r}" ${!ok||got?'disabled':''}>${got?'완료':'받기'}</button></div>`}).join('')}
 <button class="b mint" id="x">닫기</button>`);
 const m={x:()=>{hide();home()}};QUESTS.forEach(q=>m['q_'+q.id]=()=>{for(const k in q.r)M[k]+=q.r[k];M.q.c[q.id]=1;saveMeta();SFX.coin();draw()});ACH.forEach(a=>m['a_'+a.r]=()=>{M.gem+=a.gem;M.ach.push(a.r);saveMeta();SFX.win();draw()});bind(m)};draw()}

/* ---------- 미니게임: 짝맞추기 ---------- */
function miniPanel(){questDay();if(M.mini.n>=3){show(`<h2>조개 짝맞추기</h2><p>오늘은 다 했어요! 내일 또 만나요</p><button class="b mint" id="x">닫기</button>`);bind({x:()=>{hide();home()}});return}
 const pool=UD.filter(u=>UART.has(u.id)).sort(()=>Math.random()-.5).slice(0,8).map(u=>u.id);const deck=[...pool,...pool].sort(()=>Math.random()-.5);
 let open=[],done=new Set(),moves=0,t0=performance.now(),lock=false;
 show(`<h2>조개 짝맞추기</h2><p class="sm">같은 친구 둘을 찾아요 · 오늘 ${M.mini.n}/3번</p><div class="mini">${deck.map((k,i)=>`<button id="g${i}"><span id="gv${i}"></span></button>`).join('')}</div><p class="sm" id="mm">뒤집은 횟수 0</p><button class="b gray" id="x">그만하기</button>`);
 deck.forEach((k,i)=>{slot('gv'+i,ucv(k,30));const b=document.getElementById('g'+i);b.onclick=()=>{au();if(lock||done.has(i)||open.includes(i))return;b.classList.add('up');open.push(i);SFX.drop();
  if(open.length===2){moves++;document.getElementById('mm').textContent='뒤집은 횟수 '+moves;const[a,c]=open;if(deck[a]===deck[c]){done.add(a);done.add(c);open=[];SFX.pop(3);
   if(done.size===16){const sec=(performance.now()-t0)/1000,rw=Math.max(15,Math.round(60-moves*1.5-sec*.3));M.shell+=rw;M.pearl+=rw;M.mini.n++;qadd('minis',1);saveMeta();SFX.win();
    setTimeout(()=>{show(`<h2>성공!</h2><p>${moves}번 만에 다 찾았어요</p><p>조개 +${rw} · 진주 +${rw}</p><button class="b mint" id="x">좋아요</button>`);bind({x:()=>{hide();home()}})},500)}}
   else{lock=true;setTimeout(()=>{document.getElementById('g'+a).classList.remove('up');document.getElementById('g'+c).classList.remove('up');open=[];lock=false},700)}}}});
 bind({x:()=>{hide();home()}})}

/* ---------- 꾸미기 ---------- */
function decoPanel(){const draw=()=>{show(`<h2>기지 꾸미기</h2><p class="sm">꾸미기 소품은 홈에 놓이고, 하나하나 작은 영구 효과가 있어요</p><div style="display:flex;justify-content:center">${curHTML().split('</div>')[2]}</div></div>
 ${DECO.map(d=>{const own=M.deco.includes(d.id);return`<div class="row"><img class="ic" src="${src(d.img)}" alt=""><div class="t">${d.n}<small>${d.d}</small></div><button class="b ${own?'gray':'yel'}" id="d_${d.id}" ${own||M.shell<d.c?'disabled':''}>${own?'보유':'조개 '+d.c}</button></div>`}).join('')}<button class="b mint" id="x">닫기</button>`);
 const m={x:()=>{hide();home()}};DECO.forEach(d=>m['d_'+d.id]=()=>{if(M.shell<d.c)return;M.shell-=d.c;M.deco.push(d.id);saveMeta();SFX.win();draw()});bind(m)};draw()}

/* ---------- 전투 중 창 ---------- */
function unitInfo(i){const c=G.cells[i];if(!c)return;const u=U[c.k];paused=true;const same=G.cells.filter(o=>o&&o.k===c.k).length;
 show(`<span id="big"></span><h2 style="color:${GC[u.g]}">${u.n}</h2><p>${GN[u.g]} · ${TAGS[u.t].n} · Lv${ulv(c.k)}</p><p class="sm">${u.d}</p>
 <p class="sm">공격력 ${fmt(unitDmg(i))} · 초당 ${unitRate(i).toFixed(2)}회 · 같은 유닛 ${same}마리${u.sk?' · 스킬 '+Math.round(c.mana)+'%':''}</p>
 <p class="sm">${u.g<3?'같은 유닛끼리 끌어서 겹치면 합성 ('+(u.g===2?'성공 50%':'성공 100%')+')':'조합 재료로 쓰여요'}</p>
 <button class="b gray" id="sell">팔기 +${sellVal(u.g)}</button><button class="b mint" id="ok">닫기</button>`);slot('big',ucv(c.k,60));
 bind({sell:()=>{G.cells[i]=null;G.coins+=sellVal(u.g);SFX.coin();hide();paused=false},ok:()=>{hide();paused=false}})}
function upgPanel(){paused=true;const names=['일반·희귀','영웅·전설','신화 이상'];const draw=()=>{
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
 const cl=Math.max(0,G.r-(G.boss?1:0)-G.startR+1),pearl=Math.round((cl*3+Math.pow(cl,1.25)*.5)*(1+decoV('pearl')));
 const newMaps=Math.floor((G.r-(G.boss?1:0))/100);if(newMaps>M.maps)M.maps=Math.min(10,newMaps);
 M.pearl+=pearl;M.gem+=G.st.gems;M.best=Math.max(M.best,G.r);M.runs++;qadd('runs',1);qadd('merges',G.st.merges);qadd('summons',G.st.summons);qadd('bosses',G.st.bosses);saveMeta();
 win?SFX.win():SFX.boom();
 show(`<span id="big"></span><h2>${win?'1000라운드 정복!':'서리꾼에게 간식을 뺏겼어요'}</h2><p>라운드 <b>${G.r}</b> · 처치 <b>${fmt(G.kills)}</b></p>
 <div class="row"><img class="ic" src="${src('u_rw_coin')}" alt=""><div class="t">진주 +${fmt(pearl)}<small>깬 라운드 ${cl}</small></div></div>${G.st.gems?`<div class="row"><img class="ic" src="${src('u_ic2_drop')}" alt=""><div class="t">보석 +${G.st.gems}</div></div>`:''}
 <p class="sm">상점에서 유닛을 강화하고 덱을 바꿔 다시 도전해요</p><button class="b" id="h">홈으로</button>`);slot('big',ucv(M.deck[3][0]||'u31',50));bind({h:home})}

function contPrompt(run){show(`<h2>하던 판이 있어요</h2><p>라운드 <b>${run.r}</b> · ${MAPS[mapOf(run.r)].n}</p><button class="b mint" id="y" style="font-size:22px;padding:14px 40px">▶ 이어하기</button><br><button class="b gray" id="n">나중에</button>`);bind({y:()=>{loadRun(store.get('fd2_run'));play();paused=false;G.cnt=1.5},n:home})}
function resume(){hide();paused=false;if(G)G.cnt=1.5}
/* ---------- 시작 ---------- */
addEventListener('resize',()=>{fit();if(state==='home')home()});
fit();
loadAll(p=>{const e=document.getElementById('lp');if(e)e.textContent=Math.round(p*100)}).then(()=>{document.getElementById('load').remove();questDay();home();requestAnimationFrame(loop);const rr0=store.get('fd2_run');if(rr0&&rr0.r)contPrompt(rr0)});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{});
window.__G=()=>G;window.__D={step(n,dt){for(let i=0;i<n&&state==='play';i++)update(dt||1/30)},summon,mergeAt,craft,canCraft,RECIPES,U,dropFruit,upgCost,st:()=>state,newRun,play,M:()=>M};
