import {rumble,decisivePattern} from "./haptics"
import {state as s} from "./state"
import {duelAI} from "./tactics"
import {schoolOf} from "./affinity"
import {ink,paper,red,blue} from "./ink"
import {finishBlow} from "./blows"
import {AudioFX} from "./audio"
import type {Fighter} from "./types"
import type {Hit} from "./engine"
// A general loses his footing when he is read, not when he is merely hit.
// Full gauge: he staggers for a moment and the next cut is decisive.
const worth:Record<string,number>={clash:27,"간파":38,"빈틈":21,"후방":18,"측면":13,"끝거리":9}
const weight:Record<string,number>={blunt:1.3,ji:1.1,sweep:1.1,twin:.85,short:.85}
const STAGGER=1.7
const hold={who:undefined as Fighter|undefined,gauge:0,left:0,idle:0,times:0,flash:0}
export function resetPosture(){Object.assign(hold,{who:undefined,gauge:0,left:0,idle:0,times:0,flash:0})}
export const staggered=(f:Fighter)=>hold.left>0&&hold.who===f&&f.hp>0
export const posture=()=>({gauge:hold.gauge,left:hold.left,times:hold.times})
export function tickPosture(f:Fighter|undefined,dt:number){
 if(!f||s.mode!=="solo"&&s.mode!=="rush")return
 if(hold.who!==f){resetPosture();hold.who=f}
 hold.idle+=dt;hold.flash=Math.max(0,hold.flash-dt)
 if(hold.left>0){
  hold.left-=dt
  f.aiCd=Math.max(f.aiCd,hold.left+.4);f.power=0
  f.vx*=Math.exp(-7*dt);f.vy*=Math.exp(-7*dt)
  Object.assign(duelAI,{tell:0,read:0,warning:0,recover:0,beat:0,evade:false,counter:false})
  if(hold.left<=0){hold.gauge=0;hold.idle=0}
 }else if(hold.idle>3.2)hold.gauge=Math.max(0,hold.gauge-5*dt)
}
// Called with the raw contact, before numbers and sounds are produced.
export function readGeneral(h:Hit,f:Fighter,id:string,general:boolean){
 if(!general||s.mode==="battle"||h.follow||f.hp<=0&&hold.left<=0)return
 if(hold.who!==f){resetPosture();hold.who=f}
 if(h.by===1&&h.kind!=="clash"){hold.gauge=Math.max(0,hold.gauge-8);return}
 if(hold.left>0){
  if(h.kind==="clash")return
  // Decisive blow: a share of his full strength, so it matters against a late general too.
  const extra=Math.ceil(h.damage*.6+f.maxHp*.035)
  h.damage+=extra;f.hp-=extra;h.detail="결정타"
  s.texts.length=0
  hold.left=0;hold.gauge=0;hold.idle=0;hold.times++
  f.aiCd=Math.max(f.aiCd,.75)
  finishBlow(f.x,f.y,h.angle)
  s.hitstop=Math.max(s.hitstop,.17);s.shake=Math.max(s.shake,10);s.flash=Math.max(s.flash,.2)
  rumble(decisivePattern,2)
  return
 }
 const base=h.kind==="clash"?worth.clash:worth[h.detail??""]??3
 hold.gauge=Math.min(100,hold.gauge+base*(weight[schoolOf.get(id)??""]??1)*Math.max(.55,1-.17*hold.times))
 hold.idle=0;hold.flash=.2
 if(hold.gauge>=100){
  hold.left=STAGGER;f.aiCd=Math.max(f.aiCd,STAGGER+.4)
  s.texts.length=0
  s.hitstop=Math.max(s.hitstop,.09);AudioFX.strikeAccent(.9,"blunt",true)
 }
}
export function paintPosture(c:CanvasRenderingContext2D,riding:boolean){
 const f=hold.who
 if(!f||f.hp<=0||s.paused||hold.gauge<1&&hold.left<=0)return
 const y=Math.max(26,f.y-(riding?77:66))+10,k=hold.left>0?hold.left/STAGGER:hold.gauge/100
 c.save();c.translate(f.x-25,y)
 c.fillStyle=paper;c.fillRect(0,0,50,4.5);c.strokeStyle=ink;c.lineWidth=.8;c.strokeRect(0,0,50,4.5)
 c.fillStyle=hold.left>0?red:hold.flash>0?ink:blue;c.fillRect(.8,.8,48.4*k,2.9)
 c.restore()
 if(hold.left<=0)return
 c.save();c.translate(f.x,f.y);c.strokeStyle=red;c.lineWidth=2;c.setLineDash([9,6]);c.lineDashOffset=-s.time*40
 c.beginPath();c.arc(0,0,33+4*Math.sin(s.time*14),0,Math.PI*2);c.stroke();c.restore()
 // Keep the call clear of the general and of the damage numbers above him.
 const line=f.y<250?f.y+78:f.y-118,x=Math.max(84,Math.min(296,f.x)),k2=1+.12*Math.exp(-(STAGGER-hold.left)*9)
 c.save();c.translate(x,line);c.scale(k2,k2);c.font="bold 25px Gaegu";c.textAlign="center";c.lineWidth=5;c.lineJoin="round";c.strokeStyle=paper;c.fillStyle=red
 c.strokeText("무너졌다! 지금",0,0);c.fillText("무너졌다! 지금",0,0);c.restore()
}
