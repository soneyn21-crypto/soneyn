import {arms} from "./goods"
import type {Fighter} from "./types"
const tau=Math.PI*2
const wrapped=(angle:number)=>Math.atan2(Math.sin(angle),Math.cos(angle))

// Screen-space path, independent of dash sensitivity. Only orbiting the press
// point counts. Summing unsigned angles here would turn aim jitter into attacks.
export class Orbit {
 x=0;y=0;scale=1;angle=0;turn=0;ready=0;radius=0;cancelled=false
 private start=0;private high=0;private low=0;private travel=0;private samples=0;private peak=0
 begin(x:number,y:number,width:number){
   this.x=x;this.y=y;this.scale=380/width;this.reset()
 }
 reset(){
   this.cancelled=false;this.turn=this.ready=this.radius=this.travel=this.samples=this.peak=0
 }
 private anchor(a:number,r:number){
   this.reset();this.start=this.angle=a;this.low=this.high=this.radius=r
 }
 move(x:number,y:number){
   const dx=(x-this.x)*this.scale,dy=(y-this.y)*this.scale
   const r=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
   if(r<26){const cancel=this.cancelled||!!this.ready;this.reset();this.cancelled=cancel;return}
   if(!this.radius){if(r>=34)this.anchor(a,r);return}
   const delta=wrapped(a-this.angle)
   if(Math.abs(delta)>1.16||r>this.low*1.92||r<this.high/1.92){
     this.anchor(a,r);return
   }
   if(Math.abs(delta)<.024)return
   this.angle=a;this.low=Math.min(this.low,r);this.high=Math.max(this.high,r)
   this.travel+=Math.abs(delta);this.turn+=delta;this.samples++
   const arc=Math.abs(this.turn)
   this.peak=Math.max(this.peak,arc)
   if(this.peak-arc>.43||this.travel-arc>.88){this.anchor(a,r);return}
   if(!this.ready&&arc>=tau*320/360&&this.samples>=10&&this.high>=38&&
      Math.abs(wrapped(a-this.start))<=.71)this.ready=Math.sign(this.turn)
 }
}
export const orbit=new Orbit()

