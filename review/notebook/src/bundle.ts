import {coatIds,warmCoat} from "./coats"
import {state} from "./state"
import {getStats} from "./shop"
import {person} from "./art"
import {warhorse} from "./officers"
import {levelOf} from "./growth"
import {horses,ownsHorse} from "./relics"
import {foldedArt,foldedReady,runAt} from "./folded"
import {SKINS,TRAILS} from "./registry"
import {TOOLS,deskWon,paintToolHit,inkNumber,toolReady,numeralReady,warmTool} from "./desk"
import {SLASHES,slashReady,slashWon,premiumSlash,paintForm,warmStrip} from "./slashes"
import {dashTrail,deskTrails,trailReady} from "./trails"
import {outburst} from "./release"
import {localOrders,selling,stepFor,skuFor,closedText} from "./payment.js"
import {counter,purchase,trouble} from "./checkout"
import {off,readSet,pieceWon} from "./tariff.js"
import {saveKey} from "./receipts"
import {pay} from "./patron"
import {ensemble} from "./ensemble"
import {secondOpen} from "./volume"

// Pick your own set: one thing from each shelf, cheaper the more shelves you fill.
type Slot="look"|"cut"|"mount"|"dash"|"hit"|"digits"
type Picks=Partial<Record<Slot,string>>
const slots:[Slot,string][]=[["look","외형"],["cut","베기"],["mount","탈것"],["dash","대시"],["hit","타격"],["digits","숫자"]]
const won=(n:number)=>n.toLocaleString("ko-KR")+"원"
const presets:[string,Picks][]=[
 ["창해 해룡",{look:"axis",cut:"wave",mount:"23",dash:"tide",hit:"nib",digits:"nib"}],
 ["홍염 주작",{look:"rift",cut:"phoenix",mount:"24",dash:"crayon",hit:"crayon",digits:"crayon"}],
 ["흑룡 군주",{look:"dragonLord",cut:"dragon",mount:"18",dash:"graphite",hit:"sumi",digits:"sumi"}],
 ["설원 백호",{look:"snowTiger",cut:"snow",mount:"15",dash:"white",hit:"white",digits:"white"}],
 ["황금 백상",{look:"goldElephant",cut:"tusk",mount:"14",dash:"gold",hit:"gold",digits:"gold"}],
 ["비취 선학",{look:"jadeCrane",cut:"nib",mount:"16",dash:"nib",hit:"nib",digits:"nib"}],
 ["맹호 난무",{look:"wildTiger",cut:"marker",mount:"19",dash:"marker",hit:"marker",digits:"marker"}],
 ["잿빛 늑대",{look:"ashWolf",cut:"graphite",mount:"25",dash:"graphite",hit:"graphite",digits:"graphite"}],
 ...(secondOpen()?[
  ["저승차사",{look:"reaper",cut:"crow",mount:"27",dash:"crow",hit:"sumi",digits:"sumi"}],
  ["도깨비 두령",{look:"dokkaebi",cut:"wisp",mount:"26",dash:"wisp",hit:"peacock",digits:"peacock"}],
  ["명량 수군장",{look:"navy",cut:"wave",mount:"23",dash:"tide",hit:"white",digits:"white"}]
 ] as [string,Picks][]:[])
]
const goods=():Record<Slot,[string,string][]>=>({
 look:["axis","rift",...coatIds].map(id=>[id,SKINS.find(s=>s.id===id)!.name]),
 cut:SLASHES.filter(s=>premiumSlash(s.id)&&slashReady(s.id)).map(s=>[s.id,s.name]),
 mount:horses.map(([name],i)=>[String(i),name] as [string,string]).filter(([i])=>+i>=14&&foldedReady(+i)),
 dash:TRAILS.filter(t=>(t.id==="tide"||deskTrails.has(t.id))&&trailReady(t.id)).map(t=>[t.id,t.name]),
 hit:TOOLS.filter(t=>toolReady(t.id)).map(t=>[t.id,t.name]),
 digits:TOOLS.filter(t=>toolReady(t.id)&&numeralReady(t.id)).map(t=>[t.id,t.name])
})
// A test build may unlock everything, so there it is priced as a new player would see it.
const asNew=()=>localStorage.getItem(saveKey+".mode")==="all"
function owns(slot:Slot,id:string){
 if(asNew())return false
 if(slot==="look")return state.ownedSkins.has(id)
 if(slot==="mount")return ownsHorse(+id)
 return state.ownedTrails.has(slot==="dash"?id:slot+"-"+id)
}
function grant(slot:Slot,id:string){
 if(slot==="look")state.ownedSkins.add(id)
 else if(slot==="mount")state.ownedHorses.add(id)
 else state.ownedTrails.add(slot==="dash"?id:slot+"-"+id)
}
export function bill(picks:Picks){
 const all=slots.filter(([s])=>picks[s]),fresh=all.filter(([s])=>!owns(s,picks[s]!))
 const full=fresh.reduce((n,[s])=>n+pieceWon(s,picks[s]!),0),rate=off[all.length]
 return {count:all.length,fresh:fresh.length,full,rate,total:full?stepFor(full*(1-rate)):0}
}
function wear<T>(p:Picks,draw:()=>T):T{
 const {mount,horse,showSkin,equippedSkin,equippedSlash,ownedTrails}=state
 if(p.cut){state.equippedSlash=p.cut;if(!ownedTrails.has("cut-"+p.cut))state.ownedTrails=new Set([...ownedTrails,"cut-"+p.cut])}
 if(p.mount){state.mount=true;state.horse=+p.mount}
 if(p.look){state.showSkin=true;state.equippedSkin=p.look}
 try{return draw()}finally{Object.assign(state,{mount,horse,showSkin,equippedSkin,equippedSlash,ownedTrails})}
}
// Run in, cut, burst, number: everything in the basket at once.
function stage(cv:HTMLCanvasElement,p:Picks,ms:number){
 const c=cv.getContext("2d")!,W=cv.width,H=cv.height,phase=ms/2300%1,k=3.35
 c.clearRect(0,0,W,H)
 const run=Math.min(1,phase/.26),u=(phase-.26)/.36,x=W*(.12+.25*(1-(1-run)**2)),y=H*.5
 wear(p,()=>{
  const st=getStats(),pose={lean:.12,angle:u<0?-.9:-1.35+2.1*Math.min(1,u*4),length:.9,width:.9,coil:0,stride:u<0?1:.3,trail:0,echo:0,sign:1,critical:false}
  c.save();c.translate(x,y);c.scale(k,k)
  if(run<1||u<.35)dashTrail(c,p.dash??"plain",ms/1000,0,1,undefined,run<1?.12+.4*run:.52+.45*Math.min(1,Math.max(0,u)*2.6))
  runAt(run<1?ms/1000:.13,()=>person(c,st.skin.look,st.armor.tier,st.weapon.id,0,0,pose,st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf("helm")))
  c.restore()
  if(u>=0&&u<1){
   c.save();c.translate(x,y);const id=p.cut??"pen"
   paintForm(c,id,st.weapon.id,96,1,u*.9,.3,2)
   if(u>.12)outburst(c,id,st.weapon.id,96,1,0,Math.min(.99,(u-.12)*1.1),2)
   c.restore()
  }
 })
 const hit=phase-.33
 if(hit>0&&p.hit){c.save();c.translate(x+W*.25,y+4);paintToolHit(c,p.hit,hit*1.25,66);c.restore()}
 if(hit>0&&hit<.5){
  const age=hit*2.3;c.save();c.globalAlpha=Math.min(1,(.5-hit)*8)
  inkNumber(c,p.digits??"pen","128,400",x+W*.25,y-84-16*Math.min(1,age*4),72,age);c.restore()
 }
}
function thumb(cv:HTMLCanvasElement,slot:Slot,id:string,t=.3){
 const c=cv.getContext("2d")!,W=cv.width,H=cv.height,st=getStats()
 c.clearRect(0,0,W,H);c.save();c.translate(W/2,H/2)
 if(slot==="look"){c.translate(-6,14);c.scale(2.9,2.9);const {mount}=state;state.mount=false;try{wear({look:id},()=>person(c,getStats().skin.look,0,st.weapon.id,0,0,{angle:-.72,length:.8,width:.9,coil:0,stride:.3,sign:1,trail:0,echo:0,critical:false}))}finally{state.mount=mount}}
 if(slot==="cut"){c.translate(-8,0);paintForm(c,id,"moon",56,1,.3,0,2)}
 if(slot==="mount"){const bird=id==="16";c.translate(0,bird?-8:-12);const k=bird?1.75:2.05;c.scale(k,k);runAt(t,()=>warhorse(c,0,+id,1))}
 if(slot==="dash"){c.translate(44,6);c.scale(1.9,1.9);dashTrail(c,id,t,0,1,undefined,.4)}
 if(slot==="hit")paintToolHit(c,id,.16,56)
 if(slot==="digits")inkNumber(c,id,"8,700",0,24,54)
 c.restore()
}
// Hands over a whole basket and puts it on.
function dress(picks:Picks,paid:number){
 pay(paid)
 for(const [s] of slots)if(picks[s])grant(s,picks[s]!)
 if(picks.look){state.showSkin=true;state.equippedSkin=picks.look}
 if(picks.cut)state.equippedSlash=picks.cut
 if(picks.mount){state.mount=true;state.horse=+picks.mount}
 if(picks.dash)state.equippedTrail=picks.dash
 state.desk={...state.desk,...picks.hit?{hit:picks.hit}:{},...picks.digits?{digits:picks.digits}:{}}
}
const noteOf=(p:Picks)=>{
 const line=(mine:boolean)=>slots.filter(([s])=>p[s]&&owns(s,p[s]!)===mine).map(([s])=>s+":"+p[s]).join(","),worn=line(true)
 return "set|"+line(false)+(worn?";"+worn:"")
}
counter("set",(rest,r)=>{
 const set=readSet(rest),list=goods();if(!set)return false
 const known=([s,id]:string[])=>list[s as Slot].some(v=>v[0]===id)
 if(!set.bought.every(known))return false
 dress(Object.fromEntries(set.bought) as Picks,r.price)
 // Pieces that only counted toward the discount are worn if this phone has them, never given away.
 const mine=set.worn.filter((p:string[])=>known(p)&&owns(p[0] as Slot,p[1]));if(mine.length)dress(Object.fromEntries(mine) as Picks,0)
 return true
})
const troubled=(result:string)=>{
 const d=document.createElement("dialog"),h=document.createElement("h3"),x=document.createElement("button")
 d.className="paperInfo paySheet";h.textContent=trouble(result)
 x.type="button";x.textContent="닫기";x.onclick=()=>d.close();d.append(h,x);d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
let kept:Picks={}
// A single article opens the same counter with that article already in the basket.
export function buyOne(slot:Slot,id:string,save:()=>boolean,redraw:()=>void){buyAll({[slot]:id},save,redraw)}
export function buyAll(picks:Picks,save:()=>boolean,redraw:()=>void){kept={...picks};first=slots.find(([s])=>picks[s])?.[0];open(save,redraw)}
// Goods that belong to no set, such as paper.
// The note tells the matching counter what to hand over, also after an interrupted payment.
export function buyPlain(name:string,cost:number,note:string,own:()=>void,save:()=>boolean,redraw:()=>void){
 const d=document.createElement("dialog");d.className="paperInfo paySheet"
 const h=document.createElement("h3"),p=document.createElement("strong"),buy=document.createElement("button"),x=document.createElement("button")
 h.textContent=name;p.className="payPrice";p.textContent=won(cost);buy.type=x.type="button";buy.dataset.pay="buy";x.textContent="닫기";x.onclick=()=>d.close()
 buy.textContent=localOrders?"가상 구매":selling()?"구매하기":closedText;buy.disabled=!selling()
 buy.onclick=async()=>{
  if(buy.disabled)return
  buy.disabled=true
  if(localOrders){pay(cost);own();save();redraw();d.close();return}
  const result=await purchase(skuFor(stepFor(cost)),note,stepFor(cost))
  if(result==="closed"){buy.disabled=false;return}
  redraw();d.close();if(result!=="done")troubled(result)
 }
 d.append(h,p,buy,x);d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
let first:Slot|undefined
export function bundleButton(save:()=>boolean,redraw:()=>void){
 const b=document.createElement("button");b.type="button";b.id="openBundle"
 b.innerHTML="<b>세트 만들기</b><span>담을수록 할인 · 최대 30%</span>"
 b.onclick=()=>open(save,redraw);return b
}
function open(save:()=>boolean,redraw:()=>void){
 const d=document.createElement("dialog");d.id="bundle"
 d.innerHTML='<header><b>세트 만들기</b><button type="button" class="shut">닫기</button></header><canvas class="show" width="760" height="380"></canvas><div class="ready" role="group" aria-label="추천 세트"></div><div class="slots" role="tablist"></div><div class="goods"></div><footer><ol></ol><p></p><button type="button" class="buy"></button></footer>'
 const q=<T extends Element>(s:string)=>d.querySelector<T>(s)!
 let paying=false
 const list=goods();let slot:Slot=first??"cut",picks:Picks={...kept};first=undefined
 if(!Object.keys(picks).length)picks={...presets[0][1]}
 const same=(p:Picks)=>slots.every(([s])=>p[s]===picks[s])
 const warm=(p:Picks)=>{if(p.look)warmCoat(p.look);if(p.cut)warmStrip(p.cut);if(p.mount)void foldedArt(+p.mount).catch(()=>{});for(const id of [p.hit,p.digits])if(id)warmTool(id)}
 function draw(){
  kept=picks;warm(picks)
  q(".ready").replaceChildren(...presets.map(([name,p])=>{
   const b=document.createElement("button");b.type="button";b.textContent=name;b.setAttribute("aria-pressed",String(same(p)))
   b.onclick=()=>{picks={...p};draw()};return b}))
  q(".slots").replaceChildren(...slots.map(([s,label])=>{
   const b=document.createElement("button"),name=list[s].find(v=>v[0]===picks[s])?.[1]
   b.type="button";b.setAttribute("role","tab");b.setAttribute("aria-selected",String(s===slot));b.dataset.on=String(!!name)
   b.innerHTML="<b>"+label+"</b><small>"+(name?"담음":"비었음")+"</small>";b.onclick=()=>{slot=s;draw()};return b}))
  q(".goods").replaceChildren(...list[slot].map(([id,name])=>{
   const b=document.createElement("button"),cv=document.createElement("canvas"),here=slot,mine=owns(slot,id)
   cv.width=220;cv.height=150;b.type="button";b.dataset.id=id;b.setAttribute("aria-pressed",String(picks[slot]===id))
   const n=document.createElement("strong");n.textContent=name;const w=document.createElement("small");w.textContent=mine?"보유":won(pieceWon(slot,id))
   b.append(cv,n,w);if(here==="look")warmCoat(id);if(here==="mount")void foldedArt(+id).catch(()=>{});if(here==="cut")warmStrip(id);if(here==="hit"||here==="digits")warmTool(id)
   for(const ms of [0,140,500,1200])setTimeout(()=>{if(cv.isConnected)thumb(cv,here,id)},ms)
   b.onclick=()=>{const next={...picks};if(next[here]===id)delete next[here];else next[here]=id;picks=next;const top=q(".goods").scrollTop;draw();q(".goods").scrollTop=top};return b}))
  const b=bill(picks),whole=ensemble(picks.look??"",picks.cut??"")
  q("ol").replaceChildren(...[2,3,4,5,6].map(n=>{const li=document.createElement("li");li.textContent=n+"개 "+Math.round(off[n]*100)+"%";li.dataset.on=String(b.count===n);return li}))
  const p=q<HTMLElement>("footer p"),next=b.count<6?off[Math.max(2,b.count+1)]:0
  p.innerHTML=(b.rate&&b.full?"<s>"+won(b.full)+"</s> ":"")+"<b>"+won(b.total)+"</b>"+(b.rate&&b.full?" <em>"+won(b.full-b.total)+" 할인</em>":"")
   +(next&&b.count?"<small>"+(b.count<2?2-b.count:1)+"개 더 담으면 "+Math.round(next*100)+"%</small>":"<small>"+(b.count?"가장 큰 할인":"담은 것이 없습니다")+"</small>")+(whole?"<small class=\"perk\">한 벌 특전 · 전용 무기, 등장, 결정타</small>":"")
  const buy=q<HTMLButtonElement>(".buy");buy.disabled=paying||!b.count||!selling()&&b.fresh>0
  buy.textContent=paying?"결제 확인 중":!b.count?"골라 담아 주세요":!b.fresh?"한 벌 장착":localOrders?"가상 구매 · 바로 장착":selling()?"구매하고 장착":closedText
 }
 function put(){
  dress(picks,bill(picks).total);save();redraw();d.close()
 }
 q<HTMLButtonElement>(".buy").onclick=async()=>{
  const b=bill(picks),buy=q<HTMLButtonElement>(".buy");if(!b.count||buy.disabled)return
  if(!b.fresh||localOrders)return void put()
  // The note freezes the basket: whatever is tapped while the store is open changes nothing that was paid for.
  paying=true;buy.disabled=true;buy.textContent="결제 확인 중"
  const result=await purchase(skuFor(b.total),noteOf(picks),b.total)
  paying=false
  if(result==="closed")return draw()
  redraw();d.close();if(result!=="done")troubled(result)
 }
 q<HTMLButtonElement>(".shut").onclick=()=>d.close()
 d.onclose=()=>d.remove()
 document.body.append(d);draw();d.showModal()
 const show=q<HTMLCanvasElement>(".show"),t0=performance.now()
 const loop=(now:number)=>{if(!d.isConnected)return;stage(show,picks,now-t0);requestAnimationFrame(loop)}
 requestAnimationFrame(loop)
}
