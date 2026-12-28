import {b,p,ev} from '/tmp/nb.mjs'
import {writeFileSync} from 'fs'
const [W,H]=(process.argv[2]||'915x412').split('x').map(Number);await p.setViewportSize({width:W,height:H});await p.waitForTimeout(500)
const keys=await ev(()=>stdRankFx.keys);let i=0;console.log(keys.join())
for(const k of keys){const r=await ev(([key,lite])=>{const by={};INGREDIENT_STEP.forEach((s,id)=>{if(id<18&&!by[s])by[s]=id});const a=Object.values(by);const H={'2,1,1,1':[0,0,1,2,3],'2,2,1':[0,0,1,1,2],'3,1,1':[0,0,0,1,2],'3,2':[0,0,0,1,1],fullFlush:[0,0,0,1,1],'4,1':[0,0,0,0,1],'5':[0,0,0,0,0],pairStraight:[0,0,1,2,3],pairFlush:[0,0,1,2,3]}[key]||[0,1,2,3,4];const hand=H.map(n=>a[n]);player.hand=hand;stdRankFx.cancel();const ok=stdRankFx(key,!!lite,hand,RANK[key][1],{id:'dad',grade:3,roster:'r015'});const root=document.querySelector('.rfx');if(!root)return 'none';const an=document.getAnimations().filter(x=>root.contains(x.effect?.target));const ms=Math.max(...an.map(x=>x.effect.getComputedTiming().endTime));for(const x of an){x.pause();x.currentTime=ms*.6}return ok},[k,process.argv[3]]);if(r!==true)console.log(k,r);await p.screenshot({path:`/tmp/ra${i++}.png`})}
await b.close()
