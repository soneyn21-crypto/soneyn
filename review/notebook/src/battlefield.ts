import {score} from "./scars"
import {plate} from "./fieldArt"
import {layInk} from "./ink"
import {scratch} from "./marginArt"
import {state as s} from "./state"
import {ink,red,blue,paper,hatch,penStroke} from "./ink"
import type {Fighter} from "./types"
export const guides={
  pit:["찢어진 구덩이","가운데를 밟으면 가장자리로 튕겨 나옵니다.","적을 밀어내는 방향을 바꿔 보세요."],
  ink:["잉크 웅덩이","파란 잉크를 지나는 동안 양쪽이 느려집니다.","적을 유인해 등을 노려보세요."],
  fold:["접힌 종이","접힌 부분을 넘으면 진행 방향이 꺾입니다.","반사각을 이용해 적의 등을 노리세요."],
  fire:["화공의 불씨","점선이 차오르면 불길이 한 번 솟아 최대 체력의 8%를 깎습니다.","불이 붙기 직전 적을 밀어 넣으세요."],
  stream:["나루의 급류","물살 위에서는 화살표 쪽으로 휩쓸립니다.","흐름을 타고 옆구리로 파고드세요."],
  drum:["진군 북","먼저 스친 쪽의 속도가 붙고 북은 4초간 잠잠해집니다.","먼 거리에서 북을 거쳐 돌진해 보세요."],
  fence:["목책","진로를 막고 튕겨냅니다. 강한 돌진으로 부술 수 있습니다.","적을 등 뒤 목책에 몰아붙이세요."]
}
type Kind="fire"|"stream"|"drum"|"fence"
type Site={kind:Kind,x:number,y:number,dir:number,time:number,burst:number,broken:boolean}
export let site:Site|undefined
export function deploy(kind:Kind|undefined,x=0,y=0){
 site=kind?{x,y,kind,dir:Math.random()<.5?-1:1,time:0,burst:0,broken:false}:undefined
}
export function ground(dt:number,team:Fighter[]){
 const g=site
 if(!g||g.broken)return
 g.time+=dt;g.burst=Math.max(0,g.burst-dt)
 const burn=g.kind==="fire"&&g.time>=3.5
 if(burn){g.time=0;g.burst=.38}
 for(const f of team){
   const dx=f.x-g.x,dy=f.y-g.y,d=Math.hypot(dx,dy)||.01
   if(f.hp<=0||d>42)continue
   if(burn){
     const loss=Math.ceil(f.maxHp*.08)
     f.hp-=loss;f.hitFlash=.17
     s.texts.push({x:f.x,y:f.y-26,text:"화공 −"+(loss*100).toLocaleString("ko-KR"),color:red,life:.55})
   }else if(g.kind==="stream"){
     f.vx+=g.dir*dt*770;f.vy*=Math.exp(-dt*1.5)
   }else if(g.kind==="drum"&&g.time>=0&&d<30&&Math.hypot(f.vx,f.vy)>55){
     g.time=-4;g.burst=.32
     f.vx*=1.5;f.vy*=1.5;f.power=Math.min(1,f.power+.25)
     s.texts.push({x:g.x,y:g.y,text:"진군!",color:blue,life:.55})
   }else if(g.kind==="fence"&&d<19+f.r){
     const v=-(f.vx*dx+f.vy*dy)/d
     if(v>330){
       score(f,g);g.broken=true;s.shake=4
       s.texts.push({x:g.x,y:g.y,text:"돌파!",color:red,life:.55})
       break
     }
     f.x=g.x+dx/d*(20+f.r);f.y=g.y+dy/d*(20+f.r)
     if(v>0){f.vx+=dx/d*v*1.82;f.vy+=dy/d*v*1.82}
   }
 }
}
export function paintSite(c:CanvasRenderingContext2D){
 const g=site
 if(!g||g.broken)return
 c.save();c.translate(g.x,g.y);c.lineJoin="round"
 function trace(d:string,tone:string,fill=paper){
   if(s.rough){scratch(c)(d,tone,2.15,fill);return}
   const path=new Path2D(d);c.fillStyle=fill;layInk(c,path);c.strokeStyle=tone;c.lineWidth=1.35;c.stroke(path)
   hatch(c,path,2.25,-.7,tone,46)
 }
 if(g.kind==="fire"){
   c.strokeStyle=red;c.lineWidth=1.3;c.setLineDash([4,4]);c.beginPath();c.arc(0,0,42,0,7);c.stroke();c.setLineDash([])
   c.lineWidth=2.5;c.beginPath();c.arc(0,0,39,-1.57,g.time/3.5*6.28-1.57);c.stroke()
   c.scale(.62+g.time*.13+g.burst*2,.62+g.time*.13+g.burst*2)
   if(!plate(c,"fire",39,44))trace(s.rough?"M0 18L-17 6L-9 -12L0 -2L4 -22L17 7Z":"M-4 18Q-20 14 -13 -7L-7 0Q-9 -11 3 -23Q0 -11 9 -6L13 -14Q22 14 4 18L7 7L0 0Z",red,g.burst?red:paper)
 }else if(g.kind==="stream"){
   c.scale(g.dir,1)
   c.save();c.globalAlpha=.48;plate(c,"water",79,63);c.restore()
   for(let i=s.rough?-1:-3;i<=(s.rough?1:3);i++){
     const y=i*9,x=Math.sqrt(1470-y*y)
     penStroke(c,[[-x,y],[0,y+Math.sin(g.time*4+i)*6],[x,y-1]],1,blue,i+5)
   }
   for(let j=-1;j<=1;j++){
     const x=j*18+Math.sin(g.time*5)*4
     penStroke(c,[[x-5,-8],[x+4,0],[x-5,8]],2,blue,j+2)
   }
 }else if(g.kind==="drum"){
   c.globalAlpha=g.time<0?.4:1
   if(plate(c,"drum",40,40)){c.restore();return}
   trace(s.rough?"M-17 -9L-14 12L13 11L18 -9Z":"M-16 -10L-15 6Q0 20 15 6L16 -10Z",red)
   trace("M-16 -10a16 8 0 1 0 32 0a16 8 0 1 0 -32 0",ink)
   penStroke(c,[[-14,19],[0,10],[13,18]],2,ink,3)
   for(const side of [-1,1])penStroke(c,[[side*5,-11],[side*17,-24]],2,ink,3)
 }else{
   if(plate(c,"fence",45,42)){c.restore();return}
   for(let j=-1;j<=1;j++){
     c.save();c.translate(j*11,0);c.rotate(.13*j)
     trace("M-4 17V-11L0 -20L4 -11V17Z",ink);c.restore()
   }
   trace("M-20 -4L20 -6V0L-20 2Z",red)
 }
 c.restore()
}

