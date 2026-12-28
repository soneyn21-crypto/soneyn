import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import fs from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const variant=process.argv[2]||"full"
const path="./codex_out/gongchaek_launch/route"+(variant==="full"?"":"-"+variant)+".json"
try{
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
await p.goto(pathToFileURL("notebook_game.html").href)
await p.tap('#enter');await p.evaluate(v=>window.variant=v,variant)
await p.evaluate(()=>{
 window.requestAnimationFrame=()=>0
 for(const name in AudioFX)if(typeof AudioFX[name]==='function')AudioFX[name]=()=>{}
 let seed=8241;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 window.loopStart=true
})
await p.waitForTimeout(120)
const rows=[]
for(let pass=0;pass<240;pass++){
const sample=await p.evaluate(()=>{
 const list=[]
 for(let count=0;count<12;count++){
 const n=state.unlocked
 if(n>650)break
 if(window.loopStart){
   state.mode="solo";state.stage=n
   if(!state.ownedArmor.has("paper")&&state.coins>=45){state.coins-=45;state.equippedArmor="paper";state.ownedArmor.add("paper")}
   const pick=["han","club"].includes(window.variant)?window.variant:"leaf"; const lance=WEAPONS.find(w=>w.id===pick)
   if(!state.ownedWeapons.has(pick)&&state.coins>=lance.price){state.coins-=lance.price;state.ownedWeapons.add(pick)};if(state.ownedWeapons.has(pick))state.equippedWeapon=pick
   if(!["stats","basic"].includes(window.variant)&&state.coins>=190&&!state.ownedArmor.has("rune")){state.coins-=190;state.ownedArmor.add("rune");state.equippedArmor="rune"}
   if(pick==="han"&&state.coins>=160&&!state.ownedShields.has("wall")){state.coins-=160;state.ownedShields.add("wall");state.equippedShield="wall"}
   const budget=['armor','basic'].includes(window.variant)?0:free(getStats().level)
   for(let j=0;j<budget;j++){
    const track=["guard","might","might","life","might","guard","life","range","might","life"]
    const i=Object.values(state.points).reduce((n,v)=>n+v,0)
    const k=track[i%10]
    if(state.points[k]>=caps[k])break
    state.points[k]=(state.points[k]||0)+1
   }
   const id=state.equippedWeapon
   if(id===pick)for(;;){
    const r=state.upgrades[id]||0,c=r<5?1:r<15?2:r<30?3:4
    if(state.tickets<c)break
    state.tickets-=c
    const misses=state.misses[id]||0
    if(Math.random()*100<Math.min(100,Math.max(40,100-r*10)+misses*15)){state.upgrades[id]=r+1;state.misses[id]=0}
    else state.misses[id]=misses+1
   }
   afterKO=undefined;deployNext()
 }
 if(device.open)device.close()
 const u=state.player
 const tries=window.retries??0
 let wait=0,tick=0,active=0
 for(;tick<5400&&!afterKO;tick++){
  state.time+=1/60
  if(device.open)device.close()
  if(!breathe&&state.hitstop<=0){
   const foes=state.crowd?rush.foes:[state.enemy]
   const d=t=>Math.hypot(t.x-u.x,t.y-u.y)
   const f=foes.filter(f=>f.hp>0).sort((a,b)=>d(a)-d(b))[0]
   let g=typeof target==='function'?target():target2()
   if(!g&&plan.phase!==2&&tick<540){
    const k=plan.spec?.key
    if(k==='doors'||k==='stones')g=gatePos()
    if(k==='stores')g=[plan.phase?289:91,253]
    if(k==='letter')g=[190,258]
    if(k==='empty')g=[190,419,'',1.2]
    if(k==='beacon')g=[86,222]
    if(k==='effigy')g=[190,507]
    if(k==='water')g=plan.cycle?[287,314]:[93,183]
   }
   if(chapterScene.active&&!chapterScene.used&&tick<130)g=[chapterScene.x,chapterScene.y]
   const rig=siege.objects.filter(r=>r.hp>0).sort((a,b)=>b.y-a.y)[0]
   if(rig)g=[rig.x,rig.y]
   if((f||g)&&tick>=wait){
    if(!state.drag.active){state.drag={active:true,startX:180,startY:300,curX:180,curY:420};holdAt(120)}
    active++
    const dodge=duelAI.tell>.51&&duelAI.tell<.88&&tries%3!==0&&state.enemy?.officer
    if(active>=(g?24:(window.variant==="han"&&tries>=2?[30,45,55,20,65]:[53,68,46,58,33])[tries%5])||dodge){
     let x=(g?g[0]:f.x)-u.x,y=(g?g[1]:f.y)-u.y
     if(dodge){x=-Math.sin(duelAI.angle);y=Math.cos(duelAI.angle);if((190-u.x)*x+(290-u.y)*y<0){x=-x;y=-y}}
     const len=Math.hypot(x,y)||1,q=strength(),pull=dodge?121:g?Math.min(150,len*.72):window.variant==="han"&&tries>=2?Math.min(145,50+len*.55):Math.min(158,99+len*.53)
     state.drag.active=false;holdAt(0)
     if(!(g&&g[3]&&len<42))fireBlade(x/len*pull,y/len*pull,q)
     wait=tick+18;active=0
    }
   }
  }
  update(1/120);update(1/120)
 }
 state.drag.active=false;holdAt(0)
 const done=afterKO;afterKO=undefined;camp.ending=false
 if(done)done()
 const won=state.unlocked>n
 list.push({n,tries,won,hp:u.hp,time:tick/60,xp:state.xp,coins:state.coins,weapon:state.equippedWeapon,armor:state.equippedArmor,rank:state.upgrades[state.equippedWeapon]||0,points:{...state.points}})
 window.retries=won?0:tries+1
 window.loopStart=!won||state.paused
 if(window.retries>=12)break
 }
 return list
})
rows.push(...sample);fs.writeFileSync(path,JSON.stringify(rows,null,1))
if(!sample.length||sample.at(-1).tries>=11)break
}
console.log(rows.length,rows.at(-1))
}finally{await b.close()}
