import {chromium} from 'playwright-core'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({executablePath:process.env.CHROME})
try{
const p=await browser.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true})
await p.goto(process.argv[3]||pathToFileURL('notebook_game.html').href)
await p.tap('#enter')
await p.evaluate(tier=>{
 state.difficulty=tier
 let seed=8241;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 window.requestAnimationFrame=()=>0
 for(const key of Object.keys(AudioFX)) if(typeof AudioFX[key]==='function') AudioFX[key]=()=>{}
 Object.assign(state,{mode:'solo',unlocked:650,haptic:false,equippedWeapon:'leaf',xp:0,points:{}})
},Number(process.argv[4]??1))
const picks=(process.argv[5]||'').split(',').filter(Boolean).map(Number)
const tier=Number(process.argv[4]??1),price={0:0,1:130,2:350,3:720,4:1250}
const all=[]
for(const f of [0,.5,1]){
const rows=await p.evaluate(({picks,f,tier,price})=>{
 const results=[]
 for(const n of picks){
   let coins=45,xp=0,tk=0
   state.mode='solo';state.difficulty=tier
   for(let q=1;q<n;q++){const g=page(q);coins+=[.85,1,1.4,1.9][tier]*(18+(g.boss?24:0));xp+=g.boss?35:15;if(g.officer)tk+=1+Math.floor(Math.log2(1+q/80))}
   const lv=progress(xp).level
   {let c=coins*f,arm='none';for(const a of ['paper','plate','rune']){const x=ARMORS.find(z=>z.id===a);if(c*.6>=x.price)arm=a}
    c-=ARMORS.find(z=>z.id===arm).price
    let sh='bare';for(const z of SHIELDS)if(z.price<=c*.5&&z.def>SHIELDS.find(y=>y.id===sh).def)sh=z.id
    c-=SHIELDS.find(y=>y.id===sh).price
    let gr=0;for(const k of [1,2,3,4])if(c>=price[k])gr=k
    const wid=['han','saber','cross','silver','yitian'][gr];c-=price[gr]
    let r1=0,r2=0;while(true){const w=r1<=r2?r1:r2,k=plusCost(w);if(k>c||w>=maxPlus)break;c-=k;r1<=r2?r1++:r2++}
    let t=tk*f,r=0;while(true){const cost=r<5?1:r<15?2:r<30?3:4,odd=Math.max(40,100-r*10)/100,e=cost/Math.min(1,odd+.12);if(t<e)break;t-=e;r++}
    const pts=Math.floor(free(lv)*f)
    Object.assign(state,{xp,points:f?{might:Math.min(120,Math.floor(pts*.4)),guard:Math.min(95,Math.floor(pts*.3)),life:Math.min(135,Math.floor(pts*.3))}:{},ownedShields:new Set([sh]),equippedShield:sh,equippedArmor:arm,equippedWeapon:wid,upgrades:{[wid]:r,'@armor':arm==='none'?0:r1,'@shield':sh==='bare'?0:r2},kit:{},mount:false,cape:false})
    }
   let seedv=8241+n;Math.random=()=>((seedv=Math.imul(seedv,1664525)+1013904223>>>0)/4294967296)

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
},{picks,f,tier,price})
all.push({f,rows})
console.log('투자',f,'승',rows.filter(r=>r.result==='win').length+'/'+rows.length,rows.map(r=>r.n+(r.result==='win'?'○':r.result==='loss'?'×':'…')+r.seconds.toFixed(0)+'s').join(' '))
}
writeFileSync(process.argv[2]||'/tmp/growth.json',JSON.stringify(all))
}finally{await browser.close()}
