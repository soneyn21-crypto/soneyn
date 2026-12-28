import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 for(const width of [320,390]){
 const p=await browser.newPage({viewport:{width,height:width===320?640:844},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6000)
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap('#enter')
 await p.tap('#resetBtn');await p.tap('#books');await p.tap('#openScenes')
 assert.equal(await p.locator('#plateList option').count(),312)
 await p.selectOption('#plateList',{index:157});await p.waitForFunction(()=>document.querySelector('#words').textContent.includes('복숭아꽃'));await p.selectOption('#plateList',{label:'77장 · 상자 속의 관공'})
 await p.waitForFunction(()=>document.querySelector('#words').textContent.includes('목만'))
 await p.screenshot({path:'test-album'+width+'.png'})
 await p.tap('#exitPlate')
 await p.evaluate(()=>document.getElementById('shelf').close())
 await p.waitForFunction(()=>Object.keys(fieldBank).length===4)
 const result=await p.evaluate(async()=>{
  for(const [n,i] of byPage){if(n===640)continue;
   state.stage=n;state.unlocked=n;menu('solo');if(n===650){if(document.querySelector('#hero').dataset.ending==='true')throw Error('ending spoiler');start();finishCampaignBattle('win')}
   for(let j=0;j<20&&!document.querySelector('#story').textContent.includes(vignettes[i][6]);j++)await new Promise(resolve=>requestAnimationFrame(resolve))
   const text=document.querySelector('#story')
   if(!text.textContent.includes(vignettes[i][6]))throw Error('quote '+n+' '+text.textContent)
   const btn=document.querySelector('#overlayBtn').getBoundingClientRect()
   if(btn.bottom>document.querySelector('nav').getBoundingClientRect().top+3)throw Error('clip '+n)
  }
  const mannequin={x:180,y:80},target={x:180,y:300,vx:320,vy:0}
  if(!(intercept(mannequin,target,.14,0)<intercept(mannequin,target,.035,0)))throw Error("spear lead")
  const seen=new Set()
  for(let j=0;j<50;j++){
   drawLeader(1)
   let prev=''
   for(let w=5;w<=80;w+=5){
    const o=drawLeader(w),k=manuals.get(o.name).pattern
    if((w<60&&bands[3].includes(o))||(w===60&&!bands[3].includes(o))||k===prev)throw Error('rank '+w)
    seen.add(o.name);prev=k
   }
  }
  if(fieldBank[479582]||fieldBank[621352])throw Error("voice in mix")
  return [seen.size,Object.values(fieldBank).map(b=>b.buffer.duration.toFixed(2))]
 })
 console.log(width,result)
 await p.evaluate(()=>{state.stage=[...byPage.keys()][22];menu('solo')})
 await p.waitForTimeout(250)
 await p.screenshot({path:'test-quote'+width+'.png'})
 await p.tap('[data-mode=rush]');await p.tap('#overlayBtn')
 await p.waitForTimeout(350)
 assert(await p.evaluate(()=>lastWave===1&&!!fieldBus))
 await p.evaluate(()=>{
   const f=rush.foes.shift()
   Object.assign(f,{x:185,y:246,hp:0})
   defeat(f,"han",.1,true)
   state.time+=.26;render();state.paused=true
 })
 await p.screenshot({path:'test-part'+width+'.png'})
 assert.deepEqual(errors,[])
 await p.close()
 }
}catch(e){console.error(e.message.slice(0,600));process.exitCode=1}finally{await browser.close()}
