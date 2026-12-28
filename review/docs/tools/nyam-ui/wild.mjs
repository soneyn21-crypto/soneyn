// node wild.mjs [url] : the battle panel with and without the "만능 재료" joker at every screen size we support.
// Fails when any two buttons of the panel overlap or one of them hangs out of the panel. Pictures: /tmp/wild_<w>_<0|1>.png
import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url=process.argv[2]||'http://127.0.0.1:8827/play/',b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n))
let bad=0
for(const [W,H] of [[640,320],[859,396],[915,412],[1280,591]]){
 const p=await(await b.newContext({viewport:{width:W,height:H},hasTouch:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 const ev=(f,a)=>p.evaluate(f,a),clear=()=>ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
 const boot=async()=>{await p.waitForSelector('#boot',{state:'detached',timeout:80000});await w(900);await ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await clear()}
 await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true});await p.goto(url,{waitUntil:'domcontentloaded'});await boot();await ev(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog[0]=30;nyamSys.save()});await w(800);await p.reload({waitUntil:'domcontentloaded'});await boot()
 await ev(()=>{const S=nyamSys;const sel=S.selected();nyamSysBattle.start(S.stageInfo(sel.w,sel.l,sel.d))});await w(3500);for(let i=0;i<3;i++){await ev(()=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click());await w(1200)}await clear()
 for(const joker of [0,1]){
  await ev(j=>{player.joker=j?'wild':null;player.coins=Math.max(player.coins,30);render()},joker);await w(700);await clear();await p.screenshot({path:`/tmp/wild_${W}_${joker}.png`})
  const r=await ev(()=>{const k=document.querySelector('.kitchen'),box=k.getBoundingClientRect(),list=[...k.querySelectorAll('#reroll,#exchange,#wild,#cook,#turnStart,.exchangeGuideLine,#summary')].filter(e=>e.offsetParent&&e.getBoundingClientRect().width).map(e=>[e.id||e.className,e.getBoundingClientRect()]),out=[]
   for(const [n,q] of list)if(q.left<box.left-1||q.right>box.right+1||q.bottom>box.bottom+1)out.push(n+' 밖으로')
   for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const [a,x]=list[i],[c,y]=list[j],ww=Math.min(x.right,y.right)-Math.max(x.left,y.left),hh=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(ww>3&&hh>3)out.push(a+' + '+c+' 겹침 '+Math.round(ww)+'x'+Math.round(hh))}
   // the words of a button stay inside it
   for(const e of k.querySelectorAll('#reroll,#exchange,#wild,#cook,#turnStart,.exchangeGuideLine')){if(!e.offsetParent)continue;const g=document.createRange();g.selectNodeContents(e);const t=g.getBoundingClientRect(),q=e.getBoundingClientRect();if(t.height&&(t.bottom>q.bottom+1||t.top<q.top-1||t.right>q.right+1||t.left<q.left-1))out.push((e.id||e.className)+' 글이 버튼 밖 '+Math.round(Math.max(t.bottom-q.bottom,q.top-t.top,t.right-q.right,q.left-t.left))+'px')}
   // every row of buttons ends on the same right edge
   const right=Math.max(...list.map(v=>v[1].right));const rows=new Map;for(const [n,q] of list){const key=Math.round(q.top/6);rows.set(key,Math.max(rows.get(key)??0,q.right))}for(const [key,v] of rows)if(right-v>8)out.push('줄 '+key+' 오른쪽이 '+Math.round(right-v)+'px 빔')
   return {out,list:list.map(([n,q])=>n+':'+[q.left,q.top,q.width,q.height].map(Math.round))}})
  if(r.out.length){bad++;console.log(W+'x'+H,joker?'만능 있음':'만능 없음','틀림',r.out.join(' / '))}else console.log(W+'x'+H,joker?'만능 있음':'만능 없음','ok');if(process.argv.includes('v'))console.log(' ',r.list.join('  '))
 }
 await p.close()}
await b.close();process.exit(bad?1:0)
