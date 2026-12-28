import {tongue} from "./lang"
import {saveKey} from "./receipts"
// The label on the notebook's cover: whose book this is. It stays on this phone and is never sent anywhere.
const key=saveKey+".cover"
export const owner={home:"",name:"",asked:false}
try{const v=JSON.parse(localStorage.getItem(key)??"{}");owner.home=String(v.home??"").slice(0,16);owner.name=String(v.name??"").slice(0,16);owner.asked=!!v.asked}catch{}
const el=(id:string)=>document.getElementById(id)!
export function paintLabel(){el("bookHome").textContent=owner.home;el("bookName").textContent=owner.name;el("bookLabel").classList.toggle("long",owner.home.length+owner.name.length>7)}
export function writeLabel(then=()=>{}){
 const d=el("bookSheet") as HTMLDialogElement,home=el("homeInput") as HTMLInputElement,name=el("nameInput") as HTMLInputElement
 if(tongue!=="ko")home.maxLength=name.maxLength=14
 home.value=owner.home;name.value=owner.name
 d.onclose=()=>{d.onclose=null;if(d.returnValue!=="later"){owner.home=home.value.trim();owner.name=name.value.trim()}owner.asked=true;try{localStorage.setItem(key,JSON.stringify(owner))}catch{}paintLabel();then()}
 d.returnValue="";d.showModal();name.blur();home.blur()
}
// Written later than the cover, on the last page of volume two.
export function keepName(name:string){owner.name=name.slice(0,16);owner.asked=true;try{localStorage.setItem(key,JSON.stringify(owner))}catch{}paintLabel()}
