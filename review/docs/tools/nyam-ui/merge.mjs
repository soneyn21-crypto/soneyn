import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await (await b.newContext({viewport:{width:915,height:412},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true});await p.goto(process.argv[2]||'http://127.0.0.1:8827/play/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>!!window.nyamSys&&!!window.nyamSysBattle,null,{timeout:60000});await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForTimeout(1500)
await p.evaluate(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await p.waitForTimeout(1200)
const out=await p.evaluate(async()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog=[400,0,0];document.querySelectorAll('dialog[open]').forEach(d=>d.close());nyamSysBattle.start(nyamSys.stageInfo(6,6,0));await new Promise(r=>setTimeout(r,3500));for(let i=0;i<3;i++){[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click();await new Promise(r=>setTimeout(r,1200))}document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 const s=player,ids=[...rosterById.values()].filter(r=>!r.sources&&!r.id.startsWith('raw')&&hasUnitArt(r)).map(r=>r.id);
 const put=(i,id,g,bo)=>{s.board[i]=makeUnit(dish(id),g,bo);s.board[i].rankBonus=bo};for(let i=0;i<N;i++)s.board[i]=null;
 const R=[...rosterById.values()].filter(r=>!r.sources&&!r.id.startsWith('raw')&&hasUnitArt(r)&&r.need);let rec=null;outer:for(const a of R)for(const c of R){if(a===c)continue;const f=fusionRecipe(a,c);if(f&&f.id!==a.id&&f.id!==c.id){rec=[a.id,c.id,f.id];break outer}}if(rec){put(10,rec[0],3,.3);put(11,rec[1],3,.2)}put(0,ids[0],5,.52);put(1,ids[1],2,.12);put(2,ids[2],5,.34);put(8,ids[3],3,.25);put(20,ids[1],2,.12);put(21,ids[4],5,.51);put(22,ids[5],3,.25);put(23,ids[6],2,.12);put(24,ids[7],4,.40);
 const dps=u=>attackPower(u)/unitInterval(dish(u.id),s,u);const T=turnBattle(s);
 const rows=[];for(let a=0;a<N;a++)if(s.board[a])for(let c=a+1;c<N;c++)if(s.board[c]&&s.board[a].grade===s.board[c].grade){const q=preview(s,a,c);rows.push([s.board[a].grade,s.board[a].id===s.board[c].id?'같음':q&&q.id!==s.board[a].id&&q.id!==s.board[c].id?'레시피':'일반',q?safeFusion(s,a,c,q):'자리없음',Math.round(dps(s.board[a])+dps(s.board[c])),q?Math.round(dps(q)):null].join(' '))}
 const before=s.board.filter(Boolean).length,tot0=s.board.filter(Boolean).reduce((t,u)=>t+dps(u),0);let n=0,q;while((q=bestAutoPair(s))&&n<30){if(!merge(s,q.a,q.b,q.p,'autoMerge'))break;n++}
 const tot1=s.board.filter(Boolean).reduce((t,u)=>t+dps(u),0);
 // 꽉 찬 판
 for(let i=0;i<N;i++)s.board[i]=makeUnit(dish(ids[i%ids.length]),1+(i%2),.1);const f0=free(s);const fq=bestAutoPair(s);if(fq)merge(s,fq.a,fq.b,fq.p,'autoMerge');
 const mons=NYAM_SYS_DATA.units.filter(u=>u.kind==='recipe');const noHome=mons.filter(u=>!art53.home(u.id)||art53.resolve(art53.home(u.id),false)!==u.id).length;const bookNames=new Set(recipeBookRoster().map(r=>art53.resolve(r.id,false))).size;
 return {noHome,bookNames,rec,turn:T,rows,merged:n,units:[before,s.board.filter(Boolean).length],dps:[Math.round(tot0),Math.round(tot1)],full:[f0,!!fq,free(s)]}});let bad=0;const ok=(n,c,d)=>{if(!c){bad++;console.log('틀림',n,d??'')}}
ok('턴 전투로 들어감',out.turn)
ok('같은 요리몬 둘은 합쳐짐',out.rows.filter(r=>/같음/.test(r)).every(r=>/ true /.test(r)),out.rows)
ok('레시피가 맞는 둘은 합쳐짐',!out.rec||out.rows.filter(r=>/레시피/.test(r)).every(r=>/ true /.test(r)),out.rows)
ok('요리몬 121종 모두 자기 레시피가 있음',out.noHome===0,out.noHome)
ok('레시피북에 요리몬 121종이 모두 나옴',out.bookNames>=121,out.bookNames)
ok('자동 조합 뒤 공격력이 줄지 않음',out.dps[1]>=out.dps[0]-1,out.dps)
ok('꽉 찬 판에서 한 칸이 남',out.full[0]<0&&out.full[1]&&out.full[2]>=0,out.full)
console.log(bad?'틀림 '+bad+'건':'조합 통과',JSON.stringify(out.units));await b.close();process.exit(bad?1:0)
