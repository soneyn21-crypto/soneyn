import {player,pace} from "./pace"
import {columns} from "./fronts"
import {state as playerState} from "./state"
import {front,encounterMode,siegeMissions,storyUnit,arrowPages} from "./fronts"
import {missions} from "./missions"
import {planAt} from "./plans"
import {deploy} from "./battlefield"
import {WEAPONS} from "./registry"
import {barricades,gates,holes,terrain} from "./engine"

import {battles,opponent,campaignEnd} from "./story"
export {campaignEnd}
import {bookWeapons} from "./registry"
// Recreate an encounter directly from its page number. No growing level list.
export function roll(n:number,channel=0){
  const seed=Math.imul(n,2654435761)+Math.imul(channel,1597334677)
  const x=Math.imul(seed^(seed>>>16),2246822519)
  return (x^(x>>>13))>>>0
}
export function armySize(n:number){
  if(n%10!==9&&!(n>campaignEnd&&n%10===5))return 0
  return n<=campaignEnd?15+Math.min(3,Math.floor(n/40))*5+Math.floor(n/150)*5:20+5*(roll(n,30)%4)
}
export function groupSize(n:number){
  // The first chapter already sweeps: a duel is no answer to what the taste fight promised.
  if(n===1||n===3)return 3
  if(siegeMissions[n])return 5+siegeMissions[n].length
  if(n===campaignEnd)return 24
  if(encounterMode(n))return 0
  if(missions.has(n))return 7
  if(planAt(n))return planAt(n)!.key==="chain"?6:8
  const scene=battles[n-1]
  if(scene?.officer){
    if(!scene.final||[5,19,37,50,53,59,60,66,70,73,77,81,85,91,97,104,119,120].includes(scene.entry.number))return 0
    return 3+Math.min(4,Math.floor(n/135))
  }
  if(columns[n])return Math.max(armySize(n),columns[n][0])
  if(scene&&"廷園祭令".includes(front(n)))return 3+n%3
  if(scene&&/기병|기마|보급대|군량|수군|호위|포위|매복|기습|추격|돌파|후군/.test(scene.title)&&!armySize(n))return 3+Math.min(6,Math.floor(n/60))
  if(armySize(n))return armySize(n)
  if(n>campaignEnd)return n%10!==0&&(n%5===2||roll(n,1)%5<2)?5+roll(n,2)%5:0
  const index=[2,4,7,9].indexOf(n%10)
  return index<0?0:Math.min(9,3+index+Math.floor(n/20))
}
export const advised=(n:number,tier:number)=>Math.round(player(tier,n).power*.92/1000)*1000
// The opening of the first run keeps its hand-set numbers and slides into the measured ones.
function measured(n:number,tier:number,hp0:number,atk0:number,weight:number,boss:boolean,i:number){
 if(playerState.mode!=="solo"||n>campaignEnd)return [hp0,atk0]
 const p=player(tier,n),t=pace[tier],w=tier?1:Math.min(1,Math.max(0,(n-20)/60))
 const hp=p.cut*t.cuts*weight*(.94+.012*i)*(boss?1.12:1),atk=p.def*.55+p.hp/t.takes*(boss?1.18:1)*(.94+.012*i)/.95
 return [Math.round(hp0+(hp-hp0)*w),Math.round(atk0+(atk-atk0)*w)]
}
export const LATE={from:120,hp:.0006,atk:.12}
// Generals can now be staggered for a decisive blow, so they last a little longer.
const footing=(n:number,tier:number)=>1+[.14,.3,.3,.3][tier]*Math.min(1,n/60)
export function page(n:number){
  const ch=Math.floor((n-1)/10),i=(n-1)%10
  const b=battles[n-1],officer=opponent(n)
  const boss=!!officer&&(b?.final??true),endless=n>campaignEnd
  const weapon=officer?WEAPONS.find(w=>w.id===officer.weapon)!:endless?bookWeapons[roll(n)%bookWeapons.length]:WEAPONS.find(w=>w.id===storyUnit(n,0).weapon)!
  const level=Math.min(n,100)+Math.min(32,Math.log2(Math.max(1,n-99))*3)
  const growth=Math.max(0,n-100)*.42+Math.max(0,n-campaignEnd)*1.5
  const rank=Math.min(ch,12),size=groupSize(n)
  const elite=!!b&&!size&&!officer&&n>10
  const name=planAt(n)?.title??(officer?(encounterMode(n)?encounterMode(n)+" · ":"")+officer.name:
   siegeMissions[n]?"성문 수비 · 공성 장비 "+siegeMissions[n].length+"대":
   b?.title??(size?(size>=15?"대군 돌파 ":"포위 돌파 ")+size:"추격대"))
  // Equipment, points and reinforcement keep growing after P.100, so late enemies must too.
  const late=Math.max(0,Math.min(n,campaignEnd)-LATE.from)
  const tier=playerState.mode==="solo"?playerState.difficulty:1
  const hp0=Math.round((officer?footing(n,tier):1)*(tier===0&&n===5?.78:1)*(elite?1.42+Math.min(.48,n/800):1)*[.82,1,1.68,2.48][tier]*(1+late*LATE.hp)*(1+Math.min(.23,n*.0016)+(boss?.16:.04))*(boss?1+.25*Math.min(1,n/650):1)*(148+growth+level*3.2+i*8+(boss?Math.min(185,40+level*2):0))*(officer?(boss?(size?2.16:2.44):b?.entry.number===5&&b.number===3?1.32:1.72):1)),atk0=Math.round([.8,1,1.38,1.84][tier]*(1.05+Math.min(.12,n*.001))*(17+late*LATE.atk+Math.sqrt(growth)*.65+level*.31+i*1.1+(boss?8:0)))
  const [hp,atk]=measured(n,tier,hp0,atk0,officer?(boss?(size?2.1:2.4):1.7):elite?1.42+Math.min(.48,n/800):1,boss,i)
  return {ch,i,boss,name,weapon,officer,elite,hp,atk,
    def:Math.round(3+level*.16+(boss?8:0)),speed:425+(playerState.mode==="solo"?pace[tier].rush:0)+rank*14+i*10+Math.min(65,n*.1),
    delay:(playerState.mode==="solo"?pace[tier].wait:1)*Math.max(.66,1.71-rank*.058-i*.046-Math.min(.13,n*.0002)-(elite?.14:0)),combo:elite||boss||i===4||i===8||endless&&roll(n,3)%3===0,
    feint:endless?roll(n,4)%2===0:ch>=1&&i%3===1,spin:endless?roll(n,5)%3===0:ch%3===2}
}

