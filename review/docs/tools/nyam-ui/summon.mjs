// node summon.mjs [url] [횟수] : 높은 족보 소환을 여러 상황에서 되풀이해 "사라짐"과 "낮은 등급으로 나옴"을 찾는다.
// 상황: 빈 판, 거의 찬 판, 2×2 요리몬이 있는 판, 황금 조커, 만능 재료, 합성 잠금. 실패하면 종료 코드 1.
import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url=process.argv[2]||'http://127.0.0.1:8827/play/',rounds=+(process.argv[3]||240),b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n))
const p=await(await b.newContext({viewport:{width:915,height:412},hasTouch:true,serviceWorkers:'block'})).newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,200)))
const ev=(f,a)=>p.evaluate(f,a),clear=()=>ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
const boot=async()=>{await p.waitForSelector('#boot',{state:'detached',timeout:80000});await w(900);await ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await clear()}
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true});await p.goto(url,{waitUntil:'domcontentloaded'});await boot();await ev(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog[0]=200;nyamSys.save()});await w(800);await p.reload({waitUntil:'domcontentloaded'});await boot()
await ev(()=>{const S=nyamSys;S.select?.(6,6,0);const sel=S.selected();nyamSysBattle.start(S.stageInfo(sel.w,sel.l,sel.d))});await w(3500);for(let i=0;i<3;i++){await ev(()=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click());await w(1200)}await clear()
const found=[],seen={};let done=0
// 패 4,000개: 높은 족보인데 추천이 그보다 낮은 등급이면 안 된다 (기본 요리가 없는 재료가 몰린 패)
const low=await ev(()=>{const s=player,out=[];let n=0;for(let k=0;k<4000;k++){let h=drawBasket(s);const a=h[0],b2=h.find(x=>x!==a)??a;h=k%3===0?[a,a,a,b2,b2]:k%3===1?[a,a,a,a,b2]:h;const fl=RANK_GRADE[rankKey(h)];if(fl<3)continue;n++;const t={...s,hand:h},ch=cookingChoices(t,options(t));if(!ch.length||cookGrade(ch[0].r,h)<fl)out.push(h.map(m=>M[m][0]).join('')+'→'+(ch[0]?.r.id||'없음'))}return {n,out:out.slice(0,5),bad:out.length}})
console.log('높은 족보 패 '+low.n+'개 가운데 낮게 나오는 패 '+low.bad+'개',low.out.join(' / '))
// 풀코스·수라상이 되는 패 전부, 그리고 ★3 이상 족보 패: 추천이 족보 등급보다 낮으면 안 되고 원재료(★1)가 후보에 있어도 안 된다 (대표 12-26 "풀코스였는데 1성짜리 생선")
const course=await ev(async()=>{const s=player,out=[],rest=n=>new Promise(r=>setTimeout(r,n)),by={};M.forEach((m,i)=>{((by[INGREDIENT_SUIT[i]]??={})[INGREDIENT_STEP[i]]??=[]).push(i)});
 const hands=[];for(const su in by){const st=by[su],ks=Object.keys(st).sort((a,b)=>a-b);if(ks.length<5)continue;const rec=(k,h)=>{if(k>=5){hands.push(h);return}for(const i of st[ks[k]])rec(k+1,[...h,i])};rec(0,[])}
 for(let k=0;k<3000;k++){const h=drawBasket(s);if(RANK_GRADE[rankKey(h)]>=3)hands.push(h)}
 let bad=0,n=0;const board=s.board.slice();
 for(const h of hands){const fl=RANK_GRADE[rankKey(h)];if(fl<3)continue;n++;s.board.fill(null);s.joker=null;s.hand=h.slice();s.hold=[];activeRecipe=null;render();if(n%400===0)await rest(1);
  const opts=options(s),g=activeRecipe?cookGrade(dish(activeRecipe),s.hand):0,raw=opts.some(r=>r.id.startsWith('raw'));
  if(g<fl||raw){bad++;if(out.length<6)out.push(h.map(i=>M[i][0]).join(',')+' → '+activeRecipe+' ★'+g+(raw?' 원재료 후보 있음':''))}}
 s.board.splice(0,s.board.length,...board);return {n,bad,out}})
