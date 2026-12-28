import {state} from "./state"
import {saveKey} from "./receipts"

// A new player opens the book at the end of the story: one short fight with the best gear, then page one.
const kit=()=>({equippedWeapon:"skyji",equippedSlash:"dragon",equippedTrail:"graphite",equippedShield:"bare",equippedArmor:"lu",mount:true,horse:18,showSkin:false,master:true,rough:false,
 kit:{...state.kit,helm:4,gloves:3,boots:3,gem:3},desk:{...state.desk,hit:"sumi",digits:"sumi"}})
type Kit=ReturnType<typeof kit>
export const loan={on:false,again:false,stage:1}
let own:Partial<Kit>={},lent:Partial<Kit>={}
export function borrow(){
 if(loan.on)return
 lent=kit();own={}
 for(const k of Object.keys(lent) as (keyof Kit)[])Object.assign(own,{[k]:state[k as keyof typeof state]})
 loan.on=true;Object.assign(state,lent)
}
export function giveBack(){if(loan.on){loan.on=false;state.stage=loan.stage;Object.assign(state,own)}}
// Saves must never contain borrowed gear.
export function asOwner<T>(run:()=>T):T{
 if(!loan.on)return run()
 loan.on=false;Object.assign(state,own)
 try{return run()}finally{loan.on=true;Object.assign(state,lent)}
}
const seenKey=saveKey+".opening"
export function wantsOpening(){
 if(loan.again)return true
 if(state.stage!==1||state.unlocked!==1||state.routes.some(n=>n!==1))return false
 try{return !localStorage.getItem(seenKey)}catch{return false}
}
export function markOpening(){loan.again=false;try{localStorage.setItem(seenKey,"1")}catch{}}
export function firstPage(go:()=>void){
 const d=document.createElement("dialog");d.id="taste"
 d.innerHTML='<p>그보다 한참 전</p><h2>이름 없는 병사가<br>있었다</h2><p>가진 것은 녹슨 칼 한 자루</p><button type="button" class="btn-primary">첫 장 펼치기 ▶</button>'
 d.oncancel=e=>e.preventDefault()
 d.querySelector("button")!.onclick=()=>{d.close();d.remove();go()}
 document.body.append(d);d.showModal()
}
