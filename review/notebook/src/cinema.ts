import {cock,pulling} from "./forms"
import {currentEffect} from "./effectLoadout"
import {drawImpact,penColor} from "./effectInk"
import {schoolOf} from "./affinity"
import {ink,blue,red,paper,penStroke} from "./ink"
import {WEAPONS} from "./registry"
import {family} from "./engine"
import {state} from "./state"
import {blow,landed} from "./blows"
import type {Hit} from "./engine"
import type {Fighter} from "./types"

type Pen=CanvasRenderingContext2D
let hit:Hit|undefined
let stamp=-10,finish=-10
const age=()=>state.time-stamp
const pulse=(x:number,w:number)=>Math.exp(-((x/w)**2))
const clamp=(x:number)=>Math.max(0,Math.min(x,1))
let kick=0,lastShot=-1,lastThump=-1
export function strikeLevel(h:Hit,guard:boolean,kill:boolean){
 if(h.follow||h.by!==0&&h.kind!=="clash")return 0
 const shot=state.player?.shot??0
 const rapid=shot===lastShot&&state.time-lastThump<.16
 const size=h.detail==="간파"?1:guard?.18:h.kind==="clash"?.62:clamp(.18+.46*(state.player?.charge??0)+.21*Math.min(1,h.damage/52)+(kill?.24:0)+(h.kind==="back"||h.detail==="빈틈"?.23:0))
 if(rapid&&size<=kick)return 0
 lastThump=state.time;lastShot=shot
 return size
}
// One visual slot replaces the regular impact accent, even on group hits.
// Keep the original contact state for hit timing, camera and blade recoil.
let flourish:{id:string,at:number,angle:number,x:number,y:number,shot:number}|undefined
export function skinContact(h:Hit,kill:boolean){
 if(state.mode==="battle"||(h.by===0?h.damage:h.other)<=0)return
 const id=currentEffect("impact")
 if(id!=="hero"&&(!kill||!(id==="tear"||id==="seal"||id==="bloom")))return
 const shot=state.player?.shot??-1
 if(id==="hero"&&flourish?.shot===shot)return
 flourish={id,shot,at:state.time,angle:h.angle,x:h.x,y:h.y}
}
export const moonReleased=(shot:number)=>flourish?.id==="hero"&&flourish.shot===shot
let heft=0,weaponId=""
export function impact(h:Hit,id:string,force=0){
  if(!force&&age()<.09&&kick>.35)return
  kick=force
  weaponId=id
  const recovery=WEAPONS.find(w=>w.id===id)?.recovery??.2
  heft=clamp((recovery-.15)/.32)
  hit=h
  stamp=state.time
  if(h.by===0&&h.kind!=="clash"&&flourish?.at!==state.time)blow(h.x,h.y,h.angle,id,force)
}
// A brief foreshortening and ink swell. The collision sweep never reads this.
export function bladePulse(f:Fighter,id:string,thrust:number){
 const t=.42-f.dashTime,school=schoolOf.get(id)
 const heavy=school==="blunt"||school==="ji"||school==="sweep"
 const point=school==="pole",paired=school==="short"||school==="twin"
 const peak=heavy?.134:paired?.064:.094
 const contact=hit&&hit.kind!=="clash"&&hit.by===(f.isPlayer?0:1)&&age()<=t+.008?pulse(age()-.014,.052):0
 const cut=point?thrust:Math.max(pulse(t-peak,heavy?.078:.052),paired?.77*pulse(t-.176,.044):0)
 const snap=Math.max(contact,cut)
 const recoil=point?0:pulse(t-(paired?.26:peak+.112),.054)*(1-snap)
 const power=clamp(f.charge??0)
 return {length:.82+snap*((heavy?.68:paired?.51:.56)+.29*power)-recoil*.21,
         width:.89+snap*((heavy?.88:point?.48:.62)+power*.26)-recoil*.16}
}
export function resetFX(){flourish=undefined;kick=0;lastShot=-1;lastThump=-1;hit=undefined;finish=-10;stamp=-10}
export function finale(){finish=state.time}
export function riseFX(){finish=-10;hit=undefined}
export function locked(){return hit?.kind==="clash"&&age()<.10}
const beats=[0]
function beat(t:number){
  return beats.reduce((v,b)=>v+pulse(t-b,.032),0)
}

