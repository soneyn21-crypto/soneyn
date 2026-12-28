import {state} from "./state"
import {secondOpen,secondGoods} from "./volume"
// The shop shows one department at a time, and inside it one volume at a time, so a new notebook adds one word to a row, not a wall of cards.
const wings:[string,string[]][]=[["장비",["weapons","armor","shields","parts"]],["꾸미기",["skins","horses","slashes","trails","case"]],["특별",["special"]]]
export const wingOf=(tab:string)=>wings.find(w=>w[1].includes(tab))![0]
export const volumeNames=["전체","1권 삼국지","2권 저승길","공용"]
// Things that belong to one story. Everything else is shared by all volumes.
export const secondMounts=new Set([26,27])
const firstLooks=(id:string)=>/^guise\d|^(whiteDragon|changshan|dian|xu|caoHero|liuHero|ce|liao|xiang)$/.test(id)
export function volumeOf(tab:string,id:string):number{
 if(tab==="horses")return +id<14?1:secondMounts.has(+id)?2:3
 if(secondGoods.has(tab==="slashes"?"cut-"+id:id))return 2
 return tab==="skins"&&firstLooks(id)?1:3
}
let chosen=0
const last:Record<string,string>={"장비":"weapons","꾸미기":"skins","특별":"special"}
export const byVolume=()=>secondOpen()&&!state.inventory&&["skins","horses","slashes","trails"].includes(state.activeTab)
export function arrange(container:HTMLElement,redraw:()=>void){
 const tabs=document.querySelector<HTMLElement>(".shop-tabs")!,here=wingOf(state.activeTab);last[here]=state.activeTab
 let row=document.querySelector<HTMLElement>(".wings")
 if(!row){row=document.createElement("div");row.className="wings";tabs.before(row)}
 row.replaceChildren(...wings.filter(w=>!state.inventory||w[0]!=="특별").map(([name])=>{
  const b=document.createElement("button");b.type="button";b.textContent=name;b.setAttribute("aria-pressed",String(name===here))
  b.onclick=()=>{if(name!==here)document.querySelector<HTMLButtonElement>('.shop-tab[data-tab="'+last[name]+'"]')!.click()}
  return b
 }))
 const show=document.querySelector(".shop-panel > .shopPreviews");if(show)row.after(show)
 const mine=wings.find(w=>w[0]===here)![1]
 for(const t of tabs.querySelectorAll<HTMLElement>(".shop-tab")){t.style.display=mine.includes(t.dataset.tab!)?"":"none";t.style.order=String(mine.indexOf(t.dataset.tab!))}
 tabs.style.display=mine.length>1?"":"none"
 if(!byVolume())return
 const cards=[...container.querySelectorAll<HTMLElement>(".item-card")],of=(c:HTMLElement)=>volumeOf(state.activeTab,c.dataset.mount??c.dataset.item??"")
 const kinds=[...new Set(cards.map(of))].sort();if(kinds.length<2)return
 const now=kinds.includes(chosen)?chosen:0
 for(const c of cards)if(now&&of(c)!==now){(c.closest(".gearItem")??c).remove()}
 for(const h of container.querySelectorAll<HTMLElement>(".seriesTitle,.gradeHeading")){
  let n=h.nextElementSibling;while(n&&!n.matches(".item-card,.gearItem,.seriesTitle,.gradeHeading"))n=n.nextElementSibling
  if(!n?.matches(".item-card,.gearItem"))h.remove()
 }
 // The number in a heading counts what is left on the shelf, not what stood there before the volume was chosen.
 for(const h of container.querySelectorAll<HTMLElement>(".gradeHeading[data-name]")){let k=0,e=h.nextElementSibling;while(e&&!e.matches(".seriesTitle,.gradeHeading")){k+=+e.matches(".item-card,.gearItem");e=e.nextElementSibling}h.textContent=h.dataset.name+" "+k}
 const bar=document.createElement("div");bar.className="families volumes"
 for(const k of [0,...kinds]){
  const b=document.createElement("button");b.type="button";b.textContent=volumeNames[k];b.setAttribute("aria-pressed",String(k===now))
  b.onclick=()=>{chosen=k;redraw()};bar.append(b)
 }
 container.prepend(bar)
}
