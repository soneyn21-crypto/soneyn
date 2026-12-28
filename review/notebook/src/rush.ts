import {progress} from "./progression"
import {coinEach,hunting,huntHP,huntSting,huntBoss,drop,reward,watchWave,huntField} from "./hunt"
import {brutes,heroes,heroInk,makeBrute,bruteMove,bruteStep,restBrutes,crew,storyCrew,setSky,setBite,clearBrutes,dropLoot,gather,explode} from "./brutes"
import {tickQi,restQi} from "./swordqi"
import {loan} from "./loan"
import {soulMight,soulWard,foeGrowth} from "./soul"
import {goalAt,goalOn,goalTitle,moreMen,tickGoal} from "./goals"
import {lastWar,march,orders,resetMarch} from "./lastwar"
import {bulk,nightTier,crushedAt,cleaveNear,caught,night,tough,nightRole,nightStep,nightMove,kingStep,chief as kingName,giants,freshHell,nightCaptain,nightMobs,meetOdd,oddName} from "./night"
import {columns,front} from "./fronts"
import {plate} from "./fieldArt"
import {findOfficer} from "./officers"
import {siege,fieldBows,fireBow} from "./siege"
import {units,storyUnit,siegeMissions,encounterMode} from "./fronts"
import {pressCharge,breakFocus} from "./focus"
import {meetLeader,fieldDeed,fieldVictory,shaken} from "./reputation"
import {checkStep,planLunge,commitLunge,misread,safeRush} from "./footwork"
import {spinning} from "./spin"
import {stamp} from "./regalia"
import {rescue as escortTask,advanceMission,target,task,missions} from "./missions"
import {amount} from "./growth"
import {planAt,preparePlan,warPlan,plan,tickPlan,linkedHit} from "./plans"
import {tickBurst,signature} from "./signature"
import {tickPosture,readGeneral} from "./posture"
import {clearWarFX,slash,defeat,isSlash,prepareFallen} from "./warfx"
import {count,rescue,resetOrders} from "./orders"
import {command,resetTactics,manuals} from "./tactics"
import {officers} from "./officers"
import {warmMount,foldedReady} from "./folded"
import {WEAPONS} from "./registry"
import {parried,caughtHit,raised,shoving,tickGuard} from "./guard"
import {gates,jab,markBlade,resolveContact,stagger} from "./engine"
import {deploy,site,guides} from "./battlefield"
import {terrain,holes} from "./engine"
import {red,blue,ink,paper,hatch,penStroke} from "./ink"
import {battles} from "./story"
import {campaignEnd,page,roll} from "./pages"
import {player,pace} from "./pace"
import {state as s} from "./state"
import {strike,family,bladeContact,followThrough,powerFactor,createFighter,checkRingOut,updateFighter} from "./engine"
import {getStats} from "./shop"
import {effects} from "./physics"
import {AudioFX} from "./audio"
import type {Fighter} from "./types"

