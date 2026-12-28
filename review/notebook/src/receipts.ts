import {products} from "./tariff.js"
import type {Ledger} from "./shopPlan"
import {WEAPONS} from "./registry"

// Local provider only. Never accept these exports as store receipts.
import {saveKey} from "./keys"
export {saveKey}
export const archiveKey=saveKey+".local-orders-v1"
const uint=(x:number)=>Number.isSafeInteger(x)&&x>=0
// Free appearance ownership follows the saved win count. It is never an order.
// A first walk meets some three hundred officers, so the small pieces come early on and one large piece every fifty wins.
const freeWins=new Map<string,number>([
 ["red",40],["ink",40],["blue",40],["double",40],["tide",80],
 ["rift",150],["15",200],["axis",250],["14",300],["16",350]
])
export const cosmeticWins=(id:string)=>freeWins.get(id)
export const earnedCosmetic=(id:string,b:Ledger)=>(b.bosses??0)>=(cosmeticWins(id)??Infinity)
export function validBook(b:Ledger){
 if(!b||!Array.isArray(b.orders)||!uint(b.spent)||!uint(b.bosses??0)||typeof b.style!=="string")return false
 
 if(b.ranks&&Object.entries(b.ranks).some(([id,n])=>!WEAPONS.some(w=>w.id===id)||!uint(n)))return false
 const seen=new Set<string>()
 let passes=Math.floor((b.bosses??0)/5)
 for(const [i,o] of [...b.orders,...(b.pending?[b.pending]:[])].entries()){
   if(!o||o.id!==i+1||!uint(o.price)||typeof o.month!=="string"||!products.some(x=>x.id===o.sku))return false
   if(o.sku==="first"?i!==0||o.item!=="red":o.sku==="draw"?!products.some(x=>x.id===o.item&&x.pool):o.item!==o.sku)return false
   if(o.item!=="pass"&&seen.has(o.item))return false
   seen.add(o.item)
   if(i<b.orders.length&&(o.sku==="first"||o.item==="pass"))passes++
 }
 return b.spent<=passes&&(!b.style||["red","ink","blue","double"].includes(b.style)&&((b.bosses??0)>=5||b.orders.some(o=>o.item===b.style)))
}
export function readArchive(raw:string|null){
 try{
   const a=JSON.parse(raw||"null")
   return a?.format===archiveKey&&validBook(a.book)?a.book as Ledger:null
 }catch{return null}
}
export function snapshot(b:Ledger){return JSON.stringify({format:archiveKey,book:b})}
export function mirrorBook(b:Ledger){
 if(!b.orders.length&&!b.pending&&!b.spent&&!b.bosses)return
 if(!validBook(b))throw Error("invalid order")
 const data=snapshot(b)
 if(localStorage.getItem(archiveKey)!==data)localStorage.setItem(archiveKey,data)
}
export function successor(current:Ledger,next:Ledger){
 if(!validBook(next)||next.orders.length<current.orders.length||next.spent<current.spent||(next.bosses??0)<(current.bosses??0))return false
 const a=[...current.orders,...(current.pending?[current.pending]:[])]
 const b=[...next.orders,...(next.pending?[next.pending]:[])]
 return a.every((o,i)=>b[i]&&o.id===b[i].id&&o.item===b[i].item&&o.sku===b[i].sku&&o.month===b[i].month&&o.price===b[i].price)
}
