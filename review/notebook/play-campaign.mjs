import {chromium} from 'playwright-core'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true})
await p.goto(process.argv[3]||pathToFileURL('notebook_game.html').href)
await p.tap('#enter')
await p.evaluate(tier=>{
 state.difficulty=tier
 let seed=8241;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 window.requestAnimationFrame=()=>0
 for(const key of Object.keys(AudioFX)) if(typeof AudioFX[key]==='function') AudioFX[key]=()=>{}
 Object.assign(state,{mode:'solo',unlocked:650,haptic:false,equippedWeapon:'leaf',xp:15000,points:{might:65,guard:65,life:65,skill:35,force:35}})
},Number(process.argv[4]??1))
const rows=[]
for(let start=1;start<=650;start+=25){
rows.push(...await p.evaluate(start=>{
 const results=[]
 for(let n=start;n<start+25;n++){
   state.stage=n;afterKO=undefined;state.drag.active=false;deployNext()
   if(device.open)device.close()
   const b=battles[n-1],a=chapterScene,m=missions.get(n),k=plan.spec?.key,u=state.player
   const team=()=>state.crowd?rush.foes:[state.enemy]
   const leader=state.crowd?team().find(f=>f.officer)?.officer:page(n).officer
   const unitsSeen=new Set()
   const row={n,ch:b.entry.number,title:b.title,story:plan.spec?.story||m?.tip||passage(n),leader:leader?.name||'',actor:a.actor,place:a.place,order:k||m?.title||'',site:site?.kind||(holes.length?'hole':terrain[0]?.kind)||'',formation:state.crowd?rush.formation:'단독',crowd:state.crowd||1,weapon:page(n).weapon.id}
   let tick=0,next=0
   render()
   for(;tick<5400&&!afterKO;tick++){
    state.time+=1/60
    const foes=team()
    for(const f of foes)if(!f.officer&&!(!state.crowd&&leader))unitsSeen.add(f.unit?.name||'검병')
    if(!breathe&&state.hitstop<=0&&tick>=next){
     const dist=f=>Math.hypot(f.x-u.x,f.y-u.y)
     const t=foes.reduce((x,y)=>!x||dist(y)<dist(x)?y:x,null)
     let g=target()
     if(!g&&plan.phase!==2&&tick<540){
       if(k==='doors'||k==='stones')g=gatePos()
       if(k==='stores')g=[plan.phase?289:91,253]
       if(k==='letter')g=[190,258]
       if(k==='empty')g=[190,419,'',1.2]
       if(k==='beacon')g=[86,222]
       if(k==='effigy')g=[190,507]
       if(k==='water')g=plan.cycle?[287,314]:[93,183]
     }
     if(a.active&&!a.used&&tick<130)g=[a.x,a.y]
     const rig=siege.objects.filter(f=>f.hp>0).sort((a,b)=>b.y-a.y)[0]
     if(rig)g=[rig.x,rig.y]
     if(g||t){
       let dx=(g?g[0]:t.x)-u.x,dy=(g?g[1]:t.y)-u.y,d=Math.hypot(dx,dy)||1
       let pull=g?Math.min(150,d*.72):Math.min(157,68+d*.48)
       if(!(g&&g[3]&&d<42))fireBlade(dx/d*pull,dy/d*pull,0)
     }
     next=tick+(g?13:20)
    }
    update(1/120);update(1/120)
    if(!Number.isFinite(u.x+u.y+u.hp)||team().some(f=>!Number.isFinite(f.x+f.y+f.hp)))throw Error('invalid motion '+n)
   }
   results.push({...row,blocks:siege.blocks,hits:siege.hits,gate:siege.gate,rigs:siege.objects.map(f=>[f.kind,f.hp]),units:[...unitsSeen],seconds:+(tick/60).toFixed(2),shots:u.shot,used:a.used,phase:plan.phase,steps:task.index,result:!afterKO?'limit':a.closing==='술이 식었다'?'timeout':lastFrame>.9?'win':'loss'})
 }
 return results
},start))
writeFileSync(process.argv[2]||'campaign-run.json',JSON.stringify(rows,null,1))
if(start%100===1)console.log(rows.length)
}
console.log(Object.fromEntries(['win','loss','timeout','limit'].map(k=>[k,rows.filter(r=>r.result===k).length])))
}finally{await browser.close()}
