import {state as s} from "./state"
import {grips} from "./registry"
import {engravedShield,protection} from "./forge"
import {AudioFX} from "./audio"
import type {Fighter} from "./types"
import type {Hit} from "./engine"
// A one-handed blade leaves an arm for the shield. Every few seconds it catches a blow from the front,
// and the very next cut goes out behind a shove of the shield.
type Pen=CanvasRenderingContext2D
export const blockWait=(pct:number)=>Math.round((7-pct*.06)*10)/10
export const guards=(weapon:string,pct:number)=>grips[weapon]==="한손"&&pct>0
let ready=0,open=-1,shove=-1,shown:{at:number,x:number,y:number,a:number,push:boolean}|undefined
export function clearGuard(){ready=0;open=-1;shove=-1;shown=undefined}
export const raised=(weapon:string,pct:number)=>s.mode!=="battle"&&guards(weapon,pct)&&s.time>=ready
// What is left of a blow the shield caught.
export const softened=.3
export function parried(p:Fighter,pct:number,angle:number){
 ready=s.time+blockWait(pct);open=s.time+2.4;shown={at:s.time,x:p.x,y:p.y,a:angle,push:false}
 s.texts.push({x:p.x,y:p.y-38,text:"막았다!",color:"#194897",life:.62});s.shake=Math.max(s.shake,2);AudioFX.playClash("mace",true)
}
export const caughtHit=(h:Hit|null,p:Fighter,pct:number)=>{if(h?.detail==="막기")parried(p,pct,h.angle+Math.PI)}
// Called every frame: the first release after a catch shoves everyone in front of the shield.
export function tickGuard(p:Fighter|null,foes:Fighter[]){
 if(!p||p.dashTime<=0||p.power<=0||s.time>open||p.shot===shove)return
 open=-1;shove=p.shot;shown={at:s.time,x:p.x,y:p.y,a:p.dashAngle,push:true}
 s.texts.push({x:p.x,y:p.y-40,text:"방패 치기!",color:"#bb2334",life:.6});s.shake=Math.max(s.shake,7)
 const c=Math.cos(p.dashAngle),n=Math.sin(p.dashAngle)
 for(const f of foes){
  const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy)||1
  if(f.hp<=0||d>104+f.r||(dx*c+dy*n)/d<.2)continue
  const k=f.officer||f.brute?90:260;f.vx+=(dx/d*.6+c*.6)*k;f.vy+=(dy/d*.6+n*.6)*k;f.aiCd=Math.max(f.aiCd,f.officer?.35:.95)
 }
}
export const shoving=(p:Fighter|null)=>p&&p.shot===shove?1.35:1
export function paintGuard(c:Pen,id:string){
 if(!shown)return
 const t=(s.time-shown.at)/(shown.push?.34:.42);if(t>=1||t<0){shown=undefined;return}
 const p=s.player,x=p?.x??shown.x,y=p?.y??shown.y,out=shown.push?14+58*(1-(1-t)**2.4):22-7*Math.sin(Math.PI*Math.min(1,t*2.4)),size=(shown.push?46:54)*(1+.4*Math.max(0,1-t*5))
 c.save();c.globalAlpha*=Math.min(1,(1-t)*3);c.translate(x+Math.cos(shown.a)*out,y+Math.sin(shown.a)*out)
 // Ruled strokes thrown off the rim, as one draws a clang in a margin.
 c.strokeStyle=shown.push?"#bb2334":"#194897";c.lineCap="round"
 for(let i=0;i<9;i++){const a=shown.a+(i-4)*.33+Math.sin(i*7.1)*.07,r=size*(.56+.1*(i%2)),l=(7+9*((i*37)%5)/4)*(1-t);c.lineWidth=i%3?1.4:2.4;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a)*(r+l+t*12),Math.sin(a)*(r+l+t*12));c.stroke()}
 c.rotate((shown.push?.16:-.1)*Math.cos(t*9));if(Math.cos(shown.a)<0)c.scale(-1,1)
 if(s.rough||!engravedShield(c,id,size))protection(c,id,size)
 c.restore()
}
