// Every volume must stand on the same frame. Run against a build with all volumes open: URL=http://127.0.0.1:9047/index.html
import {chromium} from 'playwright-core'
const url=process.env.URL??'http://127.0.0.1:9047/index.html',shots=process.env.SHOTS
const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let bad=0
for(const [w,h] of [[390,800],[360,640],[412,915],[800,1100]]){
 const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>{bad++;console.log('ERR',e.message)})
 await p.goto(url);await p.evaluate(()=>localStorage.setItem('notebook.owner.v1.v2',JSON.stringify({page:216,names:[1,2],stroke:0})));await p.reload();await p.waitForTimeout(1500)
 await p.evaluate(()=>{state.routes=[216,1,1,1];state.unlocked=216;state.difficulty=0;document.getElementById('enter').click()});await p.waitForTimeout(500)
 const count=await p.evaluate(()=>document.querySelectorAll('.volumeTabs button').length),tab=n=>p.evaluate(n=>document.querySelectorAll('.volumeTabs button')[n].click(),n)
 // Text may be longer or shorter; boxes, rows and gaps may not move. A picture keeps its height, its width follows the drawing.
 const frame=()=>p.evaluate(()=>{
  const lobby=document.body.classList.contains('lobby'),box=(k,s,parts)=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).map((e,i)=>{const r=e.getBoundingClientRect(),v={x:r.x,y:r.y,w:r.width,h:r.height};return k+i+' '+[...parts].map(c=>c+Math.round(v[c])).join(' ')})
  const paper=getComputedStyle(document.querySelector('.app-shell')).backgroundImage.match(/[\d.]+px/g).join(' '),ring=getComputedStyle(document.querySelector('.app-shell'),':after');
  return ['paper '+paper,'ring '+ring.backgroundSize+ring.width+ring.top,...box('bar','.hud-top button','xywh'),...box('menu','nav button','xywh'),...box('tabs','.volumeTabs','xywh'),
   ...(lobby?[...box('row','#lobby>*','y'),...box('scene','#lobbyScene','xywh'),...box('figure','#lobbyHero','xywh'),...box('go','#continue','xywh'),...box('foot','#level,#openBenefits','xywh')]
   :[...box('title','#overlayTitle','yh'),...[...document.querySelectorAll('#hero,#nightPanel')].filter(e=>e.offsetParent).map(e=>'plate '+e.offsetTop+' '+e.offsetHeight),...box('text','#story','xyw'),...box('go','#overlayBtn','xwh'),...box('pages','#stages','xwh')])]})
 for(const where of ['lobby','story']){
  let first
  for(let n=0;n<count;n++){
   if(where==='lobby')await tab(n);else{if(!n){await tab(0);await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('nav [data-mode=solo]').click());await p.waitForTimeout(300)}await tab(n)}
   await p.waitForTimeout(900);if(shots)await p.screenshot({path:`${shots}-${where}-${n+1}-${w}.png`})
   const f=await frame();if(!n){first=f;continue}
   const off=first.map((x,i)=>x===f[i]?0:x+'  ≠  '+f[i]).filter(Boolean);if(off.length||f.length!==first.length){bad++;console.log(w+'x'+h,where,n+1+'권',off.join('\n  '))}
  }
 }
 await p.close()
}
await b.close();if(bad){console.log('FAIL',bad);process.exit(1)}console.log('PASS every volume stands on the same frame')
