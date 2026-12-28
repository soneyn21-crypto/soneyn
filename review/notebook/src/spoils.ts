import {dear} from "./cost"
import {extraLooks,masks} from "./registry"
import {battles} from "./story"
import {state as s} from "./state"

// The armour and weapon use the same permanent mastery record. Buying one never consumes the other's progress.
const owners:Record<string,string>={
 skyji:"여포",moon:"관우",serpent:"장비",silver:"강유",qing:"하후은",yitian:"조조",pairjian:"유비",
 fan:"제갈량",whips:"황개",ironji:"전위",breaker:"서황",trident:"기령",gourd:"왕쌍",cleaver:"안량",
 tiger:"손책",glaive:"화웅",cross:"장합",rings:"곽사",halberd:"고순",tassel:"왕윤",baton:"태사자",crescent:"위연",maul:"맹획",twins:"손상향",hammer:"동탁"
}
const suits:Record<string,string>={lu:"여포",guan:"관우",fei:"장비",huang:"황충",cao:"조조",ma:"마초",liu:"유비",sun:"손책",holy:"원상",yun:"조운",gate:"조인",lord:"위연",tidecoat:"주유",flamecoat:"여몽"}
const headOwners:Record<string,string>={"helm-4":"여포","helm-5":"관우","helm-6":"장비","helm-8":"마초","helm-9":"하후돈","helm-10":"제갈량","helm-11":"조조","helm-12":"주유","helm-13":"황충","helm-14":"전위","helm-15":"허저","helm-16":"유비","helm-17":"손책","helm-18":"장료","helm-19":"손상향"}
const masters=new Set(["여포","관우","장비","조조","하후은"])
const debut=new Map<string,number>()
battles.forEach((b,i)=>{if(b.entry.number===16&&b.final)debut.set("전위",i+1);if(b.officer&&!debut.has(b.officer.name))debut.set(b.officer.name,i+1)})
export const mastery=(name:string)=>s.seals[name]||0
export function gate(tab:string,id:string,price:number){
 const skinName=tab==="skins"?(id==="whiteDragon"?"조운":id.startsWith("guise")?masks[Number(id.slice(5))]:extraLooks.find(row=>row[0]===id)?.[1]):undefined
 const name=skinName??(tab==="weapons"?owners[id]:tab==="armor"?suits[id]:tab==="parts"?headOwners[id]:undefined)
 if(!name)return
 const stage=name==="조운"?battles.findIndex(b=>b.entry.number===41&&b.number===5)+1:debut.get(name)
 if(!stage)throw Error("장수 해금 조건 누락 "+name)
 const elite=tab!=="skins"&&masters.has(name)
 const need=elite?(tab==="weapons"?12:6):0
 const cost=elite?dear(tab==="weapons"?"weapon":"armor",tab==="weapons"?1980:820):price
 const progress=mastery(name)
 return {stage,name,need,cost,progress,locked:Math.max(s.unlocked,...s.routes)<=stage||progress<need}
}
export function collect(stage:number,fresh:boolean){
 const b=battles[stage-1]
 const name=b?.entry.number===16&&b.final?"전위":b?.officer?.name
 if(!name)return ""
 const first=debut.get(name)===stage
 if(!masters.has(name))return fresh&&first&&[...Object.values(owners),...Object.values(suits)].includes(name)?name+" 장비 해금":""
 const earned=mastery(name)<12?(Math.random()<.18?2:1):0
 s.seals[name]=Math.min(12,mastery(name)+earned)
 return name+" 인장 "+(earned?"+"+earned+" · ":"")+s.seals[name]+"/12"
}
export const raidAt=(n:number)=>masters.has(battles[n-1]?.officer?.name??"")

