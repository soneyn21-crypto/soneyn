// node grow.mjs [url] : 성장(주방, 손맛, 족보 숙련)을 처음부터 끝까지. 실패하면 종료 코드 1. 그림: /tmp/grow_*.png
import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url=process.argv[2]||'http://127.0.0.1:8827/play/',b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n));let bad=0
const ok=(n,v,more='')=>{console.log((v?'ok ':'틀림 ')+n+(more?'  '+more:''));if(!v)bad++}
async function person(size=[915,412],prog=[30,0,0],strip=false){
 const c=await b.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message.slice(0,160)))
 p.ev=(f,a)=>p.evaluate(f,a);p.clear=()=>p.ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
 p.boot=async()=>{try{await p.waitForFunction(()=>!!window.nyamSys&&!!window.nyamGrow,null,{timeout:45000})}catch(e){console.log('안 뜸',await p.ev(()=>[location.href,document.title,document.body.innerText.slice(0,120),document.scripts.length].join(' | ')),p.errors.join(' / '));throw e};await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForFunction(()=>!!window.nyamSys&&!!window.nyamGrow,null,{timeout:60000});await w(900);await p.ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await p.clear()}
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.boot()
 await p.ev(([prog,strip])=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog=prog;nyamSys.save();if(strip){const k=nyamSys.KEY,o=JSON.parse(localStorage.getItem(k));delete o.grow;localStorage.setItem(k,JSON.stringify(o))}},[prog,strip]);await w(500);await p.reload({waitUntil:'domcontentloaded'});await p.boot()
 return p}
