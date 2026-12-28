import {given} from "./parcel"
import {unveil} from "./unveil"
import {coats} from "./goods"
import {coatIds,coatNames} from "./coats"
import {state as s} from "./state"
import {cosmeticWins,earnedCosmetic,saveKey,archiveKey,readArchive,successor,snapshot} from "./receipts"
import {products} from "./tariff.js"
import {approve,localOrders,selling,store,closedText} from "./payment.js"
import {information} from "./policy"
import {bonus} from "./benefits"
import {patronStrip} from "./patron"
import {isPurse,fill,purses,paintPurse,ticketGems} from "./purse"
import {lasting} from "./tariff.js"
import {gold} from "./currency"
import {legendary,soldLooks} from "./registry"
import {pieceWon} from "./tariff.js"
import {counter,openTill,purchase,recollect,settle,trouble} from "./checkout"
export const filming=new URLSearchParams(location.search).get("trailer")==="1"
export const profileKey=filming?"notebook.trailer.temporary":saveKey
type Order={id:number,sku:string,item:string,price:number,month:string,token?:string}
export type Ledger={orders:Order[],pending?:Order,style:string,spent:number,bosses?:number,ranks?:Record<string,number>}
type Product=typeof products[number]
const month=()=>new Date(Date.now()+32400000).toISOString().slice(0,7)
const book=()=>s.trialBook
const orders=()=>book().orders
const count=(sku:string)=>orders().filter(o=>o.sku===sku&&(sku!=="pass"||o.month===month())).length
export const vouchers=()=>count("first")+orders().filter(o=>o.sku==="pass").length+Math.floor((book().bosses??0)/5)-book().spent
const owns=(id:string)=>earnedCosmetic(id,book())||orders().some(o=>o.item===id)||s.ownedSkins.has(id)||s.ownedTrails.has(id)||s.ownedHorses.has(id)||legendary.has(id)&&s.ownedWeapons.has(id)
export const adFree=()=>orders().some(o=>o.item==="clear")||given("clear")
export const hasDoodle=()=>orders().some(o=>o.item==="scrawl")||given("scrawl")
const won=(n:number)=>n.toLocaleString("ko-KR")+"원"
const product=(id:string)=>products.find(x=>x.id===id)!
// Colour swaps of the same numerals. Owners keep them; nobody is sold or dealt one again.
const retired=new Set(["ink","blue","double"])
// Sold one by one, never part of a draw.
const famous=(id:string)=>single(id)||["axis","rift","14","15","16"].includes(id)
const single=(id:string)=>legendary.has(id)||soldLooks.has(id)
const pityItem="axis",pity=6
function pool(){
 const eligible=products.filter(x=>x.pool&&!retired.has(x.id)&&!owns(x.id)&&hasArt(x))
 return count("draw")>=pity-1&&eligible.some(x=>x.id===pityItem)?[product(pityItem)]:eligible
}
export const amountDue=(id:string)=>Math.max(0,product(id).price-(id===pityItem?count("draw")*product("draw").price:0))
const left=(p:Product)=>isPurse(p.id)?1:p.id==="draw"?products.filter(x=>x.pool&&!retired.has(x.id)&&!owns(x.id)&&hasArt(x)).length:p.id==="first"&&(orders().length>0||owns("red"))?0:owns(p.id)&&p.id!=="pass"?0:Math.max(0,p.limit-count(p.id))
// Anything bought is written down before the store is told it arrived.
export const keep=()=>commit()
let commit=()=>false,refresh=()=>{},paint:(c:HTMLCanvasElement,id:string,t:number)=>void
let group="추천"
// Near relations share a door, so the row stays short.
const doors:[string,string[]][]=[["추천",["추천"]],["명검",["명검"]],["외형",["장수 외형","탈것"]],["꾸미기",["꾸미기"]],["재화",["재화"]]]
const doorOf=(g:string)=>doors.find(d=>d[1].includes(g))??[g,[g]] as [string,string[]]
function grant(id:string){
 if(["axis","rift"].includes(id))s.ownedSkins.add(id)
 if(legendary.has(id))s.ownedWeapons.add(id)
 if(soldLooks.has(id))s.ownedSkins.add(id)
 if(id==="tide")s.ownedTrails.add(id)
 if(["14","15","16"].includes(id))s.ownedHorses.add(id)
}
export function grantEarnedCosmetics(){
 if(filming)return
 for(const p of products)if(p.pool&&earnedCosmetic(p.id,book()))grant(p.id)
 for(const o of orders())if(single(o.item))grant(o.item)
}
export function unlockLabel(id:string){
 const target=cosmeticWins(id)
 return target?"장수전 "+Math.min(book().bosses??0,target)+"/"+target+"승":"미리보기"
}
function equip(id:string){
 if(["axis","rift"].includes(id)||soldLooks.has(id)){s.showSkin=true;s.equippedSkin=id}
 else if(legendary.has(id))s.equippedWeapon=id
 else if(id==="tide")s.equippedTrail=id
 else if(["14","15","16"].includes(id)){s.mount=true;s.horse=Number(id)}
 else if(id==="scrawl")window.dispatchEvent(new Event("doodleStyle"))
 else if(id==="clear")window.dispatchEvent(new Event("masterStyle"))
 else book().style=id
}
function button(label:string,key:string,fn:()=>void){
 const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.pay=key
 b.onclick=()=>{if(b.isConnected)fn()};return b
}
function text(d:HTMLElement,label:string){const p=document.createElement("p");p.textContent=label;d.append(p)}
function dialog(title:string){
 const d=document.createElement("dialog");d.className="paperInfo paySheet"
 const h=document.createElement("h3");h.textContent=title;d.append(h)
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
 return d
}
function close(d:HTMLDialogElement){d.append(button("닫기","close",()=>d.close()))}
function message(label:string){const d=dialog(label);close(d)}
function persist(){
 if(commit())return true
 const d=dialog("저장하지 못했습니다");text(d,"다른 창이나 저장 공간을 확인해 주세요.")
 d.onclose=()=>location.reload();close(d);return false
}
// Orders are numbered in sequence and the welcome pack may only be the first, or the whole save is refused.
function enter(o:Omit<Order,"id">){
 if(o.item!=="pass"&&orders().some(x=>x.item===o.item))return
 const next={...o,id:0}
 if(o.sku==="first")orders().unshift(next);else orders().push(next)
 orders().forEach((x,i)=>x.id=i+1)
}
let restoring=false
counter("item",(id,r)=>{
 if(!product(id)||id==="draw")return false
 // Spent money is not given back on another phone; only things are.
 if(isPurse(id)&&restoring)return false
 if(isPurse(id)){fill(id,r.price);return true}
 const item=id==="first"?"red":id
 enter({sku:id,item,price:r.price,month:r.month,token:r.token});grant(item)
 return true
})
function deliver(){
 const o=book().pending
 if(!o)return
 if(!orders().some(x=>x.id===o.id))orders().push(o)
 delete book().pending;grant(o.item)
 if(!persist())return
 if(o.token)void store()?.finish(o.token)
 refresh();got(o)
}
const entrance=(id:string)=>unveil([{kind:legendary.has(id)?"weapon":["14","15","16"].includes(id)?"mount":"look",id}],persist,refresh)
function got(o:Order){
 if(famous(o.item)&&!filming)return entrance(o.item)
 const d=dialog("획득 완료")
 text(d,product(o.item).name+(o.sku==="first"?" + 무기 전수권 1장":""))
 if(o.item==="pass"||o.sku==="first")text(d,"보유 전수권 "+vouchers()+"장 · 3장으로 확정 강화 +1")
 if(o.item!=="pass")d.append(button(o.item==="clear"?"명화로 바꾸기":o.item==="scrawl"?"낙서로 바꾸기":"지금 장착","equip",()=>{equip(o.item);if(persist()){d.close();refresh()}}))
 close(d)
}
export function recoverBook(){
 if(filming)return
 const copy=localOrders?readArchive(localStorage.getItem(archiveKey)):null
 if(copy&&successor(book(),copy)&&(copy.orders.length>orders().length||copy.spent>book().spent||copy.pending&&!book().pending||(copy.bosses??0)>(book().bosses??0)))s.trialBook=copy
 grantEarnedCosmetics()
 if(!localOrders)return
 for(const o of orders())grant(o.item)
 for(const [weapon,n] of Object.entries(book().ranks??{})){
   s.upgrades[weapon]=Math.max(s.upgrades[weapon]??0,n)
 }
}
function importBook(parent:HTMLDialogElement){
 const input=document.createElement("input");input.type="file";input.accept=".json,application/json"
 input.onchange=async()=>{
   const file=input.files?.[0];if(!file)return
   try{
     const data=file.size<2000000?readArchive(await file.text()):null
     if(!data||!successor(book(),data))return message("다른 기록이거나 오래된 파일입니다.")
     const d=dialog("구매 기록 "+data.orders.length+"건")
     text(d,"현재 진행도는 유지됩니다. 사용한 전수권은 다시 지급되지 않습니다.")
     d.append(button("불러오기","load",()=>{
       if(!successor(book(),data)||!d.open)return
       d.close();parent.close();s.trialBook=data
       if(persist())restore()
     }));close(d)
   }catch{message("백업 파일을 읽을 수 없습니다.")}
 }
 input.click()
}
function restore(){
 if(!localOrders)return void restoreStore()
 try{recoverBook()}catch{return message("저장 공간을 확인하세요.")}
 if(book().pending)return deliver()
 for(const o of orders())grant(o.item)
 if(!persist())return
 refresh()
 const d=dialog("구매 복원 · "+orders().length+"건")
 text(d,"브라우저 데이터를 지우거나 기기를 바꾸기 전에 구매 기록을 파일로 보관하세요. 전투 진행도는 제외됩니다.")
 if(orders().length){
   const a=document.createElement("a");a.textContent="구매 기록 저장";a.download="notebook-orders.json"
   a.href=URL.createObjectURL(new Blob([snapshot(book())],{type:"application/json"}));d.append(a)
   d.addEventListener("close",()=>URL.revokeObjectURL(a.href))
 }
 d.append(button("파일에서 복원","import",()=>importBook(d)));close(d)
}
// Lasting goods come back from the store account itself.
async function restoreStore(){
 const shop=store();if(!shop)return message(closedText)
 const late=await settle()
 let list:string[];try{list=await shop.owned()}catch{refresh();return message("스토어에 연결하지 못했습니다. 잠시 후 다시 눌러 주세요.")}
 let n=0
 for(const id of list){
  if(!product(id)||id==="draw"||id==="pass"||orders().some(o=>o.sku===id))continue
  const item=id==="first"?"red":id
  enter({sku:id,item,price:product(id).price,month:month()});grant(item);n++
 }
 if(n&&!persist())return
 restoring=true;try{n+=late.found+await recollect()}finally{restoring=false}
 refresh();message(late.unknown?"확인이 필요한 결제가 "+late.unknown+"건 있습니다. 문의해 주세요.":n?"구매 "+n+"건을 되찾았습니다.":"되찾을 구매가 없습니다.")
}
// Whatever was paid for but never arrived is handed over as soon as the store answers.
async function catchUp(){
 if(localOrders||filming||!store())return
 const {found}=await settle();if(!found)return
 refresh();message("끊겼던 구매 "+found+"건을 전달했습니다.")
}
function odds(){
 const d=dialog("다음 한 장의 확률"),list=pool()
 for(const p of list)text(d,p.name+" · 1/"+list.length+" ("+Number((100/list.length).toFixed(3))+"%)")
 if(!list.length)text(d,"모든 상품을 모았습니다.")
 text(d,"중복 없음 · "+pity+"회 내 "+product(pityItem).name+" 보장")
 if(localOrders)text(d,"화첩 구매액만큼 청람 단품 할인")
 close(d)
}
const paths=new Set((Object.keys(purses).join(" ")+" "+[...legendary,...soldLooks].join(" ")+" clear scrawl axis rift 14 15 16 pass draw tide double ink red blue first").split(" "))
const hasArt=(p:Product)=>p.art==="canvas://"+p.id&&paths.has(p.id)&&(!retired.has(p.id)||orders().some(o=>o.item===p.id))
function picture(p:Product,animate=false){
 const c=document.createElement("canvas");c.width=480;c.height=260;c.className="giftArt";c.setAttribute("aria-label",p.name)
 const frame=(ms:number)=>{if(!c.isConnected)return;paint(c,p.art.slice(9),ms/1000);if(animate)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);return c
}
// A purse is a till of its own: no ownership, no limit, only what goes in.
function pour(p:Product){
 const d=dialog(p.name),[coins,gems]=purses[p.id];d.classList.add("prime")
 d.append(picture(p));text(d,[coins?gold(coins,true):"",gems?"보석 +"+gems:""].filter(Boolean).join(" · "))
 d.append(Object.assign(document.createElement("strong"),{className:"payPrice",textContent:won(p.price)}))
 // Until the ledger knows a purse can be bought twice, the counter for it stays shut.
 const open=localOrders||selling()&&!lasting(p.id),buy=button(localOrders?"가상 구매":open?"구매하기":closedText,"buy",()=>void run());buy.disabled=!open
 const run=async()=>{
  if(buy.disabled)return
  buy.disabled=true
  const before=[s.coins,s.diamonds];let result="done"
  if(localOrders){fill(p.id,p.price);if(!persist())return}
  else{buy.textContent="결제 확인 중";result=await purchase(p.id,"item|"+p.id,p.price);if(result==="closed"){buy.disabled=false;buy.textContent="구매하기";return}}
  d.close();refresh()
  if(result!=="done")return message(trouble(result))
  const done=dialog("채워졌습니다");done.classList.add("prime");done.append(picture(p))
  if(coins)text(done,"금화 "+before[0].toLocaleString("ko-KR")+" → "+s.coins.toLocaleString("ko-KR"))
  if(gems)text(done,"보석 "+before[1].toLocaleString("ko-KR")+" → "+s.diamonds.toLocaleString("ko-KR"))
  close(done)
 }
 d.append(buy);text(d,"산 재화를 하나도 쓰지 않았다면 7일 안에 환불받을 수 있습니다.");text(d,"미성년자는 부모님(법정대리인) 동의가 있어야 살 수 있습니다.");close(d)
}
function gemDesk(root:HTMLElement){
 const box=document.createElement("section");box.className="gemDesk"
 const has=document.createElement("b");has.textContent="보석 "+s.diamonds.toLocaleString("ko-KR");box.append(has)
 for(const n of [1,10]){const b=button("강화권 "+n+"장 · 보석 "+n*ticketGems,"gem"+n,()=>{if(s.diamonds<n*ticketGems)return;s.diamonds-=n*ticketGems;s.tickets+=n;if(persist())refresh()});b.disabled=s.diamonds<n*ticketGems;box.append(b)}
 for(const [n,cost] of [[1,10],[5,40]]){const b=button("부활권 "+n+"장 · 보석 "+cost,"life"+n,()=>{if(s.diamonds<cost)return;s.diamonds-=cost;s.lives+=n;if(persist())refresh()});b.disabled=s.diamonds<cost;box.append(b)}
 const own=document.createElement("small");own.textContent="가진 부활권 "+s.lives+"장 · 가진 강화권 "+s.tickets+"장";box.append(own)
 const line=document.createElement("small");line.textContent="보석은 새 이야기를 하나 끝낼 때마다 10개씩 얻습니다";box.append(line);root.append(box)
}
export function offer(id:string){
 const p=product(id)
 if(p&&isPurse(id))return pour(p)
 if(!p||!hasArt(p)||id==="draw"&&!localOrders)return
 if(localOrders&&book().pending)return restore()
 const d=dialog(p.name)
 d.append(picture(p,true));text(d,p.description)
 if(id==="draw"){
   text(d,"장수전을 거듭 이기면 같은 꾸미기를 모두 얻을 수 있습니다.")
   d.append(button("확률","odds",odds))
 }
 if(id==="clear"){text(d,"쓰러졌을 때 부활, 강화 실패 되찾기, 승리·출석·방치·전쟁 추가 보상을 모두 광고 없이 바로 받습니다.");text(d,"부활과 강화 되찾기는 하루 횟수도 두 배입니다.");text(d,"한 번 사면 계속 유지됩니다.")}
 if(id==="first")text(d,"장수전 "+cosmeticWins("red")+"승으로 홍인 숫자를 얻을 수 있습니다.")
 if(p.pool&&!owns(id))text(d,unlockLabel(id)+" · 달성하면 무료 해금")
 if(id==="pass")text(d,(selling()?"이번 달 남은 "+left(p)+"회 · ":"")+"장수전 5승마다 무료 1장")
 if(left(p)&&!localOrders){
  const cost=amountDue(id);d.append(Object.assign(document.createElement("strong"),{className:"payPrice",textContent:won(cost)}))
  const buy=button(selling()?"구매하기":closedText,"buy",()=>void checkout())
  buy.disabled=!selling()
  const checkout=async()=>{
   if(buy.disabled||!d.open||!left(p)||book().pending)return
   buy.disabled=true;buy.textContent="결제 확인 중"
   const result=await purchase(id,"item|"+id,cost)
   if(result==="closed"){buy.disabled=false;buy.textContent="구매하기";return}
   d.close();refresh()
   if(result==="done")got(orders().filter(o=>o.sku===id).pop()!)
   else message(trouble(result))
  }
  d.append(buy)
 }
 else if(left(p)){
 const cost=amountDue(id)
 if(cost)text(d,won(cost))
 text(d,"가상 주문이며 청구되지 않습니다.")
 const buy=button("가상 주문","approve",()=>{
 if(!d.open||!left(p)||cost!==amountDue(id)||book().pending)return
 const list=pool()
 if(id==="draw"&&!list.length)return
 const item=id==="first"?"red":id==="draw"?list[Math.floor(Math.random()*list.length)].id:id
 buy.disabled=true;d.close()
 book().pending=approve({id:orders().length+1,sku:id,item,price:cost,month:month()})
 if(persist())deliver()
 })
 d.append(buy)
 }else if((p.pool||single(id))&&owns(id))d.append(button("장착하기","equip",()=>{equip(id);if(persist()){refresh();d.close()}}))
 else text(d,"남은 0회")
 close(d)
}
// One ticket at a time, three a day.
function ticketGift(root:HTMLElement){
 const b=button("","ticketGift",()=>{});b.className="ticketGift"
 bonus(b,"ticket",1,commit,{unit:"강화권 1장",pay:n=>{s.tickets+=n}})
 if(!b.hidden)root.append(b)
}
const coatLines:Record<string,string>=Object.fromEntries(coats.map(q=>[q.id,q.say]))
let lookCounter:(id:string,save:()=>boolean,redraw:()=>void)=>void=()=>{}
export const setLookCounter=(fn:typeof lookCounter)=>{lookCounter=fn}
export function special(root:HTMLElement,draw:typeof paint){
 paint=draw
 const bar=document.createElement("div");bar.className="specialTabs"
 const inside=doorOf(group)[1]
 for(const [name,kinds] of [...doors,...[...new Set(products.map(p=>p.group))].filter(g=>!doors.some(d=>d[1].includes(g))).map(g=>[g,[g]] as [string,string[]])]){
 if(!kinds.some(k=>k==="추천"||k==="재화"||products.some(p=>p.group===k&&p.id!=="draw")))continue
 const b=button(name,"tab",()=>{group=kinds[0];refresh()});b.dataset.group=kinds[0];b.setAttribute("aria-pressed",String(kinds.includes(group)));bar.append(b)
 }
 root.append(bar)
 if(localOrders){const stamp=document.createElement("small");stamp.textContent="가상 주문 · 결제 없음";stamp.className="devStamp";root.append(stamp)}
 if(inside.includes("추천")){root.append(patronStrip(commit,refresh));ticketGift(root)}
 // The great coats stand at the front of their shelf.
 if(inside.includes("장수 외형"))for(const id of coatIds){
  const k=coatIds.indexOf(id);if(k<0)continue
  const wrap=document.createElement("article"),b=button("",id,()=>s.ownedSkins.has(id)?(s.showSkin=true,s.equippedSkin=id,persist(),refresh()):lookCounter(id,commit,refresh)),c=document.createElement("canvas");wrap.className="gift bundle famous"
  c.width=480;c.height=260;c.className="giftArt";c.setAttribute("aria-label",coatNames[k]);requestAnimationFrame(()=>paint(c,id,.3))
  const title=document.createElement("strong"),seal=document.createElement("span");title.textContent=coatNames[k];seal.textContent=s.showSkin&&s.equippedSkin===id?"입는 중":s.ownedSkins.has(id)?"보유 · 장착":won(pieceWon("look",id))
  b.append(c,title);text(b,coatLines[id]);b.append(seal);wrap.append(b);root.append(wrap)
 }
 for(const p of [...products].sort((a,b)=>+(b.id==="vault")-+(a.id==="vault")).filter(p=>inside.includes(p.group)&&p.id!=="draw"&&hasArt(p))){
 const wrap=document.createElement("article");wrap.className="gift"+(["first","clear","scrawl","vault"].includes(p.id)?" bundle":"")+(isPurse(p.id)?" purse":legendary.has(p.id)?" bundle famous":"")
 const b=button("",p.id,()=>offer(p.id))
 b.append(picture(p))
 const title=document.createElement("strong");title.textContent=p.name;b.append(title)
 text(b,p.description)
 const seal=document.createElement("span")
 seal.textContent=left(p)?won(amountDue(p.id))
    :p.pool||single(p.id)?"보유 · 장착":p.id==="first"?(earnedCosmetic("red",book())?"5승 보상 달성":"첫 구매 한정"):"완료"
 b.append(seal)
 const small=document.createElement("small");small.hidden=p.id==="clear"||p.id==="scrawl"||isPurse(p.id)||single(p.id);small.textContent=(p.id==="pass"?"이번 달 ":"")+"남은 "+left(p)+"회";b.append(small)
 if(p.pool&&left(p)){small.hidden=false;small.textContent="또는 "+unlockLabel(p.id)}
 wrap.append(b)
 if(!left(p)&&!p.pool&&!single(p.id))b.disabled=true
 if(p.id==="draw")wrap.append(button("확률","odds",odds))
 root.append(wrap)
 }
 if(group==="재화")gemDesk(root)
 if(group==="꾸미기"&&book().style)root.append(button("기본 숫자로","default",()=>{book().style="";if(persist())refresh()}))
}
export function initShop(store:()=>boolean,redraw:()=>void,draw:typeof paint){
 commit=store;refresh=redraw;paint=draw
 openTill(store)
 if(!filming&&book().pending)deliver()
 void catchUp();window.addEventListener("studioStoreReady",()=>void catchUp())
 const settings=document.getElementById("settings")!
 {
   settings.append(button(localOrders?"가상 주문 복원":"구매 복원","restore",restore))
   document.getElementById("shopItems")!.after(button(localOrders?"가상 주문 복원":"구매 복원","restore",restore))
 }
 settings.append(information())
}

