import {arms} from "./goods"
import type {School} from "./affinity"
import {spinning,cutsArc} from "./spin.ts"
import type { Fighter, Circle } from "./types"
export const barricades:{x:number,y:number,half:number}[]=[]
export const holes:Circle[]=[]
export const terrain:{x:number,y:number,kind:"ink"|"fold",sign:number}[]=[]
export const poolRadius=27,foldHalf=32
function applyTerrain(f:Fighter,dt:number){
  for(const t of terrain){
    const dx=f.x-t.x,dy=f.y-t.y
    if(t.kind==="ink"){
      if(dx*dx+dy*dy<poolRadius**2){
        const drag=Math.exp(-3.4*dt)
        f.vx*=drag;f.vy*=drag
      }
      continue
    }
    // The player's own shot goes straight through a crease; only others are turned by it.
    if(f.isPlayer&&f.dashTime>0&&f.power>0)continue
    const along=(dx+t.sign*dy)*Math.SQRT1_2
    const normal=(dy-t.sign*dx)*Math.SQRT1_2
    const vn=(f.vy-t.sign*f.vx)*Math.SQRT1_2
    const before=normal-vn*dt
    if(Math.abs(along)>foldHalf||before*vn>=0||Math.abs(normal)>5&&normal*before>0)continue
    const push=(Math.sign(before)*5-normal)*Math.SQRT1_2
    f.x-=t.sign*push;f.y+=push
    f.vx+=1.8*vn*t.sign*Math.SQRT1_2;f.vy-=1.8*vn*Math.SQRT1_2
    f.squash=1.13
  }
}
export type Stats = { counterWindow?:boolean, guarded?:boolean, school?:School, pierce?:number, blockPct?:number, recovery?:number,mass?:number,speed?:number,travel?:number,trait?:string, id?:string, atk:number, def:number, knockback:number, reach:number }
export type Hit = {detail?:string,follow?:boolean,kind:"clash"|"back"|"hit", x:number,y:number,angle:number,damage:number,other:number,by:number}
export function createFighter(isPlayer: boolean, x: number, y: number, hp: number) {
  return {
    dashTime:0,dashAngle:0,shot:0,lastHitBy:-1,dragRate:1,power:.75, aimX: 0, aimY: isPlayer ? -1 : 1, isPlayer, x, y, vx: 0, vy: 0, r: 16,
    hp, maxHp: hp, facing: isPlayer ? 1 : -1,
    exaggerate: 0, swing: 0, squash: 1,
    clashCd: 0, aiCd: 0.9, hitFlash: 0,
    capeNodes: Array.from({ length: 5 }, (_, i) => ({ x: x - i * 5, y }))
  };
}

export type Gates={top:number,bottom:number,left:number,right:number,half:number}
export const gates:Gates={top:190,bottom:190,left:290,right:290,half:54}
export function newGates():Gates{
  const at=()=>Math.random()<.5?88+Math.random()*37:255+Math.random()*37
  return {top:at(),bottom:at(),left:92+Math.random()*396,right:92+Math.random()*396,half:36+Math.random()*10}
}
export function checkRingOut(f:Fighter,g:Gates=gates){
  return f.hp<=0||f.x<22&&Math.abs(f.y-g.left)<g.half||
    f.x>358&&Math.abs(f.y-g.right)<g.half||
    f.y<22&&Math.abs(f.x-g.top)<g.half||
    f.y>558&&Math.abs(f.x-g.bottom)<g.half
}

