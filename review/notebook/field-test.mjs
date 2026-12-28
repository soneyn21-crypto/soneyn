import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 const counts=await p.evaluate(()=>{
   const torn=[],counts={ink:0,fold:0}
   for(let n=1;n<=100;n++){
     state.stage=n
     preview()
     const spot=terrain[0]||state.holes[0]
     if(spot){
       for(let k=0;k<12;k++){
         const last=terrain[0]||state.holes[0]
         preview()
         const pos=terrain[0]||state.holes[0]
         if(!pos||Math.hypot(last.x-pos.x,last.y-pos.y)<95)throw Error("repeat "+n)
         if([state.player,...(state.crowd?rush.foes:[state.enemy])].some(f=>Math.hypot(f.x-pos.x,f.y-pos.y)<68))throw Error("spawn")
       }
     }
     if(terrain.length){
       if(terrain.length>1||state.holes.length||Math.abs(terrain[0].x-190)<75||n%10===0)throw Error("terrain")
       counts[terrain[0].kind]++
     }
     if(!state.holes.length)continue
     const h=state.holes[0]
     if(state.holes.length!==1||Math.abs(h.x-190)<74)throw Error("blocked lane")
     torn.push(n)
   }
   for(const m of ["rush","battle"]){
     state.stage=7
     menu(m)
     if(state.holes.length)throw Error("wrong field")
   }
   state.stage=7
   menu("solo")
   start()
   if(counts.ink!==7||counts.fold!==7)throw Error(JSON.stringify({counts,torn}))
   return torn
 })
 console.log(counts)
 assert.equal(counts.length,10)
 assert(await p.isVisible("#device"))
 await p.screenshot({path:"view-device.png"})
 assert(await p.evaluate(()=>{const t=state.player.x;state.player.vx=160;update(.1);state.player.vx=0;return state.player.x===t}))
 await p.click("#deviceOK")
 await p.evaluate(()=>start())
 assert(!await p.isVisible("#device"))
 await p.waitForTimeout(200)
 await p.screenshot({path:"view-tear.png"})
 assert(await p.evaluate(()=>{
   const h=state.holes[0]
   const before=JSON.stringify(h)
   for(let i=0;i<15;i++)update(1/60)
   if(before!==JSON.stringify(h))return false
   for(const f of rush.foes)f.aiCd=5;state.enemy.aiCd=5;const hp=state.player.hp
   Object.assign(state.player,{x:h.x,y:h.y})
   update(.001)
   for(let i=0;i<46;i++)update(1/60)
   return !state.paused&&state.player.hp===hp&&Math.abs(state.player.x-h.x)>16
 }))
}finally{await browser.close()}

