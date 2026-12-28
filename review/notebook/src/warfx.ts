import {snug,still,type Snug} from "./swift"
import {bruteFalls} from "./brutes"
import {fury} from "./fury"
import {goreOn} from "./gore"
import {currentSlash} from "./slashes"
import {printsReady} from "./master"
import {afloat,wreck} from "./naval"
import {clearScars} from "./scars"
import {chief,night,vanish} from "./night"
import {fell} from "./felled"
import {lastWar} from "./lastwar"
import {opponent} from "./story"
import {state as s} from "./state"
import {family} from "./engine"
import {person} from "./art"
import {warhorse} from "./officers"
import {AudioFX} from "./audio"
import {blue,red,ink,paper} from "./ink"
import type {Fighter} from "./types"

type Pen=CanvasRenderingContext2D
const cuts:{shot?:number,from?:{x:number,y:number},slice:boolean,x:number,y:number,angle:number,time:number,chain:number,kill:boolean}[]=[]
// One print per kind of soldier. A print per fallen man cost a fresh drawing on every kill.
const impressions=Array.from({length:6},()=>new Map<string,Snug>())
const fallen:{f:Fighter,kind:string,time:number,angle:number,spin:number}[]=[]
let lastSound=-10
export function clearWarFX(){
 clearScars()
 cuts.length=fallen.length=sprays.length=0
 lastSound=-10
}
export function slash(f:Fighter,angle:number,chain:number,slice=true){
 const kill=f.hp<=0
 const delay=Math.min(.112,Math.max(0,(cuts.at(-1)?.time??-10)+.044-s.time))
 const prev=cuts.at(-1),shot=s.player?.shot
 const from=prev&&shot&&prev.shot===shot&&slice&&prev.slice&&s.time-prev.time<.23&&Math.hypot(prev.x-f.x,prev.y-f.y)<145?{x:prev.x,y:prev.y}:undefined
 cuts.push({shot,from,slice,x:f.x,y:f.y,angle,time:s.time+delay,chain,kill})
 if(cuts.length>16)cuts.shift()
 if(s.time-lastSound>.026||delay>0&&delay<.11){
   if(!kill)AudioFX.react(false,f.x)
   AudioFX.combo(chain,kill,delay)
   lastSound=s.time
 }

}
export const isSlash=(id:string)=>["검","도","언월도"].includes(family(id))||["breaker","ironji","ge","halberd","trident"].includes(id)
export function defeat(f:Fighter,id:string,angle:number,back=false){
 // A general, a king, the marshal: his fall is a scene of its own.
 if(f!==s.player){const name=night.on&&f.officer?chief():f.brute==="marshal"?"두예의 전차":f.officer?.name??(!s.crowd&&s.mode==="solo"?opponent(s.stage)?.name??"":"");if(name)fell(f,angle,name,f.brute==="marshal"||lastWar())}
 if(f.brute){bruteFalls(f);return}
 if(night.on&&f!==s.player){AudioFX.react(true,f.x);vanish(f,angle);return}
 AudioFX.react(true,f.x)
 const group=family(id)
 const kind=f.x<22||f.x>358||f.y<22||f.y>558?"fall":
   id==="fire"?"ash":isSlash(id)?(back?"crosscut":"cut"):
   f.unit?.name==="기마병"||f.officer?.mount?"unseat":
   ["hammer","maul","gourd","club","whips","baton"].includes(id)?"tumble":group==="창"?"kneel":"spin"
 fallen.push({f,kind,time:s.time,angle,spin:f.facing*(.85+Math.random()*.3)})
 if(fallen.length>30)fallen.shift()
 if(kind==="fall"&&fallen.filter(v=>v.time===s.time).length===1)AudioFX.fall()
}
// The helmet is always the same drawing, so it is drawn once, large, and laid down like a stamp.
let helm:HTMLCanvasElement|undefined
function helmet(){
 if(helm)return helm
 helm=document.createElement("canvas");helm.width=192;helm.height=160
 const g=helm.getContext("2d")!;g.setTransform(8,0,0,8,96,112);g.lineWidth=1;g.strokeStyle=ink;g.fillStyle=paper
 const p=new Path2D("M-8 2Q-6 -9 0 -7Q7 -7 8 3L-9 3ZM-7 0L7 1M0 -8L-1 -1M-4 -4L-5 -1M4 -4L3 0")
 g.fill(p);g.stroke(p);g.strokeStyle=red;g.stroke(new Path2D("M0 -6Q-1 -12 7 -9"));return still(helm)
}
// The blade passes before the knees buckle. Only loose equipment separates.
function parting(c:Pen,f:Fighter,age:number,angle:number,spin:number,critical:boolean){
 const u=1-(1-Math.min(1,Math.max(0,(age-.045)/.21)))**3
 const sink=1-(1-Math.min(1,Math.max(0,(age-.16)/.32)))**2
 const alpha=1-Math.max(0,(age-1.65)/4.35)
 const size=f.officer?1.34:.78
 const tilt=angle+(critical?-.47:.47)
 c.save();c.translate(f.x,f.y)
 c.globalAlpha*=alpha
 if(age<.68){
 c.save();c.rotate(tilt)
 // Ballpoint stipples and tapered flicks. Particle positions never re-roll between frames.
 const travel=1-(1-Math.min(1,age/.18))**3
 c.fillStyle=red
 c.globalAlpha*=Math.max(0,1-age/.68)
 c.beginPath()
 // The red ink of gore.ts already tells of the wound: these dots would only say it twice.
 for(let j=0;j<(goreOn()?4:critical?18:11);j++){
   const phi=j*7.21+spin*39
   const x=(j%5===0?-1:1)*travel*(6+Math.abs(Math.sin(phi))*(critical?40:30))
   const y=Math.cos(phi*13)*travel*(j%4===0?15:7)+sink*3
   const r=(j%6===0?1.6:.48+j%4*.21)*(.6+.4*travel)
   c.moveTo(x+r,y);c.ellipse(x,y,r*(1.55+2.8*(1-travel)),r*.74,Math.sin(phi)*.48,0,Math.PI*2)
 }
 c.fill()
 if(age<.24){
   c.globalAlpha*=1-age/.24
   c.fill(new Path2D("M-42 3Q5 -3 58 -5L16 0L37 1L-8 2L-26 6L-14 2Z"))
   c.fillStyle=paper;c.fill(new Path2D("M-47 4L56 -5L-6 2Z"))
 }
 c.restore()
 }
 const loose=!f.officer&&critical
 if(loose){
   const t=Math.min(1,age/.42)
   const bounce=Math.min(1,Math.max(0,(age-.42)/.19))
   c.save();c.translate(30*spin*(t+.28*bounce),-12+27*t-25*4*t*(1-t)-6*Math.sin(Math.PI*bounce))
   c.rotate(spin*(t*4+bounce*1.8));c.drawImage(helmet(),-12,-14,24,20);c.restore()
 }
 const fall=Math.min(1,Math.max(0,(age-(critical?.12:.19))/(f.officer?.38:.29)))
 const arc=fall*fall*(2-fall)
 c.translate(Math.cos(angle)*u*(critical?6:3),14*sink+Math.sin(angle)*u*3)
 c.rotate(-spin*.19*u+spin*1.72*arc)
 c.globalAlpha*=1-.62*sink
 c.scale(f.facing*size,size*(1-.29*sink))
 lay(c,impression(f,loose))
 c.restore()
}
const lay=(c:Pen,q:Snug)=>c.drawImage(q.im,q.x/2-96,q.y/2-96,q.w/2,q.h/2)
function impression(f:Fighter,loose=false):Snug{
 const o=f.officer?{...f.officer,mount:0}:undefined
 const cache=impressions[s.master?4+Number(loose):Number(s.rough)*2+Number(loose)]
 const key=[f.unit!.name,f.unit!.armor,f.unit!.weapon,f.unit!.shield,f.officer?.name??""].join()
 let image=cache.get(key)
 if(!image){
   const sheet=document.createElement("canvas")
   sheet.width=sheet.height=384
   // It is read back at once to trim it, so it is kept where reading does not stop the fight.
   const pen=sheet.getContext("2d",{willReadFrequently:true})!
   pen.setTransform(2,0,0,2,192,192)
   person(pen,0,f.unit!.armor,f.unit!.weapon,.12,0,undefined,o?.armor??"",f.unit!.shield,loose?"":f.unit!.name==="기마병"?"검병":f.unit!.name,o)
   image=snug(sheet)
   if(cache.size>23)cache.delete(cache.keys().next().value!)
   // A sheet still loading would leave a blank print behind.
   if(!s.master||printsReady())cache.set(key,image)
 }
 return image
}
// Each kind of soldier gets the print of his fall while the wave is still walking in, one at a time, not at the instant he is cut.
let rehearsing=0
export function prepareFallen(foes:Fighter[]){
 clearTimeout(rehearsing);const seen=new Set<string>(),jobs:[Fighter,boolean][]=[]
 for(const f of foes){if(!f.unit||f.brute)continue;const k=[f.unit.name,f.unit.armor,f.unit.weapon,f.unit.shield,f.officer?.name??""].join();if(seen.has(k))continue;seen.add(k);jobs.push([f,false]);if(!f.officer)jobs.push([f,true])}
 const next=()=>{const j=jobs.shift();if(!j)return;try{impression(...j)}catch{/* he will be printed when he falls */}rehearsing=window.setTimeout(next,70)}
 rehearsing=window.setTimeout(next,60)
}
export function paintFallen(c:Pen){
 for(let i=fallen.length-1;i>=0;i--){
   const {f,kind,time,angle,spin}=fallen[i]
   const age=s.time-time,duration=f.officer?.82:.54
   if(afloat()){
     if(age>=1.3)fallen.splice(i,1)
     else wreck(c,f,age,spin)
     continue
   }
   if(kind==="cut"||kind==="crosscut"){
     if(age>=6)fallen.splice(i,1)
     else parting(c,f,age,angle,spin,kind==="crosscut")
     continue
   }
   const t=age/duration
   if(kind!=="fall"&&kind!=="ash"&&age>=.19){
     const rest=age-.19
     if(rest>=5.81){fallen.splice(i,1);continue}
     const u=1-Math.max(0,1-rest/.22)**3
     const fade=Math.max(0,(rest-1.46)/4.35)
     c.save();c.translate(f.x,f.y+u*11);c.rotate(spin*1.53*u)
     c.globalAlpha*=(.75-.42*u)*(1-fade*fade*(3-2*fade))
     const size=f.officer?1.09:.73
     c.scale(f.facing*size,size*(1-.28*u))
     lay(c,impression(f))
     c.restore();continue
   }
   if(t>=1){fallen.splice(i,1);continue}
   const u=1-(1-t)**3
   const dx=Math.cos(angle),dy=Math.sin(angle)
   let distance=4*u,y=0,rotation=spin*.25*u,scale=1
   const airborne=kind==="unseat"||kind==="tumble"
   if(airborne){
     y=-5*Math.sin(t*Math.PI)
     distance=4*u
     rotation=spin*.5*t
   }else if(kind==="fall"){scale=(1-t)**2;rotation=spin*t*7;distance=u*14}

   else if(kind==="kneel"){distance=u*8;y=9*u;rotation=spin*.52*u}
   else if(kind==="ash"){y=-22*t;distance=0;scale=1-t*.5}
   c.save();c.translate(f.x,f.y)
   c.globalAlpha*=Math.max(0,1-t*t)*.81
   if(kind==="unseat"){
     c.save();c.translate(-f.facing*t*70,7);c.scale(-f.facing*.84,.84)
     warhorse(c,Math.sin(19*t),f.officer?.mount===1?1:0);c.restore()
   }
   if(airborne){
     c.save();c.rotate(angle)
     c.strokeStyle=ink;c.lineWidth=.75
     for(let j=-2;j<=2;j++){
       c.beginPath();c.moveTo(2+j*2,j*2);c.lineTo(distance,j*4);c.stroke()
     }
     c.restore()
   }
   c.translate(dx*distance,dy*distance+y)
   if(kind==="ash"){
     c.fillStyle=ink
     for(let j=0;j<28;j++){
       const x=Math.sin(j*33)*u*(12+j)
       const h=-2+Math.cos(j*73)
       c.fillRect(x,h*22*u,1+j%3,1+j%2)
     }
     c.globalAlpha*=1-u
   }
   c.rotate(rotation)
   c.scale(f.facing*scale*(f.officer?1.12:.75),scale*(kind==="kneel"?.75-u*.29:f.officer?1.12:.75))
   const o=f.officer?{...f.officer,mount:0}:undefined
   const pose={angle:1.2*u,length:.86,width:.8,coil:-.6*u,stride:airborne?u:0,trail:0,echo:0,sign:1,critical:false}
   person(c,0,f.unit!.armor,f.unit!.weapon,u,t,pose,o?.armor??"",f.unit!.shield,kind==="unseat"?"검병":f.unit!.name,o)
   c.restore()
 }
}
export function paintCuts(c:Pen){
 if(fury(currentSlash())){cuts.length=0;return}
 for(let i=cuts.length-1;i>=0;i--){
   const {x,y,time,angle,chain,kill,slice}=cuts[i]
   const t=(s.time-time)/.32
   if(t>=1){cuts.splice(i,1);continue}
   if(t<0)continue
   const src=cuts[i].from
   if(src&&t<.68){
     c.save();c.translate(src.x,src.y);c.rotate(Math.atan2(y-src.y,x-src.x));c.scale(Math.hypot(x-src.x,y-src.y)/100,chain%2?1:-1)
     c.globalAlpha*=.89*(1-t/.68);c.fillStyle=ink;c.fill(new Path2D("M-5 1Q39 -17 106 1Q53 -9 -5 1Z"))
     c.fillStyle=paper;c.fill(new Path2D("M0 0Q42 -13 100 0Q46 -10 0 0Z"));c.fillStyle=red;c.fill(new Path2D("M9 1Q43 -7 88 0Q40 -4 9 1Z"));c.restore()
   }
   c.save();c.translate(x,y)
   c.rotate(angle+(chain%2?.47:-.47))
   c.globalAlpha*=Math.min(1,(1-t)*1.65)
   c.scale((.54+.54*Math.sin(t*2.8))*(kill?1.32:1),1-t*.85)
   const tone=slice?(kill?ink:red):blue
   for(let j=0;j<(kill?2:1);j++){
     if(j){c.rotate(-.86);c.scale(.73,.8)}
     c.fillStyle=ink;c.fill(new Path2D("M-54 6Q-2 -9 60 -3Q1 -1 -54 6Z"))
     c.fillStyle=paper;c.fill(new Path2D("M-48 4Q8 -6 56 -3Q0 0 -48 4Z"))
     c.fillStyle=tone;c.fill(new Path2D("M-65 8L-8 -2L53 -4L-6 1Z"))
     c.strokeStyle=tone;c.lineWidth=.65
     for(let k=0;k<7;k++){
       c.beginPath();c.moveTo(-44+k*3,k-6);c.lineTo(30+k*3,-k*.7);c.stroke()
     }
   }
   c.restore()
 }
 const last=cuts.at(-1)
 if(last&&last.chain>=3){
   c.save();c.translate(297,98);c.rotate(-.16)
   c.globalAlpha*=Math.min(1,Math.max(0,(.32-s.time+last.time)*7))
   c.fillStyle=paper;c.strokeStyle=red;c.lineWidth=1.8
   c.beginPath();c.ellipse(0,0,47,22,-.08,0,7);c.fill();c.stroke()
   c.font="bold 29px Gaegu";c.textAlign="center";c.fillStyle=red
   c.fillText(last.chain+"연참",0,8)
   c.restore()
 }
}

