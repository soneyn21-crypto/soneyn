import {state as s} from "./state"
import {night} from "./night"
import {west} from "./thirdGate"
import {still} from "./swift"
import {saveKey} from "./receipts"
import {brutes} from "./brutes"
import type {Fighter} from "./types"
// Red ink: what a blow lets fly and what stays on the page. Made for a 15+ rating (대표 2026-12-25): it is ink, it is plenty,
// and no body is ever cut or opened. The settings switch takes it all away for who does not want it.
// Two drawings of six cells (960 x 540): gore-splash.webp is one splash in six moments, gore-stain.webp is six different stains.
type Pen=CanvasRenderingContext2D
type Splash={x:number,y:number,a:number,k:number,at:number,life:number,flip:number}
type Stain={x:number,y:number,a:number,k:number,n:number,at:number}
const W=320,H=270,KEY=saveKey+".gore",KEEP=14,DRY=16
const art:Record<string,HTMLCanvasElement[]|null>={}
let splashes:Splash[]=[],stains:Stain[]=[]
// Every body on the field and the life it had a moment ago.
const seen=new Map<Fighter,number>()
let on=true
try{on=localStorage.getItem(KEY)!=="off"}catch{/* a private window still plays */}
export const goreOn=()=>on
export function setGore(v:boolean){on=v;if(!v)clearGore();try{localStorage.setItem(KEY,v?"on":"off")}catch{/* same */}}
export function warmGore(){
 for(const n of ["splash","stain"]){if(n in art)continue;art[n]=null
  const im=new Image();im.src="gore-"+n+".webp"
  // The underworld turns the whole page over at the end, so its copy is turned beforehand and the ink stays red.
  void im.decode().then(()=>{art[n]=[0,1].map(dark=>{const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!;g.drawImage(im,0,0)
   if(dark){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="destination-in";g.drawImage(im,0,0)}return still(c)})}).catch(()=>{delete art[n]})}
}
export function clearGore(){splashes=[];stains=[];seen.clear()}
const big=(f:Fighter)=>!!(f.brute||f.officer)||f.r>=21
function bleed(f:Fighter,loss:number,p:Fighter|null){
 const dead=f.hp<=0,part=loss/Math.max(1,f.maxHp),mine=f===p
 // Wood and iron do not bleed.
 if(f.brute&&brutes[f.brute]?.machine)return
 if(night.west&&f.officer&&west!.dry(night.tale.n))return
 // Scratches stay dry, or a crowd would be nothing but red.
 if(!dead&&part<(big(f)?.018:mine?.03:.12))return
 // It flies the way the blade went: along the dash while he is on one, else straight away from him.
 const crowd=splashes.filter(q=>s.time-q.at<.12),near=crowd.some(q=>Math.hypot(q.x-f.x,q.y-f.y)<46),quiet=!big(f)&&(near||crowd.length>2)
 const a=mine||!p?Math.atan2(-f.aimY,-f.aimX):p.dashTime>0?Math.atan2(p.vy,p.vx)*.5+Math.atan2(f.y-p.y,f.x-p.x)*.5:Math.atan2(f.y-p.y,f.x-p.x)
 const turn=Math.abs(Math.atan2(f.y-(p?.y??0),f.x-(p?.x??0))-a)>1.7&&!mine&&p?Math.atan2(f.y-p.y,f.x-p.x):a
 const size=(f.mob?66:big(f)?150:92)*(dead?1.18:.72+Math.min(.5,part*1.6)),t=s.time
 // A whole row falling at once throws a few good splashes, not a red curtain over the cut itself.
 if(!quiet)splashes.push({x:f.x,y:f.y-f.r*.35,a:turn+(Math.random()-.5)*1.1,k:size/W,at:t,life:dead?.46:.34,flip:Math.random()<.5?-1:1})
 if(dead&&big(f))for(const d of [-.9,.9,2.6])splashes.push({x:f.x,y:f.y-f.r*.35,a:turn+d,k:size*.82/W,at:t+.05*Math.abs(d),life:.5,flip:d<0?-1:1})
 if(splashes.length>16)splashes.splice(0,splashes.length-16)
 // What flew lands a little further on.
 if(!dead&&(quiet||Math.random()>.45))return
 if(dead&&near&&!big(f)&&Math.random()>.5)return
 // The glossy pool (cell 3) looked pasted on, on either paper: a heavy one leaves a dry brush sweep instead.
 const far=dead?size*.3:size*.5,n=dead?(big(f)?4:f.mob?[0,5,2][Math.random()*3|0]:[1,2,4][Math.random()*3|0]):[0,1,5][Math.random()*3|0]
 stains.push({x:f.x+Math.cos(turn)*far,y:f.y+f.r*.5+Math.sin(turn)*far*.8,a:n===1||n===4?turn+.35:Math.random()*6.3,k:size*(dead?(big(f)?1:.72):.5)/W,n,at:t+.12})
 if(stains.length>KEEP)stains.splice(0,stains.length-KEEP)
}
export function tickGore(p:Fighter|null,foes:(Fighter|null)[]){
 if(!on)return
 const now=new Set<Fighter>();for(const f of [p,...foes])if(f)now.add(f)
 for(const [f,was] of seen){if(was>0&&f.hp<was)bleed(f,was-f.hp,p);if(!now.has(f)||f.hp<=0&&f!==p)seen.delete(f)}
 for(const f of now)if(f.hp>0||f===p)seen.set(f,f.hp)
 splashes=splashes.filter(q=>s.time-q.at<q.life)
 stains=stains.filter(q=>s.time-q.at<DRY)
}
export function paintStains(c:Pen){
 const im=art.stain?.[night.dark?1:0];if(!on||!im)return
 for(const q of stains){
  const t=s.time-q.at;if(t<0)continue
  const grow=t<.09?.55+t*5:1
  c.save();c.translate(q.x,q.y);c.rotate(q.a);c.scale(q.k*grow,q.k*grow);c.globalAlpha*=.5*Math.min(1,(DRY-t)/5)
  c.drawImage(im,q.n%3*W,(q.n/3|0)*H,W,H,-W/2,-H/2,W,H);c.restore()
 }
}
export function paintGore(c:Pen){
 const im=art.splash?.[night.dark?1:0];if(!on||!im)return
 for(const q of splashes){
  const t=s.time-q.at;if(t<0)continue
  const n=Math.min(5,Math.floor(t/q.life*6))
  // The ink leaves from one point of the cell (7% in, 59% down) and leans up eight degrees: both are taken out here.
  c.save();c.translate(q.x,q.y);c.rotate(q.a);c.scale(q.k,q.k*q.flip);c.rotate(.14);c.drawImage(im,n%3*W,(n/3|0)*H,W,H,-W*.07,-H*.59,W,H);c.restore()
 }
}