type Drop={x:number,y:number,life:number,full?:boolean}
const ranks=[
 "장보 장량 관해 배원소 공도 유벽 한호 조성 송헌 위속 이숙 차주 유대 공수 조범 한덕 장간 하후은",
 "",
 "조인 장합 서황 고순 우금 방덕 안량 문추 하후돈 위연 장료 황개 태사자 감녕 손책 맹획 올돌골 문앙 강유 여몽 육손 서서 방통 등애 종회 손권 유비 화웅",
 "여포 관우 장비 전위 허저 마초 황충 조조 제갈량 사마의 주유"
].map(names=>new Set(names.split(" ")))
const bands=ranks.map((_,i)=>officers.filter(o=>{
 const rank=ranks.findIndex(set=>set.has(o.name))
 return (rank<0?1:rank)===i
}))
const used=new Set<string>(),recent:string[]=[]
const style=(name:string)=>manuals.get(name)!.pattern
export function drawLeader(wave:number){
 if(wave===1){recent.length=0;used.clear()}
 if(wave%5)return
 const tier=wave<20?0:wave<40?1:wave<60?2:wave%20===0?3:Math.random()<.64?2:1
 const group=bands[tier]
 let available=group.filter(o=>!used.has(o.name))
 if(!available.length){for(const o of group)used.delete(o.name);available=group}
 // An unused commander takes priority when a tier is nearly exhausted.
 for(const prev of recent){
   const next=available.filter(o=>style(o.name)!==prev)
   if(next.length)available=next
 }
 const o=available[sampleIndex(available.length)]
 used.add(o.name);recent.unshift(style(o.name));recent.length=Math.min(3,recent.length)
 return o
}
export const war={field:"",gold:0,xp:0,level:0,tickets:0,broken:0,pouch:null as Drop|null,healIn:16,fieldIn:12,last:-1,notice:"",noticeTime:0}
const obstacles=["drum","stream","fence","fire","fold","ink","pit"] as const
function clearSpot(avoid:{x:number,y:number}[],distance:number){
 const valid=[]
 for(let x=76;x<=306;x+=38)for(let y=92;y<=480;y+=38){
   if(avoid.every(f=>Math.hypot(x-f.x,y-f.y)>distance))valid.push({x,y})
 }
 return valid[Math.floor(Math.random()*valid.length)]
}
function changeField(){
 const avoid=[s.player!,...rush.foes,...(war.pouch?[war.pouch]:[])]
 const pos=clearSpot(avoid,80)??clearSpot(avoid,64)
 if(!pos){war.fieldIn=1;return}
 const idx=war.last<0?Math.floor(Math.random()*obstacles.length):(war.last+1+Math.floor(Math.random()*(obstacles.length-1)))%obstacles.length
 const kind=obstacles[idx]
 war.last=idx
 holes.length=terrain.length=0
 deploy(undefined)
 if(kind==="pit")holes.push({...pos,r:16})
 else if(kind==="fold"||kind==="ink")terrain.push({...pos,kind,sign:Math.random()<.5?1:-1})
 else deploy(kind,pos.x,pos.y)
 war.notice=guides[kind][0]
 war.noticeTime=1.6
 war.fieldIn=12+Math.random()*5-Math.min(5,rush.wave*.2)
}
export function touchesPouch(p:Fighter,drop:Drop){
 const x=p.beforeX??p.x,y=p.beforeY??p.y,dx=p.x-x,dy=p.y-y
 const t=Math.min(1,Math.max(0,((drop.x-x)*dx+(drop.y-y)*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(x+t*dx-drop.x,y+t*dy-drop.y)<=p.r+34
}
function supplies(dt:number){
 war.healIn-=dt
 war.fieldIn-=dt
 war.noticeTime-=dt
 if(!plan.spec&&war.fieldIn<=0&&rush.delay<=0)changeField()
 const p=s.player!
 if(war.healIn<=0&&!war.pouch){
   const t=site??holes[0]??terrain[0]
   const avoid=[p,...(t?[t]:[])]
   const pos=clearSpot([...avoid,...rush.foes],78)??clearSpot(avoid,90)
   if(pos){
     war.pouch={...pos,life:11}
     war.healIn=21+Math.random()*6
     war.notice="약낭 출현 · 지나가면 회복"
     war.noticeTime=2
   }
 }
 const drop=war.pouch
 if(!drop)return
 drop.life-=dt
 const near=p.hp>0&&touchesPouch(p,drop)
 if(near&&p.hp>=p.maxHp&&!drop.full){war.notice="체력 가득 · 약낭은 그대로 남아요";war.noticeTime=1.2}
 drop.full=near&&p.hp>=p.maxHp
 if(near&&p.hp<p.maxHp){
   const amount=Math.min(p.maxHp-p.hp,Math.ceil(p.maxHp*(.28+.07*count("supply"))))
   p.hp+=amount;war.pouch=null;war.noticeTime=0;AudioFX.pickup()
   s.texts.push({x:p.x,y:p.y-34,text:"회복 +"+(amount*100).toLocaleString("ko-KR"),color:blue,life:.75})
 }else if(drop.life<=0)war.pouch=null
}
export function paintWar(c:CanvasRenderingContext2D){
 if(s.mode!=="rush"){if(s.mode==="solo"&&s.crowd&&war.noticeTime>0){c.save();c.strokeStyle=paper;c.lineWidth=4;c.fillStyle=blue;c.font="bold 18px Gaegu";c.textAlign="center";c.strokeText(war.notice,190,549);c.fillText(war.notice,190,549);c.restore()}return}
 c.save()
 if(war.noticeTime>0){
   c.strokeStyle=paper;c.lineWidth=4;c.fillStyle=blue;c.font="bold 18px Gaegu";c.textAlign="center"
   c.strokeText(war.notice,190,549);c.fillText(war.notice,190,549)
 }
 // How far the next level is, along the foot of the page.
 if(hunting()){const g=progress(s.xp),u=g.current/g.cost;c.fillStyle=paper;c.fillRect(24,566,332,7);c.fillStyle=s.time<feats.until?red:blue;c.fillRect(24,566,332*u,7);c.strokeStyle=ink;c.lineWidth=1;c.strokeRect(24,566,332,7);for(let i=1;i<10;i++){c.beginPath();c.moveTo(24+33.2*i,566);c.lineTo(24+33.2*i,573);c.stroke()}}
 const drop=war.pouch
 if(drop){
   c.translate(drop.x,drop.y)
   c.strokeStyle=red;c.lineWidth=1.6;c.beginPath();c.arc(0,0,23,-1.57,-1.57+drop.life/11*6.28);c.stroke()
   c.translate(0,Math.sin(s.time*5)*1.8)
   if(!plate(c,"bag",39,41,0,0,true)){
   const bag=new Path2D("M-6 -10L-10 -17L-3 -16L1 -20L9 -17L5 -10Q27 15 0 17Q-25 14 -6 -10Z")
   c.fillStyle=paper;c.fill(bag);c.strokeStyle=ink;c.stroke(bag)
   hatch(c,new Path2D("M-7 -8Q-19 19 9 13Q-23 28 -7 -8Z"),1.3,-.6,blue,25)
   penStroke(c,[[-8,-10],[8,-10],[14,-5]],2,red,4)
   }else{c.fillStyle=paper;c.beginPath();c.arc(0,3,9,0,7);c.fill()}
   c.fillStyle=red;c.fillRect(-2,-4,4,14);c.fillRect(-7,1,14,4)
 }
 c.restore()
}
// Soldiers keep hurting later on, measured against the health and armour a player should have by then.
function soldierSting(def:number,hp:number){
 const g=hunting();if(g&&!night.on)return huntSting(g,def)
 if(s.mode!=="solo")return 1
 const old=[.72,1,1.32,1.66][s.difficulty];if(s.stage>campaignEnd)return old
 const p=player(s.difficulty,s.stage),w=s.difficulty?1:Math.min(1,Math.max(0,(s.stage-20)/60))
 const now=p.hp*pace[s.difficulty].sting*(1-.3*Math.min(1,s.stage/450))/9*Math.max(.55,Math.min(1.7,1+(p.def-def)/Math.max(120,p.def)))
 return old+(now-old)*w
}
const nightHit=()=>{const st=getStats();return strike({...st.weapon,atk:st.atk/soulMight()},0,.8,false,false)*foeGrowth(night.page,nightTier())}
function troopHP(){
 const g=hunting();if(g&&!night.on)return huntHP(g)
 if(night.on)return Math.ceil(nightHit()*tough()*(night.west?2.9:1.25)*(1+night.page*.0008))
 const n=s.stage
 if(s.mode==="solo"){
  const old=[.7,1,1.5,2.05][s.difficulty]*(54+Math.floor(Math.min(120,n)*1.46+Math.max(0,n-120)*.18+Math.max(0,n-campaignEnd)*.35)),w=s.difficulty?1:Math.min(1,Math.max(0,(n-20)/60))
  return Math.ceil(n>campaignEnd?old:old+(player(s.difficulty,n).sweep*pace[s.difficulty].soldier-old)*w)
 }
 return 24+4*rush.wave+Math.floor(Math.max(0,rush.wave-6)*2.15)
}
const sample=(ids:number[])=>ids[Math.floor(Math.random()*ids.length)]
let lastForm=-1,roles:number[]=[]
function warRoles(size:number){
 const w=rush.wave
 const common=[0,4,6],line=w<4?[1,2]:[1,2,7,10],heavy=w<4?[3,11]:[3,5,8,11]
 const elite=Math.floor(size*(w===1?0:w<3?.15:w<6?.23:.3))
 const support=Math.floor(size*(w===1?.2:.34))
 const ids=Array.from({length:size},(_,i)=>sample(i<elite?heavy:i<elite+support?line:common))
 if(w>=4&&size>=7&&Math.random()<.62)ids[elite]=9
 for(let i=size-1;i>0;i--){
   const j=sampleIndex(i+1)
   ;[ids[i],ids[j]]=[ids[j],ids[i]]
 }
 return ids
}
const sampleIndex=(n:number)=>Math.floor(Math.random()*n)
const lines=[
  {name:"봉시진",order:[5,2,2,1,1,9,10,10,8,4,5,6,7,0,3]},
  {name:"학익진",order:[1,6,6,4,4,9,8,8,5,5,3,0,2,2,7]},
  {name:"어린진",order:[1,7,1,10,10,9,8,2,2,3,5,5,0,6,4]},
  {name:"장사진",order:[5,2,4,10,6,9,0,3,8,5,2,7,4,1,6]},
  {name:"방원진",order:[9,1,1,7,7,10,10,2,2,3,8,8,5,5,4]}
]
function position(i:number,form:number,n:number){
 const row=Math.floor(i/5),k=i%5,arm=k===0?0:(k%2?1:-1)*Math.ceil(k/2)
 const x=190+arm*62
 if(form===0)return [x,325-row*83-Math.abs(arm)*38]
 if(form===1)return [x,212-row*65+Math.abs(arm)*58]
 if(form===2)return [x+(row===1?23:0),320-row*90-Math.abs(arm)*14]
 if(form===3)return [62+(row===1?4-k:k)*64,115+row*94+(row===1?4-k:k)*12]
 if(!i)return [190,216]
 const theta=(i-1)*Math.PI*2/(n-1)
 return [190+126*Math.sin(theta),216+126*Math.cos(theta)]
}
export const drillText=["돌진 속도 +15%","양익 포위 시 피해 +20%","정면 피해 −25%","공격 준비 +20%","포위 시 이동 저항"]
export function drill(foes:Fighter[],p:Fighter,form:number){
 const troops=foes.filter(f=>f.hp>0&&!f.officer&&!f.mob&&!f.brute&&f.hitFlash<=0)
 const allies=new Set<Fighter>()
 if(form<0||troops.length<3)return allies
 const range=form===4?164:126
 for(const f of troops){
   const near=troops.filter(t=>t!==f&&Math.hypot(t.x-f.x,t.y-f.y)<=range)
   if(near.length>=2){allies.add(f);near.forEach(t=>allies.add(t))}
 }
 if(form===1||form===4){
   const angles=[...allies].filter(t=>Math.hypot(t.x-p.x,t.y-p.y)<185).map(t=>Math.atan2(t.y-p.y,t.x-p.x)).sort((a,b)=>a-b)
   if(angles.length<3||angles.some((a,i)=>(angles[i+1]??angles[0]+Math.PI*2)-a>Math.PI))allies.clear()
 }
 return allies
}
export function regroup(dt:number,p:Fighter){
 const was=rush.linked.size
 rush.reform=Math.max(0,rush.reform-dt)
 rush.linked=rush.reform>0?new Set<Fighter>():drill(rush.foes,p,rush.form)
 if(was&&!rush.linked.size&&rush.foes.filter(f=>f.hp>0).length>=3)rush.reform=.5+amount("wit")/30
 return rush.linked
}
// The crowd between the soldiers. It adds bodies to cut down, not pressure:
// one blow each, few and weak attacks, and no say in formations or rewards.
const mobUnits=[units[0],units[4],units[6]]
function mobPool(){
 if(hunting())return Math.min(190,44+11*rush.wave)
 if(s.mode==="rush")return Math.min(130,20+8*rush.wave)
 const n=s.stage
 if(n<6)return [14,12,16,18,16][n-1]
 if(n<3||siegeMissions[n]||missions.has(n)||planAt(n)||encounterMode(n))return 0
 return Math.min(48,(n<11?7:12)+Math.round(s.crowd*(n<11?.6:1.7)))
}
const mobCap=()=>night.on?nightMobs():loan.on?18:s.mode==="rush"?Math.min(hunting()?26:20,(hunting()?15:9)+rush.wave):s.stage<6?9:s.stage<11?5:Math.min(13,9+Math.floor(s.stage/130))
let empty=0
function muster(dt:number,p:Fighter){
 // The chained ships hold the crowd back, but only while someone is still standing: otherwise the wave could never end.
 if(!(rush.mobs>0)||plan.spec&&plan.spec.key==='chain'&&rush.foes.length)return
 rush.mobIn-=dt
 const here=rush.foes.filter(f=>f.mob).length
 if(rush.mobIn>0||here>mobCap()-3)return
 const n=Math.min(rush.mobs,mobCap()-here,(hunting()?6:4)+Math.floor(Math.random()*3))
 const y=p.y<290?1:0,side=Math.floor(Math.random()*3)
 for(let i=0;i<n;i++){
  const row=i%2,k=Math.floor(i/2)
  const x=side===2?120+k*62+row*24:side?344-row*26:36+row*26
  const Y=side===2?(y?532-row*30:48+row*30):(y?500-k*40-row*14:80+k*40+row*14)
  const f:Fighter=createFighter(false,x,Y,night.on&&night.west?Math.ceil(nightHit()*tough()*1.3):1)
  f.mob=true;f.unit=mobUnits[Math.floor(Math.random()*3)];f.r=11
  f.aiCd=2.2+Math.random()*3
  const d=Math.hypot(p.x-x,p.y-Y)||1
  f.aimX=(p.x-x)/d;f.aimY=(p.y-Y)/d;f.facing=f.aimX<0?-1:1
  rush.foes.push(f)
 }
 rush.mobs-=n;rush.mobIn=here<4?.5:hunting()?1:1.5
}
export const rush={mobs:0,mobIn:0,felled:0,reform:0,form:-1,linked:new Set<Fighter>(),formation:"",clock:0,reserves:0,foes:[] as Fighter[],wave:1,count:0,chain:0,best:0,grace:0,delay:0}
watchWave(()=>rush.wave,()=>war.field)
function promote(f:Fighter,i:number){
 const stage=s.mode==="solo"?s.stage:rush.wave*30
 if(night.on||!f.unit||stage<120||s.crowd<15||i%10!==(stage>=350?7:9))return
 const horse=f.unit.name==="기마병"
 f.veteran=horse?"철기병":stage<180?"둔장":stage<340?"군후":stage<480?"군사마":"교위"
 f.r=horse?17:15
 f.hp=f.maxHp=Math.round(f.maxHp*(2.1+Math.min(1.65,stage/400)))
 f.unit={...f.unit,armor:3,delay:f.unit.delay*.79,speed:f.unit.speed*(horse?1.18:1.08)}
}
function escortVeteran(foes:Fighter[]){
 const n=s.stage
 if(n<=10||n>campaignEnd||foes.length>9||foes.some(f=>f.officer)||missions.has(n)||encounterMode(n))return
 const pool=foes.filter(f=>f.unit&&!["선봉기수","궁병"].includes(f.unit.name))
 const f=pool[roll(n,31)%pool.length]
 if(!f)return
 const horse=f.unit!.name==="기마병"
 f.veteran=horse?"철기병":n<120?"둔장":n<310?"군후":n<490?"군사마":"교위";f.r=horse?17:15;f.rally=true
 f.hp=f.maxHp=Math.ceil(f.hp*(foes.length<=5?2.5:1.7))
 f.unit={...f.unit!,delay:f.unit!.delay*.78,speed:f.unit!.speed*1.09}
}
// A general who comes back for the tenth wave and after rides something finer than his own horse. In the story each keeps the mount he is known by.
const stable=[18,15,19,25,24,14]
function chief(name:string,wave:number){
 const o=findOfficer(name),ride=stable[(wave/5)%stable.length];warmMount(stable[(wave/5+1)%stable.length])
 return wave<10||!foldedReady(ride)?o:{...o,mount:ride} as unknown as typeof o
}
function spawn(){
  const p=s.player!
  const layout=[[190,354],[184,303],[199,254],[88,155],[295,155],[70,427],[310,427],[130,94],[255,94]]
  const solo=s.mode==="solo"
  const encounter=solo?battles[s.stage-1]:undefined
  const leader=night.on?night.king?{...findOfficer("우금")!,name:kingName(),mount:0} as never as ReturnType<typeof findOfficer>:undefined:solo?lastWar()?undefined:([477,482,487].includes(s.stage)?findOfficer("맹획"):page(s.stage).officer):hunting()?rush.wave%5===0?chief(hunting()!.boss,rush.wave):undefined:drawLeader(rush.wave)
  if(!solo){s.crowd=night.on?night.count:(hunting()?Math.min(18,8+rush.wave):3+2*rush.wave)+(leader?1:0);rush.reserves=Math.max(0,s.crowd-15)}
  const size=Math.min(solo?columns[s.stage]?.[1]??15:15,s.crowd)
  rush.reserves=s.crowd-size
  rush.mobs=mobPool();rush.mobIn=.5
  const form=solo?(s.stage===2?-1:roll(s.stage,23)%5):sample([0,1,2,3,4].filter(i=>i!==lastForm))
  if(!solo){roles=night.on?Array.from({length:size},(_,i)=>nightRole(rush.wave,i)):warRoles(size);lastForm=form}
  const mirror=!solo&&Math.random()<.5
  rush.clock=0
  rush.reform=0;rush.form=form;rush.linked.clear()
  rush.formation=form<0?"종대":lines[form].name
  if(form>=0)for(let i=0;i<size;i++){
    layout[i]=position(i,form,size)
    if(!solo){layout[i][0]=(mirror?380-layout[i][0]:layout[i][0])+sampleIndex(13)-6;layout[i][1]+=sampleIndex(19)-9}
    if(solo&&s.stage>campaignEnd){
      if(roll(s.stage,12)%2)layout[i][0]=380-layout[i][0]
      layout[i][1]+=roll(s.stage,40+i)%17-8
    }
  }
  if(!solo||solo&&s.stage>2){
    const taken:{x:number,y:number}[]=[p,...(war.pouch?[war.pouch]:[])]
    for(let i=0;i<size;i++){
      let [x,y]=layout[i]
      if(Math.hypot(p.x-x,p.y-y)<92||taken.some(t=>Math.hypot(t.x-x,t.y-y)<39)){
        const pos=clearSpot(taken.concat(layout.slice(i+1,size).map(([x,y])=>({x,y}))),64)??clearSpot(taken,53)
        if(pos){x=pos.x;y=pos.y;layout[i]=[x,y]}
      }
      taken.push({x,y})
    }
  }
  rush.foes=layout.slice(0,size).map(([x,y],i)=>{

    const hp=troopHP()
    const f:Fighter=createFighter(false,x,y,hp)
    f.unit=encounter?storyUnit(s.stage,i):units[solo?lines[form].order[i]:roles[i]]
    const dist=Math.hypot(p.x-x,p.y-y)||1
    f.aimX=(p.x-x)/dist;f.aimY=(p.y-y)/dist
    f.facing=p.x<x?-1:1
    f.r=12
    if(night.on&&f.unit?.name==="철퇴병"){f.hp=f.maxHp=Math.round(f.maxHp*2.1);f.r=15}
    if(night.on&&night.big&&i===0){f.hp=f.maxHp=Math.round(f.maxHp*3.4);f.r=18;f.rally=true;giants.add(f)}
    if(night.on&&!(night.big&&i===0)&&i<night.ranks+(night.big?1:0)){f.unit={...units[0],name:nightCaptain(i)};f.hp=f.maxHp=Math.round(f.maxHp*(5+night.hell*.3)*(night.west?.75:1)*bulk(f.unit!.name)[1]);f.r=bulk(f.unit!.name)[0];f.rally=true}
    promote(f,i)
    f.aiCd=s.crowd>=15?.85+(i%5)*.16+Math.floor(i/5)*.82:1.1+i*.29
    if(form>=0)f.aiCd=1.25+(form===1?Math.floor((5-i%5)/2)*.48:form===3?i*.23:Math.floor(i/3)*.6)+(i%2)*.13
    // Compress long queues into waves of pressure. Heavy infantry takes point.
    const vanguard=f.unit?.shield!=="bare"||f.unit?.name==="도끼병"
    f.aiCd=Math.min(f.aiCd,(vanguard?.89:1.09)+(i%3)*.23+Math.floor(i/3)*.13)
    return f
  })
  if(leader){
    const chief=rush.foes.sort((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)-Math.hypot(a.x-p.x,a.y-p.y))
    const f=chief[0]
    delete f.veteran
    f.officer=leader
    f.unit={...units[0],name:leader.name,weapon:leader.weapon,armor:3}
    f.hp=f.maxHp=solo?page(s.stage).hp*([477,482,487].includes(s.stage)?1.65:1):night.on?Math.ceil(nightHit()*tough()*(14+night.hell)*(night.west?2.5:1)*(night.step===4&&night.tale.king?.6:1)):hunting()?huntBoss(hunting()!).hp:325+rush.wave*30
    f.r=night.on?27:22;f.rally=true;f.aiCd=1.24
    resetTactics()
    s.texts.push({x:190,y:103,text:night.on?kingName():leader.name+" 출진!",color:red,life:.78})
  }
  if(solo&&!siegeMissions[s.stage]&&!planAt(s.stage))escortVeteran(rush.foes)
  if(lastWar()){
   resetMarch();const at=p.y>290?196:450,f=createFighter(false,190,at,troopHP()) as Fighter;f.unit=units[0];makeBrute(f,"marshal");f.hp=f.maxHp=Math.ceil(page(s.stage).hp*3);rush.foes.push(f)
   war.notice=orders[0];war.noticeTime=3;setSky(0,"");rush.form=-1;rush.formation="";rush.linked.clear()
   // One thing at a time: no puddles, no pits and no drill on this field.
   holes.length=terrain.length=0
   // Two armies stand shoulder to shoulder round the field: nobody is lost over the edge in the last battle.
   gates.half=0
  }
  prepareFallen(rush.foes)
  coming=[];if(solo&&s.stage<=campaignEnd&&!loan.on&&!lastWar()){if(!quietPage()){coming=missions.has(s.stage)?[]:storyCrew(s.stage,front(s.stage),!!leader);if(coming.length&&heroPage(s.stage,!!leader)){const h=heroInk.call();if(h)coming=leader?[h]:[h,coming[0]]}comeIn=1.4}setSky(quietPage()?0:s.stage,front(s.stage))}
  if(solo?fieldBows.has(s.stage):!night.on&&rush.wave>=3&&rush.wave%3!==1){
    const count=solo?(s.stage===342?3:2):Math.min(4,1+Math.floor(rush.wave/6))
    const rear=rush.foes.filter(f=>!f.officer&&!f.veteran&&f.unit?.name!=="선봉기수").sort((a,b)=>b.y-a.y)
    rear.slice(-count).forEach((f,i)=>{
      f.unit={...f.unit!,name:"궁병",weapon:"han",shield:"bare",delay:2.25}
      f.aiCd=.95+.21*i
    })
  }
  s.enemy=rush.foes[0]
  if(solo&&!loan.on&&goalAt(s.stage)){war.notice="목표 · "+goalTitle();war.noticeTime=3.2}
  if(night.on){holes.length=terrain.length=0;deploy(undefined);rush.form=-1;rush.formation="";rush.mobs=night.mobs;freshHell()
   if(night.trial){const f=rush.foes.find(f=>giants.has(f))??rush.foes.at(-1)!;f.unit={...units[0],name:oddName()};giants.delete(f);f.hp=f.maxHp=Math.round(troopHP()*(night.big?7:4.5));meetOdd(f)}
   war.notice="";war.noticeTime=0}
  else if(!solo){
    preparePlan(warPlan(rush.wave),rush.foes)
    if(plan.spec){
      holes.length=terrain.length=0;deploy(undefined)
      war.last=-1;war.noticeTime=0;war.fieldIn=15
    }else if(rush.wave>1)changeField()
    enlist()
    if(leader){meetLeader(leader.name);war.notice=leader.name+" · "+manuals.get(leader.name)!.tip;war.noticeTime=2.7}
  }
}
// In the story they come one by one: the first with the line, the next when the line has thinned.
let coming:string[]=[],comeIn=0
const quietPage=()=>!!siegeMissions[s.stage]||!!planAt(s.stage)
// Page by page: two ordinary pages in five, and beside every other general.
export const heroPage=(n:number,chief:boolean)=>chief?n>=60&&n%4===0:n>=25&&(n%5===3||n%4===2)
const arrival=(id:string)=>heroes[id]?heroes[id].name+", "+heroes[id].arm+(heroes[id].arm.endsWith("검")?"을":"를")+" 들고 나타났다!":brutes[id].name+" 등장!"
function storyHeavies(dt:number,p:Fighter){
 if(lastWar())return lastMarch(dt,p)
 war.noticeTime-=dt
 for(const f of rush.foes)if(f.brute&&f.hp<=0){const n=Math.max(2,Math.round((2+s.stage*.05)*brutes[f.brute].pay/8));s.coins+=n;s.texts.push({x:p.x,y:p.y-44,text:"금화 +"+n.toLocaleString("ko-KR"),color:blue,life:.9})}
 if(!coming.length)return
 const men=rush.foes.filter(f=>f.hp>0&&!f.mob).length;comeIn-=dt
 if(comeIn>0&&men>2)return
 const id=coming.shift()!,up=p.y>290,f=createFighter(false,p.x<190?250:130,up?92:488,troopHP()) as Fighter
 f.unit=units[0];f.facing=p.x<f.x?-1:1;makeBrute(f,id);f.hp=f.maxHp=Math.ceil(f.maxHp*(s.stage<60?.4:.55));rush.foes.push(f)
 war.notice=arrival(id);war.noticeTime=2.2;comeIn=9
}
// The last page: the field keeps filling until Du Yu himself is beaten, first on his chariot and then on foot.
function lastMarch(dt:number,p:Fighter){
 war.noticeTime-=dt
 const car=rush.foes.find(f=>f.brute==="marshal"),say=(i:number)=>{war.notice=orders[i];war.noticeTime=2.8;s.shake=Math.max(s.shake,8);AudioFX.crush(1)}
 if(car&&!march.onFoot){
  const phase=car.hp>car.maxHp*2/3?0:car.hp>car.maxHp/3?1:2
  if(car.hp<=0){
   march.onFoot=true;say(3);const o=page(s.stage).officer!,f=createFighter(false,Math.max(70,Math.min(310,car.x)),Math.max(90,Math.min(490,car.y)),troopHP()) as Fighter
   f.officer=o;f.unit={...units[0],name:o.name,weapon:o.weapon,armor:3};f.hp=f.maxHp=Math.ceil(page(s.stage).hp*1.45);f.r=24;f.rally=true;f.aiCd=1.6;f.facing=p.x<f.x?-1:1;rush.foes.unshift(f);resetTactics()
   // The army steps back into a ring: this one is between the two of them.
   rush.reserves=0;rush.mobs=8;for(const m of rush.foes)if(m!==f&&m!==car&&!m.mob&&!m.brute){m.hp=Math.min(m.hp,Math.ceil(m.maxHp*.4));m.aiCd=Math.max(m.aiCd,2)}
  }else if(phase>march.phase){march.phase=phase;say(phase);rush.reserves+=8;s.crowd+=8;rush.mobs+=14
   const q=createFighter(false,p.x<190?300:80,p.y>290?100:480,troopHP()) as Fighter;q.unit=units[0];makeBrute(q,phase===1?"ram":"chariot");q.hp=q.maxHp=Math.ceil(q.maxHp*.5);rush.foes.push(q)}
 }
 if(!march.onFoot)rush.mobs=Math.max(rush.mobs,6)
 else if(!rush.foes.some(f=>f.officer&&f.hp>0)){rush.reserves=rush.mobs=0;for(const f of rush.foes)if(f.hp>0){f.hp=0;if(!f.mob)rush.count++}}
}
// The heavy things and the picked men join after the line is formed.
function enlist(){
 const p=s.player!,g=hunting()
 if(!plan.spec)for(const [i,id] of crew(g?.land??["tent","city","snow","forest","blaze"][rush.wave%5],rush.wave,g?.lv??0).entries()){
  const far=p.y>290?96:476,f=createFighter(false,[190,92,288,190][i%4],far+(i>2?(p.y>290?84:-84):0),troopHP()) as Fighter;f.unit=units[0];rush.foes.push(makeBrute(f,id));if(!i){war.notice=brutes[id].name+" 등장!";war.noticeTime=2.2}
 }
 // Every other wave a master of the road takes the field in his own finery.
 const h=!night.on&&!plan.spec&&rush.wave%2===0?heroInk.call():undefined
 if(h){const f=createFighter(false,p.x<190?270:110,p.y>290?120:452,troopHP()) as Fighter;f.unit=units[0];rush.foes.push(makeBrute(f,h));war.notice=arrival(h);war.noticeTime=2.6}
 if(!g||rush.wave<2)return
 const gifts=["질풍","철벽","폭렬","불사"] as const,men=rush.foes.filter(f=>!f.officer&&!f.brute&&!f.mob&&f.unit?.name!=="선봉기수")
 for(let i=0;i<Math.min(3,1+Math.floor(rush.wave/4));i++){const f=men.splice(sampleIndex(men.length),1)[0];if(!f)break;f.trait=gifts[sampleIndex(4)];f.hp=f.maxHp=Math.ceil(f.maxHp*(f.trait==="철벽"?5:3));f.r=16;f.rally=true;if(f.trait==="질풍")f.unit={...f.unit!,speed:f.unit!.speed*1.3,delay:f.unit!.delay*.62}}
}
// Heads taken in one battle: every mark lifts him for a while and pays in coin.
const marks=[50,100,200,300,500,800,1200,2000];export const feats={next:0,until:0}
const markNames=["오십 인 참","백인참","이백 인 참","삼백 인 참","오백 인 참","팔백 인 참","천인참","만부부당"]
function honours(p:Fighter){
 const g=hunting();if(!g)return
 for(const f of rush.foes)if(f.hp<=0&&!f.mob){
  if(f.trait==="폭렬")explode(f.x,f.y)
  if(f.brute){const q=brutes[f.brute],more=reward(g,q.pay);s.xp+=more.xp;s.coins+=more.coins;war.xp+=more.xp;war.gold+=more.coins;for(let i=0;i<3;i++)dropLoot(i?"coin":"bag",f.x,f.y,coinEach(g)*q.pay*(i?.25:.5));if(Math.random()<.16)dropLoot("scroll",f.x,f.y,1)}
  else if(f.trait||f.veteran||f.officer)dropLoot(f.officer?"bag":"coin",f.x,f.y,coinEach(g)*(f.officer?30:7))
  else if(Math.random()<.1)dropLoot("coin",f.x,f.y,coinEach(g)*2)
 }
 const n=marks[feats.next];if(n&&rush.count>=n){const gold=Math.max(5,Math.round(coinEach(g)*n*.12));s.coins+=gold;war.gold+=gold;feats.until=s.time+7;s.texts.push({x:p.x,y:p.y-62,text:markNames[feats.next]+"! 공격 +25%",color:red,life:1.5});war.notice=markNames[feats.next]+" · 금화 +"+gold;war.noticeTime=2;s.shake=8;feats.next++}
}
export function beginRush(){
  clearBrutes();feats.next=feats.until=0
  clearWarFX()
  resetOrders()
  Object.assign(war,{field:s.mode==="rush"&&!night.on?huntField():"",gold:0,xp:0,level:0,tickets:0,broken:0,pouch:null,healIn:16,fieldIn:12,last:-1,notice:"",noticeTime:0})
  Object.assign(rush,{felled:0,reserves:Math.max(0,s.crowd-15),wave:1,count:0,chain:0,best:0,grace:0,delay:0})
  spawn()
}
// Forecast only at wind-up. The telegraphed line stays dodgeable.
export function intercept(f:Fighter,p:Fighter,lead:number,flank:number){
 const dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)||1
 const t=Math.min(lead,d/650,46/(Math.hypot(p.vx,p.vy)||1))
 const bound=(v:number,end:number)=>Math.min(end-47,Math.max(47,v))
 const x=bound(p.x+p.vx*t,380),y=bound(p.y+p.vy*t,580)
 let angle=Math.atan2(y-f.y,x-f.x)+flank*Math.min(1,d/170)
 const length=Math.min(d,126)
 for(const h of holes){
   const hx=h.x-f.x,hy=h.y-f.y,along=hx*Math.cos(angle)+hy*Math.sin(angle)
   const side=hx*Math.sin(angle)-hy*Math.cos(angle)
   if(along>12&&along<length&&Math.abs(side)<h.r+6){
     angle+=(side>=0?1:-1)*Math.min(.45,(h.r+9-Math.abs(side))/along)
     break
   }
 }
 return angle
}
export function rushStep(dt:number){
  const p=s.player!,st=getStats()
  st.atk=Math.round(st.atk*(1+count("edge")*.12))
  st.def+=Math.round(14*count("guard"))
  st.weapon.mass*=1+.15*count("anchor")
  if(p.hp<p.maxHp*.4)st.atk=Math.round(st.atk*(1+.2*count("fury")))
  if(s.time<feats.until&&!night.on)st.atk=Math.round(st.atk*1.25)
  st.weapon.knockback*=1+count("reach")*.15
  st.weapon.recovery*=.88**count("quick")
  updateFighter(p,dt)
  if(checkRingOut(p)&&!rescue()&&!caught(p))return "loss"
  if(s.mode==="rush"&&!night.on)supplies(dt)
  const stood=p.hp
  if(rush.delay>0){
    rush.delay-=dt;restQi(dt);restBrutes(dt)
    if(rush.delay<=0){rush.wave++;spawn()}
    return ""
  }
  war.broken=Math.max(0,war.broken-dt)
  rush.clock+=dt
  muster(dt,p)
  if(rush.foes.some(f=>f.hp>0))tickPlan(dt,rush.foes)
  const linked=night.on?new Set<Fighter>():regroup(dt,p)
  if(rush.form===4&&linked.size){const damp=Math.exp(-dt*1.45);p.vx*=damp;p.vy*=damp}
  const flag=rush.foes.find(f=>f.unit?.name==="선봉기수")
  rush.grace-=dt
  if(rush.grace<=0)rush.chain=0
  const fighting=rush.foes.some(f=>!f.mob&&f.hp>0)
  const pressing=rush.foes.some(f=>f.hp>0&&f.dashTime>.22&&f.power>0&&Math.hypot(f.x-p.x,f.y-p.y)<142)
  for(const [slot,f] of rush.foes.entries()){
    if(f.officer){
      const o=f.officer
      const weapon=WEAPONS.find(w=>w.id===o.weapon)!
      if(!checkRingOut(f)){
        const encounter=s.mode==="solo"?page(s.stage):hunting()&&!night.on?huntBoss(hunting()!):undefined
        tickPosture(f,dt)
        const stats=command(o,{...weapon,atk:encounter?.atk??(night.on?6+st.def*.3+p.maxHp*.008:20+rush.wave*.83),def:encounter?.def??5+rush.wave*.28},dt)
        updateFighter(f,dt)
        if(night.on)kingStep(f,p)
        if(!checkRingOut(f)&&p.hp>0){
          const h=resolveContact([p,f],[{...st.weapon,atk:st.atk*(1+.35*count("slayer"))*shoving(p),def:war.broken?Math.floor(st.def*.5):st.def,guarded:raised(st.weapon.id,st.shield.blockPct)},stats],true)
          caughtHit(h,p,st.shield.blockPct)
          if(h){if(h.by===1||h.kind==="clash")breakFocus();signature(h,f,rush.foes);readGeneral(h,f,st.weapon.id,true);effects(h,false,f.hp<=0);if(h.by===0||h.kind==="clash")slash(f,h.angle,rush.chain+1,h.kind!=="clash"&&isSlash(st.weapon.id));s.hitstop=Math.max(s.hitstop,h.follow?.014:(h.kind==="clash"?.09:.05)+(p.pulsed&&p.dashTime>0?.05*(p.charge??0):0))}
        }
      }
      if(checkRingOut(f)){
        defeat(f,st.weapon.id,Math.atan2(f.y-p.y,f.x-p.x))
        f.hp=0;rush.count++
        if(night.on){resetTactics();continue}
        stamp()
        fieldVictory(o.name);fieldDeed(f,rush.foes,rush.chain)
        if(s.mode==="solo"){resetTactics();continue}
        const ground=hunting(),found=ground&&drop(ground)
        if(ground){const more=reward(ground,1,true);s.xp+=more.xp;s.coins+=more.coins;war.xp+=more.xp;war.gold+=more.coins}
        const qty=ground?1:Math.min(5,1+Math.floor(rush.wave/10))
        war.tickets+=qty;s.tickets+=qty;s.diamonds++
        war.notice=found?"득템! "+found:o.name+" 격파 · 강화권 +"+qty+"장 · 보석 +1"
        war.noticeTime=2.4
        resetTactics()
      }
      continue
    }
    if(shaken(f)&&f.clashCd<=0&&f.hitFlash<=0){
      f.vx*=Math.exp(-dt*15);f.vy*=Math.exp(-dt*15);f.aiCd+=dt
    }
    const buff=linked.has(f)?rush.form:-1
    const unit=f.unit!
    const spear=unit.weapon==="leaf"||unit.name==="장창병",heavy=unit.weapon==="hammer"
    const mounted=unit.name==="기마병",axe=unit.name==="도끼병"
    const parry=!f.mob&&unit.name==="검병"&&f.aiCd<.55&&f.aiCd>.19
    const shield=unit.name==="방패병"
    const bow=unit.name==="궁병"
    if(night.on)nightMove(f,p,dt,rush.foes,slot)
    else if(f.brute)bruteMove(f,p,dt,rush.foes)
    else{
    const lock=bow?.52:axe?.58:mounted?.62:spear?.44:heavy?.38:.14
    const read=amount("wit")*.01
    const old=f.aiCd
    const distance=Math.hypot(p.x-f.x,p.y-f.y)
    const pressure=old>lock+read+.1&&f.clashCd<=0&&f.hitFlash<=0?(distance>213?1.43:pressing&&distance<152?1.29:1.1):1
    const speed=Math.min(560,(unit.speed+Math.min(146,9*(rush.wave-1)))*(buff===0?1.15:1))
    const haste=pressCharge(f,lock+read)*pressure*(flag&&flag!==f&&flag.hp>0&&Math.hypot(flag.x-f.x,flag.y-f.y)<130?1.24:1)*(buff===3?1.2:1)
    const advance=dt*haste*(f.mob&&fighting?.45:1)*(s.mode==="solo"?[.84,1,1.14,1.29][s.difficulty]:1)
    const winding=old>lock+read&&old-advance<=lock+read
    if(winding){
      if(bow)f.vx=f.vy=0
      const flank=f.veteran&&f.shot%2?(slot%2?.17:-.17):unit.name==="도병"?(f.shot%2?-.28:.28):unit.weapon==="twins"?(f.shot%2?1:-1)*.42:0
      const angle=s.mode==="rush"||s.stage>10?intercept(f,p,spear||mounted?.14:shield?.035:.075,flank):Math.atan2(p.y-f.y,p.x-f.x)+flank
      const chosen=bow?Math.atan2(p.y-f.y,p.x-f.x):planLunge(f,angle,speed,undefined,misread(f,p,mounted||axe||unit.name==="도병"))
      f.aimX=Math.cos(chosen);f.aimY=Math.sin(chosen)
      f.facing=f.aimX<0?-1:1
    }
    if(winding&&f.clashCd<=0)f.vx=f.vy=0
    if(!shaken(f)&&old-advance>lock+read&&f.hitFlash<=0&&f.clashCd<=0&&Math.hypot(f.vx,f.vy)<96&&f.dashTime<=0){
      const dx=p.x-f.x,dy=p.y-f.y,range=Math.hypot(dx,dy)||1
      const wing=unit.name==="도병"||unit.weapon==="twins"||mounted
      const pace=f.mob?112:mounted?88:wing?74:heavy?45:shield?51:61
      const reach=bow?205:spear?89:mounted?109:shield?43:wing?66:52
      const walk=Math.min(pace,Math.max(-pace*.48,(range-reach)*1.26))
      const sign=(slot%2?1:-1)
      const side=sign*(wing?(range>180?33:pace*.86):spear?18:shield?7:21)
      let vx=(walk*dx-side*dy)/range,vy=(walk*dy+side*dx)/range
      for(const mate of rush.foes){
        if(mate===f||mate.hp<=0)continue
        const x=f.x-mate.x,y=f.y-mate.y,r=Math.hypot(x,y)
        if(r>0&&r<36){vx+=x/r*(36-r)*1.8;vy+=y/r*(36-r)*1.8}
      }
      const k=Math.min(1,pace/(Math.hypot(vx,vy)||1))
      f.vx=vx*k;f.vy=vy*k;checkStep(f)
      if(shield){f.aimX=dx/range;f.aimY=dy/range;f.facing=dx<0?-1:1}
    }
    f.aiCd-=advance
    if(f.aiCd<=0){
      if(bow){if(f.hitFlash<=0&&f.clashCd<=0&&!shaken(f))fireBow(f,s.mode==="rush"?rush.wave*10:s.stage)}
      else commitLunge(f,Math.atan2(f.aimY,f.aimX),speed)
      f.aiCd=unit.name==="쌍도병"&&f.shot%2?.39:unit.delay*(s.mode==="rush"?Math.max(.58,.89-rush.wave*.015):.91-.18*Math.min(1,s.stage/650))+Math.random()*.2
      f.swing=1
    }
    }
    updateFighter(f,dt)
    if(checkRingOut(f)){defeat(f,"fire",Math.atan2(f.vy,f.vx));f.hp=0;if(f.mob)rush.felled++;rush.count++;continue}
    const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy)||1
    const striking=!bow&&f.shot>0&&f.dashTime>.18&&f.power>0&&f.swing>0&&-(f.vx*dx+f.vy*dy)/d>Math.hypot(f.vx,f.vy)*.48
    // A soldier only hurts what his weapon is really in: a spear along its own line, a blade at arm's length in front of him.
    const run=Math.hypot(f.vx,f.vy)||1,ahead=-(f.vx*dx+f.vy*dy)/run,off=Math.abs(f.vx*dy-f.vy*dx)/run
    const thrust=(spear||mounted)&&f.swing>0&&ahead>0&&ahead<(mounted?37:unit.name==="장창병"?59:47)&&off<9
    const extra=jab(p,f,st.weapon)
    if(extra){
      effects(extra,false,f.hp<=0)
      s.hitstop=Math.max(s.hitstop,.014)
      if(f.hp<=0){if(f.mob)rush.felled++;else fieldDeed(f,rush.foes,rush.chain);rush.count++;defeat(f,st.weapon.id,extra.angle,false)}
    }else if(bladeContact(p,f,st.weapon)){
      const spin=spinning(p)

      const aspect=(f.aimX*dx+f.aimY*dy)/d
      const back=!spin&&aspect>-.42
      const guarded=!back&&(unit.shield!=="bare"||parry)
      const school=st.weapon.school
      const opening=f.dashTime>0&&!striking&&f.power>0
      const edge=school==="ji"&&!spin&&p.cleaveShot===p.shot?1.25:
        spin&&school==="sweep"?1.2:!spin&&school==="pole"&&d>12+st.weapon.reach*.78?1.18:
        opening&&(school==="twin"||school==="chain")?1.25:1
      const continuing=!spin&&p.cleaveShot===p.shot
      if(!spin)p.cleaveShot=p.shot
      const raw=edge*shoving(p)*strike({...st.weapon,atk:st.atk},0,spin?.strength??powerFactor(p)*followThrough(f.clashCd,st.weapon),back,false)
      const reduction=(unit.name==="등갑병"?.67:parry?.38:.5)*(school==="blunt"?.5:1)
      const bonus=(back?.16*count("flank"):0)+(mounted?.28*count("rider"):0)+(f.hp<=f.maxHp*.33?.22*count("finish"):0)
      let damage=guarded?Math.ceil(raw*(1-reduction*.5**count("breaker"))):back&&aspect<=.57?Math.round(raw*.875):raw
      damage=Math.round(damage*(1+bonus)*(buff===2&&!back?.75:1))
      const delay=guarded?0:stagger(school)
      f.aiCd=Math.max(f.aiCd,(mounted?.68:.62)+(delay?delay-.22:0));f.swing=0
      markBlade(p,f,st.weapon,damage)
      f.hp-=damage
      f.clashCd=st.weapon.recovery
      const force=(st.weapon.trait==="끌어오기"?-135:220)*(spin?.force??powerFactor(p))*st.weapon.knockback*(guarded||f.brute?0:f.trait?.45:heavy?.76:1)
      f.vx=dx/d*force;f.vy=dy/d*force
      if(guarded&&parry&&f.hp>0)f.aiCd=.21
      if(family(st.weapon.id)==="도"){p.vx+=p.aimX*45*p.power;p.vy+=p.aimY*45*p.power}
      p.swing=1
      const hit={kind:back?"back" as const:"hit" as const,by:0,x:f.x,y:f.y,angle:Math.atan2(dy,dx),damage,other:0}
      signature(hit,f,rush.foes)
      damage=hit.damage
      linkedHit(f,damage,rush.foes)
      if(f.hp<=0){if(f.mob)rush.felled++;else fieldDeed(f,rush.foes,rush.chain+1);rush.count++;defeat(f,st.weapon.id,Math.atan2(dy,dx),back)}
      rush.best=Math.max(rush.best,++rush.chain)
      if(!f.mob&&count("blood")&&rush.chain%4===0&&p.hp>0)p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.04*count("blood")))
      rush.grace=1.05+.28*count("flow")
      slash(f,Math.atan2(dy,dx),rush.chain,!guarded&&isSlash(st.weapon.id))
      const fresh=!p.pulsed
      effects(hit,guarded,f.hp<=0)
      const finish=f.hp<=0,blade=isSlash(st.weapon.id)
      s.hitstop=Math.max(s.hitstop,spin?.009:continuing?.006:finish?(blade?.026:.043):.021)
      if(fresh&&p.pulsed)s.hitstop+=.018*(p.charge??0)
      if(finish){s.shake=continuing?3:blade?6:9;s.flash=continuing?.045:.11}
      if(!spin&&blade&&!guarded&&p.shot>0){
        const boost=Math.min(finish?64:24,Math.max(0,550-Math.hypot(p.vx,p.vy)))
        p.vx+=boost*p.aimX;p.vy+=boost*p.aimY
      }
      if(guarded)s.texts.push({x:f.x,y:f.y-30,text:parry?"받아치기":count("breaker")?"파진참":unit.name==="등갑병"?"등갑 방어":"방패 방어 −"+Math.round(reduction*100)+"%",color:"#194897",life:.42})

    }else if(striking&&(thrust||axe&&f.swing>.18&&d<37&&off<20||d<27)&&p.hitFlash<=0&&f.clashCd<=0){
      if(axe){
        war.broken=3*.5**count("guard")
        s.texts.push({x:p.x,y:p.y-25,text:"파갑! 방어 절반",color:red,life:.7})
      }
      const aspect=(p.aimX*dx+p.aimY*dy)/d
      const ambush=unit.name==="도병"&&aspect<-.42
      // The shield takes this one.
      if(aspect>.3&&raised(st.weapon.id,st.shield.blockPct)){parried(p,st.shield.blockPct,Math.atan2(dy,dx));p.hitFlash=.12;f.clashCd=.6;f.aiCd=Math.max(f.aiCd,.8);if(!f.brute){f.vx+=dx/d*190;f.vy+=dy/d*190}continue}
      breakFocus()
      if(night.on)p.hp-=Math.round(tough()*(night.west?1.4:1)*p.maxHp*(f.mob?.01:unit.name==="철퇴병"?.05:.028)*(.85+night.hell*.05))
      p.hp-=Math.round((night.on?.6:1)*(f.mob?.4:1)*soldierSting(st.def,p.maxHp)*(aspect<-.57?1.6:aspect<.42?1.4:1)*(buff===1?1.2:1)*Math.max(6,unit.damage+2+(ambush?7:0)+(hunting()?0:s.mode==="rush"?Math.floor(rush.wave*.95)-3:rush.wave-1+Math.floor(s.stage/62))-Math.round(st.def*(war.broken?.08:.16))))
      const loosed=p.dashTime>0&&p.power>0
      if(unit.name==="갈고리병"&&!loosed){p.vx=dx/d*270;p.vy=dy/d*270;p.power=0;p.dragRate=1}
      if(heavy||mounted||shield){
        const front=(p.aimX*dx+p.aimY*dy)/d>=.42
        const push=(mounted?335:shield?175:294)/st.weapon.mass/(1+st.def*.009)*(front?1-st.shield.blockPct/100:1)
        // Once let go he stays on his line: a blow in the way springs him straight back along it, as lively as before, never off to the side.
        // (Halving his speed instead made every shield a patch of mud: 대표 2026-12-25 "뻑뻑하다".)
        if(loosed){p.vx=-p.aimX*push;p.vy=-p.aimY*push}else{p.vx=-dx/d*push;p.vy=-dy/d*push}
        p.dragRate=1;p.power=0
        s.texts.push({x:p.x,y:p.y-33,text:shield?"방패 밀기":"강타!",color:"#bb2334",life:.5})
      }
      p.hitFlash=.45
      f.clashCd=.5
      safeRush(f,dx/d*235,dy/d*235)
      s.shake=4
      AudioFX.playClash(unit.weapon)
    }
  }
  const blow=(f:Fighter,angle:number,power:number)=>{
    const damage=Math.max(1,Math.round(strike({...st.weapon,atk:st.atk},0,power,false,false)*.55))
    f.hp-=damage;f.hitFlash=.12;if(!f.brute){f.vx+=Math.cos(angle)*90;f.vy+=Math.sin(angle)*90}f.aiCd=Math.max(f.aiCd,.55)
    // Blows of one skill that land close together add up to one number instead of a heap of small ones.
    const near=s.texts.find(t=>t.skill&&t.life>.34&&Math.hypot(t.x-f.x,t.y-f.y+22)<74)
    if(near){near.sum=(near.sum??0)+damage;near.text=(near.sum*100).toLocaleString("ko-KR");near.life=Math.max(near.life,.62);near.bump=s.time}
    else s.texts.push({x:f.x,y:f.y-22,text:(damage*100).toLocaleString("ko-KR"),color:"#00c49c",life:.78,pop:1,sum:damage,skill:true,a:angle,weight:.5})
    if(f.hp<=0){if(f.mob)rush.felled++;rush.count++;rush.best=Math.max(rush.best,++rush.chain);rush.grace=1.05;defeat(f,st.weapon.id,angle);if(f.officer){resetTactics();if(!night.on){stamp();fieldVictory(f.officer.name);fieldDeed(f,rush.foes,rush.chain)}}}
  }
  if(night.on)nightStep(dt,p,rush.foes,st.weapon,blow)
  tickGuard(p,rush.foes)
  tickQi(dt,rush.foes,blow,(x,y,r)=>cleaveNear(p,x,y,r));tickBurst(rush.foes,blow,(x,y,r)=>cleaveNear(p,x,y,r))
  if(!night.on&&!loan.on){
   const g=hunting();setBite(Math.max(.3,Math.min(2.2,soldierSting(st.def,p.maxHp)*9/(p.maxHp*.05)*(g||s.mode==="solo"?1:3))),t=>{war.notice=t;war.noticeTime=1.8})
   bruteStep(dt,p,rush.foes,blow,(x,y,r)=>bladeContact(p,{x,y,beforeX:x,beforeY:y,hp:1,r} as Fighter,st.weapon),s.mode==="solo"?1+s.stage/60:rush.wave,!!plan.spec)
   if(s.mode==="solo")storyHeavies(dt,p)
   if(g)for(const f of rush.foes)if(f.trait==="불사"&&f.hp>0&&f.hp<f.maxHp)f.hp=Math.min(f.maxHp,f.hp+f.maxHp*.05*dt)
   if(s.mode==="rush"){honours(p);gather(dt,p,o=>{AudioFX.pickup();if(o.k==="scroll"){s.tickets++;war.tickets++;s.texts.push({x:p.x,y:p.y-44,text:"강화권 +1",color:red,life:.9});return}const n=Math.max(1,Math.round(o.worth));s.coins+=n;war.gold+=n;s.texts.push({x:p.x,y:p.y-40,text:"금화 +"+n.toLocaleString("ko-KR"),color:blue,life:.7})})}
  }
  // Whatever he lost in this instant is weighed against his training. The heavy irons are not weighed: they crush anyone.
  if(night.on&&p.hp<stood&&s.time-crushedAt()>.02)p.hp=stood-(stood-p.hp)*soulWard(night.page,nightTier())
  // The page's own work: done is done, whoever is still standing.
  const finished=goalOn()&&tickGoal(dt,p,rush.foes,rush.count,(x,y,r)=>bladeContact(p,{x,y,beforeX:x,beforeY:y,hp:1,r} as Fighter,st.weapon))
  if(finished&&p.hp>0)return "win"
  // Where a general leads, his fall ends it.
  if(s.mode==="solo"&&s.stage>10&&!lastWar()&&!loan.on&&!night.on&&!siege.objects.length&&rush.foes.some(f=>f.officer&&f.hp<=0)&&!rush.foes.some(f=>f.officer&&f.hp>0)&&p.hp>0)return "win"
  rush.foes=rush.foes.filter(f=>f.hp>0)
  if(goalOn()&&!rush.reserves){const more=moreMen(rush.foes.filter(f=>!f.mob&&!f.brute).length);if(more){rush.reserves=more;rush.mobs=Math.max(rush.mobs,5)}}
  const column=s.mode==="solo"?columns[s.stage]:undefined
  if(rush.reserves>0&&rush.foes.filter(f=>!f.mob&&!f.brute).length<=(column?s.stage<=22?0:3:7)){
    const y=p.y<290?493:87
    const amount=Math.min(5,rush.reserves)
    const reinforcement=s.mode==="rush"?warRoles(amount):[]
    for(let i=0;i<amount;i++){
      const f:Fighter=createFighter(false,190+(i-(amount-1)/2)*62,y,troopHP())
      const role=(i+rush.wave+rush.reserves)%units.length
      f.unit=s.mode==="solo"&&s.stage<=campaignEnd?storyUnit(s.stage,s.crowd-rush.reserves+i):units[s.mode==="solo"?role:night.on?nightRole(rush.wave,i):reinforcement[i]]
      f.facing=p.x<f.x?-1:1
      f.r=12;f.aiCd=.8+i*.28
      promote(f,s.crowd-rush.reserves+i)
      f.aimY=y>290?-1:1
      rush.foes.push(f)
    }
    rush.reserves-=amount
    if(s.mode==="solo"&&!goalOn())rush.wave++
    s.texts.push({x:190,y:y===87?135:450,text:(column?.[2]??"적 증원")+"! +"+amount,color:"#bb2334",life:.75})
  }
  if(rush.foes.length)s.enemy=rush.foes[0]
  if(p.hp<=0)return "loss"
  // Whatever the reason, an empty field never lasts.
  empty=rush.foes.length||s.mode==="solo"?0:empty+dt;if(empty>3){empty=0;rush.mobs=rush.reserves=0}
  if(s.mode==="solo"&&missions.has(task.page)){
    task.surge=Math.max(0,(task.surge||0)-dt*1.6)
    const before=task.index
    if(advanceMission(p,dt))return "win"
    const event=before!==task.index&&escortTask()?.beats[task.index]?.action
    if(event==="pursuit")for(const x of [38,342]){
      const f:Fighter=createFighter(false,x,68,troopHP())
      f.unit=units[5];f.r=12;f.aiCd=x===38?1.2:1.65;f.aimY=1;f.facing=x===38?1:-1
      rush.foes.push(f)
    }
    if(event==="relief")task.surge=1
    if(event==="relief")for(const f of rush.foes){
      f.vx=f.x<p.x?-228:228;f.vy=-124;f.aiCd=1.5
    }
    return ""
  }
  if(!rush.foes.length&&!(rush.mobs>0)&&!(rush.reserves>0)&&!(s.mode==="solo"&&coming.length)&&!goalOn()){
    if(s.mode==="solo")return siege.objects.length?"":"win"
    if(night.on&&rush.wave>=night.last)return "win"
    rush.delay=1.1
    if(rush.wave%3===0&&!war.pouch)war.healIn=Math.min(war.healIn,.3)
    s.texts.push({x:190,y:200,text:"제 "+(rush.wave+1)+"파!",color:"#194897",life:.7})
  }
  return ""
}


