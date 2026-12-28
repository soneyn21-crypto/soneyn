import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
await p.tap('#enter')
await p.evaluate(async()=>{await Promise.all([...art,...volumes].map(im=>im.decode()));state.unlocked=650;state.haptic=false;state.mode='solo';window.requestAnimationFrame=()=>0})
for(const n of [470,275,420,415,640,650,602]){
 await p.evaluate(n=>{state.stage=n;menu('solo');start();if(device.open)device.close()
 if(n!==602)finishCampaignBattle("win");else{resizeCanvas();tickSiege(.2,state.player,getStats().weapon);render()}},n)
 await p.waitForTimeout(150);if(n===602)await p.evaluate(()=>render())
 await p.screenshot({path:'test-feel'+n+'.png'})
 if(n===420||n===275){
 await p.evaluate(()=>document.querySelector('#storyStrip button:last-child').click())
 await p.screenshot({path:'test-close'+n+'.png'})
 }
}
const r=await p.evaluate(()=>{
 const w=getStats().weapon
 function shot(dash,x,y,vx,vy){
   resetSiege(24);const u=createFighter(true,190,300,1000)
   if(dash)launch(u,0,-156,560,w,0)
   siege.arrows.push({x,y,vx,vy,time:0,deflected:false})
   tickSiege(.01,u,w)
   return [siege.blocks,siege.hits]
 }
 const tests=[shot(true,190,262,0,322),shot(true,190,310,0,-322),shot(false,190,290,0,322),shot(true,190,251,0,322)]
 resetSiege(46);Object.assign(siege.objects[0],{y:455,reload:0});siege.gate=1
 return [tests,tickSiege(.01,createFighter(true,100,399,1000),w)]
})
console.log(r)
assert.deepEqual(r,[[[1,0],[0,1],[0,1],[1,0]],'loss'])
}finally{await b.close()}