console.log('풀코스 포함 높은 족보 패 '+course.n+'개 가운데 낮게 나오는 패 '+course.bad+'개',course.out.join(' / '));if(course.bad)found.push('풀코스 낮게 나옴 '+course.bad)
// 눈으로 볼 한 장: 옥수수 넷에 당근 하나
await ev(()=>{const s=player,i=n=>M.findIndex(m=>m[0]===n);s.board.fill(null);s.joker=null;s.hand=[i('옥수수'),i('옥수수'),i('옥수수'),i('옥수수'),i('당근')];s.hold=[];activeRecipe=null;render()});await w(500);await p.screenshot({path:'/tmp/summon_corn.png'});console.log('옥수수 넷 + 당근 →',await ev(()=>document.querySelector('#cook').textContent.replace(/\s+/g,' ').trim()))
for(let k=0;k<rounds;k++){
 const r=await ev(async k=>{
  const s=player,R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],rest=n=>new Promise(r=>setTimeout(r,n))
  stdRankFx.cancel?.();document.querySelectorAll('dialog[open]').forEach(d=>d.close());s.coins=1e6;s.status='live'
  // 판을 차린다
  const kind=k%6,dishes=options({...s,hand:[0,1,2,3,4]}).map(r=>r.id).filter(id=>!id.startsWith('raw'));s.board.fill(null)
  const all=(typeof rosterById!=='undefined'?[...rosterById.keys()]:dishes).filter(id=>!String(id).startsWith('raw')&&!dish(id).highGrade&&!dish(id).hidden&&nyamUnits.available(id)&&hasUnitArt(dish(id)))
  const put=(i,id,g)=>{const u=makeUnit(dish(id),g,0);if(g>=6){const at=largeSpace(s.board);if(at<0)return;u.largeAt=at;s.board[at]=u}else{const f=free(s);if(f>=0)s.board[f]=u}}
  if(kind===1)for(let i=0;i<N-2;i++)put(i,pick(all),1+R(5))
  if(kind===2){put(0,pick(all),6+R(2));put(0,pick(all),6);for(let i=0;i<6;i++)put(i,pick(all),1+R(5))}
  if(kind===3)for(let i=0;i<8;i++)put(i,pick(all),3+R(3))
  if(kind===4)for(let i=0;i<10;i++){put(i,pick(all),2+R(4))}
  if(kind===5){for(let i=0;i<N;i++)put(i,pick(all),1+R(3))}
  for(const u of s.board)if(u&&Math.random()<.15)u.mergeLocked=true
  s.joker=pick([null,null,'gold','wild']);
  // 패: 풀하우스, 포카드, 파이브, 투페어, 트리플
  const stock=[...new Set(Array.from({length:60},()=>drawBasket(s)).flat())],m=()=>k%2?pick(stock):R(Math.min(M.length,12)),a=m();let b2=m();while(b2===a)b2=m();let c=m();while(c===a||c===b2)c=m()
  s.hand=pick([[a,a,a,b2,b2],[a,a,a,a,b2],[a,a,a,a,a],[a,a,b2,b2,c],[a,a,a,b2,c]]).sort(()=>Math.random()-.5);s.hold=[];s.exchanged=false;activeRecipe=null;render();await rest(20)
  const key=rankKey(s.hand),floor=RANK_GRADE[key];
  if(!activeRecipe)return {skip:'추천 없음 '+key+' 빈칸 '+free(s)}
  const want=cookOutcome(s,activeRecipe),label=document.querySelector('#cook').textContent.replace(/\s+/g,' ').trim(),disabled=document.querySelector('#cook').disabled
  const before=s.board.filter(Boolean).map(u=>({uid:u.uid,id:u.id,grade:u.grade})),top=Math.max(0,...before.map(u=>u.grade)),raw=activeRecipe.startsWith('raw')
  if(disabled)return {skip:'단추 꺼짐 '+label.slice(0,24)}
  document.querySelector('#cook').click();await rest(60)
  const after=s.board.filter(Boolean),ids=new Set(after.map(u=>u.uid)),made=after.filter(u=>!before.some(v=>v.uid===u.uid)),out=[]
  if(!made.length)return {skip:'소환 안 됨 '+label.slice(0,30)}
  const best=Math.max(...made.map(u=>u.grade))
  if(!made.some(u=>u.id===want.id&&u.grade===want.grade))out.push('예고 '+want.id+'★'+want.grade+' → 실제 '+made.map(u=>u.id+'★'+u.grade).join(','))
  if(best<floor)out.push('족보 '+key+'는 ★'+floor+'인데 ★'+best+' ('+made.map(u=>u.id).join(',')+(raw?', 원재료':'')+') 단추: '+label.slice(0,40))
  if(Math.max(0,...after.map(u=>u.grade))<top)out.push('가장 높던 ★'+top+'이 사라짐')
  // 등장 장면과 영수증이 보여 주는 요리몬은 예고한 그 요리몬이어야 한다
  const shown=typeof waitingArrival!=='undefined'&&waitingArrival?.unit||null,receipt=document.querySelector('#cookreceipt')?.textContent||''
  if(shown&&(shown.id!==want.id||shown.grade!==want.grade))out.push('등장 장면이 '+shown.id+'★'+shown.grade+' (예고 '+want.id+'★'+want.grade+', 새로 생긴 것 '+made.map(u=>u.id+'★'+u.grade).join(',')+')')
  const rc=/★(\d)/.exec(receipt);if(rc&&+rc[1]!==want.grade)out.push('영수증이 ★'+rc[1]+' (예고 ★'+want.grade+')')
  return {out,kind,key,floor,best,joker:s.joker}},k).catch(e=>({out:['오류 '+e.message.slice(0,140)]}))
 if(r.skip){seen[r.skip.split(' ').slice(0,2).join(' ')]=(seen[r.skip.split(' ').slice(0,2).join(' ')]||0)+1;continue}
 done++;for(const o of r.out||[])found.push('['+r.kind+' '+r.key+' '+(r.joker||'-')+'] '+o);await w(40)}
console.log('소환 '+done+'번, 건너뜀',JSON.stringify(seen));const uniq=[...new Set(found.map(f=>f.replace(/\[.*?\] /,'').split(/[ :(]/)[0]+' '+f.replace(/\[.*?\] /,'').split(' ')[1]))];const kinds={};for(const f of found){const k=f.replace(/\[.*?\] /,'').split(' ').slice(0,2).join(' ');kinds[k]=(kinds[k]||0)+1}console.log(JSON.stringify(kinds));for(const f of found.slice(0,25))console.log(' -',f)
console.log(found.length?'틀림 '+found.length+'건 ('+uniq.length+'가지)':'높은 족보 소환 통과');if(errors.length)console.log('오류',[...new Set(errors)].slice(0,3).join(' / '))
await b.close();process.exit(found.length||errors.length||low.bad?1:0)
