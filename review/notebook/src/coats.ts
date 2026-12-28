import {still} from "./swift"
import {coatArt,coatCuts} from "./arcSheets"
import {coats,witness,underlay} from "./goods"
import {moonlit} from "./moonlight"
import {state} from "./state"
import {secondOpen} from "./volume"
type Pen=CanvasRenderingContext2D
// Outfits drawn as one figure, then cut at the knees and the elbow so the legs run and the hand follows the blade.
// Volume two's outfits join the end of the list only when that volume is open, so no shelf has to know about them.
export const coatIds=coats.filter(q=>q.volume<2||secondOpen()).map(q=>q.id)
export const coatNames=coats.map(q=>q.name)
// The ink soldier keeps the place he had among the first figures.
export const coatOf=(look:number):string|undefined=>look===2?"awakened":coatIds[look-31]
const images=new Map<string,HTMLImageElement>()
const picture=(id:string)=>{let im=images.get(id);if(!im){im=new Image();im.src=coatArt[id];images.set(id,im)}return im}
export const warmCoat=(id:string)=>coatArt[id]?picture(id).decode().catch(()=>{}):Promise.resolve()
export const coatReady=(id:string)=>{if(!coatArt[id])return false;const im=picture(id);return im.complete&&im.naturalWidth>0}
const print=(id:string)=>underlay.black?moonlit(id,picture(id),coatCuts[id].r.slice(1)):picture(id)
function part(c:Pen,id:string,i:number){const [x,y,w,h,ax,ay]=coatCuts[id].r[i];c.drawImage(print(id),x,y,w,h,-ax,-ay,w,h)}
const seats=new Map<string,HTMLCanvasElement>()
// In the saddle the skirt ends where the horse begins.
function seatedCoat(id:string){
 const key=underlay.black?id+"*":id;let cv=seats.get(key);if(cv)return cv
 const {r:[[x,y,w,h,,ay]],seat}=coatCuts[id],end=ay+seat
 cv=document.createElement("canvas");cv.width=w;cv.height=Math.ceil(end)
 const g=cv.getContext("2d")!;g.drawImage(print(id),x,y,w,h,0,0,w,h)
 const fade=g.createLinearGradient(0,end-46,0,end);fade.addColorStop(0,"#000");fade.addColorStop(1,"#0000")
 g.globalCompositeOperation="destination-in";g.fillStyle=fade;g.fillRect(0,0,w,h);seats.set(key,still(cv));return cv
}
export function coatBody(c:Pen,id:string,riding:boolean,wind:number,run:number,coil:number){
 witness.log?.add("coat:"+id)
 const q=coatCuts[id],step=riding?0:Math.sin(state.time*21)*Math.min(1,run)
 c.save();c.translate(1,-14+coil*(riding?1:.4));c.scale(q.k,q.k);c.imageSmoothingQuality="high"
 if(!riding)for(const [i,[x,y],s] of [[2,q.b,-step],[1,q.f,step]] as [number,number[],number][]){
  c.save();c.translate(x+s*13,y-Math.max(0,s)*20);c.rotate(-s*.5);part(c,id,i);c.restore()
 }
 c.rotate(.012*wind+.035*run-(riding?.3:0));c.translate(0,-Math.abs(step)*7)
 if(riding){const [,,,,ax,ay]=q.r[0];c.drawImage(seatedCoat(id),-ax,-ay)}else part(c,id,0)
 c.restore()
}
// The same outfit's own shin and boot, bent over the saddle: every coat rides in its own legs, with nothing to set per outfit.
export function coatLeg(c:Pen,id:string,jolt:number){
 const q=coatCuts[id];c.save();c.scale(q.k,q.k);c.imageSmoothingQuality="high";c.rotate(-.86+.05*jolt);part(c,id,2);c.restore()
}
// The women are drawn with the upper arm on the body, so what moves is the forearm and it hangs on the elbow. The elbow is found by the very
// steps that place the body (it leans back in the saddle); the fist, and the weapon in it, moves out until the forearm has room.
const elbowed=new Set(["diaochan","shangxiang","zhurong","gumiho"])
function elbow(id:string,coil:number,riding:boolean,wind:number,run:number):[number,number]{
 const q=coatCuts[id],a=.012*wind+.035*run-(riding?.3:0),lift=riding?0:Math.abs(Math.sin(state.time*21)*Math.min(1,run))*7,x=q.e[0],y=q.e[1]-lift
 return [1+(x*Math.cos(a)-y*Math.sin(a))*q.k,-14+coil*(riding?1:.4)+(x*Math.sin(a)+y*Math.cos(a))*q.k]
}
export function coatHand(id:string,x:number,y:number,coil:number,riding:boolean,wind:number,run:number):[number,number]{
 if(!elbowed.has(id))return [x,y]
 const [ex,ey]=elbow(id,coil,riding,wind,run),L=Math.hypot(...coatCuts[id].reach)*coatCuts[id].k
 // A fist almost on the elbow has no direction of its own: then the arm reaches forward and a little down.
 const dx=x-ex+L*.42,dy=y-ey+L*.1,d=Math.hypot(dx,dy)||1,far=Math.min(L*1.2,Math.max(L*.86,d))
 return [ex+dx/d*far,ey+dy/d*far]
}
const joint:Record<string,number>={diaochan:26,shangxiang:22,zhurong:14,gumiho:17}
// The cut end of the forearm is rounded about the elbow, so no corner of the sleeve sticks out when the arm bends.
function forearm(c:Pen,id:string){
 const key=id+(underlay.black?"*~":"~"),[x,y,w,h,ax,ay]=coatCuts[id].r[3];let cv=seats.get(key)
 if(!cv){
  cv=document.createElement("canvas");cv.width=w;cv.height=h
  const g=cv.getContext("2d")!,reach=coatCuts[id].reach,R=joint[id],turn=Math.atan2(reach[1],reach[0])
  g.drawImage(print(id),x,y,w,h,0,0,w,h);g.globalCompositeOperation="destination-in"
  g.translate(ax,ay);g.rotate(turn);g.filter="blur(.8px)";g.beginPath();g.arc(0,0,R,0,7);g.moveTo(0,-R);g.lineTo(R*1.5,-h);g.lineTo(w*2,-h);g.lineTo(w*2,h);g.lineTo(R*1.5,h);g.lineTo(0,R);g.fill();seats.set(key,still(cv))
 }
 c.drawImage(cv,-ax,-ay)
}
export function coatArm(c:Pen,id:string,x:number,y:number,coil:number,riding:boolean,wind=0,run=0){
 if(elbowed.has(id)){
  const q=coatCuts[id],[ex,ey]=elbow(id,coil,riding,wind,run),dx=x-ex,dy=y-ey,L=Math.hypot(...q.reach)*q.k
  c.save();c.translate(ex,ey);c.rotate(Math.atan2(dy,dx));c.scale(q.k*Math.hypot(dx,dy)/L,q.k);c.rotate(-Math.atan2(q.reach[1],q.reach[0]));c.imageSmoothingQuality="high";forearm(c,id);c.restore();return
 }
 const q=coatCuts[id],ex=1+q.e[0]*q.k,ey=-14+coil*(riding?1:.4)+q.e[1]*q.k,dx=x-ex,dy=y-ey,far=Math.hypot(dx,dy),long=Math.hypot(...q.reach)*q.k
 const turn=Math.atan2(dy,dx)-Math.atan2(q.reach[1],q.reach[0]),stretch=Math.min(1.35,Math.max(.8,far/long))
 // The elbow follows the fist; the sleeve hides the shoulder.
 const a=Math.atan2(dy,dx),sx=x-Math.cos(a)*long*stretch,sy=y-Math.sin(a)*long*stretch
 c.save();c.translate(sx,sy);c.rotate(turn);c.scale(q.k*stretch,q.k);c.imageSmoothingQuality="high";part(c,id,3);c.restore()
}
