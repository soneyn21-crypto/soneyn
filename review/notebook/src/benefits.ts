import {patron} from "./patron"
import {adFree,offer} from "./shopPlan"
import {saveKey} from "./receipts"
import {localOrders,shopOpen,closedText} from "./payment.js"
import {gold} from "./currency"
import {dayGift,nextDay,openGifts,lateCoins} from "./gifts"
import {state} from "./state"
import {updateHud} from "./shop"

type Spot="stage"|"attendance"|"idle"|"war"|"ticket"|"revive"|"forge"|"reset"
type Provider={ready:(slot:Spot)=>boolean,show:(slot:Spot,receipt:string)=>Promise<"earned"|"closed">}
let provider:Provider|undefined
export function connectRewards(adapter:Provider){provider=adapter}
const button=(name:string)=>document.getElementById(name) as HTMLButtonElement
const day=()=>Math.floor((Date.now()+9*3600000)/86400000)
// Always the player's own choice: nothing plays by itself, and never inside a battle.
const daily:Record<Spot,number>={stage:10,attendance:1,idle:3,war:5,ticket:3,revive:5,forge:3,reset:1}
const tally=saveKey+".extras"
function taken():Partial<Record<Spot,number>>&{day:number}{
  try{const t=JSON.parse(localStorage.getItem(tally)||"null");if(t?.day===day())return t}catch{}
  return {day:day()}
}
// Whoever bought the advertisements away gets twice the chances to be picked up or to take a failed try back.
const quota=(slot:Spot)=>daily[slot]*(adFree()&&(slot==="revive"||slot==="forge")?2:1)
const remaining=(slot:Spot)=>Math.max(0,quota(slot)-(taken()[slot]??0))
function mark(slot:Spot){const t=taken();t[slot]=(t[slot]??0)+1;try{localStorage.setItem(tally,JSON.stringify(t))}catch{}}
// For the places that give back something other than coins. True once it was watched, or at once without advertisements.
export const leftToday=(slot:Spot)=>remaining(slot)
export const canWatch=(slot:Spot)=>remaining(slot)>0&&(adFree()||!!provider?.ready(slot))
export async function watch(slot:Spot){
  if(!canWatch(slot))return false
  try{const ok=adFree()||await provider!.show(slot,slot+"-"+Date.now()+"-"+Math.random())==="earned";if(ok)mark(slot);return ok}catch{return false}
}
export function bonus(button:HTMLButtonElement,slot:Spot,amount:number,save:()=>void,prize?:{unit:string,pay:(n:number)=>void}){
  button.hidden=true
  button.onclick=null
  button.parentElement?.querySelector(".skipAds[data-for="+slot+"]")?.remove()
  const open=()=>adFree()||!!provider?.ready(slot)
  if(!amount||!remaining(slot))return
  const unit=prize?.unit??gold(amount,true)
  let busy=false
  const label=()=>{button.textContent=(adFree()?unit+" 더 받기":"광고 보고 "+unit+" 더 받기")+(slot==="ticket"?" · 오늘 "+remaining(slot)+"번":"")}
  button.hidden=false;button.disabled=false;label()
  let link:HTMLButtonElement|undefined
  if(shopOpen&&!adFree()&&slot!=="ticket"){
    link=document.createElement("button");link.type="button";link.className="skipAds";link.dataset.for=slot;link.textContent="광고 없이 바로 받기 〉"
    link.onclick=()=>offer("clear");button.after(link)
  }
  button.onclick=async()=>{
    if(busy||button.disabled||!remaining(slot))return
    if(!open()){button.textContent=provider?"광고 준비 중입니다":closedText;setTimeout(()=>{if(!busy&&!button.disabled)label()},1500);return}
    busy=button.disabled=true
    let earned=false
    try{
      earned=adFree()||await provider!.show(slot,slot+"-"+Date.now()+"-"+Math.random())==="earned"
      if(earned){mark(slot);if(prize)prize.pay(amount);else state.coins+=amount;save();updateHud();link?.remove()}
      if(earned&&slot==="ticket"&&remaining(slot)){label();earned=false}
      else if(earned)button.textContent=unit+" 획득!"
      else label()
    }catch{button.textContent="광고를 불러오지 못했습니다"}
    finally{busy=false;button.disabled=earned}
  }
}
// Stands in for the ad library wherever orders are only pretend.
if(localOrders)connectRewards({ready:()=>true,show:()=>new Promise(done=>{
  const d=document.createElement("dialog");d.className="paperInfo mockAd"
  const h=document.createElement("h3"),p=document.createElement("p"),b=document.createElement("button")
  h.textContent="광고 자리";p.textContent="실제 광고는 나오지 않습니다.";b.type="button";b.disabled=true
  let left=3;const tick=()=>{b.textContent=left?left+"초 뒤 보상":"보상 받기";b.disabled=left>0}
  tick();const timer=setInterval(()=>{left--;tick();if(left<1)clearInterval(timer)},1000)
  let result:"earned"|"closed"="closed";b.onclick=()=>{result="earned";d.close()}
  d.append(h,p,b);d.onclose=()=>{clearInterval(timer);d.remove();done(result)};document.body.append(d);d.showModal()
})})
export function initBenefits(save:()=>void){
 const dialog=document.getElementById("benefits") as HTMLDialogElement
 const stampButton=button("daily"),idle=button("idle")
 const dailyPay=[40,45,50,55,60,70,100]
 const elapsed=()=>Math.max(0,Date.now()-state.idleSince)
 const cap=()=>patron().idle*6
 const payOf=(i:number)=>Math.round(dailyPay[i]*(1+patron().daily/100))
 const available=()=>Math.min(cap(),Math.floor(elapsed()/600000))
 const note=document.getElementById("benefitNote")!
 function refresh(){
   document.getElementById("idleRule")!.textContent="10분마다 금화 4 · 최대 "+patron().idle+"시간"
   const claimed=state.lastDay>=day(),i=state.attendance%7
   stampButton.disabled=claimed
   stampButton.textContent=claimed?"오늘 출석 완료":"출석 보상 "+gold(payOf(i))+" 받기"
   const count=claimed?(i||7):i
   document.getElementById("stamps")!.innerHTML=dailyPay.map((n,j)=>'<span class="'+(j<count?'got':j===i?'today':'')+'">'+(j+1)+'일<b>'+(j<count?'✓':payOf(j))+'</b></span>').join("")
   const soon=nextDay(),strip=document.getElementById("dayGift")!;strip.hidden=!soon
   if(soon&&strip.dataset.name!==soon.name+soon.left){strip.dataset.name=soon.name+soon.left;const cv=document.createElement("canvas"),t=document.createElement("b");cv.width=300;cv.height=200;t.textContent=soon.name;const l=document.createElement("small");l.textContent=soon.left+"번 더 출석하면 선물";strip.replaceChildren(cv,t,l);soon.draw(cv)}
   const ticks=available(),seconds=Math.ceil((600000-elapsed()%600000)/1000)
   idle.disabled=!ticks
   idle.textContent=ticks?"방치 보상 "+gold(ticks*4)+" 받기":"적립 중"
   document.getElementById("savings")!.style.width=ticks/cap()*100+"%"
   document.getElementById("waitNote")!.textContent=ticks===cap()?"최대 적립 완료":gold(ticks*4)+" / "+cap()*4+" · 다음 적립까지 "+Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")
 }
 stampButton.onclick=()=>{
   if(state.lastDay>=day())return
   const n=payOf(state.attendance%7)
   state.attendance++;state.lastDay=day();state.coins+=n;dayGift();save();updateHud();refresh()
   note.textContent="오늘 "+gold(n,true)+" · 내일 "+gold(payOf(state.attendance%7))+lateCoins()
   bonus(button("doubleDay"),"attendance",n,save)
   openGifts(save,updateHud)
 }
 idle.onclick=()=>{
   const ticks=available(),n=ticks*4
   if(!ticks)return
   state.idleSince=ticks===cap()?Date.now():state.idleSince+ticks*600000
   state.coins+=n;save();updateHud();refresh()
   note.textContent="방치 보상 "+gold(n,true)+" 수령"
   bonus(button("doubleIdle"),"idle",n,save)
 }
 let timer=0
 button("openBenefits").onclick=()=>{note.textContent="";for(const n of ["doubleDay","doubleIdle"])button(n).hidden=true;dialog.querySelectorAll(".skipAds").forEach(x=>x.remove());refresh();dialog.showModal();clearInterval(timer);timer=window.setInterval(refresh,1000)}
 dialog.addEventListener("close",()=>clearInterval(timer))
 const paid=document.getElementById("paid")!
 paid.hidden=true
 if(!state.idleSince){state.idleSince=Date.now();save()}
}
