// 냠냠디펜스 배포 전 자동 검사:  node check.mjs [주소]      (환경변수 CHROME = 크롬 실행 파일, PW = playwright-core 가 있는 폴더)
//   두 번째 말로 이유를 적으면 통과한 뒤 CHANGES.md 에 기록한다:  node check.mjs <주소> "무엇을 왜 바꿨는지"
// 조합·배치 / 요리몬 그림 / 족보 연출 / 빠진 파일 / 오류를 한 번에 본다. 하나라도 어긋나면 종료 코드 1.
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const map=(...a)=>execFileSync(process.execPath,[fileURLToPath(new URL('map.mjs',import.meta.url)),...a],{encoding:'utf8'})
try{map();console.log(map('changed'))}catch(e){console.log(e.stderr||e.message);process.exit(1)}
const {chromium}=createRequire((process.env.PW||process.cwd())+'/x.js')('playwright-core')
const url=process.argv[2]||'http://127.0.0.1:8827/play/',bad=[],say=(n,ok,more='')=>{console.log((ok?'통과  ':'실패  ')+n+(more?'  '+more:''));if(!ok)bad.push(n)}
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:915,height:412},hasTouch:true,serviceWorkers:'block'})).newPage(),errors=[],missing=new Set()
p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(new URL(url).origin))missing.add(r.url().replace(url,''))})
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true})
await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForSelector('#boot',{state:'detached',timeout:80000})
const ev=(f,a)=>p.evaluate(f,a),wait=n=>p.waitForTimeout(n),shut=()=>ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
await wait(500);await ev(()=>document.querySelector('#guest').click());await wait(1200)
await ev(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());nyamSys.state.tut.step='done';nyamSys.state.legacy=true;nyamSys.state.tickets=220;nyamSys.state.camp.prog[0]=11;nyamSys.openIntroPack();nyamSys.recommend()});await wait(500)
await ev(()=>document.querySelector('#deploy').click());await wait(600);await ev(()=>document.querySelector('#soloStart').click());await wait(3500)
await ev(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/새 게임 시작/.test(b.textContent))?.click());await wait(2500)
await ev(()=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click());await wait(2500);await shut();await wait(300)
await ev(()=>{autoMergeEnabled=true;player.stageNo=4;player.levelNo=8;player.board.fill(null);render()})
// 교환 추천 보기: 일시정지나 창 표시가 남았거나, 그려 둔 뒤 패가 바뀌었거나, 누르는 사이 다시 그려져도 말없이 안 눌리면 안 된다 (2026-12-28 대표 신고)
{const c=await p.context().newCDPSession(p),dead=[];
 for(const [n,f] of [['그냥',()=>{}],['일시정지 남음',()=>{paused=true}],['창 표시만 남음',()=>{modal=true}],['패가 바뀜',()=>{player.hand=player.hand.slice().reverse()}],['누르는 사이 다시 그림',()=>{let n=0;const q=setInterval(()=>{player.totalRolls++;render();if(++n>12)clearInterval(q)},25)}]]){
  await ev(()=>{if(modal)close();paused=false;modal=false;player.board.fill(null);player.exchanged=false;player.hold=[];player.coins=60;player.hand=[0,0,1,5,7];render()});await wait(300)
  await ev(f);await wait(50)
  const r=await ev(()=>{const r=document.querySelector('#pokerChaseActions button')?.getBoundingClientRect();return r&&r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null});if(!r){dead.push(n+'(버튼 없음)');continue}
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[r]});await wait(90);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(300)
  if(await ev(()=>document.getElementById('overlay').hidden))dead.push(n)}
 await ev(()=>{if(modal)close();paused=false;player.exchanged=false;render()});say('교환 추천 누르기',!dead.length,dead.join(', '))}
