import {currentDesk,paintToolHit,toolHitTime} from "./desk"
import {currentSlash,slashTone,swingLive} from "./slashes"
import {EDGES,clearMarks,markCut} from "./edges"
import {fury,furyHit,furyFinish,furyLanded,clearFury,paintFury} from "./fury"
import {clearRelease} from "./release"
import {state} from "./state"
import {schoolOf} from "./affinity"
import {penColor} from "./effectInk"
import {currentEffect} from "./effectLoadout"
import {sprite,hitTime,hitFrame,finishTime,finishFrame,type Name} from "./sprites"
// Painted contact: every solid hit runs through the eight drawings of its weapon school.
type Blow={x:number,y:number,angle:number,at:number,size:number,name:Name,pen:string}
const blows:Blow[]=[]
let end:{x:number,y:number,angle:number,at:number}|undefined
const drawing=(id:string):Name=>{
 const school=schoolOf.get(id)
 return school==="pole"?"thrust":school==="blunt"||school==="ward"?"crush":school==="chain"?"chain":"slash"
}
const pen=()=>{const id=currentEffect("pen");return penColor(id,"#194897")==="#194897"?"default":id}
export function clearBlows(){blows.length=toolHits.length=0;end=undefined;clearMarks();clearFury();clearRelease()}
// The loose doodle edition keeps its own scribbled contact marks.
export const painted=()=>!state.rough&&state.mode!=="battle"
const toolHits:{x:number,y:number,at:number,size:number,angle:number,id:string}[]=[]
export function blow(x:number,y:number,angle:number,id:string,force:number){
 if(!painted()||force<.2)return false
 const tool=currentDesk("hit"),mine=id===state.equippedWeapon,cut=currentSlash()
 if(mine&&fury(cut)){furyHit(cut,x,y,angle,force);if(!tool)return true}
 // Every worn trail opens the body with a hard line of its own.
 if(mine&&cut!=="pen"&&cut!=="first"&&!fury(cut)&&!EDGES.has(cut))markCut(x,y,angle,id,cut,force,slashTone(cut))
 if(tool){
  if(toolHits.length>5)toolHits.shift()
  toolHits.push({x,y,angle:angle+(toolHits.length%3-1)*.5,id:tool,at:state.time,size:(42+44*Math.min(1,force))*(force<1&&state.player&&state.player.dashTime>0?.7:1)})
  return true
 }
 if(EDGES.has(cut)&&mine){markCut(x,y,angle,id,cut,force);return true}
 const name=drawing(id)
 // A drawn beast already fills the page; the hard line is enough on the body.
 if(name==="slash"&&mine&&cut!=="pen"&&cut!=="first")return true
 if(blows.length>4)blows.shift()
 blows.push({x,y,angle,name,pen:pen(),at:state.time,size:(name==="chain"?30:35)+42*Math.min(1,force)*(swingLive()?name==="slash"?.8:.55:1)})
 return true
}
export const landed=()=>furyLanded()||blows.some(b=>state.time-b.at<.2)||toolHits.some(b=>state.time-b.at<.2)
export function finishBlow(x:number,y:number,angle:number){
 if(!painted())return
 const tool=currentDesk("hit")
 if(tool)toolHits.push({x,y,angle,id:tool,at:state.time+.05,size:138})
 if(fury(currentSlash()))furyFinish(currentSlash(),x,y)
 end={x,y,angle,at:state.time}
}
export function paintBlows(c:CanvasRenderingContext2D){
 paintFury(c)
 for(let i=toolHits.length-1;i>=0;i--){
  const b=toolHits[i],age=state.time-b.at
  if(age<0)continue
  if(age>=toolHitTime){toolHits.splice(i,1);continue}
  c.save();c.translate(b.x,b.y);c.rotate(b.angle);paintToolHit(c,b.id,age,b.size);c.restore()
 }
 for(let i=blows.length-1;i>=0;i--){
  const b=blows[i],age=state.time-b.at
  if(age>=hitTime||age<0){blows.splice(i,1);continue}
  const im=sprite(b.name,hitFrame(age),b.pen);if(!im)continue
  c.save();c.translate(b.x,b.y);c.rotate(b.angle)
  // A thrust lands with its point on the target; the others are centred on it.
  c.drawImage(im,-b.size*(b.name==="thrust"?1.38:1),-b.size,b.size*2,b.size*2);c.restore()
 }
}
export function paintFinish(c:CanvasRenderingContext2D){
 if(!end)return
 const age=state.time-end.at
 if(age>=finishTime){end=undefined;return}
 const n=finishFrame(age),im=sprite("finish",n);if(!im)return
 const r=150*(n===2?1.14:n===4?1.1:1)
 c.save();c.translate(end.x,end.y);c.rotate(end.angle+Math.PI/4);c.drawImage(im,-r,-r,r*2,r*2);c.restore()
}
// Decode and print the drawings before the fight, never on the first contact.
export function warmBlows(id:string){
 if(!painted())return
 const names:Name[]=[drawing(id),"finish"],ink=pen()
 for(const [i,name] of names.entries())setTimeout(()=>{for(let n=0;n<8;n++)sprite(name,n,name==="finish"?"default":ink)},60+i*90)
}
