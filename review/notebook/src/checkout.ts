import {store} from "./payment.js"
import {saveKey} from "./receipts"
import {state as s} from "./state"

// Money and goods never travel together, so every purchase is written down in three steps:
// what was asked for (before paying), what was handed over (saved with the token), then the store is told.
// A purchase cut off between any two steps is picked up again by settle().
export type Receipt={token:string,sku:string,note:string,price:number,month:string}
type Ask={sku:string,note:string,price:number}
type Book=typeof s.trialBook&{sets?:Receipt[]}
const askKey=saveKey+".basket"
const month=()=>new Date(Date.now()+32400000).toISOString().slice(0,7)
const book=()=>s.trialBook as Book
export const receipts=()=>Array.isArray(book().sets)?book().sets!:[]
const delivered=(token:string)=>receipts().some(r=>r.token===token)||s.trialBook.orders.some(o=>o.token===token)
function asked():Ask[]{try{const a=JSON.parse(localStorage.getItem(askKey)||"[]");return Array.isArray(a)?a:[]}catch{return []}}
function setAsked(list:Ask[]){try{localStorage.setItem(askKey,JSON.stringify(list.slice(-8)))}catch{}}
const forget=(sku:string)=>setAsked(asked().filter(a=>a.sku!==sku))

// The first word of a note names the counter that knows how to hand the goods over.
type Giver=(rest:string,receipt:Receipt)=>boolean
const givers=new Map<string,Giver>()
export function counter(name:string,give:Giver){givers.set(name,give)}
let save=()=>false
export function openTill(keep:()=>boolean){save=keep}

// Hands the goods over once per token. Only a saved hand-over is reported back to the store.
function handOver(token:string,ask:Ask){
 if(!token)return false
 if(!delivered(token)){
  const cut=ask.note.indexOf("|"),give=givers.get(ask.note.slice(0,cut))
  const receipt={token,sku:ask.sku,note:ask.note,price:ask.price,month:month()}
  if(!give||!give(ask.note.slice(cut+1),receipt))return false
  if(!delivered(token))book().sets=[...receipts(),receipt]
 }
 if(!save())return false
 forget(ask.sku)
 void store()?.finish(token)?.catch?.(()=>{})
 return true
}
export type Result="done"|"closed"|"later"|"recovered"|"unsure"
export const trouble=(r:string)=>r==="recovered"?"끊겼던 이전 구매를 먼저 전달했습니다. 이번 결제는 진행하지 않았습니다."
 :r==="unsure"?"구매 확인이 늦어지고 있습니다. 다시 결제하지 말고 잠시 뒤 게임을 다시 열어 주세요."
 :"결제는 확인했지만 저장하지 못했습니다. 게임을 다시 열면 이어서 받습니다."
let busy=false
export async function purchase(sku:string,note:string,price:number):Promise<Result>{
 const shop=store();if(!shop||busy)return "closed"
 busy=true
 try{
  const ask={sku,note,price}
  // An earlier purchase that never arrived comes first: the store would refuse to sell it again,
  // and the player may be trying to buy the very same thing twice.
  const before=await sweep();if(before.found)return "recovered";if(before.down)return "unsure"
  setAsked([...asked().filter(a=>a.sku!==sku),ask])
  const paid=await shop.buy(sku,note).catch(()=>undefined)
  // null is a clear "no". Anything else that failed may still have been charged, so the note stays.
  if(paid===null)forget(sku)
  if(paid===undefined)return (await sweep()).found?"done":"unsure"
  if(!paid)return "closed"
  return handOver(paid.token,ask)?"done":"later"
 }finally{busy=false}
}
async function sweep(){
 const shop=store();if(!shop?.pending)return {found:0,unknown:0,down:false}
 let list;try{list=await shop.pending()}catch{return {found:0,unknown:0,down:true}}
 let found=0,unknown=0
 for(const p of list){
  if(!p?.token)continue
  if(delivered(p.token)){if(save()){void shop.finish(p.token)?.catch?.(()=>{});forget(p.sku)}continue}
  const memo=asked().find(a=>a.sku===p.sku),won=/^won_(\d+)$/.exec(p.sku)
  const note=p.note||memo?.note
  if(note&&handOver(p.token,{sku:p.sku,note,price:memo?.price??(won?+won[1]:0)}))found++
  else unknown++
 }
 return {found,unknown,down:false}
}
export async function settle(){
 if(busy)return {found:0,unknown:0}
 busy=true
 try{return await sweep()}finally{busy=false}
}
// A new phone: everything this account was given before, once each.
export async function recollect(){
 const shop=store();if(!shop?.kept)return 0
 let n=0;for(const p of await shop.kept().catch(()=>[]))if(p.token&&p.note&&!delivered(p.token)&&handOver(p.token,{sku:p.sku,note:p.note,price:p.price??0}))n++
 return n
}
