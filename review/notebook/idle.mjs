import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try {
 const p=await b.newPage({viewport:{width:390,height:844}})
 for(const file of ['baseline.html','notebook_game.html']){
  await p.goto(pathToFileURL(file).href)
  console.log(file,await p.evaluate(()=>{
   let wins=0,losses=0,seed=73
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   for(let i=0;i<100;i++){
    if(typeof menu==='function'){menu('solo');start()}else document.getElementById('resetBtn').click()
    for(let f=0;f<1800 && !state.paused;f++)update(1/60)
    if(state.paused){
     if(document.getElementById('overlayTitle').textContent.includes('클리어'))wins++
     else losses++
    }
   }
   return {wins,losses}
  }))
 }
} finally {await b.close()}

