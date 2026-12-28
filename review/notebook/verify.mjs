import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launchPersistentContext('',{channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined),viewport:{width:390,height:844},isMobile:true,hasTouch:true})
try{
 const ctx=b
 const p=await ctx.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto("https://gongchaek-duel.vercel.app/")
 await p.click("#enter")
 console.log(await p.title())
 await p.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.scope))
 const dev=await ctx.newCDPSession(p)
 console.log(await dev.send("Page.getInstallabilityErrors"))
 await p.click('#store')
 const bookCount=await p.evaluate(()=>bookWeapons.length)
 assert.equal(await p.locator('.demo').count(),bookCount)
 await p.click('[data-mode=solo]')
 await p.click('#overlayBtn')
 console.log(await p.evaluate(()=>{
   let wins=0
   for(let n=1;n<=650;n++){
     if(device.open)document.getElementById("deviceOK").click()
     if(state.stage!==n)throw Error('stage '+n)
     for(let k=0;k<6;k++)update(1/60)
     if(!Number.isFinite(state.enemy.vx))throw Error('physics')
     for(let wave=0;wave<6;wave++){
       for(const f of state.crowd?rush.foes:[state.enemy])Object.assign(f,{x:gates.top,y:10,vx:0,vy:0})
       update(.001)
       if(!state.crowd||!rush.foes.length)break
     }
     if(missions.has(n)){
       for(const [x,y,,hold] of missions.get(n).steps){
         Object.assign(state.player,{x,y,vx:0,vy:0})
         for(let i=0;i<(hold?Math.ceil(hold*60)+1:1);i++)update(1/60)
       }
     }
     for(let k=0;k<46;k++)update(1/60)
     if(!state.paused)throw Error('transition '+n)
     wins++
     if(n===650&&!document.querySelector("#story").textContent.includes("무명 장수"))throw Error("ending")
     if(n<650)document.querySelector('#overlayBtn').click()
   }
   return [wins,state.unlocked,document.querySelector('#overlayTitle').textContent]
 }))
 await ctx.setOffline(true)
 await p.reload()
 await p.click("#enter")
 console.log(await p.evaluate(()=>[document.title,state.stage,state.coins]))
 assert.equal(await p.evaluate(()=>state.stage),651)
 assert.deepEqual(errors,[])
}finally{await b.close()}

