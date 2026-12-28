import {currentSlash,paintSlash} from "./slashes"
import {orbit,spinning,spinAngle,spinStyle} from "./spin"
import {blue,red,ink,paper} from "./ink"
import type {Fighter} from "./types"
import type {motion} from "./cinema"
type Pen=CanvasRenderingContext2D
const tau=Math.PI*2
type Active=NonNullable<ReturnType<typeof spinning>>
export function spinPose(m:ReturnType<typeof motion>,s:Active,f:Fighter,riding:boolean){
 const a=spinAngle(s),q=s.q,style=s.style
 const load=Math.sin(Math.PI*Math.min(1,s.time/s.lead))
 const drive=Math.sin(q*Math.PI),wave=Math.sin(q*tau),step=Math.sin(q*tau*2)
 const dir=riding?f.facing:Math.cos(a)<0?-1:1
 const sign=s.dir*dir
 const heavy=style==="hammer",pole=style==="pole",pair=style==="twin"
 let lean=.28*drive,coil=.65*load,reach=1,lift=0,stride=drive
 switch(style){
   case "hammer":lean=-.42*load+.55*q*drive;coil=load-.5*drive;lift=-5*load+5*q*q;reach=.83+.26*q;break
   case "pole":lean=.08+.17*wave;coil=.45*wave;reach=.87+.21*Math.abs(step);stride=.25+.53*Math.abs(wave);break
   case "crescent":lean=.48*drive-.24*load;coil=.7*load-.46*drive;reach=.93+.25*drive;lift=4*wave;break
   case "draw":lean=.44*load+.34*drive;coil=-.61*drive;reach=.71+.48*Math.sin(Math.PI*Math.sqrt(q));lift=4*load;break
   case "twin":lean=.36*step;coil=.42*step;lift=-4*Math.abs(wave);stride=Math.abs(wave);break
   case "fan":lean=-.18*wave;reach=.7+.46*Math.abs(step);lift=-3*drive;coil=.4*drive;break
   case "whip":lean=.32*wave;coil=-.5*Math.abs(step);reach=.76+.48*drive;break
   default:lean=.27*wave;coil=.76*load-.34*drive;reach=.87+.18*drive;lift=-3*wave
 }
 const accent=Math.sin(tau*s.beats*q)
 lift+=s.rise*wave
 lean+=accent*s.bias*.33
 reach+=accent*.09
 coil+=.32*accent
 const angle=Math.atan2(Math.sin(a),dir*Math.cos(a))-lean-load*sign*(heavy?2.1:1.05)
 return {...m,dir,x:f.x,y:f.y+(riding?0:lift),angle,lean,stride,coil,sign,
   length:reach,width:heavy?1.18:.89,trail:0,echo:0,critical:false,
   orbitArm:{angle,extension:(pole?5:heavy?-1:pair?2:3)+s.extend*drive,paired:pair}}
}

export function spinGuide(c:Pen,p:Fighter,w:Parameters<typeof spinStyle>[0]){
 const s=orbit,ready=!!s.ready,r=spinStyle(w).radius
 const a=s.angle-s.turn
 c.save();c.translate(p.x,p.y)
 c.strokeStyle=ready?red:blue;c.lineWidth=1.1
 c.setLineDash([4,4]);c.beginPath();c.arc(0,0,r,0,tau);c.stroke();c.setLineDash([])
 c.lineWidth=ready?2.7:2
 c.beginPath();c.arc(0,0,r-3,a,a+(ready?tau:s.turn),!ready&&s.turn<0);c.stroke()
 c.rotate(s.angle);c.scale(1,Math.sign(s.turn)||1)
 c.fillStyle=ready?red:blue
 c.beginPath();c.moveTo(r-3,9);c.lineTo(r-9,-4);c.lineTo(r+3,-4);c.fill()
 c.restore()
 if(!ready)return
 c.save();c.translate(Math.max(75,Math.min(305,p.x)),p.y>115?p.y-r-17:p.y+r+17)
 c.font="bold 17px Gaegu";c.textAlign="center";c.lineWidth=4;c.strokeStyle=paper;c.fillStyle=red
 const label="회전참격 · 놓기"
 c.strokeText(label,0,5);c.fillText(label,0,5);c.restore()
}
export function spinInk(c:Pen,p:Fighter,s:Active){
 if(!s.q)return
 const {style,q,radius:r}=s
 const cut=currentSlash()
 if(cut!=="pen"&&cut!=="first"){
   c.save();c.translate(p.x,p.y);c.rotate(spinAngle(s));c.scale(1,s.dir);c.rotate(-1.38)
   paintSlash(c,cut,r,r,1,Math.min(.99,.1+.42*q+Math.max(0,s.time-.86)*3),7);c.restore();return
 }
 const fade=Math.min(1,(1-s.time)/.14,q*9)
 const heavy=style==="hammer",pole=style==="pole",wide=style==="crescent"
 const color=heavy?ink:style==="draw"||style==="twin"?red:blue
 c.save();c.translate(p.x,p.y);c.rotate(spinAngle(s));c.scale(1,s.dir)
 c.globalAlpha*=Math.max(0,fade)*.75
 function arc(radius:number,span:number,width:number,tint:string){
   const end=Math.min(span,tau*q)
   c.beginPath();c.arc(0,0,radius,0,-end,true)
   for(let i=22;i>=0;i--){
     const v=i/22,b=-v*end,k=radius-width*Math.sin(v*Math.PI)*(1.3-v*.72)
     c.lineTo(k*Math.cos(b),k*Math.sin(b))
   }
   c.closePath();c.fillStyle=tint;c.fill()
 }
 for(let j=0;j<(style==="twin"?2:1);j++){
   c.save();c.rotate(j*Math.PI)
   arc(r,wide?3.9:pole?1.35:heavy?1.9:2.65,wide?13:heavy?10:pole?3:6,j?blue:color)
   arc(r+3,1.6+.27*s.beats,1.3,ink);arc(r-2,1.8,1.2,paper)
   if(pole||style==="whip")arc(r*.63,2.7,2,blue)
   if(style==="fan")for(let i=0;i<6;i++)arc(r-i*5,1.6-i*.15,2,blue)
   if(heavy||wide)for(let i=0;i<10;i++){
     c.rotate(-.16);c.strokeStyle=i%3?ink:red;c.lineWidth=.8
     c.beginPath();c.moveTo(r-1,0);c.lineTo(r+4+i%4,-5);c.stroke()
   }
   c.restore()
 }
 c.restore()
}