// 1. 소환: 미리보기와 결과가 같고, 원래 놓아둔 요리몬은 자리를 지킨다
let same=0,diff=[],strayed=0,joins=0,undrawn=0;const until=Date.now()+60000
for(let k=0;k<45&&Date.now()<until;k++){
 const r=await ev(async()=>{const s=player;s.coins=1e6;if(!s.hand){deal?.(s);render()}if(!s.hand||!activeRecipe)return {no:1};if(s.board.filter(Boolean).length>20)s.board.fill(null)
  stdRankFx.cancel();document.querySelectorAll('dialog[open]').forEach(d=>d.close());render()
  const want=cookOutcome(s,activeRecipe),was=s.board.slice();document.querySelector('#cook').click();await new Promise(r=>setTimeout(r,30))
  const kept=was.map((u,i)=>[u,i]).filter(([u])=>u),lost=kept.filter(([u,i])=>!s.board[i]),fresh=s.board.map((u,i)=>[u,i]).filter(([u,i])=>u&&was[i]!==u)
  // 전장에 선 요리몬마다 (그림 번호, 움직임 시트) 짝을 모은다
  window.__pairs??={};let seen=0;const units=s.board.filter(Boolean).length;for(const el of document.querySelectorAll('#grid .yoriActor[data-unit53]')){seen++;const g=el.style.getPropertyValue('--ys');(__pairs[el.dataset.unit53]??=new Set()).add(g.replace(/[-_]?(?:s|g|stage)?\d*\.webp.*/,''))}
  return {ok:fresh.some(([u])=>u.id+u.grade===want.id+want.grade),want:want.id+want.grade,got:fresh.map(([u])=>u.id+u.grade).join(),joined:!!want.joined,strayed:want.joined&&fresh.every(([,i])=>!was[i]),seen,units}}).catch(e=>({err:e.message.slice(0,120)}))
 if(r.err){diff.push(r.err);break}if(r.no){await wait(200);continue}
 r.ok?same++:diff.push(r.want+'→'+r.got);if(r.joined){joins++;if(r.strayed)strayed++}if(r.seen>r.units)undrawn++;await wait(350)
}
say('소환 미리보기와 결과',same>15&&!diff.length,`${same}번 같음${diff.length?', 다름 '+diff.slice(0,4).join(' '):''}`)
say('조합된 요리몬의 자리',joins>3&&!strayed,`조합 ${joins}번, 자리 옮겨짐 ${strayed}번`)
// 2. 전투를 시작해도 배치가 그대로다
await wait(700);await ev(()=>{window.__was=player.board.map(u=>u&&u.id+u.grade).join();stdRankFx.cancel();document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('#turnStart').click()});await wait(500)
say('전투 시작 때 배치 유지',await ev(()=>__was===player.board.map(u=>u&&u.id+u.grade).join()))
// 3. 모든 요리몬의 그림: 시트가 자기 것이고, 파일이 열리고, 빈 그림이 아니다
const art=await ev(async()=>{const out=[],ids=new Set();const box=document.createElement('div');document.body.append(box)
 for(let r=1;r<400;r++){const key='r'+String(r).padStart(3,'0');let html;try{html=art53.available?.(key)===false?'':art53.draw(key,1)}catch{continue}if(!html||!/data-unit53/.test(html))continue;ids.add(key)
  const got=/data-unit53="(\w+)"/.exec(html)[1];if(got!==key)out.push(key+' 자리에 '+got)
  for(const m of html.matchAll(/url\(&quot;([^&]+)&quot;\)|url\(['"]?([^'")]+)|src="([^"]+)"/g)){const src=m[1]||m[2]||m[3];const im=new Image();im.src=src;if(!await im.decode().then(()=>1,()=>0))out.push(key+' 그림 안 열림')}}
 box.remove();return {n:ids.size,out}})
say('요리몬 그림',art.n>50&&!art.out.length,`${art.n}종${art.out.length?', '+art.out.slice(0,5).join(' / '):''}`)
// 레시피의 모습은 판마다 바뀐다. 어떤 레시피로 나오든 같은 요리몬은 같은 시트여야 하고, 시트의 칸 수가 맞아야 잘려 보이지 않는다.
const sheets=await ev(async()=>{const by={},of={},out=[];const box=document.createElement('div')
 for(const [k,g] of Object.entries(window.__pairs||{}))for(const s of g)(by[k]??=new Set()).add(s)
 for(const [k,g] of Object.entries(by)){if(g.size>1)out.push(k+' 시트 '+g.size+'개');for(const s of g)(of[s]??=new Set()).add(k)}
 for(const [s,g] of Object.entries(of))if(g.size>1)out.push([...g].join('·')+' 같은 시트')
 let n=0;for(const id of CULINARY_RECIPES.concat(EXTRA_RECIPES).map(r=>r.id)){for(const grade of [1,3,5]){let html='';try{html=foodEvolutionArt(id,grade)}catch{continue}box.innerHTML=html;const el=box.querySelector('[data-yn]');if(!el)continue;n++;const src=/url\(['"]?([^'")]+)/.exec(el.style.getPropertyValue('--ys'))?.[1],im=new Image();im.src=src;if(!await im.decode().then(()=>1,()=>0)){out.push(id+' 시트 안 열림');continue}
  const w=im.naturalWidth/+el.dataset.yn;if(Math.abs(w-Math.round(w))>.01||Math.abs(w/im.naturalHeight-1)>.35)out.push(id+' 칸 수가 다름 '+im.naturalWidth+'x'+im.naturalHeight+'/'+el.dataset.yn)}}
 return {n,kinds:Object.keys(by).length,out:[...new Set(out)]}}).catch(e=>({n:0,kinds:0,out:[e.message.slice(0,120)]}))
say('움직임 시트 짝',sheets.n>10&&!sheets.out.length,`${sheets.n}장, 전장에서 본 요리몬 ${sheets.kinds}종${sheets.out.length?', '+sheets.out.slice(0,6).join(' / '):''}`)
// 상급(6성 이상)은 빠짐없이 머리·팔·다리가 나뉜 부품판으로 움직여야 한다. 새 요리몬을 넣고 부품을 빠뜨리면 여기서 멈춘다.
const rigs=await ev(async()=>{const out=[],own=[91,92,100];let n=0;for(const r of Object.values(nyamSys.byId)){if(!(r.star>=6)||!/^r\d+$/.test(r.id))continue;n++;const no=+r.no;if(own.includes(no))continue
  const d=globalThis.puppet?.data[no];if(!d){out.push(no+' 부품 없음');continue}const role=k=>d.some(p=>k.test(p[1]));if(d.length<6)out.push(no+' 부품 '+d.length+'개뿐');if(!role(/^body$/)||!role(/leg|arm|wheel|head|saw/))out.push(no+' 몸통이나 팔다리 없음')
  const im=puppet.tex(no);if(!await im.decode().then(()=>1,()=>0)){out.push(no+' 부품판 안 열림');continue}for(const p of d)if(p[11]+p[13]>im.naturalWidth||p[12]+p[14]>im.naturalHeight)out.push(no+' '+p[0]+' 부품판 밖')
  // 쉬는 동안 부위가 서로 다르게 움직이는지
  const z={t:0,draw:0,hit:0,load:0,shout:0,trail:0,reach:0,echo:0},a=puppet.joints(no,z).map(m=>[...m]),b=puppet.joints(no,{...z,t:.6}).map(m=>[...m]),ang=m=>Math.atan2(m[1],m[0]);if(new Set(a.map((m,i)=>(ang(b[i])-ang(m)).toFixed(3))).size<4)out.push(no+' 부위가 한 덩어리로 움직임')
  if(!regalia.color(no))out.push(no+' 안개 색 없음')}
 return {n,out}}).catch(e=>({n:0,out:[e.message.slice(0,140)]}))
say('상급 부품 조립',rigs.n>30&&!rigs.out.length,`${rigs.n}종${rigs.out.length?', '+rigs.out.slice(0,6).join(' / '):''}`)
// 재화 허점: 뽑기권 지갑이 하나인지, 폰 날짜를 바꿔도 하루가 안 넘어가는지, 일부러 져서 쌓을 수 없는지, 미션과 패스가 한 벌인지
const money=await ev(async()=>{const out=[],lab=collectionLab,S=nyamSys,rest=n=>new Promise(r=>setTimeout(r,n))
 S.settleTickets();await lab.whenSaved();await rest(1500)
 if(lab.state.tokens!==S.state.tickets)out.push('뽑기권이 '+lab.state.tokens+'/'+S.state.tickets+'로 다름')
 const a=S.state.tickets;S.state.tickets+=7;S.save();if(S.state.tickets!==a+7)out.push('모험에서 받은 뽑기권이 안 더해짐');await rest(1500);if(lab.state.tokens!==a+7)out.push('상점 쪽 장수가 안 따라옴')
 if(nyamClock.synced){const real=Date.now,d=nyamClock.day();Date.now=()=>real()+864e5*9;if(nyamClock.day()!==d)out.push('폰 날짜로 하루가 넘어감');Date.now=real}
 const t=lab.state.tokens;for(let i=0;i<40;i++)lab.matchReward({status:'lost',time:40,cooks:2},'loss');if(lab.state.tokens-t>10)out.push('일부러 져서 +'+(lab.state.tokens-t))
 for(const k of ['claimMission','claimPass'])if(S[k])out.push('모험에 따로 된 '+k+'가 남음')
 return out}).catch(e=>[e.message.slice(0,140)])
say('재화 허점',!money.length,money.join(' / '))
// 상품: 공개판에서는 살 수도, 권하는 창이 뜰 수도 없어야 한다. 도시락은 정확히 30일치, 패스 안내 숫자는 실제 지급과 같아야 한다
const goods=await ev(async()=>{const out=[],O=window.nyamOffers,S=nyamSys;if(!O)return ['offers.js 없음']
 if(window.NYAM_LIVE_ECONOMY){for(const id in O.ITEMS)if(O.buyable(id)||S.fakeBuy(id))out.push(id+'가 공개판에서 사짐');if(O.due())out.push('공개판에서 권하는 창이 뜸')}
 const o=S.state.offer,keep={...o};o.sub=Math.floor((S.now()+324e5)/864e5)-200;o.got=0;const n=S.subClaim();if(n!==30||S.subInfo().on)out.push('도시락 '+n+'일치');Object.assign(o,keep);S.save()
 const all=nyamPass.info().all;if(all.t!==96||all.e!==12)out.push('패스 합계 '+all.t+'/'+all.e)
 return out}).catch(e=>[e.message.slice(0,140)])
say('상품 안내',!goods.length,goods.join(' / '))
// 요리몬 스킨: 그림이 모두 있고, 부위 수가 원래와 같고, 입고 벗으면 이름, 색, 필살기, 관절판이 함께 바뀌었다가 돌아와야 한다
const skins=await ev(async()=>{const out=[],Y=window.yoriSkin;if(!Y)return ['yoriskin.js 없음']
 const rest=n=>new Promise(r=>setTimeout(r,n)),body=document.body.dataset,see=n=>[finale.rows[n][0],sovereign.roles[n][0],regalia.hues[n],puppet.tex(+n).src].join()
 for(const n of Object.keys(Y.list)){
  for(const u of ['v53/'+n+'s-1-160','v53/'+n+'s-1-512','v53/'+n+'s-2-160','v53/'+n+'s-2-512','v53/'+n+'s-3-160','v53/'+n+'s-3-512','v53/'+n+'s-m1','v53/'+n+'s-m2','v53/'+n+'s-m3','v53/rig'+n+'s','fx/finale/'+n+'s'])if(!(await fetch('art/'+u+'.webp',{method:'HEAD'})).ok)out.push(u+' 없음')
  const key='y'+n+'Skin',was=body[key]||'';body[key]='';await rest(60);const a=see(n),parts=puppet.data[n].length
  body[key]='ys-'+n;await rest(60);const b=see(n);if(!Y.worn(n)||a.split(',').some((v,i)=>v===b.split(',')[i]))out.push(n+' 입어도 그대로인 곳이 있음');if(puppet.data[n].length!==parts)out.push(n+' 부위 수가 다름')
  body[key]='';await rest(60);if(see(n)!==a)out.push(n+' 벗어도 안 돌아옴');body[key]=was;await rest(60)}
 for(const n of Object.keys(Y.gods)){
  const files=['four/'+n+'s','four/'+n+'s-parts45','v53/sigil-'+n];for(const l of ['','lite/'])for(const k of ['cast','impact','residue'])files.push('fx/skill/'+l+n+'_'+k)
  for(const u of files)if(!(await fetch('art/'+u+'.webp',{method:'HEAD'})).ok)out.push(u+' 없음')
  const key='y'+n+'Skin',was=body[key]||'',look=()=>[divinity41.skill(n)[0],nyamSys.eventPortrait(n)].join();body[key]='';await rest(60);const a=look()
  body[key]='ys-'+n;await rest(60);const b=look();if(a.split(',').some((v,i)=>v===b.split(',')[i]))out.push(n+' 입어도 그대로');const actor=celestial45.create(n,false,'#ffffff','#ffffff');await actor.tex.decode();if(!/s-parts45/.test(actor.tex.src))out.push(n+' 부품판이 안 바뀜')
  body[key]='';await rest(60);if(look()!==a)out.push(n+' 벗어도 안 돌아옴');body[key]=was;await rest(60)}
 return out}).catch(e=>[e.message.slice(0,140)])
say('요리몬 스킨',!skins.length,skins.join(' / '))
// 4. 족보 연출: 모두 뜨고, 그림이 열리고, 끝나면 사라진다
const ranks=await ev(()=>Object.keys(RANK));const fx=[]
for(const key of ranks){const r=await ev(async key=>{stdRankFx.cancel();const h=player.hand||[0,1,2,3,4],ok=stdRankFx(key,false,h,RANK[key][1],{id:'dad',grade:3,roster:'r015'}),root=document.querySelector('.rfx');if(!root)return ok===false?'skip':'안 뜸'
  await new Promise(r=>setTimeout(r,350));const broken=[...root.querySelectorAll('img')].filter(i=>i.complete&&!i.naturalWidth).length,moving=document.getAnimations().filter(a=>root.contains(a.effect?.target)).length
  return broken?'그림 '+broken+'장 안 열림':moving<3?'움직임 없음':''},key).catch(e=>e.message.slice(0,80));if(r&&r!=='skip')fx.push(key+' '+r)}
await wait(3200);if(await ev(()=>!!document.querySelector('.rfx')))fx.push('끝나도 안 사라짐')
say('족보 연출',!fx.length,`${ranks.length}가지${fx.length?', '+fx.join(' / '):''}`)
say('빠진 파일',!missing.size,[...missing].slice(0,5).join(' '));say('오류',!errors.length,[...new Set(errors)].slice(0,3).join(' / '))
// 전투 버튼: 만능 재료가 있을 때와 없을 때, 화면 네 크기에서 겹침, 넘침, 글 잘림이 없어야 한다 (2026-12-26 대표 "버튼이 한번씩 이렇게되더라")
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/wild.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:280000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림|ERR/.test(l));say('전투 버튼 배치',r.status===0,lines.join(' / ')||(r.status===0?'':'검사가 끝나지 않음'))}
// 높은 족보 소환: 어떤 재료가 몰려도 족보 등급보다 낮게 나오지 않고, 예고와 등장 장면이 같아야 한다 (2026-12-26 대표 "풀하우스인데 1성급이 나온 것 같다")
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/summon.mjs',import.meta.url).pathname,url,'120'],{encoding:'utf8',env:process.env,timeout:280000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림|낮게 나오는 패 [1-9]|오류|^ - /.test(l));say('높은 족보 소환',r.status===0,lines.join(' / ').slice(0,300)||(r.status===0?'':'검사가 끝나지 않음'))}
// 그림이 겹친 단추: 창 21개를 열어, X 판 위에 다른 아이콘이 얹힌 단추가 없어야 한다 (2026-12-26 대표 "뒤로버튼이랑 x가 겹쳐있네")
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/icons.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:280000}),lines=(r.stdout||'').split('\n').filter(l=>/^ - /.test(l));say('겹친 단추',r.status===0,lines.join(' / ').slice(0,300)||(r.status===0?'':'검사가 끝나지 않음'))}
// 친구 초대: 초대한 사람과 받은 사람을 서로 다른 저장으로 돌려 링크, 환영 선물, 고마워 코드, 한도를 본다
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/invite.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:280000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림/.test(l));say('친구 초대',r.status===0,lines.join(' / ')||(r.status===0?'':'검사가 끝나지 않음'))}
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/bossbar.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:150000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림/.test(l));say('보스 체력 막대',!lines.length&&/보스 막대 통과/.test(r.stdout||''),lines.join(' / ').slice(0,300)||(r.stderr||'').slice(0,200))}
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/merge.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:200000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림/.test(l));say('조합(같은 요리몬, 레시피, 꽉 찬 판)',!lines.length&&/조합 통과/.test(r.stdout||''),lines.join(' / ').slice(0,300)||(r.stderr||'').slice(0,200))}
{const {spawnSync}=await import('node:child_process'),r=spawnSync(process.execPath,[new URL('../nyam-ui/grow.mjs',import.meta.url).pathname,url],{encoding:'utf8',env:process.env,timeout:400000}),lines=(r.stdout||'').split('\n').filter(l=>/틀림/.test(l));say('성장(주방, 손맛, 족보 숙련)',r.status===0,lines.slice(0,4).join(', '))}
// 요리몬 121종 모두 전용 필살기(표의 한 줄 + 여섯 장면 그림)가 있어야 한다
{const fs=await import('node:fs'),src=fs.readFileSync('/home/claude/nyamnyam/play/finale.js','utf8'),miss=[];for(let n=1;n<=121;n++)if(!new RegExp('\\n  '+n+":\\['").test(src)||!fs.existsSync('/home/claude/nyamnyam/play/art/fx/finale/'+n+'.webp'))miss.push(n);say('필살기 그림',!miss.length,miss.length?'없음 '+miss.join(' '):'114종')}
// 요리몬 그림 둘레에 배경이 덜 지워진 것(흰 찌꺼기, 희끄무레한 띠)이 있으면 막는다
{const {spawnSync}=await import('node:child_process'),r=spawnSync('python3',[new URL('../nyam-art/halo.py',import.meta.url).pathname,'check','/home/claude/nyamnyam/play/art/v53'],{encoding:'utf8',timeout:280000}),lines=(r.stdout||'').split('\n').filter(l=>/찌꺼기|띠/.test(l));say('덜 지워진 그림',r.status===0,lines.slice(0,6).join(', '))}
await b.close();if(bad.length){console.log('\n배포 멈춤: '+bad.join(', '));process.exit(1)}if(process.argv[3])map('record',process.argv[3]);console.log('\n모두 통과')