export function camera(c:Pen){
  const t=age(),end=state.time-finish
  if(!hit||t>.56)return
  const clash=hit.kind==="clash"
  // Camera only: keep the 100 ms clash and input queue independent of weapon weight.
  const rise=.018+.074*heft
  const enter=Math.sin(clamp(t/rise)*Math.PI/2)
  const release=1-clamp((t-rise)/(.14+.13*heft))
  const punch=(clash?.22:.105)+heft*.095
  const zoom=1+((.045+.078*kick)*beat(t)+punch*enter*release)*(state.crowd?.58:1)+(end<.4?.12:0)
  const recoil=(clash?6:hit.kind==="back"?8:4)*(1+heft*.5+kick*1.12)*Math.sin(t*76)*Math.exp(-t*21)
  c.translate(hit.x+Math.cos(hit.angle)*recoil,hit.y+Math.sin(hit.angle)*recoil)
  c.scale(zoom,zoom)
  c.rotate((clash?.035:.02)*Math.sin(36*t)*clamp(1-t/.4))
  c.translate(-hit.x,-hit.y)
}
const stance:Record<string,number>={sword:-.75,saber:.55,twin:.3,short:-.25,pole:-.2,sweep:-2.45,ji:-1.3,blunt:-2.2,chain:.85,ward:-.69}
export function motion(f:Fighter,me:boolean,id:string){
  const t=age(),clash=locked()
  const speed=state.still?0:Math.hypot(f.vx,f.vy)
  const wind=me&&state.drag.active?clamp(Math.hypot(state.drag.startX-state.drag.curX,state.drag.startY-state.drag.curY)/105):
    !me&&state.mode!=="battle"?clamp((.42-f.aiCd)/.39):0
  let stride=clamp((speed-70)/330)
  let dir=f.facing,x=f.x,y=f.y,lean=.38*stride-wind*.22
  let length=.85+stride*.13, width=.85,angle=-.69-wind*1.38
  if(me&&state.mode!=="battle"){
    // Each kind of weapon rests its own way, and is drawn back to exactly where the coming blow begins.
    angle=stance[schoolOf.get(id)??"sword"]??-.69
    if(wind){
      const aim=Math.atan2(state.drag.startY-state.drag.curY,state.drag.startX-state.drag.curX),from=cock(id,f.shot+1)
      const world=aim+(from===undefined?0:from*(Math.cos(aim)<-.01?-1:1)),d=Math.atan2(Math.sin(world),dir*Math.cos(world))-lean-angle
      angle+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,wind*1.5)**.7
      if(from===undefined)length-=.24*wind
    }
  }
  let coil=wind,trail=0,sign=1,echo=0
  const action=WEAPONS.find(w=>w.id===id)?.action
  if(state.crowd>0&&!me&&!f.officer){
    if(f.swing>0||f.aiCd<.44){
      angle=Math.atan2(f.aimY,dir*f.aimX)-lean
      if(id==="leaf")length=.77+.39*f.swing
      if(id==="hammer")angle-=f.swing>0?1.8*f.swing:1.9
    }
    return {x,y,dir,lean,angle,length,width,coil,sign,trail,echo,critical:false,stride}
  }
  const gather=me&&pulling()&&(f.power<=0||f.dashTime<=0)
  if(gather)stride*=.35
  if(hit&&clash){
    const dx=hit.x-f.x,dy=hit.y-f.y,d=Math.hypot(dx,dy)||1
    const n=beat(t),side=f.isPlayer?1:-1
    const spread=d+(46+7*Math.sin(t*49)-6*n-d)*clamp((.10-t)/.043)
    x=hit.x-dx/d*spread
    y=hit.y-dy/d*spread
    dir=Math.abs(dx)<3?side:Math.sign(dx)
    lean=0
    const a=Math.atan2(hit.y-y+1,(hit.x-x)*dir-13)
    angle=a+side*(.21*Math.cos(25*t)+.72*Math.sin(25*t)*(1-n))
    length=(Math.hypot((hit.x-x)*dir-13,hit.y-y+1)/(["창","언월도"].includes(family(id))?60:id==="dragon"?55:id==="axe"?32:48))*(.96+.42*n)
    width=.88+n*.44
    coil=.4-.56*n
    sign=side*(Math.cos(t*25)>0?-1:1)
    trail=.4+.46*n
  }else if(gather){
    // Weight sinks back over the rear foot while the weapon waits.
    lean-=.1*wind;coil+=.12*wind*Math.sin(state.time*9)
  }else if(hit&&t<.55){
    const attacking=hit.by===(f.isPlayer?0:1)
    if(hit.kind==="clash"){
      const r=clamp((t-.10)/(.06+(WEAPONS.find(w=>w.id===id)?.recovery??.2)*.38))
      lean=-.48*(1-r)
      length=.85-.32*Math.sin(r*Math.PI)
      angle-=1.15*(1-r)
    }else if(attacking){
      const back=hit.kind==="back"
      const snap=pulse(t-.028,.046)+(back?pulse(t-.133,.043):0)
      const sweep=clamp(t/.105)-(back?clamp((t-.105)/.105):0)
      const second=back&&t>=.105
      sign=second?-1:1
      trail=clamp(1-(second?t-.105:t)/.168)
      if(second)echo=clamp(1-(t-.105)/.12)
      const theta=Math.atan2(Math.sin(hit.angle),dir*Math.cos(hit.angle))
      const ease=clamp(1-(t-.21)/.22)
      angle+=(theta-lean+(.5-sweep)*(family(id)==="창"?.32:family(id)==="언월도"?3.3:2.4)-angle)*ease
      length+=snap*(family(id)==="창"?1.4:.98)-.25*pulse(t-.24,.054)
      width+=snap*(id==="axe"?.8:.46)
      if(!back&&f.shot%3===1&&action!=="내리찍기"&&action!=="올려베기"&&family(id)!=="창"){
        angle-=2*(.5-sweep)*(family(id)==="언월도"?3.3:2.4)*ease;sign*=-1
      }else if(!back&&f.shot%3===2){
        const turn=pulse(t-.13,.077)
        lean+=turn*.21;length+=turn*.34;angle+=turn*(family(id)==="창"?.19:.68);echo+=turn*.38
      }
      const drive=pulse(t-.064,.063)+(back?.66*pulse(t-.157,.044):0)
      const recoil=pulse(t-.245,.084)
      lean+=.23*drive-.16*recoil
      coil+=.4*recoil-(action==="찌르기"?.83:.47)*drive
      stride=Math.max(stride,drive*.67)
      x+=Math.cos(hit.angle)*5*drive
      y+=Math.sin(hit.angle)*5*drive
      if(action==="교차"||action==="회전"){
        const q=clamp(t/.21)
        angle+=(action==="교차"?Math.sin(q*6.28)*1.28:(q-.5)*3.1)*ease
        echo=Math.max(echo,pulse(t-.115,.093));trail=Math.max(trail,echo*.88)
      }else if(action==="내리찍기"){
        lean+=.43*snap;angle-=(1-clamp(t/.11))*2.35; width+=.46*snap
      }else if(action==="회수")length-=.48*pulse(t-.145,.09)
      else if(action==="올려베기"){angle-=2*(.5-sweep)*2.4*ease;sign*=-1}
    }else{
      lean-=.9*pulse(t-.11,.12)
      angle-=1.6*pulse(t-.11,.14)
    }
  }else if(stride>.3){
    const target=Math.atan2(f.vy,dir*f.vx)
    angle+=(target-lean-angle)*stride
    const q=clamp((.42-f.dashTime)/.29)
    const arc=Math.sin(q*Math.PI)*stride
    if(action==="찌르기"){length+=arc*.35;coil-=.28*arc}
    else if(action==="교차"){angle+=Math.sin(q*6.28)*.85*arc;echo=.52*arc}
    else if(action==="회전"){angle+=(q-.55)*6.283;lean+=.25*arc}
    else if(action==="내리찍기"){angle-=1.55*arc;lean-=.32*arc}
    else if(action==="회수"){length+=.34*Math.sin(q*6.28);angle+=.42*arc}
    else angle+=(action==="올려베기"?1.3:-.88)*arc*(f.shot%2?1:-1)
    coil+=.55*pulse(q-.12,.13)-.53*arc
    lean+=.19*arc
    // Three different follow-throughs, all meet the same attack centre.
    const form=f.shot%3,whip=Math.sin(2*Math.PI*q)*arc
    if(form===1){
      lean+=.32*arc;coil-=.36*arc
      angle+=whip*(family(id)==="창"?.32:1.16)
      length+=.19*arc
    }else if(form===2){
      lean-=.21*whip;stride=Math.max(stride,arc)
      angle-=whip*(action==="내리찍기"?.57:family(id)==="창"?.24:1.43)
      length+=.26*whip;echo+=.44*arc
    }
    if(id==="moon"){angle-=whip*.56;lean+=.33*arc;length+=.22*arc}
    if(id==="skyji"){angle+=whip*.7;lean-=.27*whip;echo+=arc*.5}
    if(id==="qing"){angle-=.91*whip;length+=arc*.42;coil-=arc*.31}
    if(id==="yitian"){angle+=1.1*whip;lean-=arc*.22}
    if(id==="breaker"||id==="maul"){angle-=whip*.84;lean+=.43*arc}
    const kind=family(id)
    const kick=Math.sin(q*17+f.shot*2.1)*.077+.041*Math.sin(q*33)
    const weight=kind==="언월도"||action==="내리찍기"
    if(kind!=="창"){
      angle+=arc*kick*(weight?1.28:.85)
      if(kind==="검")angle+=arc*(q-.5)*.7
      if(kind==="도")echo+=arc*.18
      if(weight)lean+=.11*arc
    }
    trail=arc*(weight?.78:kind==="도"?.68:.59)
  }
  if(me&&!clash&&f.dashTime>0&&f.power>0&&state.mode!=="battle"&&(!hit||t>.32)){
    const q=f.charge??0,t=1-f.dashTime/.42
    const draw=pulse(t-.16,.16),cut=pulse(t-.38,.22),end=pulse(t-.7,.28)
    if(action==="내리찍기"){
      lean+=.52*cut-.25*draw;angle-=draw*(.52+q);width+=cut*q*.72;length+=cut*q*.38
    }else if(action==="교차"){
      angle+=(cut-end)*q*1.2;echo+=q*end*.62;sign=cut>end?1:-1
    }else if(action==="회수"){
      length+=q*(cut*.48-end*.36);coil+=end*q*.72
    }else if(family(id)==="언월도"){
      lean+=.24*cut;angle+=(cut-end)*q*.72;length+=.4*q*cut;trail+=cut*q*.41
    }else if(action==="올려베기"){
      angle+=q*(draw-1.36*cut);lean-=.27*q*cut
    }else if(action==="발도"){
      angle+=(f.shot%2?1:-1)*(draw-cut)*q*.95;length+=q*cut*.45;echo+=q*end*.35
    }
  }
  if(!clash){
    const balanced=Math.min(.57,Math.max(-.45,lean))
    angle+=lean-balanced;lean=balanced
  }
  return {x,y,dir,lean,angle,length,width,coil,sign,trail,echo,critical:hit?.kind==="back",stride:clash?0:stride}
}