// Every blade follows the same angular clock for contact and drawing.
type Weapon={id?:string,reach:number,recovery?:number,knockback:number}
const moves:Record<string,string>={
 twin:"twins pairjian ironji baton tonfa claw",
 pole:"ge lance leaf halberd cross silver serpent trident staff",
 crescent:"moon glaive skyji spade crescent",
 hammer:"maul hammer morning club breaker axe dragon",
 whip:"whip chain nunchaku whips gourd wheelblade ring",
 draw:"willow katana saber tiger hook kris cleaver rings",
 fan:"fan"
}
const styles=new Map(Object.entries(moves).flatMap(([style,ids])=>ids.split(" ").map(id=>[id,style] as const)))
for(const a of arms){const s=styles.get(a.like);if(s)styles.set(a.id,s)}
// Preparation, acceleration beats, angular bias, vertical travel and hand extension.
// Keep bias below 1 so the swept angle always advances, even at low frame rates.
const variants:Record<string,[number,number,number,number,number]>={
 han:[.14,1,.18,1,1],jade:[.19,2,.41,-4,3],tassel:[.12,3,.34,2,2],
 ...Object.fromEntries(arms.map(a=>[a.id,a.spin as [number,number,number,number,number]])),jeokso:[.26,2,-.3,4,1],yongyeon:[.2,2,-.5,-3,5],qing:[.24,1,-.46,-3,5],yitian:[.29,2,-.24,4,0],
 club:[.2,2,.26,2,2],hammer:[.4,1,.5,5,-1],maul:[.34,1,-.41,3,-2],breaker:[.31,2,.46,6,3],
 saber:[.2,1,.52,3,2],willow:[.1,2,-.38,-3,4],tiger:[.25,1,-.34,-4,3],
 cleaver:[.32,1,.68,5,0],rings:[.24,3,.55,-2,2],
 leaf:[.14,1,.33,1,4],ge:[.21,1,-.54,4,-3],trident:[.22,3,.63,-3,1],
 halberd:[.25,2,-.52,3,-2],cross:[.15,4,.7,2,1],silver:[.09,2,.73,-4,5],serpent:[.18,3,-.72,5,3],
 twins:[.08,2,.66,-4,3],baton:[.19,2,-.4,2,-2],pairjian:[.13,3,.4,-2,4],ironji:[.27,1,.55,4,1],
 glaive:[.21,2,-.38,-3,3],crescent:[.29,2,.44,2,2],moon:[.32,1,.59,5,5],skyji:[.17,3,.67,-5,4],
 whips:[.13,3,.41,-3,3],gourd:[.33,1,.72,4,5],fan:[.16,4,.46,-2,0]
}
export function spinStyle(w:Weapon){
 const id=w.id??"han",style=styles.get(id)??"sword"
 const heft=Math.min(1,Math.max(0,((w.recovery??.24)-.13)/.35))
 const radius=Math.min(84,Math.max(42,w.reach+({pole:22,crescent:23,hammer:16,twin:12,fan:18,whip:21}[style]??15)))
 const [lead,beats,bias,rise,extend]=variants[id]??[.14,1,.25,2,2]
 return {id,style,heft,radius,lead,beats,bias,rise,extend,duration:.33+.28*heft,force:style==="hammer"?1.08:style==="pole"?.84:.64,
   strength:style==="hammer"?1.08:style==="twin"?.84:.77+.16*heft}
}
type Spin=ReturnType<typeof spinStyle>&{shot:number,dir:number,start:number,time:number,prev:number,q:number}
const movesInPlay=new WeakMap<Fighter,Spin>()
export function spinning(f:Fighter){
 const v=movesInPlay.get(f)
 return v&&v.shot===f.shot&&f.hp>0?v:undefined
}
export function beginSpin(p:Fighter,w:Weapon,dir:number,angle:number){
 p.charge=0;p.shot++;p.vx=p.vy=p.power=p.dashTime=0;p.squash=1;p.swing=1
 p.dashAngle=angle;p.aimX=Math.cos(angle);p.aimY=Math.sin(angle)
 movesInPlay.set(p,{...spinStyle(w),shot:p.shot,dir,start:angle,time:0,prev:0,q:0})
}
export function tickSpin(p:Fighter,dt:number){
 const s=spinning(p)
 if(!s)return
 s.time+=dt/s.duration
 if(s.time>=1&&s.q===1){movesInPlay.delete(p);return}
 s.prev=s.q
 const u=Math.max(0,Math.min(1,(s.time-s.lead)/(.91-s.lead)))
 const motion=s.style==="hammer"?u**1.48:s.style==="draw"?1-(1-u)**1.7:
   s.style==="twin"?u-.043*Math.sin(4*Math.PI*u):u*u*(3-2*u)
 const freq=tau*s.beats
 s.q=motion-s.bias*Math.sin(freq*motion)/freq
 const a=spinAngle(s)
 p.aimX=Math.cos(a);p.aimY=Math.sin(a)
}
export const spinAngle=(s:Spin)=>s.start+tau*s.dir*s.q
export function cutsArc(s:Spin,x:number,y:number,r:number){
 if(s.q<=s.prev||Math.hypot(x,y)>s.radius+r*.7)return false
 const mid=s.start+Math.PI*s.dir*(s.q+s.prev)
 const half=Math.PI*(s.q-s.prev)+Math.asin(Math.min(1,(r+4)/Math.max(1,Math.hypot(x,y))))
 const diff=Math.abs(wrapped(Math.atan2(y,x)-mid))
 return diff<=half||s.style==="twin"&&Math.PI-diff<=half
}

export function restoreSpin(f:Fighter,move?:Spin){if(move)movesInPlay.set(f,move)}
