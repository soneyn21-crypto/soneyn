import {state as s} from "./state"
import {bladeContact,type Stats} from "./engine"
import {ink,blue,paper} from "./ink"
import type {Fighter} from "./types"

type Spot={x:number,y:number}
type Scar={x:number,y:number,wood:boolean,angle:number,start:number,scale:number,anchor?:Spot}
const marks:Scar[]=[]
let touched=new WeakMap<Spot,number>()
export function clearScars(){marks.length=0;touched=new WeakMap()}
export function score(p:Fighter,target:Spot,wood=true,moving=false){
 if(touched.get(target)===p.shot)return
 touched.set(target,p.shot)
 const a=Math.atan2(p.aimY,p.aimX)+(p.shot%2?.54:-.62)
 marks.push({x:target.x,y:target.y,wood,angle:a,start:s.time,scale:.84+.4*(p.charge??0),anchor:moving?target:undefined})
 if(marks.length>18)marks.shift()
}
export function graze(p:Fighter,target:Spot,w:Stats,wood:boolean,r=16){
 if(!p.shot||touched.get(target)===p.shot||Math.hypot(target.x-p.x,target.y-p.y)>w.reach+r+35)return
 if(bladeContact(p,{x:target.x,y:target.y,r,hp:1} as Fighter,w))score(p,target,wood)
}
export function paintScars(c:CanvasRenderingContext2D,moving=false){
 for(let i=marks.length-1;i>=0;i--){
  const m=marks[i],t=s.time-m.start
  if(t>=4||t<0){marks.splice(i,1);continue}
  if(!!m.anchor!==moving)continue
  const u=Math.min(1,t/.28)
  c.save();c.translate(m.anchor?.x??m.x,m.anchor?m.anchor.y-6:m.y)
  c.rotate(m.angle);c.scale(m.scale,m.scale)
  c.globalAlpha*=Math.min(1,(4-t)/1.75)*(1-.54*u)
  c.fillStyle=paper;c.fill(new Path2D("M-35 3L-8 -2L12 -3L34 -3L6 2Z"))
  c.fillStyle=ink;c.fill(new Path2D("M-32 3L-5 -1L6 0L32 -3L9 1L-4 1Z"))
  if(!s.rough){
   c.strokeStyle=m.wood?ink:blue;c.lineWidth=.76
   c.stroke(new Path2D(m.wood?"M-17 4L7 2L19 3M-15 -2L5 -4M5 1L16 5L22 5":"M-9 1L-6 5L-11 9L-9 15M8 -1L13 -7L10 -11L17 -15M13 -7L21 -9"))
  }
  if(u<1){
   c.globalAlpha*=1-u
   for(let j=0;j<(s.master?11:6);j++){
    c.save();c.translate(17*Math.cos(j*4)+u*(9+j),u*(j%2?1:-1)*(10+j*2))
    c.rotate(j+u*5);c.fillStyle=j%3?ink:blue
    c.fill(new Path2D(m.wood?"M-6 0L3 -1L5 1Z":"M-2 0L1 -2L3 1L0 2Z"));c.restore()
   }
  }
  c.restore()
 }
}
