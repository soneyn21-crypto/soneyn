import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844}})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 await p.click("#store")
 await p.waitForFunction(()=>Object.keys(bank).length===19,null,{timeout:5000})
 console.log(await p.evaluate(()=>Object.keys(bank).length))
 assert(await p.evaluate(()=>WEAPONS.length===53&&WEAPONS.every(w=>profiles[w.id]?.slice(0,2).every(n=>bank[n]))))
 const clipped=await p.evaluate(()=>Array.from(document.querySelectorAll("canvas[data-weapon]:not(.demo)")).filter(c=>{
   const {width:w,height:h}=c
   const d=c.getContext('2d').getImageData(0,0,w,h).data
   for(let i=3;i<d.length;i+=4){
     const x=(i>>2)%w,y=Math.floor(i/(w*4))
     if(d[i]&&(x<6||x>=w-6||y<6||y>=h-6))return true
   }
   return false
 }).map(c=>c.dataset.weapon))
 assert.deepEqual(clipped,[])
 await p.evaluate(()=>{state.coins=50000;state.unlocked=650;for(const n of ['여포','장비','관우','조조','하후은'])state.seals[n]=12;renderShop()})
 await p.click('[data-tab=shields]')
 await p.click('[data-item=wood]');await p.click('#confirmBuy');await p.click('#wearNow')
 await p.click('[data-tab=weapons]')
 for(const name of ["도","검","언월도","창","기타"]){
   await p.click('[data-family="'+name+'"]')
   console.log(name,await p.locator(".demo").count())
   await p.waitForTimeout(170)
   await p.screenshot({path:"view-"+name+".png"})
   await p.evaluate(()=>{state.coins=50000;for(const el of [...document.querySelectorAll(".demo")]){
    const id=el.dataset.weapon
    document.querySelector('.demo[data-weapon="'+id+'"]').closest('button').click();document.querySelector('#confirmBuy')?.click();document.querySelector('#wearNow')?.click()
    if(state.equippedWeapon!==id||!grips[id])throw Error(id)
    const st=getStats(),available=grips[id]==="한손"
    if(st.def!==st.weapon.def+(available?6:0)||st.shield.id!==(available?"wood":"bare"))throw Error("shield "+id)
   }})
 }
 await p.click('[data-family=검]')
 await p.click('[data-item=pairjian]');if(await p.isVisible('#confirmBuy')){await p.click('#confirmBuy');await p.click('#wearNow')}
 await p.click('[data-tab=shields]')
 assert(!await p.isDisabled('[data-item=tower]'))
 await p.reload()
 await p.click("#enter")
 assert.equal(await p.evaluate(()=>getStats().shield.id),"bare")
 await p.click('#store')
 await p.click('[data-family=창]')
 await p.click('[data-item=leaf]');if(await p.isVisible('#confirmBuy')){await p.click('#confirmBuy');await p.click('#wearNow')}
 assert.equal(await p.evaluate(()=>getStats().shield.id),"wood")
 await p.click('[data-mode=solo]')
 await p.click('#overlayBtn')
 await p.waitForTimeout(100)
 await p.screenshot({path:"view-shield.png"})
 assert.deepEqual(errors,[])
}finally{await b.close()}
