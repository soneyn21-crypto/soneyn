import {currentSlash,slashTone,swingLive} from "./slashes"
import {state as s} from "./state"
import {blue,red,ink,sweep} from "./ink"
import {AudioFX} from "./audio"
import {chargeRadius,waveRadius,type Hit} from "./engine"
import type {Fighter} from "./types"
const pressers=new Set<Fighter>()
export function choosePressers(foes:Fighter[]){
 pressers.clear()
 if(strength()<.08||!s.player)return
 const p=s.player
 let first:Fighter|undefined,second:Fighter|undefined,a=210,b=210
 for(const f of foes){
  if(!f||f.mob||f.hp<=0||f.dashTime>0||f.hitFlash>0||f.clashCd>0)continue
  const d=Math.hypot(f.x-p.x,f.y-p.y)
  if(d<a){second=first;b=a;first=f;a=d}
  else if(d<b){second=f;b=d}
 }
 if(first)pressers.add(first)
 if(second)pressers.add(second)
}
export const pressCharge=(f:Fighter,lock:number)=>pressers.has(f)&&f.aiCd>lock+.085?2.55:1
export function breakFocus(){
 if(!s.player||!strength())return
 const p=s.player
 focus.start=s.time+.14;focus.full=false;pressers.clear()
 s.texts.push({x:Math.max(55,Math.min(325,p.x)),y:p.y<85?p.y+48:p.y-52,text:"집중 깨짐!",color:red,life:.64})
 if(s.haptic)navigator.vibrate?.([12,20,12])
}
export const focus={start:-1,full:false}
export function holdAt(length:number,cancel=false){
 if(cancel||length<12||s.mode==="battle"){focus.start=-1;focus.full=false;return}
 if(focus.start<0)focus.start=s.time
}
export function strength(){
 if(focus.start<0||!s.drag.active||s.mode==="battle")return 0
 return Math.min(1,Math.max(0,(s.time-focus.start-.18)/.95))
}
let burst:{x:number,y:number,angle:number,start:number,q:number}|undefined
export function resetFocus(){pressers.clear();holdAt(0);burst=undefined}
export function chargeContact(h:Hit){
 const p=s.player
 if(!p||!p.charge||p.dashTime<=0||s.mode==="battle"||(h.by!==0&&h.kind!=="clash")||p.pulsed)return
 p.pulsed=true
 const q=p.charge
 burst={x:h.x,y:h.y,start:s.time,angle:p.dashAngle,q}
 s.shake=Math.max(s.shake,5+q*6)
 if(q>.25)AudioFX.crush(q)
}
export function paintFocus(c:CanvasRenderingContext2D,q:number,reach:number){
 if(!q)return
 if(q===1&&!focus.full){
   focus.full=true;AudioFX.drawSteel();if(s.haptic)navigator.vibrate?.(16)
 }
 c.save()
 const edge=chargeRadius(reach,q)
 c.save()
 c.strokeStyle=q===1?red:blue
 c.lineWidth=q===1?2.1:1.45
 c.globalAlpha*=Math.min(1,q*3)
 c.beginPath();c.arc(0,0,edge,0,Math.PI*2);c.stroke()
 c.rotate(s.time*2.3)
 for(let j=0;j<4;j++){
    c.rotate(Math.PI/2)
    c.strokeStyle=j%2?ink:q===1?red:blue
    c.lineWidth=1.6
    c.beginPath();c.moveTo(edge+5,0);c.lineTo(edge-7,0);c.stroke()
    for(let i=0;i<(s.rough?1:s.master?9:4);i++){
      c.lineWidth=i===0?2:.68;c.beginPath()
      c.arc(0,0,Math.max(1,edge-2-i*.91),.08+i*.064,1.42-i*.04);c.stroke()
    }
 }
 c.restore()
 const n=s.rough?5:s.master?23:11
 c.globalAlpha*=.45+q*.5
 for(let i=0;i<n;i++){
   c.rotate(2.4)
   const r=21+((i*.61-s.time*1.6)%1+1)%1*Math.max(9,edge-23)
   c.strokeStyle=i%4===1?red:i%3?blue:ink
   c.lineWidth=s.rough?1.4:.46+i%3*.31
   c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(r-6,4*q,r-6-10*q,7*q);c.stroke()
 }
 c.restore()
 c.save();c.rotate(-Math.PI/2)
 c.lineWidth=2;c.strokeStyle=q===1?red:blue
 c.beginPath();c.arc(0,0,29,0,q*Math.PI*2);c.stroke()
 if(q===1)sweep(c,33,1,.72,red,false,false)
 c.restore()
}
export function paintRelease(c:CanvasRenderingContext2D){
 const p=s.player
 if(!p||s.mode==="battle")return
 // One ring leaves the spot of release and cuts whatever it reaches. What you see is where it is.
 const ring=p.releaseRing,r=waveRadius(p)
 if(ring&&r){
   const cut=currentSlash(),tone=slashTone(cut),t=r/ring.r
   c.save();c.translate(ring.x,ring.y);c.globalAlpha*=Math.min(1,.35+p.charge!*.65)*(1-.55*t**6)
   for(let j=0;j<2;j++){
     const a=ring.x+j*2.1,k=r-j*2.6*(1+.4*t)
     if(k<4)continue
     c.strokeStyle=j===0?tone??ink:j%2?tone??blue:cut==="pen"||cut==="first"?red:tone??ink;c.lineWidth=(j===0?2:1.1)*(1.15-.45*t)
     c.beginPath();for(let i=0;i<=46;i++){const q=a+i/46*(6.6-j*.55),w=k+1.1*Math.sin(q*9+j*3)+.7*Math.sin(q*23);c.lineTo(Math.cos(q)*w,Math.sin(q)*w)}c.stroke()
   }
   c.restore()
 }
 if(!burst)return
 const {x,y,angle,start,q}=burst,t=(s.time-start)/(.12+.21*q)
 if(t>=1){burst=undefined;return}
 c.save();c.translate(x,y);c.rotate(angle-.72)
 c.globalAlpha*=1-t*t
 const size=(22+q*(48+33*Math.sqrt(t)))*(swingLive()?.6:1)
 c.scale(size,size)
 if(q>.55){
   c.save();c.rotate(1.25);c.scale(.61,.74);c.fillStyle=red
   c.fill(new Path2D("M-1.1 0 Q-.25 -.1 1.2 .04 L-.12 .034Z"));c.restore()
 }
 for(let i=0;i<(s.rough?2:s.master?9:4);i++){
   c.rotate(.036)
   c.fillStyle=i===0?ink:i%2?red:blue
   c.beginPath();c.moveTo(-1.3,.06);c.quadraticCurveTo(-.2,-.18,1.46,.08)
   c.quadraticCurveTo(-.21,i===0?.014:-.125,-1.3,.06);c.fill()
 }
 c.restore()
}