const tears=[7,14,26,38,45,59,63,77,86,94]
const pools=[4,13,25,33,48,52,66,73,89,96]
const folds=[8,17,28,36,43,56,69,75,83,98]
const previous=new Map<number,{x:number,y:number}>()
export function field(n:number,spawns:{x:number,y:number}[]){
  terrain.length=holes.length=0
  barricades.length=0
  deploy(undefined)
  const b=battles[n-1]
  if(b?.entry.number===16&&b.number>=7){
    for(const x of [94,286])barricades.push({x,y:305,half:32})
    return
  }
  if(planAt(n)||missions.has(n)||battles[n-1]?.number===1||battles[n-1]?.entry.number===5&&battles[n-1].number===3)return
  if(b&&(arrowPages.has(n)||siegeMissions[n]||encounterMode(n)))return
  const ground=front(n)
  const kind=b?0:n>100?(n%5===0?0:roll(n,6)%7):tears.includes(n)?1:pools.includes(n)?2:folds.includes(n)?3:0
  const zone=battles[n-1]?.entry.kind
  const props:Partial<Record<ReturnType<typeof front>,"fire"|"stream"|"fence"|"drum">>={火:"fire",水:"stream",河:"stream",城:"fence",橋:"fence",旗:"drum",騎:"drum",營:"drum",糧:"fence"}
  const feature=b?props[ground]:n>5&&(n%5!==0||zone==="화공")&&(!kind||kind>3||n>100&&n%2===0)
    ?zone==="화공"?"fire":zone==="강변"?"stream":zone==="성문"?"fence":zone==="기마"?"drum":(["drum","stream","fence","fire"] as const)[roll(n,8)%4]:undefined
  if(!feature&&(!kind||kind>3))return
  const last=previous.get(n)
  const spots=[]
  for(const x of [80,98,114,266,282,300]){
    for(let y=82;y<=498;y+=26){
      if(Math.abs(y-(x<190?gates.left:gates.right))<gates.half+26)continue
      if(last&&Math.hypot(last.x-x,last.y-y)<95)continue
      if(spawns.some(f=>Math.hypot(f.x-x,f.y-y)<68))continue
      spots.push({x,y})
    }
  }
  if(!spots.length)return
  const pos=spots[Math.floor(Math.random()*spots.length)]
  if(previous.size>=128)previous.delete(previous.keys().next().value!)
  previous.set(n,pos)
  if(feature)deploy(feature,pos.x,pos.y)
  else if(kind===1)holes.push({...pos,r:16})
  else terrain.push({...pos,kind:kind===2?"ink":"fold",sign:Math.random()<.5?-1:1})
}