// A narrow pressure stroke gives way to a fan of separate droplets.
// Once settled the same coordinates are painted below the combatants.
const sprays:{x:number,y:number,angle:number,start:number,force:number,seed:number}[]=[]
export function spatter(x:number,y:number,angle:number,critical:boolean,finish:boolean,charge:number,point:boolean){
 const seed=x*.174+y*.42+s.time*7
 const force=(point?.72:1)*(1+(critical?.34:0)+(finish?.34:0)+.45*charge)
 sprays.push({x,y,angle:angle+(point?0:Math.sin(seed)>.0?.35:-.35),start:s.time,force,seed})
 if(sprays.length>8)sprays.shift()
}
export function paintSpatter(c:Pen,settled:boolean){
 for(let i=sprays.length-1;i>=0;i--){
   const {x,y,angle,start,force,seed}=sprays[i]
   const age=s.time-start
   if(age>=3.6){sprays.splice(i,1);continue}
   if(age<0||settled!==(age>=.32))continue
   const u=Math.min(1,age/.32),r=.13+.87*(1-(1-u)**3)
   const n=Math.round((s.rough?8:goreOn()?6:s.master?23:15)*Math.min(force,1.65))
   c.save()
   c.translate(x,y+9*u*u);c.rotate(angle)
   c.globalAlpha*=settled?.43*(1-(age-.32)/3.28)**1.65:1-.57*u**3
   c.fillStyle=red
   if(age<.21){
     c.save();c.scale(r*force,Math.max(.02,1-age/.21)*Math.sqrt(force))
     c.fill(new Path2D("M-14 1Q6 -5 24 -3L16 -6Q27 -4 57 -10L30 -3L43 -4L13 2L21 4L3 3L-6 7L0 3Z"))
     if(!s.rough){
       c.fill(new Path2D("M5 -2Q25 -11 40 -14L17 -6ZM-4 0Q-18 4 -23 12L-13 6ZM1 1L28 5L18 6Z"))
       c.fillStyle=paper;c.fill(new Path2D("M-6 2L37 -5L9 1Z"))
     }
     c.restore()
   }
   c.beginPath()
   for(let j=0;j<n;j++){
     const a=seed+j*13.76+j*j*.293,side=Math.sin(a*11),k=j%6===0?-.53:1
     const dx=(10+56*(.5+.5*Math.cos(a*4.1)))*r*force*k
     const dy=side*(j%3===0?31:14)*r*Math.sqrt(force)-.1*dx
     const size=(j%6===0?2.92:.78+1.27*Math.abs(Math.cos(a)))*(s.rough?1.24:1)
     const len=size*(1.11+3.65*(1-u)**3)
     const theta=Math.atan2(dy,dx)
     c.moveTo(dx+Math.cos(theta)*len,dy+Math.sin(theta)*len)
     c.ellipse(dx,dy,len,size*.8,theta,0,Math.PI*2)
   }
   c.fill();c.restore()
 }
}
