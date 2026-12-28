import {gates,launch,updateFighter,type Stats} from "./engine"
import type {Fighter} from "./types"

// Look ahead only at decision time. Never steer a moving fighter or edit knockback.
const planned=new WeakMap<Fighter,{angle:number,speed:number}>()
function hazard(x:number,y:number,buffer:number){
 const half=gates.half+buffer
 return (x<22+buffer&&Math.abs(y-gates.left)<half)||(x>358-buffer&&Math.abs(y-gates.right)<half)
   ||(y<22+buffer&&Math.abs(x-gates.top)<half)||(y>558-buffer&&Math.abs(x-gates.bottom)<half)
}
function risky(f:Fighter,angle:number,speed:number,w?:Stats){
 const probe={...f,capeNodes:[{x:0,y:0}]}
 launch(probe,210*Math.cos(angle),210*Math.sin(angle),speed,w)
 for(let i=0;i<82;i++){
   updateFighter(probe,1/42)
   if(hazard(probe.x,probe.y,Math.min(9,i+1)))return true
   if(Math.abs(probe.vx)+Math.abs(probe.vy)<9)break
 }
 return false
}
export function planLunge(f:Fighter,angle:number,speed:number,w?:Stats,bait=false){
 let best=angle,limit=speed
 if(risky(f,angle,speed,w)){
   // A rider expecting contact may commit. Sidestepping after the tell can then bait a fall.
   if(!bait){
     const sign=(f.x-190)*Math.sin(angle)-(f.y-290)*Math.cos(angle)>=0?1:-1
     const offsets=[0,.17,-.17,.36,-.36,.65,-.65,1.08,-1.08,1.58,-1.58]
     let cost=Infinity
     for(const offset of offsets){
       if(Math.abs(offset)>cost)break
       for(const step of [1,.79,.58,.39,.23]){
         const score=Math.abs(offset)+(1-step)*.78
         if(score>=cost)break
         const aim=angle+offset*sign
         if(!risky(f,aim,speed*step,w)){best=aim;limit=speed*step;cost=score;break}
       }
     }
     if(!Number.isFinite(cost)){best=Math.atan2(290-f.y,190-f.x);limit=180}
   }
 }
 planned.set(f,{angle:best,speed:limit})
 return best
}
export function commitLunge(f:Fighter,angle:number,speed:number,w?:Stats){
 if(!planned.has(f))planLunge(f,angle,speed,w)
 const move=planned.get(f)!
 planned.delete(f)
 launch(f,210*Math.cos(move.angle),210*Math.sin(move.angle),move.speed,w)
 return move.angle
}
export function misread(f:Fighter,p:Fighter,aggressive:boolean){
 const dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)
 return aggressive&&d>57&&d<147&&!hazard(p.x,p.y,25)&&
   Math.hypot(p.vx,p.vy)<60&&f.shot%4===2
}
export function checkStep(f:Fighter){
 if(hazard(f.x+f.vx*.58,f.y+f.vy*.58,18)){
   const a=Math.atan2(290-f.y,190-f.x)
   f.vx=32*Math.cos(a);f.vy=32*Math.sin(a)
 }
}
export function safeRush(f:Fighter,vx:number,vy:number){
 const angle=Math.atan2(vy,vx),speed=Math.hypot(vx,vy)
 const saved=planned.get(f)
 const a=planLunge(f,angle,speed)
 const v=planned.get(f)!.speed
 if(saved)planned.set(f,saved);else planned.delete(f)
 f.vx=Math.cos(a)*v;f.vy=Math.sin(a)*v
}
