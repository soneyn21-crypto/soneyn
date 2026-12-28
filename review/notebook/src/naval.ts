import {state as s} from "./state"
import type {Fighter} from "./types"
import {blue,ink,red,paper} from "./ink"

// Embarkation is a scene decision. Diplomacy and fights on the bank stay ashore.
const crossings=new Set([209,210,234,247,251,252,253,259,268,269,270,271,331,332,403,404,409,477,642,643,644,647])
export const onWater=(n:number)=>crossings.has(n)
export const afloat=()=>s.mode==="solo"&&crossings.has(s.stage)
function tide(y:number){
 const strength=s.stage===477||s.stage===403||s.stage===404?37:21
 return strength*Math.sin(y*.021+s.time*.76+s.stage)
}
export function drift(f:Fighter,dt:number){
 if(f.hp<=0||f.dashTime>0||f.hitFlash>0)return
 const bank=Math.max(0,Math.min(1,(Math.min(f.x,380-f.x)-39)/47))
 f.x+=dt*bank*tide(f.y)
}
type C=CanvasRenderingContext2D
export function rapids(c:C){
 c.save();c.strokeStyle=blue;c.globalAlpha=.46;c.lineWidth=.95
 for(let i=0;i<23;i++){
  const y=54+i*21,v=tide(y),x=55+i*73%255+Math.sin(s.time*.76+y*.021+s.stage-Math.PI/2)*23
  c.beginPath();c.moveTo(x-v,y+2);c.quadraticCurveTo(x,y-2,x+v,y)
  c.lineTo(x+v-Math.sign(v)*5,y-2);c.stroke()
 }
 c.restore()
}
export function skiff(c:C,f:Pick<Fighter,"x"|"vx"|"vy">,me:boolean,size:number,dir:number,fore:boolean){
 c.save()
 c.translate(0,21*size+Math.sin(s.time*4+f.x*.025)*1.3)
 c.scale(dir*size,size)
 const accent=me?blue:red
 const raft=s.stage===477
 const line=(d:string,color:string,width=1,fill=false)=>{
   const p=new Path2D(d);c.strokeStyle=color;c.lineWidth=width
   if(fill){c.fillStyle=paper;c.fill(p)}c.stroke(p)
 }
 if(!fore){
  const speed=Math.hypot(f.vx,f.vy)
  c.save();c.rotate(Math.atan2(f.vy,dir*f.vx));c.globalAlpha=.65
  for(const side of [-1,1]){
   c.save();c.scale(1,side)
   for(let j=0;j<(s.rough?1:s.master?5:3);j++){
    const len=21+Math.min(53,speed*.1)+j*3+Math.sin(s.time*9+j)*4
    line("M14 3 Q-10 "+(9+j)+" -"+len+" "+(12+2*j),blue,1.25-j*.15)
   }
   c.restore()
  }
  c.restore()
  line(raft?"M-30 0L-21 -7H32L24 1Z":"M-32 -6Q0 -10 34 -9L23 4H-23Z",ink,1.3,true)
  line("M-21 1L-26 -33L-12 -29L-24 -22",accent,1.6,true)
  line("M-9 -7L-37 12L-43 13L-39 9Z",ink,1.4,true)
 }else{
  line(raft?"M-30 -2H28L23 5H-28Z":"M-32 -6Q4 1 34 -9L24 4Q0 12 -23 5Z",ink,1.55,true)
  line(raft?"M-30 1H25":"M-28 -3Q0 3 30 -5",accent,1.6)
  if(!s.rough)for(let j=-21;j<22;j+=s.master?3:6)line("M"+j+" 0l3 4",ink,.65)
  if(s.master)line("M-20 4Q0 9 23 2",accent,.95)
 }
 c.restore()
}

export function wreck(c:C,f:Fighter,age:number,spin:number){
 const t=age/1.3
 c.save();c.translate(f.x+t*tide(f.y)*.65,f.y+14)
 c.globalAlpha*=1-t*t
 c.strokeStyle=blue
 for(let i=0;i<3;i++){
   c.lineWidth=1.6-i*.4
   c.beginPath();c.ellipse(0,0,12+27*t+i*5,3+10*t+i*2,0,i*2,i*2+4);c.stroke()
 }
 for(let i=-4;i<=4;i++){
   const x=i*(2+7*t),y=-(25+(i*i*13)%22)*Math.sin(Math.min(1,t*2)*Math.PI)
   c.beginPath();c.moveTo(x,y);c.lineTo(x*.88,y*.7);c.stroke()
 }
 c.beginPath();c.rect(-55,-70,110,74);c.clip()
 c.translate(0,32*t);c.rotate(spin*(.18+t))
 c.strokeStyle=ink;c.lineWidth=1.4
 c.stroke(new Path2D("M-21 -9L-9 1L-2 -5L0 1L12 -2L23 -10L16 0H-15Z M-15 -5L-22 -24L-8 -22L-19 -16"))
 c.restore()
}
