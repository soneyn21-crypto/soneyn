import {afloat,skiff} from "./naval"
import {score} from "./scars"
import {bladeContact,createFighter} from "./engine"
import {getStats} from "./shop"
import {plate} from "./fieldArt"
import {state as s} from "./state"
import {chapterScene} from "./drama"
import {front} from "./fronts"
import {siege,volley} from "./siege"
import {ink,red,blue,paper} from "./ink"
import type {Fighter} from "./types"
import {AudioFX} from "./audio"

const guide={
 stone:["투석기","붉은 원 밖으로 이동하세요."],
 fire:["화공","불길이 번질 가로줄에서 벗어나세요."],
 spike:["매복 창날","붉은 창이 솟기 전에 원을 벗어나세요."],
 wire:["기병 차단줄","가로줄을 대시로 넘으면 끊을 수 있어요."],
 log:["굴러오는 통나무","빗금 친 길 옆으로 피하세요."],
 oil:["진흙 구덩이","푸른 웅덩이는 이동을 늦춥니다."],
 arrows:["궁병 일제 사격","화살 쪽으로 돌진하거나 휘둘러 쳐내세요."],
 barrel:["화약통","폭발 전에 공격하며 돌진해 부수세요."],
 cross:["협공 사격","양쪽에서 쏘는 화살을 피하거나 튕기세요."]
}
type Kind=keyof typeof guide
const sets:Record<string,Kind[]>={
 城:["stone","arrows","barrel","cross"],山:["log","stone","spike"],林:["wire","spike","arrows","log"],
 火:["fire","barrel","arrows"],橋:["arrows","fire","cross"],雪:["log","oil","arrows"],
 水:["fire","arrows","cross"],河:["arrows","oil","cross"],營:["wire","barrel","fire","spike"],
 騎:["wire","oil","arrows"],糧:["barrel","fire","arrows"],旗:["arrows","wire","spike"],烽:["fire","arrows"]
}
type Trap={source?:Fighter,kind:Kind,x:number,y:number,t:number,warn:number,life:number,hit:boolean}
export const pressure={pool:[] as Kind[],active:[] as Trap[],next:0,last:"",wave:0,level:0,help:"",read:0}
export function resetPressure(n:number,blocked:boolean,wave=0){
 const pool:Kind[]=blocked&&!wave?[]:wave?Object.keys(guide) as Kind[]:afloat()&&![269,270,271,643].includes(n)?["arrows","cross"]:(sets[front(n)]??(n>650?sets.營:[]))
 const level=Math.min(1,wave?wave/32:n/650*.82+[0,.13,.31,.52][s.difficulty])
 const allowed=pool.filter(k=>wave||n<225||n>232||k!=="arrows"&&k!=="cross").filter(k=>k!=="cross"||level>.42).filter(k=>!siege.wall||k!=="arrows"&&k!=="cross")
 Object.assign(pressure,{pool:allowed,active:[],next:wave?3.6:s.crowd<=5?.95+.55*(1-level):3.9-level*1.8,last:"",wave,level,help:"",read:0})
}
function trigger(){
 const a=pressure,p=s.player!
 const options=a.pool.filter(k=>k!==a.last)
 const kind=options[Math.floor(Math.random()*options.length)]??a.pool[0]
 const x=Math.min(329,Math.max(51,p.x)),y=Math.min(505,Math.max(72,p.y))
 a.last=kind
 const key="ambush-"+kind,first=!s.seenDevices.has(key)
 if(first)s.seenDevices.add(key)
 const [name,help]=guide[kind]
 a.help=first?name+" · "+help:name;a.read=first?2.65:1
 const warn=(kind==="stone"?1.04-.29*a.level:1.36-.42*a.level)+(first?1.45:0)
 const life=kind==="log"?1.55:kind==="fire"?1.65:kind==="oil"?3:kind==="wire"?2:.36
 // Store the source with the telegraph so pause, saves and all styles agree.
 const sx=p.x>190?67:313
 const source=kind==="stone"||kind==="arrows"?createFighter(false,sx,99,1):
   kind==="fire"?createFighter(false,sx,y,1):kind==="log"?createFighter(false,x,60,1):undefined
 if(source){
   source.r=16
   a.help=first?(({stone:"붉은 원 밖으로",fire:"불길 옆으로",arrows:"화살을 튕겨라",log:"빗금 옆으로"} as Partial<Record<Kind,string>>)[kind]??name)+" · 푸른 표적을 베면 차단!":name+" · 푸른 표적을 베면 차단"
   a.read=Math.min(warn,1.75)
 }
 a.active.push({kind,x,y,t:-warn,warn,life,hit:false,source})
 a.next=warn+life+2.9-1.95*a.level+Math.random()*.75
}
export function tickPressure(dt:number,wave:number,waiting:boolean,foes:Fighter[]){
 const a=pressure
 if(wave&&wave!==a.wave)resetPressure(0,false,wave)
 if(waiting){a.active=[];a.read=0;return}
 if(!a.pool.length)return
 a.read-=dt
 if((a.next-=dt)<=0)trigger()
 const p=s.player!
 for(const b of a.active){
   const {kind,x,y}=b
   if(b.t<0&&b.source&&(p.dashTime>0||p.shot>0&&p.swing>0)&&bladeContact(p,b.source,getStats().weapon)){
     score(p,b.source,kind!=="stone");AudioFX.playClash("han");s.shake=Math.max(3,s.shake)
     s.texts.push({x:b.source.x,y:b.source.y-19,text:guide[kind][0]+" 차단!",color:blue,life:.74})
     b.life=b.t;a.read=0;continue
   }
   b.t+=dt
   const by=kind==="log"?-16+400*b.t:y
   const inRow=Math.abs(p.y-y)<26
   const d=Math.hypot(p.x-x,p.y-by)
   if(kind==="arrows"||kind==="cross"){
     if(b.t>=0&&!b.hit){volley(p,kind==="cross",a.level);b.hit=true}
     continue
   }
   if(!b.hit&&((kind==="barrel"&&d<46||kind==="wire"&&inRow))&&p.dashTime>0&&p.power>.15){
     b.hit=true;AudioFX.playClash("han")
     s.texts.push({x:p.x,y:p.y-27,color:blue,text:kind==="wire"?"절단":"화약통 파괴",life:.64})
     continue
   }
   if(b.t<0)continue
   if(kind==="oil"){
     if(d<51){const drag=Math.exp(-dt*5);p.vx*=drag;p.vy*=drag}
     continue
   }
   if(b.t<dt&&["stone","barrel","spike"].includes(kind)){
     s.shake=3
     for(const f of foes)if(f.hp>0&&Math.hypot(f.x-x,f.y-y)<46){
       const damage=Math.min(f.hp-1,Math.ceil(f.maxHp*(f.officer?.035:.24)))
       if(damage>0){f.hp-=damage;s.texts.push({x:f.x,y:f.y-16,text:"−"+damage,color:ink,life:.42})}
     }
   }
   if(b.hit||p.hitFlash>0||!(kind==="wire"||kind==="fire"?inRow:kind==="log"?Math.abs(p.x-x)<52&&Math.abs(p.y-by)<20:d<46))continue
   const damage=Math.ceil(p.maxHp*(kind==="wire"?.035:.063+.037*a.level))
   p.hp-=damage;p.hitFlash=.24;s.shake=5;b.hit=true
   if(kind==="wire"){p.vx*=.14;p.vy*=.14}
   s.texts.push({x:p.x,y:p.y-24,text:guide[kind][0]+" −"+damage,color:red,life:.65})
 }
 a.active=a.active.filter(b=>b.t<b.life&&!(b.hit&&(b.kind==="barrel"||b.kind==="wire")))
}
export function paintPressure(c:CanvasRenderingContext2D){
 const a=pressure
 for(const {kind,x,y,t,warn,source} of a.active){
   c.save();c.translate(x,y)
   const row=kind==="wire"||kind==="fire",log=kind==="log",shot=kind==="arrows"||kind==="cross"
   c.strokeStyle=kind==="oil"?blue:red;c.lineWidth=1.6;c.fillStyle=paper
   if(t<0)c.setLineDash([6,4])
   c.beginPath()
   if(row)c.rect(14-x,-26,352,52)
   else if(log)c.rect(-52,20-y,104,540)
   else if(!shot)c.arc(0,0,kind==="oil"?51:46,0,Math.PI*2)
   c.stroke();c.setLineDash([])
   if(!shot){
     c.save();c.clip();c.globalAlpha=t<0?.18:.53;c.lineWidth=.9;c.beginPath()
     for(let i=-920;i<920;i+=9){c.moveTo(i,-580);c.lineTo(i+720,580)}
     c.stroke();c.restore()
   }
   if(source&&t<0){
     c.save();c.translate(source.x-x,source.y-y)
     if(afloat())skiff(c,source,false,.8,1,false)
     const icon=kind==="stone"?"catapult":kind==="fire"?"beacon":kind==="log"?"fence":"archer"
     if(!plate(c,icon,kind==="log"?54:38,39,0,0,true)){
       c.strokeStyle=ink;c.fillStyle=paper;c.lineWidth=2
       const sketch=new Path2D(kind==="arrows"?"M-9 -14Q17 0 -9 14ZM-16 0H17L12 -5M17 0L12 6":kind==="stone"?"M-14 12L0 -8L14 12ZM-13 5L14 -14L19 -10L14 -7L11 -12":kind==="log"?"M-17 14V-6L-12 -16L-6 -6V12M0 12V-7L7 -16L14 -6V14ZM-22 2H21":"M-12 16L-6 -5H6L12 16ZM-5 -5L-10 -16L0 -11L7 -21L5 -5")
       c.fill(sketch);c.stroke(sketch)
     }
     if(afloat())skiff(c,source,false,.8,1,true)
     c.strokeStyle=paper;c.lineWidth=4;c.beginPath();c.arc(0,0,23,0,7);c.stroke()
     c.strokeStyle=blue;c.lineWidth=2;c.beginPath();c.arc(0,0,23,-1.57,-1.57-6.28*t/warn);c.stroke();c.restore()
   }
   if(t<0&&!shot){c.beginPath();c.arc(0,0,9-32*t/warn,0,Math.PI*2);c.stroke()}
   if(log&&t>=0)c.translate(0,-16+400*t-y)
   if(kind==="oil"&&t>=0){c.save();c.globalAlpha=.54;plate(c,"ink",98,95,0,0,true);c.restore()}
   if(kind==="wire")for(const side of [28,352])plate(c,"post",18,39,side-x,0,true)
   if(kind==="stone"&&t<0&&source){
     const k=Math.min(1,-t/.72)
     if(k<1)plate(c,"stone",26,25,(source.x-x)*k,(source.y-y)*k-60*Math.sin(k*Math.PI),true)
   }
   if((kind==="barrel"&&t<0||log&&t>=0||kind==="stone"&&t>=0)&&!plate(c,log?"log":kind==="barrel"?"barrel":"stone",log?101:34,log?36:38,0,0,true)){
     c.strokeStyle=ink;c.lineWidth=2
     if(log){c.fillRect(-46,-9,92,18);c.strokeRect(-46,-9,92,18)}
     else if(kind==="barrel"){c.fillRect(-11,-14,22,28);c.strokeRect(-11,-14,22,28);c.stroke(new Path2D("M-11 -8H11M-11 8H11M0 -14Q12 -25 14 -19"))}
     else{c.beginPath();c.arc(0,0,16,0,7);c.fill();c.stroke()}
     c.lineWidth=.9
     for(let i=-6;i<8;i+=3)c.stroke(new Path2D(log?"M-43 "+i+"q42 3 86 0":"M"+i+" -12l3 24"))
   }
   if(kind==="wire"){c.strokeStyle=ink;c.stroke(new Path2D("M"+(14-x)+" 0h352m0 5q-178 4 -352 -5"))}
   if(t>=0&&(kind==="fire"||kind==="spike"&&!plate(c,"spike",82,68,0,0,true)))for(let i=row?22-x:-30;i<(row?368-x:40);i+=15){
     c.save();c.translate(i,12);c.scale(1,.72+.26*Math.sin(i+t*21))
     const path=new Path2D(row?"M-6 0Q-12 -13 2 -35L1 -13L7 -21Q12 3 -6 0Z":"M-5 0L1 -36L5 0Z")
     if(!row||!plate(c,"fire",24,41,0,-15,true)){c.fill(path);c.stroke(path)}c.restore()
   }
   c.restore()
 }
}
export function paintPressureHint(c:CanvasRenderingContext2D){
 const a=pressure
 if(a.read>0){
   c.save();c.font="bold 15px Gaegu";c.textAlign="center"
   const w=Math.min(352,c.measureText(a.help).width+16)
   c.fillStyle=paper;if(chapterScene.clock>0)c.translate(0,23);else if(s.enemy?.officer)c.translate(0,8);c.fillRect(190-w/2,59,w,20);c.fillStyle=red;c.fillText(a.help,190,74,340);c.restore()
 }
}
