import {score} from "./scars"
import {plate} from "./fieldArt"
import {arrowPages,siegeMissions} from "./fronts"
import {state as s} from "./state"
import {bladeContact,createFighter} from "./engine"
import {AudioFX} from "./audio"
import {ink,red,blue,paper,hatch} from "./ink"
import type {Fighter} from "./types"
import type {getStats} from "./shop"

type Rig=Fighter & {kind:string;reload:number;flash:number}
type Shot={x:number;y:number;vx:number;vy:number;time:number;source?:Rig;deflected:boolean}
type Stone={flight?:number;x:number;y:number;time:number;source:Rig}
export const siege={active:false,wall:false,objects:[] as Rig[],arrows:[] as Shot[],stones:[] as Stone[],gate:3,next:0,lane:0,blocks:0,hits:0,elapsed:0}
export const fieldBows=new Set([97,99,179,292,342,382,414,505,549,550])
export function fireBow(f:Fighter,level:number){
 const speed=431+Math.min(90,level*.11)
 siege.active=true
 siege.arrows.push({x:f.x,y:f.y,vx:f.aimX*speed,vy:f.aimY*speed,time:0,deflected:false})
}
export function resetSiege(n:number){
 const types=siegeMissions[n]??[]
 const wall=arrowPages.has(n)&&!fieldBows.has(n)&&!types.length
 Object.assign(siege,{active:wall||!!types.length,wall,objects:[],arrows:[],stones:[],gate:3,next:1.1,lane:0,blocks:0,hits:0,elapsed:0})
 types.forEach((kind,i)=>{
   const hp=kind==="충차"?4:3
   const x=types.length===1?190:types.length===2?100+180*i:74+i*116
   siege.objects.push({...createFighter(false,x,kind==="투석기"?110:147,hp),kind,r:26,reload:1.4+i*.4,flash:0})
 })
}
export function siegeHint(n:number){
 return fieldBows.has(n)?"궁병 · 조준선을 피해 파고들거나 화살을 쳐내세요":siegeMissions[n]?"성문 수비 · "+siegeMissions[n].join("·")+" 파괴":arrowPages.has(n)?"화살은 정면 돌진이나 휘두르기로 쳐내기":""
}
export function siegeHud(){
 return siege.objects.length?"성문 "+siege.gate+"/3 · 공성 장비 "+siege.objects.filter(r=>r.hp>0).length+"대 남음":""
}
function note(x:number,y:number,text:string,color:string){
 s.texts.push({x,y,text,color,life:.6})
}
function archers(){
 const n=s.stage===252||s.stage===253?3:Math.min(5,2+Math.floor(s.stage/180))
 return Array.from({length:n},(_,i)=>62+256*i/(n-1))
}
function aim(x:number,y:number,p:Fighter,source?:Rig,delay=0){
 const angle=Math.atan2(p.y-y,p.x-x)
 const count=1
 for(let i=0;i<count;i++){
   const a=angle+(i-(count-1)/2)*.19
   siege.arrows.push({x,y,vx:Math.cos(a)*458,vy:Math.sin(a)*458,time:-.59-delay,source,deflected:false})
 }
}
export function volley(p:Fighter,cross:boolean,level:number){
 siege.active=true
 const count=2+Math.floor(level*3)
 for(let i=0;i<count;i++){
   const x=cross?(i%2?358:22):60+260*i/(count-1)
   aim(x,cross?110+330*i/(count-1):55,p,undefined,.135*i)
 }
}
function hurt(p:Fighter,scale:number){
 if(p.hitFlash>0)return
 const loss=Math.max(1,Math.round(p.maxHp*scale))
 p.hp-=loss;p.hitFlash=.21;s.shake=4;siege.hits++
 note(p.x,p.y-25,"−"+loss,red)
}
export function tickSiege(dt:number,p:Fighter,w:ReturnType<typeof getStats>["weapon"]){
 const a=siege
 if(!a.active)return
 a.elapsed+=dt
 if(a.wall&&(a.next-=dt)<=0){
   const line=archers()
   if(a.lane++%2)line.reverse()
   line.forEach((x,i)=>aim(x,57,p,undefined,i*.115))
   a.next=s.stage===253?1.65:2.36-.74*Math.min(1,s.stage/650)
 }
 for(const f of a.objects){
   f.flash=Math.max(0,f.flash-dt)
   if(f.hp<=0)continue
   f.beforeY=f.y;f.beforeX=f.x
   if(f.kind==="충차")f.y=Math.min(455,f.y+(22+9*Math.min(1,s.stage/650))*dt)
   if(f.kind==="망루")f.y=Math.min(296,f.y+12*dt)
   if(f.lastHitBy!==p.shot&&bladeContact(p,f,w)){
     score(p,f,true,true);f.lastHitBy=p.shot;f.hp-=1+Number((p.charge??0)>=.65);f.flash=.18
     const broken=f.hp<=0
     s.shake=broken?11:7;s.hitstop=broken?.096:.065
     AudioFX.crush(broken?1:.7);AudioFX.slice()
     if(s.haptic)navigator.vibrate?.(broken?[26,19,32]:17)
     note(f.x,f.y-28,f.hp>0?f.kind+" 타격":f.kind+" 파괴",blue)
     if(f.hp<=0)continue
   }
   if((f.reload-=dt)>0)continue
   if(f.kind==="충차"){
     if(f.y>=455){a.gate--;s.shake=9;f.reload=2;note(f.x,440,"성문 충격",red)}
   }else if(f.kind==="망루"){aim(f.x,f.y-24,p,f);f.reload=2.25}
   else{a.stones.push({x:p.x,y:p.y,time:.98,flight:.98,source:f});f.reload=3.1-.92*Math.min(1,s.stage/650)}
 }
 for(const b of a.stones){
   b.time-=dt
   if(b.time<=0){s.shake=5;if(Math.hypot(b.x-p.x,b.y-p.y)<49)hurt(p,.13)}
 }
 a.stones=a.stones.filter(b=>b.time>0)
 a.arrows=a.arrows.filter(b=>{
   if(b.time<0&&b.source&&b.source.hp<=0)return false
   b.time+=dt
   if(b.time<0)return true
   const x=b.x,y=b.y
   b.x+=dt*b.vx;b.y+=dt*b.vy
   if(b.deflected)return b.time<.23
   const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)
   const facing=Math.cos(p.dashAngle),up=Math.sin(p.dashAngle)
   const front=p.shot>0&&p.dashTime>0&&p.power>0&&d<43&&dx*facing+dy*up>=-.5&&b.vx*facing+b.vy*up<-145
   if(front||bladeContact(p,{x:b.x,y:b.y,beforeX:x,beforeY:y,hp:1,r:4} as Fighter,w)){
     b.deflected=true;b.time=0;b.vx=b.vx>0?-245:245;b.vy=-198
     a.blocks++;s.hitstop=.035;AudioFX.playClash(w.id);note(b.x,b.y-15,"챙!",blue)
   }else if(d<p.r+4){hurt(p,.055);return false}
   return b.time<2.2&&b.x>10&&b.x<370&&b.y>18&&b.y<558
 })
 if(a.objects.length)return a.gate<=0||p.hp<=0?"loss":a.objects.every(f=>f.hp<=0)?"win":undefined
}
type Pen=CanvasRenderingContext2D
function wood(c:Pen,path:string,tone=ink){
 const p=new Path2D(path);c.fillStyle=paper;c.fill(p);hatch(c,p,3,-.82,tone,37);c.strokeStyle=tone;c.lineWidth=1.5;c.stroke(p)
}
export function paintSiege(c:Pen){
 const a=siege
 if(!a.active)return
 c.save()
 c.font="bold 14px Gaegu";c.textAlign="center"
 if(a.objects.length){
   c.save();c.translate(190,492)
   wood(c,"M-154 0H-37V-8H37V0H154V20H30V8H-30V20H-154Z",blue)
   plate(c,"gate",78,48,0,-8,true)
   for(let i=0;i<a.gate;i++){c.fillStyle=blue;c.fillRect(-22+i*16,14,12,5)}
   c.restore()
 }
 for(const f of a.objects){
   c.save();c.translate(f.x,f.y)
   if(f.flash>0){
     const t=1-f.flash/.18
     c.save();c.globalAlpha=1-t*t
     for(let j=0;j<(f.hp<=0?16:9);j++){
       c.save();c.rotate(j*2.4);c.translate(8+t*(23+j%4*6),0)
       c.fillStyle=j%3?ink:red;c.fill(new Path2D("M-12 -1L7 -2L12 0L1 2Z"));c.restore()
     }
     c.restore();c.rotate(.14*Math.sin(t*12)*(1-t));c.translate(0,-5*(1-t))
   }
   if(f.hp<=0){c.globalAlpha=.32;wood(c,"M-21 7L10 -8L13 -5L-18 11ZM-16 -7L20 5L18 9L-18 -3Z");c.restore();continue}
   c.translate(0,Math.sin(a.elapsed*14)*.9)
   const tone=f.flash?red:ink
   if(!plate(c,f.kind==="망루"?"tower":f.kind==="충차"?"ram":"catapult",56,f.kind==="망루"?73:57,0,-7,true)){
   for(const x of [-16,16]){
     c.save();c.translate(x,15);c.rotate(a.elapsed)
     wood(c,"M-8 0A8 8 0 1 0 8 0A8 8 0 1 0 -8 0M-8 0H8M0 -8V8",tone);c.restore()
   }
   wood(c,"M-24 7H24V13H-24Z",tone)
   if(f.kind==="망루"){
     wood(c,"M-19 7L-13 -28H13L19 7L12 7L-12 -24L-14 7ZM-22 -28H22V-15H-22ZM-26 -29L0 -45L26 -29Z",tone)
     wood(c,"M-12 -24H-5V-19H-12ZM6 -24H13V-19H6Z",red)
   }else if(f.kind==="충차"){
     wood(c,"M-21 7V-13H21V7ZM-28 -13L-16 -26H16L28 -13ZM-5 -7H5V24H-5Z",tone)
     wood(c,"M-8 18H8V25L0 31L-8 25Z",red)
   }else{
     wood(c,"M-19 7L-3 -21H4L18 7H12L0 -11L-12 7ZM-21 1L20 -35L23 -31L-16 6Z",tone)
     wood(c,"M10 -39Q18 -55 28 -40L24 -33L14 -34Z",red)
   }
   }
   c.fillStyle=red;c.fillRect(-20,33,40*f.hp/f.maxHp,3)
   c.strokeStyle=paper;c.lineWidth=3;c.strokeText(f.kind,0,49);c.fillStyle=ink;c.fillText(f.kind,0,49);c.restore()
 }
 for(const b of a.stones){
   c.save();c.translate(b.x,b.y)
   c.strokeStyle=red;c.lineWidth=1.6;c.setLineDash([6,3]);c.beginPath();c.arc(0,0,49,0,7);c.stroke();c.setLineDash([])
   c.beginPath();c.arc(0,0,Math.max(1,b.time*49/(b.flight??1.35)),0,7);c.stroke()
   c.translate((b.source.x-b.x)*b.time/(b.flight??1.35),(b.source.y-b.y)*b.time/(b.flight??1.35)-96*Math.sin(Math.PI*b.time/(b.flight??1.35)))
   if(!plate(c,"stone",24,23,0,0,true))wood(c,"M-11 0L-6 -9L5 -11L12 -3L8 8L-4 11Z");c.restore()
 }
 if(a.wall)for(const x of archers()){
   c.save();c.translate(x,49);c.strokeStyle=ink;c.lineWidth=1.3
   if(plate(c,"archer",29,37,0,-3,true)){c.restore();continue}
   wood(c,"M-8 8L-5 -3L4 -4L8 8ZM-5 -5L-5 -12L5 -12L5 -5Z")
   wood(c,"M-8 -10Q0 -24 8 -10ZM-2 -16Q-6 -24 4 -21L1 -16Z",blue)
   c.stroke(new Path2D("M-7 -2L2 4L10 0M9 -9Q18 0 9 11L3 1Z"))
   c.restore()
 }
 for(const b of a.arrows){
   c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx))
   if(b.time<0){
     c.globalAlpha=.42;c.strokeStyle=red;c.setLineDash([5,6]);c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(570,0);c.stroke()
     c.setLineDash([]);c.globalAlpha=1;c.strokeStyle=ink;c.lineWidth=2;c.stroke(new Path2D("M8 -15Q-14 0 8 15M8 -15L-6 0L8 15"))
   }
   if(b.deflected){c.globalAlpha=Math.max(0,1-b.time/.23);c.rotate(b.time*19);c.strokeStyle=blue;c.stroke(new Path2D("M-16 -9L9 14M-14 12L13 -11"))}
   c.strokeStyle=paper;c.lineWidth=4;const shaft=new Path2D("M-29 0H0");c.stroke(shaft);c.strokeStyle=ink;c.lineWidth=1.7;c.stroke(shaft)
   wood(c,"M-9 -4L2 0L-9 4L-6 0ZM-23 0L-30 -4L-26 0L-30 4Z",b.deflected?blue:red)
   c.restore()
 }
 c.restore()
}
