import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 await p.addInitScript(()=>window.requestAnimationFrame=()=>0)
 await p.goto(pathToFileURL('notebook_game.html').href)
 await p.evaluate(()=>{start();resizeCanvas()})
 await p.mouse.click(190,400)
 for(const kind of ['clash','back']){
  await p.evaluate(kind=>{
    start()
    const a=state.player,b=state.enemy
    Object.assign(a,{x:175,y:305})
    Object.assign(b,{x:204,y:280,aiCd:.34})
    launch(a,115,-100)
    if(kind==='clash')launch(b,-110,100)
    else {b.aimX=1;b.aimY=0;aim=0}
    update(.01)
  },kind)
  assert.equal(await p.evaluate(()=>hit?.kind),kind)
  for(let i=0;i<=30;i++){
    await p.evaluate(()=>{state.time+=1/60;update(1/60);render()})
    if([0,6,14,28].includes(i))await p.screenshot({path:'view-'+kind+i+'.png',clip:{x:0,y:222,width:390,height:400}})
  }
  if(kind==='clash')assert(await p.evaluate(()=>state.player.y>305&&state.enemy.y<280))
 }
}finally{await browser.close()}
