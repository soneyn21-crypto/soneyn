import {scratch} from "./marginArt"
import {state} from "./state"
import {ink,red,blue,paper,hatch} from "./ink"
const orderBook=[
 ["flow","파상공세","","M7 32L20 17H33L21 31L33 46H20ZM30 31L43 17H55L43 31L55 46H43Z"],
 ["fury","배수진","","M32 5Q53 23 49 40Q45 58 26 54Q6 49 14 24L22 30Q32 22 32 5Z"],
 ["flank","암습","","M9 50L21 35L15 25L26 30L49 9Q51 24 31 37L35 46L25 41L15 54Z"],
 ["rider","참마","","M10 48L19 32L33 23L18 25L13 19L34 9L40 5L43 15L52 23L50 54Z"],
 ["supply","보급로","","M22 7H42L37 18C65 51 42 54 32 54C19 55 0 47 26 18Z"],
 ["anchor","철벽","","M8 13H19V21H27V13H36V21H44V13H54V29L49 32V52H13V32L8 29Z"],
 ["finish","결정타","","M31 4L36 22L55 12L43 29L58 36L39 38L38 56L27 43L11 52L18 35L4 23L24 24Z"],
 ["edge","파죽지세","공격력 +12%","M11 52L19 41L15 36L25 37L50 9L48 21L29 41L30 48L24 44L15 56Z"],
 ["blood","연참회생","4연참마다 최대 체력 4% 회복","M31 4Q27 17 17 29C-4 56 55 70 49 37Q48 29 31 4Z"],
 ["guard","금강진","방어 +14 · 파갑 지속 시간 절반","M31 7L53 15L50 38Q44 49 31 57Q14 46 12 37L10 15Z"],
 ["breaker","파진참","방패·등갑 피해 감소량 절반","M28 6L37 7L31 16L53 27L41 45L24 24L11 56L6 52Z"],
 ["return","구사일생","낙사 1회 무효 · 중앙 복귀","M6 40Q9 10 38 13V5L55 20L36 35L37 26Q18 24 6 40Z"],
 ["reach","장풍","근접 사거리 증가 · 밀기 +15%","M7 48L35 22L31 17L55 6L44 32L40 27L12 54Z"],
 ["slayer","참장","장수에게 주는 피해 +35%","M8 13L21 23L31 6L40 23L54 13L48 40L31 53L13 40Z"],
 ["herb","군의관","최대 체력 +2,500 · 즉시 2,500 회복","M24 7H39V23H55V38H39V55H24V38H8V23H24Z"],
 ["quick","쾌검","공격 간격 12% 단축","M6 26L46 5L33 25L53 21L13 56L25 31Z"]
] as const
type Key=typeof orderBook[number][0]
export const rarities=["일반","고급","희귀","영웅","전설"]
export const rates=[50,28,15,6,1]
export function rankOf(r:number){
 let threshold=0
 for(let i=0;i<rates.length;i++){threshold+=rates[i];if(r*100<threshold)return i}
 return 4
}
const stacks:Partial<Record<Key,number>>={}
const picks:Partial<Record<Key,number>>={}
export const count=(key:Key)=>state.mode==="rush"?stacks[key]||0:0
export const draft=document.getElementById("orders") as HTMLDialogElement
const resumeOrders=document.getElementById("resumeOrders")!
export const choosingOrders=()=>draft.open||!resumeOrders.hidden
function foldOrders(){
 if(!draft.open)return
 draft.close();resumeOrders.hidden=false;resumeOrders.focus()
}
draft.addEventListener("minimize",foldOrders)
draft.oncancel=e=>{e.preventDefault();foldOrders()}
resumeOrders.onclick=()=>{resumeOrders.hidden=true;draft.showModal()}
export function resetOrders(){
 resumeOrders.hidden=true
 if(draft.open)draft.close()
 for(const [key] of orderBook){delete stacks[key];delete picks[key]}
}
export function rescue(){
 const p=state.player!
 if(!count("return")||p.hp<=0)return false
 stacks.return=count("return")-1
 Object.assign(p,{x:190,y:290,vx:0,vy:0,hitFlash:1.2,power:0})
 state.texts.push({x:190,y:250,text:"구사일생!",life:.75,color:blue})
 return true
}
let lastDeal=""
export function offer(wave:number,saved?:[string,number][]){
 if(choosingOrders())return
 const candidates=orderBook.filter(([key])=>["edge","herb","return","slayer","flank","rider","finish","fury"].includes(key)||(picks[key]||0)<3)
 const list=draft.querySelector("section")!
 list.replaceChildren()
 draft.querySelector("small")!.textContent="제 "+wave+"파 돌파  /  이번 전쟁에서만 적용"
 state.drag.active=false
 for(let i=0;i<3;i++){
   const allowed=candidates.filter(([id])=>i<2||candidates.length===1||[...Array.from(list.querySelectorAll("button"),b=>b.dataset.order),id].sort().join("/")!==lastDeal)
   const draw=candidates.find(([k])=>k===saved?.[i]?.[0])??allowed[Math.floor(Math.random()*allowed.length)]
   candidates.splice(candidates.indexOf(draw),1)
   const [key,title,,icon]=draw
   const b=document.createElement("button")
   const rank=saved?.[i]?.[1]??rankOf(Math.random())
   const bonus=[1,1.25,1.5,2,3][rank]
   const charges=[1,1,2,2,3][rank]
   const heal=[0,15,0,25,35][rank]
   const hp=Math.round(25*bonus)
   const pct=(v:number)=>+(v*100).toFixed(1)+"%"
   const desc={
     flow:"연참 유지 시간 +"+Math.round(280*bonus)+"ms",
     fury:"체력 40% 미만일 때 공격 +"+pct(.2*bonus),
     flank:"배후 피해 +"+pct(.16*bonus),
     rider:"기마병 피해 +"+pct(.28*bonus),
     supply:"약낭 회복량 +"+pct(.07*bonus)+"p",
     anchor:"밀림 저항 계수 +"+pct(.15*bonus),
     finish:"체력 33% 이하 병사에게 피해 +"+pct(.22*bonus),
     edge:"공격력 +"+pct(.12*bonus),
     blood:"4연참마다 체력 "+pct(.04*bonus)+" 회복",
     guard:"방어 +"+Math.round(14*bonus)+" · 파갑 시간 −"+pct(1-.5**bonus),
     breaker:"방패 피해 감소 효과 −"+pct(1-.5**bonus),
     return:"낙사 "+charges+"회 방지"+(heal?" · 즉시 "+heal+"% 회복":""),
     reach:"사거리 +"+pct(.15*(.4**count("reach")-.4**(count("reach")+bonus)))+" · 밀기 +"+pct(.15*bonus),
     slayer:"장수 피해 +"+pct(.35*bonus),
     herb:"최대 체력 +"+(hp*100).toLocaleString("ko-KR")+" · 같은 양 회복",
     quick:"공격 간격 −"+pct(1-.88**bonus)
   }[key]
   b.dataset.order=key;b.dataset.rarity=String(rank)
   b.style.animationDelay=i*.068+"s"
   b.innerHTML="<canvas width=128 height=128></canvas><span><b>"+title+"</b>  <small>"+rarities[rank]+(picks[key]?" · "+((picks[key]||0)+1)+"회차":"")+"</small><br>"+desc+"</span>"
   const c=b.querySelector("canvas")!.getContext("2d")!
   const tone=rank>2?red:rank?blue:ink
   c.scale(2,2)
   c.lineJoin="round";c.strokeStyle=tone;c.lineWidth=1
   c.beginPath();c.ellipse(31,32,27,26,.21,0,7);c.stroke()
   if(state.rough){
     const scribble={flow:"M11 13L27 31L13 49M32 12L50 32L33 47",fury:"M32 54Q9 48 18 24L24 31L33 7L47 38Z",flank:"M11 51L48 12M34 14L50 10L48 29M14 31L30 48",rider:"M18 49Q4 29 26 16L35 8L49 28L41 34L33 25L46 46",supply:"M19 9L42 9L34 20Q63 52 32 51Q4 51 26 20Z",anchor:"M10 48V16L20 13L21 24H42V13H51V49Z",finish:"M35 7L38 28L54 22L43 36L47 53L30 43L10 49L21 33L9 17L26 24Z",edge:"M11 51L48 12L45 27L21 45M14 27L35 49",blood:"M33 8Q58 46 31 53Q8 47 33 8Z",guard:"M13 12H51Q49 42 32 53Q12 49 13 12M17 28L31 39L44 21",breaker:"M13 50L44 13M27 11L50 32L39 45L17 20Z",return:"M50 21Q11 5 14 43L7 34M14 43L28 35",reach:"M13 48L50 10L45 28M48 11L30 16",slayer:"M14 45L9 18L23 26L32 9L43 26L55 16L48 44Z",herb:"M32 10V54M11 32H51",quick:"M42 9L15 32L37 29L22 53L52 23L32 26Z"}[key]
     scratch(c)(scribble,tone,3.3)
   }else{
   const d=new Path2D(icon);c.fillStyle=paper;c.fill(d);hatch(c,d,1.8,-.77,tone,90)
   c.strokeStyle=ink;c.lineWidth=1.6;c.stroke(d)
   c.strokeStyle=tone;c.lineWidth=1.1
   if(rank>=2){c.beginPath();c.arc(31,32,30,0,7);c.stroke()}
   if(rank>=3)for(let j=0;j<4;j++){
     c.save();c.translate(31,32);c.rotate(j*Math.PI/2+.7)
     c.fillStyle=red;c.fill(new Path2D("M24 0L28 -3L36 0L28 3Z"));c.restore()
   }
   c.strokeStyle=tone;c.lineWidth=1.7
   const symbol={flow:"M8 24H16M8 40H16",fury:"M27 46L32 28L37 46Z",flank:"M6 36L18 24M8 25L16 17",rider:"M33 16L37 17M15 53L51 14",supply:"M23 37H41M32 28V46",anchor:"M25 51V36H37V51",finish:"M24 34L29 39L40 24",edge:"M18 35L30 47",blood:"M25 34H37M31 28V40",guard:"M31 12V50M17 23L31 33L46 23",breaker:"M46 22L33 29L40 31L30 39",return:"M13 49H51",reach:"M8 36L22 22M23 53L38 38",slayer:"M16 32H47M31 19L35 25L31 30L27 25Z",herb:"M28 11H34",quick:"M5 36H17M9 42H16"}[key]
   c.stroke(new Path2D(symbol))
   }
   b.onclick=()=>{
     if(!draft.open||!b.isConnected)return
     stacks[key]=count(key)+(key==="return"?charges:bonus)
     picks[key]=(picks[key]||0)+1
     const p=state.player!
     if(key==="herb"){p.maxHp+=hp;p.hp+=hp}
     if(key==="return"&&heal)p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*heal/100))
     state.texts.push({x:190,y:340,text:rarities[rank]+" "+title+"!",color:tone,life:.74})
     draft.close();window.dispatchEvent(new Event("orderPicked"))
   }
   list.append(b)
 }
 draft.querySelector("footer")!.textContent=orderBook.filter(([k])=>count(k)).map(([k,name])=>name+" ×"+(k==="return"?count(k):picks[k])).join("　")
 lastDeal=Array.from(list.querySelectorAll("button"),b=>b.dataset.order).sort().join("/")
 draft.showModal()
}


export function orderSnapshot(){
 return {stacks,picks,lastDeal,deal:choosingOrders()?Array.from(draft.querySelectorAll<HTMLButtonElement>("button[data-order]"),b=>[b.dataset.order!,Number(b.dataset.rarity)] as [string,number]):[]}
}
export function restoreOrders(data:ReturnType<typeof orderSnapshot>,wave:number){
 resetOrders();Object.assign(stacks,data.stacks);Object.assign(picks,data.picks);lastDeal=data.lastDeal
 if(data.deal.length)offer(wave,data.deal)
}