export function updateFighter(f:Fighter,dt:number,g:Gates=gates){
  f.beforeX=f.x;f.beforeY=f.y
  const w=380,h=580,margin=24
  f.x += f.vx * dt;
  f.y += f.vy * dt;
  applyTerrain(f,dt)
  for(const {x,y,half} of barricades){
    const dx=f.x-Math.max(x-half,Math.min(x+half,f.x)),dy=f.y-y
    const d=Math.hypot(dx,dy),radius=f.r+5
    if(d>=radius)continue
    const nx=d?dx/d:0,ny=d?dy/d:(f.beforeY>y?1:-1)
    f.x+=nx*(radius-d);f.y+=ny*(radius-d)
    const impulse=Math.max(0,-(nx*f.vx+ny*f.vy)*1.54)
    f.vx+=nx*impulse;f.vy+=ny*impulse
    if(impulse>120)f.squash=1.15
  }
  f.vx *= Math.pow(0.08, dt*f.dragRate);
  f.vy *= Math.pow(0.08, dt*f.dragRate);

  for(const hole of holes){
    const dx=f.x-hole.x,dy=f.y-hole.y,d=Math.hypot(dx,dy)
    if(d>=hole.r)continue
    const nx=d?dx/d:Math.sign(190-hole.x),ny=d?dy/d:0
    const closing=f.vx*nx+f.vy*ny
    f.x=hole.x+nx*(hole.r+1)
    f.y=hole.y+ny*(hole.r+1)
    const impulse=Math.max(0,84-closing)
    f.vx+=nx*impulse
    f.vy+=ny*impulse
    f.squash=1.12
  }
  const spd = Math.hypot(f.vx, f.vy);
  if (spd > 25) {
    if(Math.abs(f.vx)>5)f.facing = f.vx >= 0 ? 1 : -1
    f.aimX=f.vx/spd
    f.aimY=f.vy/spd
  }

  f.exaggerate = Math.max(0, f.exaggerate - dt * 6.5);
  f.swing = Math.max(0, f.swing - dt * 4.5);
  f.clashCd = Math.max(0, f.clashCd - dt);
  if(f.releaseRing)f.releaseRing.tick++
  f.dashTime=Math.max(0,f.dashTime-dt)
  f.hitFlash = Math.max(0, f.hitFlash - dt);
  f.squash += (1 - f.squash) * Math.min(1, dt * 14);

  if(f.x<margin+f.r&&Math.abs(f.y-g.left)>=g.half){f.x=margin+f.r;f.vx=Math.abs(f.vx)*.72;f.squash=1.25}
  if(f.x>w-margin-f.r&&Math.abs(f.y-g.right)>=g.half){f.x=w-margin-f.r;f.vx=-Math.abs(f.vx)*.72;f.squash=1.25}
  if(f.y<margin+f.r&&Math.abs(f.x-g.top)>=g.half){f.y=margin+f.r;f.vy=Math.abs(f.vy)*.72;f.squash=.78}
  if(f.y>h-margin-f.r&&Math.abs(f.x-g.bottom)>=g.half){f.y=h-margin-f.r;f.vy=-Math.abs(f.vy)*.72;f.squash=.78}

  if(f.rally&&f.hp>f.maxHp*.22&&checkRingOut(f,g)){
    f.rally=false;f.hp-=Math.ceil(f.maxHp*.18)
    f.x=Math.max(53,Math.min(327,f.x));f.y=Math.max(53,Math.min(527,f.y))
    f.beforeX=f.x;f.beforeY=f.y
    f.vx=(190-f.x)*.76;f.vy=(290-f.y)*.76;f.hitFlash=.22
    f.power=0;f.aiCd=.78;f.dashTime=0
  }
  const head = f.capeNodes[0];
  head.x = f.x - f.facing * 6;
  head.y = f.y - 6;
  for (let i = 1; i < f.capeNodes.length; i++) {
    const prev = f.capeNodes[i - 1];
    const cur = f.capeNodes[i];
    cur.x += (prev.x - f.facing * 6 - cur.x) * Math.min(1, dt * 18);
    cur.y += (prev.y + 3 - cur.y) * Math.min(1, dt * 18);
  }
}



const families:Record<string,string>={}
for(const [name,ids] of Object.entries({
  도:"willow katana cleaver wheelblade saber rings twins tiger",검:"jeokso yongyeon tassel han qing cutter dragon katar kris hook ring whip jade saw fork yitian pairjian",
  언월도:"crescent moon glaive spade skyji",창:"ge lance trident leaf halberd cross serpent silver"
}))for(const id of ids.split(" "))families[id]=name
for(const a of arms)families[a.id]=families[a.like]
export const family=(id="")=>families[id]||"기타"
export function reachBonus(id:string|undefined,alignment:number){
  const style=family(id)
  return style==="창"&&alignment>.92?12:style==="언월도"||id==="staff"||id==="whip"?8:0
}
// Minimum time to the next infantry attack. A parry or a boss pattern
// retains its own timing. Do not add successive hits to an existing delay.
export function stagger(school?:School){
  return school==="blunt"?.38:school==="sword"?.22:school==="pole"?.12:0
}
export const chargeRadius=(reach:number,q:number)=>q<=0?0:(reach+65)*q**.82
export const powerFactor=(f:Fighter)=>(.4+.8*f.power)*(1+(f.dashTime>0?.65*(f.charge??0):0))
export function launch(f:Fighter,x:number,y:number,limit=560,weapon?:Stats,charge=0){
  const length=Math.hypot(x,y)
  if(length<12)return
  f.charge=Math.min(1,Math.max(0,charge));f.pulsed=false
  f.releaseRing=f.charge&&weapon?{x:f.x,y:f.y,r:chargeRadius(weapon.reach,f.charge),tick:0}:undefined
  f.shot++
  f.dashTime=.42
  f.dashAngle=Math.atan2(y,x)
  f.aimX=x/length
  f.aimY=y/length
  const speed=Math.min(limit,length*3.5)
  f.power=Math.min(1,speed/560)
  const boost=weapon?.speed??1
  f.dragRate=boost/(weapon?.travel??1)
  f.vx=f.aimX*speed*boost
  f.vy=f.aimY*speed*boost
  f.squash=1.2
}

