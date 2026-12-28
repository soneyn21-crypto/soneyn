import {chromium} from "playwright-core"
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 const r=await p.evaluate(async()=>{
   await Promise.all([...art,...volumes].map(im=>im.decode()))
   state.unlocked=650;state.mode="solo"
   const names=new Map(), repeated=[],dup=[]
   let last, count=0
   for(let n=1;n<=650;n++){
     const line=planAt(n)?.tip||missions.get(n)?.tip||passage(n)
     if(names.has(line))dup.push([names.get(line),n,line])
     names.set(line,n)
     const b=battles[n-1],ch=b.entry.number,board=storyboard(n)
     const cuts=board.quote===undefined?board.frames:[-1-vignettes[board.quote][2],...board.frames]
     if(b.final&&n<650)cuts.push(closingArt[ch]??board.base,...(detailArt[ch]?[detailArt[ch]]:[]))
     for(const id of cuts){if(id===last)repeated.push([n,id]);last=id;count++}
   }
   state.stage=253;resetSiege(253);siege.next=0;tickSiege(.016,createFighter(true,190,380,300),getStats().weapon)
   return {count,repeated,dup,volley:siege.arrows.map(a=>[a.x,a.time])}
 })
 console.log(r)
 assert.equal(r.volley.length,3)
 assert.equal(new Set(r.volley.map(([x])=>x)).size,3)
 for(const n of [20,50,90,105,420,525]){
   await p.evaluate(n=>{state.stage=n;menu('solo');illustrate(n,false,true)},n)
   await p.waitForTimeout(180)
   await p.screenshot({path:'test-edition-'+n+'.png'})
 }
 assert.deepEqual(r.dup,[])
 assert.deepEqual(r.repeated,[])
}finally{await browser.close()}