const R=(p,f)=>p.ev(f=>{const r=document.querySelector('dialog.nyGrow>div').shadowRoot;return new Function('r','return ('+f+')(r)')(r)},f.toString())
const fits=p=>R(p,r=>[...r.querySelectorAll('.head,.note,.tabs button,.tool h3,.tool p,.buy,.unit b,.unit i,.rank')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2).map(e=>e.className+':'+e.textContent.slice(0,14)).join(' / '))
// 새로 시작한 사람
const A=await person([915,412],[30,0,0],false)
ok('새 사람은 0에서 시작',await A.ev(()=>{const g=nyamSys.state.grow;return g.k.oven===0&&g.k.knife===0&&!Object.keys(g.m).length}))
ok('로비에 성장 단추',await A.ev(()=>!!document.querySelector('#playMenu .growAward')?.offsetParent));await A.screenshot({path:'/tmp/grow_lobby.png'})
const p0=await A.ev(()=>nyamSys.power())
await A.ev(()=>{stdWallet.gold=5000;document.querySelector('.growAward').click()});await w(600);await A.screenshot({path:'/tmp/grow_kitchen.png'})
ok('창이 화면 안',await A.ev(()=>{const q=document.querySelector('dialog.nyGrow').getBoundingClientRect();return q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight}))
let f=await fits(A);ok('주방: 글이 넘치지 않음',!f,f)
const cost=await A.ev(()=>nyamSys.growInfo().kitchen[0].cost);await R(A,r=>r.querySelector('.tool .buy').click());await w(300)
ok('화덕을 올리면 골드가 줄고 단계가 오름',await A.ev(c=>stdWallet.gold===5000-c&&nyamSys.state.grow.k.oven===1,cost),'값 '+cost)
const p1=await A.ev(()=>nyamSys.power());ok('전투력이 0.3% 오름',p1>=p0&&Math.abs(p1/p0-1.003)<.004,p0+' → '+p1)
await A.ev(()=>{stdWallet.gold=0});await A.clear();await A.ev(()=>nyamGrow.open());await w(300)
ok('골드가 모자라면 단추가 꺼짐',await R(A,r=>[...r.querySelectorAll('.tool .buy')].every(b=>b.disabled)));ok('골드 없이 올릴 수 없음',await A.ev(()=>!!nyamSys.kitchenUp('oven').why))
// 깬 단계만큼만 열린다: 30단계면 화덕 3칸
const lock=await A.ev(()=>{stdWallet.gold=9e6;let n=0;while(nyamSys.kitchenUp('oven').ok)n++;return {lv:nyamSys.state.grow.k.oven,why:nyamSys.kitchenUp('oven').why,info:nyamSys.growInfo().kitchen[0],p:nyamSys.kitchenUp('pantry').ok&&nyamSys.kitchenUp('pantry').why}})
ok('골드가 많아도 열린 칸까지만(30단계 = 화덕 3)',lock.lv===3&&/더 깨면/.test(lock.why)&&lock.info.cost===0&&lock.info.wait===7&&/더 깨면/.test(lock.p),JSON.stringify(lock).slice(0,160))
await A.clear();await A.ev(()=>nyamGrow.open());await w(300);await A.screenshot({path:'/tmp/grow_locked.png'})
ok('잠긴 칸은 몇 단계 남았는지 알려 줌',await R(A,r=>/7단계 더 깨면 열려요/.test(r.querySelector('.tool .buy').textContent)&&/Lv\.3 \/ 100/.test(r.querySelector('.tool h3').textContent)));f=await fits(A);ok('잠긴 주방: 글이 넘치지 않음',!f,f)
ok('단계 값은 뒤로 갈수록 싸지지 않음',await A.ev(()=>['oven','knife','pantry'].every(k=>{const c=nyamSys.GROW.cost[k];return c.length===nyamSys.GROW.kitchen[k].max&&c.every((v,i)=>v>0&&(!i||v>=c[i-1]))})))
ok('끝까지 깨면 전부 열림',await A.ev(()=>{const S=nyamSys.state,was=S.camp.prog;S.camp.prog=[400,400,400];const v=nyamSys.growInfo().kitchen.map(k=>k.cap).join();S.camp.prog=was;return v==='100,100,20'}))
// 손맛과 족보 숙련: 전투 결과로 오른다
const u0=await A.ev(()=>nyamSys.state.form.slots.find(Boolean))
const out=await A.ev(()=>{const need=nyamSys.GROW.rankNeed['1,1,1,1,1'][0];for(let i=0;i<need;i++)nyamSys.growCook('1,1,1,1,1');nyamSys.growCook('4,1');const info=nyamSys.stageInfo(3,1,0);let last;for(let i=0;i<3;i++)last=nyamSys.result(info,true,{});return {need,grow:last.grow,m:nyamSys.state.grow.m,r:nyamSys.state.grow.r}})
ok('세 번 이기면 손맛 1',await A.ev(id=>nyamSys.masteryLv(id)===1&&nyamSys.unitBonus(id).mastery===.01,u0),JSON.stringify(out.m).slice(0,80))
ok('족보를 만들면 숙련이 오름',out.r['1,1,1,1,1']===out.need&&out.r['4,1']===1&&await A.ev(()=>{const v=nyamSys.growInfo().ranks;return v.find(k=>k.key==='1,1,1,1,1').lv===1&&v.find(k=>k.key==='4,1').lv===1}))
ok('지면 손맛은 안 오름',await A.ev(id=>{const was=nyamSys.state.grow.m[id];nyamSys.result(nyamSys.stageInfo(3,2,0),false,{});return nyamSys.state.grow.m[id]===was},u0))
await A.clear();await A.ev(()=>nyamGrow.open('mastery'));await w(500);await A.screenshot({path:'/tmp/grow_mastery.png'});f=await fits(A);ok('손맛: 글이 넘치지 않음',!f,f)
ok('손맛: 요리몬 그림이 보임',await R(A,r=>{const a=r.querySelector('.unit .art>*');return !!a&&a.getBoundingClientRect().width>30}))
await A.clear();await A.ev(()=>nyamGrow.open('rank'));await w(400);await A.screenshot({path:'/tmp/grow_rank.png'});f=await fits(A);ok('족보 숙련: 글이 넘치지 않음',!f,f)
ok('족보 15가지가 한 화면에',await R(A,r=>{const p=r.querySelector('.pane');return r.querySelectorAll('.rank').length===15&&p.scrollHeight<=p.clientHeight+2}))
// 전투: 바구니 골드, 칼
const mods=await A.ev(()=>{nyamSys.state.grow.k.pantry=3;nyamSys.state.grow.k.knife=4;return nyamSys.battleMods(nyamSys.stageInfo(3,5,0))});ok('전투 보정에 칼과 바구니',Math.abs(mods.knife-1.6)<1e-9&&mods.coins===3,JSON.stringify(mods))
await A.clear();const coins=await A.ev(async()=>{const base=await new Promise(r=>{nyamSys.state.grow.k.pantry=0;nyamSysBattle.start(nyamSys.stageInfo(3,5,0));setTimeout(()=>r(player.coins),1500)});nyamSys.state.grow.k.pantry=3;nyamSysBattle.start(nyamSys.stageInfo(3,5,0));await new Promise(r=>setTimeout(r,1500));return [base,player.coins]})
ok('바구니 3단계면 시작 코인 +3',coins[1]-coins[0]===3,coins.join(' → '))
ok('오류 없음',!A.errors.length,A.errors.join(' / '))
// 하던 사람: 깬 만큼 채워진다
await A.context().close()
const B=await person([915,412],[400,120,0],true)
const g=await B.ev(()=>({g:nyamSys.state.grow,slots:nyamSys.state.form.slots.filter(Boolean),mail:nyamSys.state.mail.some(m=>m.id==='growOpen'),info:nyamSys.growInfo()}))
ok('하던 사람: 주방이 채워짐(열린 칸 안에서)',g.g.k.oven>=30&&g.info.kitchen.every(k=>k.lv<=k.cap)&&g.g.v===2,JSON.stringify(g.g.k))
ok('하던 사람: 편성한 요리몬 손맛 최대',g.slots.length>0&&g.slots.every(id=>g.g.m[id]===520))
ok('하던 사람: 족보 숙련이 채워짐',g.info.rankTotal>=20,'합 '+g.info.rankTotal)
ok('하던 사람: 우편 안내',g.mail)
await B.reload({waitUntil:'domcontentloaded'});await B.boot();ok('다시 열어도 두 번 채우지 않음',await B.ev(k=>nyamSys.state.grow.k.oven===k.oven&&nyamSys.state.mail.filter(m=>m.id==='growOpen').length===1,g.g.k))
ok('하던 사람: 오류 없음',!B.errors.length,B.errors.join(' / '))
// 1판에서 끝까지 올려 둔 사람(대표): 쓴 골드를 돌려받고 새 표의 제자리로
const C=await person([915,412],[400,400,37],false)
await C.ev(()=>{const k=nyamSys.KEY,o=JSON.parse(localStorage.getItem(k));o.grow={m:{a:5},r:{'2,1,1,1':77},k:{oven:20,knife:20,pantry:10},seed:0};o.mail=[];localStorage.setItem(k,JSON.stringify(o))});await C.reload({waitUntil:'domcontentloaded'});await C.boot()
const mv=await C.ev(()=>{const S=nyamSys.state;return {g:S.grow,mail:S.mail.find(m=>m.id==='grow2'),info:nyamSys.growInfo().kitchen}})
let spent=0;for(const [f,n] of [[1,20],[.8,20],[.5,10]])for(let l=1;l<=n;l++)spent+=Math.round((200+150*l*l)*f/10)*10
ok('1판 주방: 쓴 골드를 전부 우편으로',mv.mail?.reward.gold===spent+300,(mv.mail?.reward.gold)+' / '+spent)
ok('1판 주방: 깬 단계에 맞는 새 단계로',mv.g.v===2&&mv.g.k.oven>=60&&mv.info.every(k=>k.lv<=k.cap),JSON.stringify(mv.g.k))
ok('1판 주방: 손맛과 족보 횟수는 그대로',mv.g.m.a===5&&mv.g.r['2,1,1,1']===77)
await C.reload({waitUntil:'domcontentloaded'});await C.boot();ok('1판 주방: 두 번 돌려주지 않음',await C.ev(()=>nyamSys.state.mail.filter(m=>m.id==='grow2').length===1));ok('1판 주방: 오류 없음',!C.errors.length,C.errors.join(' / '))
await C.context().close()
// 세로로 든 폰은 wide.html 이 화면을 돌려 가로로 보여 주므로 따로 볼 것이 없다
await B.context().close()
// 작은 가로 화면
const E=await person([640,320],[60,0,0],true);await E.ev(()=>{stdWallet.gold=9e5;nyamGrow.open()});await w(600);await E.screenshot({path:'/tmp/grow_small.png'});f=await fits(E);ok('작은 화면: 글이 넘치지 않음',!f,f)
ok('작은 화면: 강화 단추가 보임',await R(E,r=>{const p=r.querySelector('.pane').getBoundingClientRect();return [...r.querySelectorAll('.buy')].every(b=>b.getBoundingClientRect().bottom<=p.bottom+1)}))
console.log(bad?'틀림 '+bad+'건':'성장 통과');await b.close();process.exit(bad?1:0)