export function strike(attacker:Stats,def:number,power:number,back:boolean,clash:boolean){
  const trait=attacker.trait
  const armor=def*(1-(attacker.pierce??0))*(trait==="갑옷 파괴"?.32:.55)
  const bonus=clash&&trait==="정면 강타"?1.18:back&&trait==="기습"?1.16:1
  const edge=back?(attacker.school==="short"?1.25:attacker.school==="saber"?1.18:1):clash?(attacker.school==="sword"?1.18:attacker.school==="ward"?1.2:1):1
  return Math.round(Math.max(6,attacker.atk-armor)*power*edge*bonus*(back?1.6:1))
}
export function recovery(w:Stats){
  return w.recovery??.25
}
// Sweep the target relative to the player's motion, including the lateral cut.
// PvE only. Keep the original network simulation identical on both clients.
// A new cadence each launch. The physics and pen strokes use the same clock.
export const spearSlope=(q=0)=>.11+.31*q
export const strokes=(q=0)=>q<.16?1:q<.5?2:q<.82?3:5
export function thrustBeat(p:Fighter){
 const t=.42-p.dashTime,odd=p.shot%2
 const marks=odd?[0,.054,.139,.19,.29,.42]:[0,.08,.129,.224,.28,.42]
 let i=0
 const n=strokes(p.charge)
 while(i<n-1&&t>=marks[i+1])i++
 const phase=Math.min(1,(t-marks[i])/(n===1?.112:marks[i+1]-marks[i]))
 const final=n===5&&i===4
 const offset=final?0:[0,-.96,.71,-.43,.18][i]*(odd?1:-1)
 return {i,phase,final,angle:Math.atan(spearSlope(p.charge))*offset}
}
// A target may encounter several attackers with the same local shot number.
const sources=new WeakMap<Fighter,Fighter>()
export function inSwing(p:Fighter,w:Stats){
 const duration=family(w.id)==="창"&&strokes(p.charge)>1?.42:
   Math.min(.35,.205+recovery(w)*.23+(p.charge??0)*.052)
 return p.shot>0&&p.power>0&&p.dashTime>0&&.42-p.dashTime<duration
}
export function markBlade(p:Fighter,f:Fighter,w:Stats,damage:number){
 sources.set(f,p)
 f.lastHitBy=p.shot
 f.flurry=family(w.id)==="창"&&p.dashTime>0&&strokes(p.charge)>1?{beat:thrustBeat(p).i,left:strokes(p.charge)-1,damage:Math.max(1,Math.round(damage*.11))}:
   flurries(p,w)&&p.dashTime>0&&!spinning(p)?{beat:.42-p.dashTime<.1?0:.42-p.dashTime<.19?1:2,left:2,damage:Math.max(1,Math.round(damage*.12))}:undefined
}
// Paired and hand weapons land again on the return stroke.
const flurries=(p:Fighter,w:Stats)=>p.isPlayer&&(w.school==="twin"||w.school==="short")
export function jab(p:Fighter,f:Fighter,w:Stats):Hit|null{
 const q=f.flurry
 if(sources.get(f)!==p||!q||!q.left||p.shot!==f.lastHitBy||p.dashTime<=0||p.power<=0||f.hp<=0||p.hp<=0)return null
 const quick=flurries(p,w),beat=quick?.42-p.dashTime<.1?0:.42-p.dashTime<.19?1:2:thrustBeat(p).i
 if(beat<=q.beat||(shape?!shape(p,f,w):quick?Math.hypot(f.x-p.x,f.y-p.y)>w.reach+f.r+20:!spearCone(p,f,w)))return null
 const damage=!quick&&beat===4?q.damage*2:q.damage
 q.left--;q.beat=beat;f.hp-=damage;f.hitFlash=.07
 return {follow:true,kind:"hit",by:0,x:f.x,y:f.y,angle:Math.atan2(f.y-p.y,f.x-p.x),damage,other:0}
}
function spearCone(p:Fighter,f:Fighter,w:Stats){
 const speed=Math.hypot(p.vx,p.vy)
 if(speed<38)return false
 const ux=p.vx/speed,uy=p.vy/speed
 const dx=f.x-p.x,dy=f.y-p.y
 const x=(f.beforeX??f.x)-(p.beforeX??p.x),y=(f.beforeY??f.y)-(p.beforeY??p.y)
 const a=x*ux+y*uy,b=y*ux-x*uy,u=dx*ux+dy*uy-a,v=dy*ux-dx*uy-b
 // Clip the whole relative travel segment against the four sides of a fan.
 let lo=0,hi=1
 function edge(start:number,delta:number){
   if(!delta)return start>=0
   if(delta>0)lo=Math.max(lo,-start/delta)
   else hi=Math.min(hi,-start/delta)
   return lo<=hi
 }
 const slope=spearSlope(p.charge),flank=f.r+8+a*slope
 return edge(a+3,u)&&edge(12+w.reach+.8*f.r+(thrustBeat(p).final&&p.dashTime>0?18:0)-a,-u)&&edge(flank-b,u*slope-v)&&edge(flank+b,u*slope+v)
}
// The drawn stroke is the hit area. forms.ts supplies it; without it (network rules, headless tests) the old sweep applies.
let shape:((p:Fighter,f:Fighter,w:Stats)=>boolean)|undefined
export const setShape=(fn:typeof shape)=>{shape=fn}
export const waveTime=.17
// A charged release sends one ring out from where the fighter let go. It cuts when it arrives, not before.
export const waveRadius=(p:Fighter)=>{const t=.42-p.dashTime;return p.releaseRing&&p.charge&&p.dashTime>0&&t<=waveTime+.03?p.releaseRing.r*(1-(1-Math.min(1,t/waveTime))**1.8):0}
export function bladeContact(p:Fighter,f:Fighter,w:Stats){
  if(!shape)return broadContact(p,f,w)
  if(!p.shot||(sources.get(f)===p&&f.lastHitBy===p.shot)||p.hp<=0||f.hp<=0)return false
  const spin=spinning(p)
  if(spin)return cutsArc(spin,f.x-p.x,f.y-p.y,f.r)
  if(p.power<=0||p.dashTime<=0)return false
  // The burst stays on the page for a breath after its front has passed, and whoever walks into it is cut too.
  const wave=waveRadius(p)||(p.isPlayer&&p.releaseRing&&p.charge&&.42-p.dashTime<=.34?p.releaseRing.r:0),ring=p.releaseRing
  if(wave&&ring&&Math.hypot(f.x-ring.x,f.y-ring.y)<=wave+f.r*(p.isPlayer?.9:.6))return true
  return shape(p,f,w)
}
export function broadContact(p:Fighter,f:Fighter,w:Stats){
  if(!p.shot||(sources.get(f)===p&&f.lastHitBy===p.shot)||p.hp<=0||f.hp<=0)return false
  const spin=spinning(p)
  if(spin)return cutsArc(spin,f.x-p.x,f.y-p.y,f.r)
  if(!inSwing(p,w))return false
  const ring=p.releaseRing
  if(ring&&ring.tick<=1&&p.charge&&p.dashTime>0&&Math.hypot(f.x-ring.x,f.y-ring.y)<=ring.r+f.r)return true
  const speed=Math.hypot(p.vx,p.vy)
  if(speed<38)return false
  const ux=p.vx/speed,uy=p.vy/speed
  const dx=f.x-p.x,dy=f.y-p.y
  const x0=(f.beforeX??f.x)-(p.beforeX??p.x),y0=(f.beforeY??f.y)-(p.beforeY??p.y)
  const style=family(w.id),wide=style==="언월도",spear=style==="창"
  // A thrown weight outreaches everything; a pole blade also clears the ground behind its bearer.
  const reach=12+w.reach+f.r*.8+(p.isPlayer&&w.school==="chain"?14:0)
  if(wide&&p.isPlayer&&Math.hypot(dx,dy)<=reach*.74)return true
  if(spear)return spearCone(p,f,w)
  const half=wide?reach*.87:style==="도"||style==="검"?reach*.79:reach*.63
  const along=(x:number,y:number)=>x*ux+y*uy
  const forward=along(dx,dy),old=along(x0,y0)
  if(Math.max(old,forward)<-3)return false
  const a=old/reach,b=(y0*ux-x0*uy)/half
  const u=forward/reach-a,v=(dy*ux-dx*uy)/half-b
  const t=Math.max(0,Math.min(1,-(a*u+b*v)/(u*u+v*v||1)))
  return (a+t*u)**2+(b+t*v)**2<=1
}
export const followThrough=(cool:number,w:Stats)=>1-.42*Math.min(1,Math.max(0,cool)/Math.max(.01,recovery(w)))
export function step(pair:Fighter[],stats:Stats[],dt:number,g:Gates=gates,pve=false):Hit|null {
  for(const f of pair)updateFighter(f,dt,g)
  return resolveContact(pair,stats,pve)
}
export function resolveContact(pair:Fighter[],stats:Stats[],pve=false):Hit|null {
  const [a,b]=pair
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1
  const x=dx/d,y=dy/d
  const speed=[a.vx*x+a.vy*y,-b.vx*x-b.vy*y]
  if(pve)return duelContact(pair,stats,x,y,d,speed)
  const ready=pair.map((f,k)=>f.clashCd<=0&&speed[k]>=38&&f.power>0)
  if(!ready[0]&&!ready[1])return null
  const i=ready[0]&&(!ready[1]||speed[0]>=speed[1])?0:1,j=1-i
  const alignment=speed[i]/(Math.hypot(pair[i].vx,pair[i].vy)||1)
  if(d>reachBonus(stats[i].id,alignment)+a.r+b.r+5+(stats[i].reach-34)*0.35 || speed[i]<38 || speed[0]+speed[1]<=0 || pair[i].clashCd>0)return null
  const v=pair[j],nx=i?-x:x,ny=i?-y:y
  const clash=ready[j]&&speed[j]>75 && pair.every((f,k)=>speed[k]>Math.hypot(f.vx,f.vy)*.65)
  const back=!clash && v.aimX*nx+v.aimY*ny > -0.42
  const guard=(k:number)=>stats[k].def+(clash&&stats[k].trait==="받아치기"?14:0)
  const damage=strike(stats[i],guard(j),powerFactor(pair[i]),back,clash)
  const other=clash?strike(stats[j],guard(i),powerFactor(v),false,true):0
  return applyContact(pair,stats,x,y,speed,i,clash,back,damage,other)
}

