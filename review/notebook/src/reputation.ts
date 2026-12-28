import {state as s} from "./state"
import {AudioFX} from "./audio"
import {battles,opponent} from "./story"
import {volume} from "./encounters"
import {tally,renownRankOf,ranks,titles,recordFor,recordRival,remember,recognition} from "./renown"
import type {Fighter} from "./types"

const books=[volume.legend]
const storyKey=(n:number)=>{
 const b=battles[n-1]
 return b?b.entry.number+"/"+b.number:""
}
const get=(id:string)=>document.getElementById(id)!
const note=()=>get("battleWord")
const current=()=>titles(s.legend,books)
const score=()=>tally(s.legend).score
const run={live:false,begin:0,startRank:0,startTitle:'',combo:0,down:0,next:0,shouted:false,voice:"",time:0,rank:0,auto:"",lastLeader:""}
const flinch=new WeakMap<Fighter,number>()
export function initReputation(save:()=>void){
 const l=s.legend
 if(!l.books[volume.legend.id]){
   recordFor(l,volume.legend)
   for(let n=1;n<Math.max(s.unlocked,...s.routes)&&n<=battles.length;n++)remember(l,volume.legend,n,storyKey(n),opponent(n)?.name)
   recordFor(l,volume.legend).cleared=Math.max(0,Math.max(s.unlocked,...s.routes)-1)
   l.defeats=Math.max(l.defeats,s.warKills);l.chain=Math.max(l.chain,s.warChain)
   // The older format only stored best war numbers, not streak history.
   l.best=l.streak=0
 }
 
 const dialog=get("legendPage") as HTMLDialogElement
 const pick=get("pickTitle") as HTMLSelectElement
 get("renown").onclick=()=>{
   const {score:total,distinct,leaders}=tally(l),rank=renownRankOf(total),next=ranks[rank+1]
   get("renownStats").textContent="격파 "+l.defeats+"명 · 최고 "+l.chain+"연참\n적장 "+leaders+"회 · "+distinct+"명 · 최고 "+l.best+"연승"
   get("renownNext").textContent=next?"「"+next[0]+"」까지 "+(next[1]-total)+"점":"최고 명성에 도달했습니다."
   const meter=get("renownBar") as HTMLProgressElement
   meter.max=next?next[1]-ranks[rank][1]:1;meter.value=next?total-ranks[rank][1]:1
   const {entries,automatic}=current()
   pick.replaceChildren(new Option("자동 · "+automatic.name,""))
   const list=get("legendList");list.replaceChildren()
   for(const e of entries){
     if(e.open)pick.add(new Option(e.name,e.id))
     const row=document.createElement("div")
     const mark=document.createElement("b");mark.textContent=(e.open?"✓ ":"")+e.name
     const text=document.createElement("span");text.textContent=e.condition
     row.append(mark,text);row.classList.toggle("earned",e.open);list.append(row)
   }
   pick.value=l.chosen
   dialog.showModal();dialog.scrollTop=0
 }
 pick.onchange=()=>{l.chosen=pick.value;updateReputation();AudioFX.check();save()}
}
export function updateReputation(){
 const total=score(),rank=ranks[renownRankOf(total)][0],name=current().active.name
 get("renown").textContent="명성 "+total+"  ·  "+(rank===name?rank:"「"+name+"」")+"  〉"
 get("renownRank").textContent=rank+" · 명성 "+total
}
function announce(message:string,duration=1.65){
 note().textContent=message;note().hidden=false;run.time=duration
}
export function stopReputation(){
 run.live=false;run.voice="";note().hidden=true
}
export function beginReputation(practice:boolean){
 stopReputation()
 if(practice||s.mode==="battle")return
 Object.assign(run,{live:true,begin:score(),startRank:renownRankOf(score()),startTitle:current().automatic.id,auto:current().automatic.id,rank:renownRankOf(score()),combo:0,down:0,next:0,shouted:false,lastLeader:"",time:0})
}
export function meetLeader(name?:string){
 if(!run.live||!name)return
 const said=recognition(s.legend,volume.legend,name,current().active.name)
 if(said&&name!==run.lastLeader){
   run.voice=name+"  “"+said+"”";run.lastLeader=name
 }
}
export function tickReputation(dt:number){
 if(!run.live)return
 run.time-=dt;run.next-=dt
 if(run.time<=0){
   if(run.voice){announce(run.voice,2.25);run.voice=""}
   else if(!note().hidden)note().hidden=true
 }
}
function checkLegend(){
 const total=score(),rank=renownRankOf(total),title=current().automatic
 if(title.id!==run.auto||rank>run.rank){
   run.voice=title.id!==run.auto?"새 이명  「"+title.name+"」":"명성 상승  ·  "+ranks[rank][0]
   run.auto=title.id;run.rank=rank
 }

}
export function victoryWord(won:boolean,enemy?:string,soloKills=0,combo=0){
 if(!run.live)return
 if(!won)s.legend.streak=0
 else if(s.mode==="solo"){
   const l=s.legend
   l.defeats+=soloKills
   l.chain=Math.max(l.chain,combo)
   if(s.stage>recordFor(l,volume.legend).cleared)remember(l,volume.legend,s.stage,storyKey(s.stage),enemy)
   else if(enemy)recordRival(l,volume.legend,enemy)
 }
 checkLegend()
}
export function gains(){
 const gain=score()-run.begin
 if(!run.live||gain<=0)return ""
 const title=current().automatic
 return " · 명성 +"+gain+(title.id!==run.startTitle?" · 새 이명 「"+title.name+"」":run.rank>run.startRank?" · "+ranks[run.rank][0]:"")
}
export function fieldVictory(leader:string){
 if(!run.live||s.mode!=="rush")return
 recordRival(s.legend,volume.legend,leader)
 checkLegend()
}
export function shaken(f:Fighter){return s.time<(flinch.get(f)??-1)}
export function fieldDeed(f:Fighter,foes:Fighter[],chain:number){
 if(!run.live||!s.player||s.player.hp<=0)return
 if(s.mode==="rush"){
   s.legend.defeats++
   s.legend.chain=Math.max(s.legend.chain,chain)
   if(s.legend.defeats%5===0||chain>run.combo)checkLegend()
 }
 run.combo=Math.max(run.combo,chain)
 run.down++
 const rally=!run.shouted&&s.player.hp<=s.player.maxHp*.35&&run.rank>=1
 if(rally){
   run.shouted=true;AudioFX.charge();announce("아군  “"+current().active.name+"! 아직 쓰러지지 않았다!”")
 }
 if(run.next>0||run.rank<1||(!f.officer&&run.down%3!==0))return
 let affected=0
 for(const t of foes){
   if(t===f||t.hp<=0||t.officer||t.hitFlash>0||t.dashTime>0||t.aiCd<.82||t.clashCd>0||Math.hypot(t.x-f.x,t.y-f.y)>142)continue
   flinch.set(t,s.time+.17)
   if(++affected>=(run.rank>=3&&foes.length>=7?2:1))break
 }
 if(!affected)return
 run.next=6
 if(!rally&&run.time<=0)announce("적진 동요  ·  "+current().active.name,1)
}

export {run as reputationRun}