export function accents(c:Pen){
  const t=age(),end=state.time-finish
  if(flourish){
    const u=(state.time-flourish.at)/.55
    if(u>=0&&u<1){
      const moon=flourish.id==="hero"
      c.save();c.translate(flourish.x,flourish.y)
      if(moon)c.rotate(flourish.angle)
      drawImpact(c,flourish.id,0,0,moon?.5+u*.5:u)
      c.restore()
      return
    }
  }
  if(!hit||t>.55)return
  const clash=hit.kind==="clash",back=hit.kind==="back"
  const pen=hit.by===0&&state.mode!=="battle"?currentEffect("pen"):"default"
  const color=penColor(pen,clash?blue:back?red:blue)
  c.save()
  c.translate(hit.x,hit.y)
  c.rotate(hit.angle)
  const power=clash?beat(t):pulse(t,.045)+(back?pulse(t-.105,.045):0)
  const drawn=!clash&&hit.by===0&&landed()
  if(kick>.3&&t<.21&&!drawn){
    c.save()
    const progress=t/.21,reach=38+kick*83
    c.globalAlpha=(1-progress)**1.4
    const point=schoolOf.get(weaponId)==="pole",blunt=schoolOf.get(weaponId)==="blunt"
    c.rotate(point?0:blunt?1.42:-.84)
    for(let j=0;j<18;j++){
      c.save()
      c.rotate((j%2?Math.PI:0)+(j<4?j*.045:Math.sin(j*43)*(point?.34:blunt?1.65:1.08)))
      const x=progress*reach*(.4+j%4*.23),l=reach*(j<4?1.08:.22+(j*37%53)/100)
      c.fillStyle=penColor(pen,j<2?ink:j%4===0?blue:j%3?red:ink)
      c.beginPath();c.moveTo(x,-1);c.lineTo(x+l,0);c.lineTo(x+4,(j<2?9:3)*kick);c.fill()
      c.restore()
    }
    c.fillStyle=paper;c.beginPath();c.arc(0,0,(1-progress)*(3+7*kick),0,7);c.fill()
    c.restore()
  }
  if(clash||end<.4){
    c.save()
    c.globalAlpha=.45*clamp(1-t/.2)
    c.fillStyle="#1c1c24"
    c.beginPath()
    for(let i=0;i<48;i++){
      const q=(i+1)*Math.PI/24,x=Math.cos(q),y=Math.sin(q),gap=77+(i*73%133)+t*165,k=-(i%7+2)
      c.moveTo(gap*x,gap*y);c.lineTo(620*x-k*y,620*y+k*x);c.lineTo(620*x-4*y,620*y+4*x);c.closePath()
    }
    c.fill()
    c.restore()
  }
  if(clash){
    for(const b of beats){
      const r=(t-b)/.24
      if(r<0||r>1)continue
      c.globalAlpha=(1-r)*.84
      c.strokeStyle=b===.245?"#1c1c24":"#194897"
      c.lineWidth=(1-r)*3
      c.beginPath();c.ellipse(0,0,8+r*39,9+r*108,b*4,0,7);c.stroke()
    }
  }
  if(!clash&&!drawn&&hit.by===0&&state.mode!=="battle"){
    const school=schoolOf.get(weaponId)
    const k=clamp(t/.19),n=state.rough?1:state.master?5:3
    c.save();c.globalAlpha=.91*(1-k)
    const tone=penColor(pen,back?red:blue)
    if(school==="blunt"||school==="ward"){
      for(let i=0;i<5+n;i++){
        c.rotate(2.4)
        const r=8+((13*i)%19)+20*k
        penStroke(c,[[4,0],[r*.52,3],[r*.65,-1],[r,2]],i%2?.8:2,i%3?ink:tone,i)
        c.fillStyle=ink;c.beginPath();c.arc(r+3,2,i%3+1,0,7);c.fill()
      }
    }else if(school==="sweep"||school==="ji"||school==="chain"){
      for(let i=0;i<n+1;i++){
        c.strokeStyle=i%2?ink:tone;c.lineWidth=i===0?2.8:.79
        c.beginPath();c.moveTo(-17,-42-i);c.quadraticCurveTo(42+k*18-i*3,-6,-16,44+i);c.stroke()
      }
    }else{
      const thrust=school==="pole",cross=school==="twin"||school==="short"
      for(let i=0;i<(cross?2:1);i++){
        c.save();c.rotate(thrust?0:i?.75:-.76)
        for(let j=0;j<n+1;j++){
          const y=(j%2?1:-1)*j*(thrust?1.95:.81),d=(thrust?58:46)-j*4
          penStroke(c,[[-d+33*k,y],[3,y*.7],[d+16*k,y*.48]],j?.84:2.9,j%2?ink:tone,31+j)
        }
        c.restore()
      }
    }
    c.restore()
  }
  c.globalAlpha=drawn?0:clamp(power)*(clash?.88:.42)
  for(let i=0;i<16;i++){
    c.rotate(Math.PI/8)
    c.fillStyle=i%2?color:"#faf7eb"
    c.beginPath();c.moveTo(0,-4);c.lineTo(i%4?15+i:69,0);c.lineTo(0,4);c.fill()
  }
  c.restore()
}

export function bars(c:Pen){
  const t=age(),end=state.time-finish
  const h=Math.max(hit?.kind==="clash"?clamp((.17-t)*19)*22:0,clamp((.63-end)*6)*38)
  if(!h)return
  c.save()
  c.strokeStyle="#1c1c24";c.lineWidth=1.1
  c.beginPath()
  for(let i=-22;i<405;i+=1.3){
    const height=h*(.86+.14*Math.sin(13*i))
    c.moveTo(i,0);c.lineTo(i-15,height)
    c.moveTo(i,580);c.lineTo(i+15,580-height)
  }
  c.stroke();c.restore()
}

