import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true})
 const errors=[];p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(7500)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.tap("#store")
 await p.waitForTimeout(600)
 assert.equal(await p.locator(".gearItem:not(:has(.item-card))").count(),0)
 await p.screenshot({path:"test-affinity.png"})
 await p.waitForFunction(()=>fieldReady())
 console.log(await p.evaluate(()=>{
   state.mode="solo"
   state.points={range:30}
   const stat=id=>getStats({...loadout(),equippedWeapon:id}).weapon
   const all=WEAPONS.map(w=>stat(w.id))
   if(all.length!==53||all.some(w=>!w.school))throw Error("weapon coverage "+all.filter(w=>!w.school).map(w=>w.id))
   const reach=Object.fromEntries(["katar","han","skyji","leaf","silver"].map(id=>[id,stat(id).reach]))
   const dagger=stat("katar"),sword=stat("han")
   if(strike(dagger,0,1,true,false)<=strike({...dagger,school:undefined},0,1,true,false)||strike(sword,0,1,false,true)<=strike({...sword,school:undefined},0,1,false,true))throw Error("edge")
   state.mode="rush"
   restoreOrders({...orderSnapshot(),stacks:{reach:30}},30)
   for(const w of all.filter(x=>x.school==="short")){
     state.tuning[w.id]="돌격"
     if(stat(w.id).reach>=Math.min(...WEAPONS.filter(v=>stat(v.id).school==="pole").map(v=>v.reach)))throw Error(w.id+" "+stat(w.id).reach)
   }
   resetOrders()
   for(const k of ["stone","fire","arrows","log"]){
    resetPressure(0,false,40);pressure.pool=[k];pressure.next=0
    const me=state.player=createFighter(true,190,388,500)
    tickPressure(.01,40,false,[])
    const a=pressure.active[0].source
    Object.assign(me,{x:a.x+26,y:a.y,vx:-500,vy:0,shot:1,power:1,dashTime:.42})
    tickPressure(.01,40,false,[])
    if(pressure.active.length)throw Error("block "+k)
   }
   return {reach,count:all.length,schools:new Set(all.map(w=>w.school)).size}
 }))
 await p.reload();await p.tap("#enter")
 await p.evaluate(()=>{state.stage=568;menu("solo");start();device.close()})
 await p.waitForFunction(()=>fieldReady())
 const data=await p.evaluate(()=>{
    const out=document.createElement("canvas");out.width=1140;out.height=580
    const c=out.getContext("2d")
    deploy("fence",90,310)
    pressure.pool=["stone"];pressure.next=0;tickPressure(.01,0,false,[])
    let ref=""
    for(let i=0;i<3;i++){
      state.rough=i===0;state.master=i===2
      const key=JSON.stringify(getStats().weapon)
      if(i&&ref!==key)throw Error("style affects stats")
      ref=key
      render();c.drawImage(document.querySelector("#gameCanvas"),380*i,0,380,580)
    }
    return out.toDataURL()
 })
 await import("node:fs").then(fs=>fs.writeFileSync("test-field.png",Buffer.from(data.split(",")[1],"base64")))
 assert.deepEqual(errors,[])
}finally{await b.close()}
