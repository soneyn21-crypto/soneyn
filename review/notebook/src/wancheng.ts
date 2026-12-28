import {plate,fieldReady} from "./fieldArt"
import {frontArt} from "./frontArt"
import {state} from "./state"
import {barricades} from "./engine"
import {person} from "./art"
import {findOfficer} from "./officers"
import {ink,blue,red,paper,penStroke,hatch,sweep} from "./ink"
import {AudioFX} from "./audio"
import type {Fighter} from "./types"
type Pen=CanvasRenderingContext2D
export const camp={
 part:0,ending:false,age:0,ride:0,beat:0,swing:0,delay:0,dir:1,
 reset(part:number){
   Object.assign(this,{part,ending:false,age:0,ride:0,beat:0,swing:0,delay:.6,dir:1})
 }
}
const dx=136,dy=298
export function stepGuard(dt:number,foes:Fighter[],held:number){
 camp.swing=Math.max(0,camp.swing-dt)
 camp.delay-=dt
 if(camp.part===9){
   camp.ride=Math.min(1,held/2.5)
   if(camp.ride>camp.beat){AudioFX.hooves(camp.ride);camp.beat=camp.ride+.15}
 }
 if(camp.delay>0)return
 const enemy=foes.find(f=>f.hp>0&&Math.hypot(f.x-dx,f.y-dy)<83)
 if(!enemy)return
 camp.swing=.37;camp.delay=1.65;camp.dir=enemy.x<dx?-1:1
 AudioFX.playClash("ironji")
 for(const f of foes){
   const x=f.x-dx,y=f.y-dy,d=Math.hypot(x,y)||1
   if(d>91||x*camp.dir< -15||f.hp<=0)continue
   const k=f.officer?104:255
   f.vx=x/d*k;f.vy=y/d*k;f.power=0;f.hitFlash=.12
   f.hp=Math.max(1,f.hp-Math.round(f.maxHp*(f.officer?.035:.19)))
 }
}
export function drawGuard(c:Pen,time:number){
 const a=camp.swing/.37,fallen=camp.ending
 const guard=findOfficer("전위")
 c.save();c.translate(dx,dy)
 c.scale(camp.dir*1.47,1.34)
 if(fallen)c.rotate(.12)
 if(a&&!fallen)sweep(c,54,1,a,red,true,false)
 person(c,0,3,"ironji",fallen?0:a,fallen?0:Math.sin(time*4),{singleGrip:true,angle:fallen?-1.42:-1.1+1.93*Math.sin(Math.PI*a),coil:0,length:1.15,width:1.1,stride:0,sign:1,echo:0,trail:0,critical:false},guard.armor,"bare","",guard)
 if(camp.part===10){
   c.strokeStyle=ink;c.lineWidth=1
   c.stroke(new Path2D("M-5 -5L-19 -24L-19 -20M-19 -24L-15 -22M5 -7L17 -19L17 -15M17 -19L13 -18M-6 0L-23 -11"))
   c.strokeStyle=red;c.stroke(new Path2D("M-6 -7L4 -1M-5 1L-1 0L-3 6M0 -11L2 -7"))
 }
 c.restore()
 function label(text:string,x:number,y:number){
   c.font="700 16px Gaegu";c.textAlign="center";c.lineWidth=4;c.strokeStyle=paper;c.fillStyle=blue
   c.strokeText(text,x,y);c.fillText(text,x,y)
 }
 label("전위",dx-12,dy-51)
 if(camp.part===9){
   const cao=findOfficer("조조"),v=camp.ride
   const x=232+Math.sin(v*5)*35,y=376+v*195
   c.save();c.translate(x,y);c.scale(-1.05,1.05)
   person(c,0,3,cao.weapon,.08,Math.sin(31*v),{angle:-.66,length:.81,width:.84,coil:0,stride:v?1:0,sign:1,echo:0,trail:0,critical:false},cao.armor,"bare","",cao)
   c.restore();label("조조",x,y-46)
 }
}
const fort=document.createElement("canvas")
fort.width=760;fort.height=1160
let style=""
export function drawCamp(c:Pen,t:number){
 const key=[state.master,state.rough,fieldReady()].join()
 if(key!==style){
   style=key
   const g=fort.getContext("2d")!
   g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,380,580)
   g.lineJoin="round"
   function mark(d:string,color=ink,weight=1,fill=false){
     const path=new Path2D(d)
     if(fill){g.fillStyle=paper;g.fill(path);if(!state.rough)hatch(g,path,state.master?2.7:5,-.91,color,78)}
     g.strokeStyle=color;g.lineWidth=state.rough?1.65:weight;g.stroke(path)
   }
   for(const x of [79,301])for(const y of [172,454]){
     g.save();g.translate(x,y);g.globalAlpha=.49
     if(x>190)g.scale(-1,1)
     if(plate(g,"tent",106,91,0,-13)){g.restore();continue}
     mark("M-37 -7L-35 18L-12 28L36 22V-9ZM-11 -10V28",ink,1.1,true)
     mark("M-46 -8Q-16 -22 0 -49Q20 -20 46 -8L-12 0Z",blue,1.4,true)
     mark("M0 -49V-69Q14 -63 33 -68L24 -61L31 -56L1 -58",red,1.2,true)
     mark("M-46 -8L-53 26M44 -8L51 22M14 -3L-3 25L25 23ZM-35 17L-34 25M35 20V27",ink)
     if(!state.rough)for(let i=-4;i<=4;i++)mark("M0 -49Q"+i*3+" -18 "+i*9+" -7",blue,.6)
     mark("M-44 31Q-12 26 42 30M-33 35L5 32",blue,.6)
     g.restore()
   }
   for(const {x,y} of barricades){
     g.save();g.translate(x,y)
     if(plate(g,"fence",69,34,0,-6)){g.restore();continue}
     for(let i=-3;i<=3;i++){
       g.save();g.translate(i*9,0)
       mark("M-4 6L-4 -13L0 -21L4 -13L4 6Z",ink,1,true)
       mark("M0 -15V4",blue,.7);g.restore()
     }
     mark("M-34 -9L34 -8V-3H-34ZM-34 1H34V6H-34Z",ink,1,true)
     for(const i of [-24,21])mark("M"+i+" -11l6 19m-6 0l6 -19",red,1.6)
     g.restore()
   }
 }
 c.drawImage(fort,0,0,380,580)
 for(const [x,y] of [[56,145],[316,424],[314,156]]){
   c.save();c.translate(x,y);c.globalAlpha=.65
   for(let i=0;i<6;i++){
     const u=(t*1.38+i*.23)%1
     penStroke(c,[[i*4,10],[i*3+7*Math.sin(t*6+i),-9],[i*4-12*u,-13-24*u]],2*(1-u)+.44,red,i)
     c.fillStyle=red;c.fillRect(i*6-17*u,-63*u,1.6,2.5)
   }
   c.restore()
 }
}
export function beginMemorial(){
 camp.ending=true;camp.age=0;camp.swing=0
 state.shake=state.flash=0
 return 6.35
}
export function memorial(c:Pen){
 const t=camp.age
 if(t<.54)return
 c.save()
 c.globalAlpha=Math.min(1,(t-.54)*2.25)
 c.fillStyle=paper;c.fillRect(0,0,380,580)
 c.globalCompositeOperation="multiply"
 c.fillStyle="#19489723"
 for(let j=0;j<580;j+=26)c.fillRect(0,j,380,.84)
 const img=frontArt[1]
 if(img.naturalWidth)c.drawImage(img,5,69,370,370)
 c.globalCompositeOperation="source-over"
 const flow=Math.max(0,Math.min(1,(t-1.05)/1.42))
 if(flow){
   c.save();c.translate(202,174)
   c.beginPath();c.rect(-10,-2,20,flow*25);c.clip()
   penStroke(c,[[0,0],[.4,3],[-2.2,8],[-1,14],[-1.2,24]],1.5,red,7)
   c.restore()
   c.fillStyle=red;c.beginPath();c.ellipse(201,174+24*flow,1.13,2.3,0,0,7);c.fill()
   if(t>2.48&&t<2.88){
     c.beginPath();c.ellipse(201,198+490*(t-2.48)**2,1.5,3.4,0,0,7);c.fill()
   }
 }
 c.textAlign="center"
 const line=(text:string,y:number,at:number,color:string,size:number)=>{
   c.globalAlpha=Math.max(0,Math.min(1,(t-at)*2.4))
   c.fillStyle=color;c.font="bold "+size+"px Gaegu";c.fillText(text,190,y,354)
 }
 line("완성  ·  그날 밤",44,.62,blue,21)
 line("“전위 장군, 이제 가셔도 됩니다.”",474,1,ink,22)
 line("대답이 없었다.",506,2.55,ink,20)
 line("숨이 끊긴 뒤에도 그 손은 극을 놓지 않았다.",541,3.55,red,19)
 c.restore()
}
