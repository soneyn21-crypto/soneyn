import {swift} from "./swift"
import {state as s} from "./state"
import {person} from "./art"
import {coatOf,coatIds,warmCoat} from "./coats"
import {foldedArt,foldedReady,runAt} from "./folded"
import {seatDecoded,seatOfLook,warmRiders} from "./riding"
import {paintForm,warmSlash} from "./slashes"
import {warmMyth} from "./myth"
import {SKINS} from "./registry"
import {steelSheets} from "./armament"
import {warmPen} from "./ink"
import {heroes,heroInk,type Blow} from "./brutes"
type Pen=CanvasRenderingContext2D
// Wandering masters come dressed and armed from the shop's own shelves, so a player meets a thing before he ever sees its price.
// Whatever they wear is drawn by the same hand that draws the player in it. The admiral is never among them: he is nobody's enemy.
const set=new Set<string>(),asked=new Set<string>()
const lookOf=(id:string)=>SKINS.find(x=>x.id===id)?.look??-1
function fetchHero(id:string){
 if(asked.has(id))return;asked.add(id);const h=heroes[id],look=lookOf(h.look),ride=+h.mount;if(look<0||!coatIds.includes(coatOf(look)??"")||!foldedReady(ride))return
 warmSlash(h.cut);warmMyth(h.weapon)
 void Promise.all([warmCoat(h.look),foldedArt(ride),warmRiders(),seatDecoded(seatOfLook(look)),...steelSheets.map(im=>warmPen(im,false,true))]).then(()=>{setTimeout(()=>rehearse(id),900);setTimeout(()=>set.add(id),2500)}).catch(()=>asked.delete(id))
}
let next=Math.floor(Math.random()*8)
// He tries everything on once behind the page: forging a blade and cutting a saddle seat cost a tenth of a second, which was felt when he rode in.
function rehearse(id:string){const cv=document.createElement("canvas");cv.width=cv.height=300;const c=swift(cv.getContext("2d")!);c.setTransform(2,0,0,2,150,150);for(const m of ["rest","go"] as Blow["m"][]){c.save();try{heroInk.draw(c,id,{m,u:.3,dir:1})}catch{/* he will be drawn when he comes */}c.restore()}}
// The one whose clothes have arrived steps out, and the following one starts dressing.
heroInk.warm=()=>fetchHero(Object.keys(heroes)[next%Object.keys(heroes).length])
heroInk.call=()=>{const ids=Object.keys(heroes),id=ids[next%ids.length];if(!set.has(id)){fetchHero(id);return [...set].pop()}next++;fetchHero(ids[next%ids.length]);return id}
heroInk.draw=(c:Pen,id,b:Blow)=>{
 const h=heroes[id],look=lookOf(h.look),{mount,horse,showSkin,equippedSkin}=s,k=1.42,u=b.u,e=1-(1-Math.min(1,u*2.4))**3
 Object.assign(s,{mount:true,horse:+h.mount,showSkin:true,equippedSkin:h.look})
 c.save();c.scale(b.dir*k,k)
 try{
  const pose={lean:b.m==="draw"?-.14*u:b.m==="strike"?.2*(1-u):.04,angle:b.m==="draw"?-.8-1.1*u:b.m==="strike"?-1.9+2.9*e:-.8,length:.92,width:.95,coil:b.m==="draw"?.5*u:0,stride:b.m==="go"||b.m==="strike"?1:.25,sign:1,trail:0,echo:0,critical:false}
  runAt(b.m==="go"||b.m==="strike"?s.time:.13,()=>person(c,look,0,h.weapon,0,Math.sin(s.time*8),pose,"none","bare","",undefined,false,0,0))
 }finally{Object.assign(s,{mount,horse,showSkin,equippedSkin});c.restore()}
}
heroInk.cut=(c:Pen,id,u,n)=>paintForm(c,heroes[id].cut,heroes[id].weapon,104,n%2?-1:1,u,.3,n)