// PvE generals and the player use identical contact geometry. A clash needs
// two active blades, intersecting reach and opposed lines of travel.
function duelContact(pair:Fighter[],stats:Stats[],x:number,y:number,d:number,speed:number[]):Hit|null{
 const [a,b]=pair
 const active=[bladeContact(a,b,stats[0]),bladeContact(b,a,stats[1])]
 for(const k of [0,1])if(!active[k]){
   const extra=jab(pair[k],pair[1-k],stats[k])
   if(extra)return {...extra,by:k}
 }
 // Two blades may ring together a little before either edge arrives.
 const crossing=shape?[broadContact(a,b,stats[0]),broadContact(b,a,stats[1])]:active
 if(!active[0]&&!active[1]&&!crossing.every(Boolean))return null
 const velocity=pair.map(f=>Math.hypot(f.vx,f.vy)||1)
 const facing=speed.map((v,k)=>v/velocity[k])
 const opposed=-(a.vx*b.vx+a.vy*b.vy)/(velocity[0]*velocity[1])
 const clash=crossing.every(Boolean)&&facing.every(v=>v>.74)&&opposed>.78&&
    pair.every((f,k)=>!spinning(f)&&d<=12+stats[k].reach+.8*pair[1-k].r)
 if(!clash&&!active[0]&&!active[1])return null
 const priority=pair.map((f,k)=>spinning(f)?10:facing[k]+velocity[k]/2400+stats[k].reach/600)
 const i=clash?priority[0]>=priority[1]?0:1:active[0]&&(!active[1]||priority[0]>=priority[1])?0:1,j=1-i
 const u=pair[i],v=pair[j],spin=spinning(u)
 const facingTarget=(v.aimX*x+v.aimY*y)*(i?-1:1)
 const back=!spin&&!clash&&facingTarget>-.42
 const late=v.shot>0&&v.power>0&&!inSwing(v,stats[j])&&v.dashTime>0
 const tip=!spin&&d>12+stats[j].reach+.8*u.r&&stats[i].reach>stats[j].reach
 const riposte=i===0&&stats[1].counterWindow&&!clash&&!spin
 const detail=riposte?"간파":clash||spin?undefined:back?(facingTarget>.57?"후방":"측면"):late?"빈틈":tip?"끝거리":undefined
 function blow(k:number){
   const w=stats[k],enemy=stats[1-k],f=pair[k]
   const power=spinning(f)?.strength??powerFactor(f)*followThrough(f.clashCd,w)
   const bonus=clash?1:back?(facingTarget>.57?1:.875):late?1.22:tip?1.13:1
   const edge=spinning(f)&&w.school==="sweep"?1.2:detail==="끝거리"&&w.school==="pole"?1.18:detail==="빈틈"&&(w.school==="twin"||w.school==="chain")?1.25:1
   return strike(w,enemy.def+(clash&&enemy.trait==="받아치기"?14:0),power*bonus*edge*(riposte?1.65:1),back,clash)
 }
 // Steel on steel hurts nobody by itself: a body only bleeds where an edge truly arrived.
 const held=i===1&&!clash&&!back&&!!stats[0].guarded
 const damage=clash&&shape&&!active[i]?0:held?Math.ceil(blow(i)*.3):blow(i),other=clash&&(!shape||active[j])?blow(j):0
 if(i===0&&!clash&&stats[j].counterWindow===undefined&&!v.officer){
   v.aiCd=Math.max(v.aiCd,stagger(stats[i].school))
 }
 markBlade(u,v,stats[i],damage)
 if(clash)markBlade(v,u,stats[j],other)
 return {...applyContact(pair,stats,x,y,speed,i,clash,back,damage,other,spin?.force??(held?.12:undefined)),detail:held?"막기":detail}
}
function applyContact(pair:Fighter[],stats:Stats[],x:number,y:number,speed:number[],i:number,clash:boolean,back:boolean,damage:number,other:number,forceOverride?:number):Hit{
  const [a,b]=pair,j=1-i,u=pair[i],v=pair[j],nx=i?-x:x,ny=i?-y:y
  v.hp-=damage
  u.hp-=other
  for(const [k,f] of pair.entries()){
    if(k===i||clash)f.clashCd=recovery(stats[k])
    f.exaggerate=f.swing=1
  }
  v.hitFlash=0.16
  if(clash){
    if(!damage)v.hitFlash=0
    if(other)u.hitFlash=0.16
    for(const k of [0,1]){
      const f=pair[k],dir=k===0?-1:1
      const impulse=(145+speed[1-k]*.27+140*pair[1-k].power*(1+(pair[1-k].charge??0)))*stats[1-k].knockback
      const resistance=(stats[k].mass??1)*(.76+.48*f.power)*(1+stats[k].def*.008)*(f.r>20?1.45:1)
      const kick=Math.max(85,Math.min(510,impulse/resistance))*(1-(stats[k].blockPct??0)/100)
      f.dragRate=1
      f.vx=x*dir*kick
      f.vy=y*dir*kick
    }
  }else{
    // A saber carries its man on along his own line, never sideways toward whoever he cut.
    if(family(stats[i].id)==="도"){u.vx+=u.aimX*65*u.power;u.vy+=u.aimY*65*u.power}
    const force=(forceOverride??powerFactor(u))*(stats[i].trait==="끌어오기"?-255:back?435:355)*stats[i].knockback*(v.r>20?0.64:1)/(stats[j].mass??1)
    const block=back?1:1-(stats[j].blockPct??0)/100
    v.dragRate=1
    v.power=0
    v.vx=nx*force*block
    v.vy=ny*force*block

  }
  if(clash)a.power=b.power=0
  return {kind:clash?"clash":back?"back":"hit",by:i,x:(a.x+b.x)/2,y:(a.y+b.y)/2,angle:Math.atan2(ny,nx),damage,other}
}
export function outcome(pair:Fighter[],g:Gates=gates){
  const [a,b]=pair.map(f=>checkRingOut(f,g))
  return a&&b?"draw":a?"loss":b?"win":""
}
