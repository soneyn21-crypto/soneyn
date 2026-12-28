import {gauge} from "./gauge"
import {still} from "./swift"
import {state as s} from "./state"
import {campaignEnd} from "./story"
import {night} from "./night"
import {loan} from "./loan"
import {red,ink} from "./ink"
// The last page of the first volume: the whole army of Jin before the burning walls of Jianye, the river fleet at its back.
// This file holds the field and its course; the marshal's own chariot fights in brutes.ts (way "marshal").
type Pen=CanvasRenderingContext2D
export const lastWar=()=>s.mode==="solo"&&s.stage===campaignEnd&&!loan.on&&!night.on
export const march={phase:0,onFoot:false}
export const resetMarch=()=>{march.phase=0;march.onFoot=false}
export const orders=["건업 총공세 · 두예의 전차를 부숴라","강 위의 함대가 불화살을 쏜다!","전군이 밀려온다! 전차를 끝내라","두예가 전차에서 내렸다 · 마지막 승부"]
const field:Record<string,HTMLCanvasElement|null>={}
export function warmLast(){if(!lastWar())return
 for(const n of ["city","fleet"]){if(n in field)continue;field[n]=null;const im=new Image();im.src="last-"+n+".webp"
  // Printed once, already faint: a big picture laid in every frame must cost nothing.
  void im.decode().then(()=>{const c=document.createElement("canvas"),w=1080,h=Math.round(w*im.naturalHeight/im.naturalWidth);c.width=w;c.height=h;const g=c.getContext("2d")!;g.imageSmoothingQuality="high";g.globalAlpha=n==="city"?.62:.5;g.drawImage(im,0,0,w,h);field[n]=still(c)}).catch(()=>{delete field[n]})}
}
export function paintLastField(c:Pen){
 if(!lastWar())return
 const a=field.city,b=field.fleet,sway=2*Math.sin(s.time*.7)
 if(a)c.drawImage(a,-80,-6,540,540*a.height/a.width)
 if(b)c.drawImage(b,-80+sway,580-540*b.height/b.width+6+Math.sin(s.time),540,540*b.height/b.width)
 // Sparks from the walls drift over the field, thicker as the fight goes on.
 c.save();c.strokeStyle=red;c.lineCap="round"
 for(let i=0;i<16+march.phase*9;i++){const t=(s.time*(.16+.05*(i%4))+i*.137)%1,x=(i*67+40*Math.sin(s.time*.8+i)+t*60)%400-10,y=250-t*250+(i%5)*70;c.globalAlpha=.75*Math.sin(t*Math.PI);c.lineWidth=1.3+(i%3)*.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+3+2*Math.sin(s.time*5+i),y-6);c.stroke()}
 c.restore()
}
// His strength runs along the top of the page, cut in three where the battle turns.
const marchBar={}
export function paintMarch(c:Pen,name:string,share:number,cuts:number[]){
 c.save();const x=56,y=36,w=268;c.font="700 19px Gaegu,sans-serif";c.textAlign="left";c.lineJoin="round";c.strokeStyle="#faf7eb";c.lineWidth=5;c.strokeText(name,x,y+28);c.fillStyle=ink;c.fillText(name,x,y+28)
 const g=gauge(marchBar,share);c.translate(g.jolt,0);c.fillStyle="#faf7eb";c.fillRect(x-2,y-2,w+4,13);if(g.ghost>g.fill+.004){c.fillStyle=ink;c.globalAlpha=.22;c.fillRect(x+w*g.fill,y,w*(g.ghost-g.fill),9);c.globalAlpha=1}c.fillStyle=g.flash?ink:red;c.fillRect(x,y,w*g.fill,9);c.strokeStyle=ink;c.lineWidth=1.6;c.strokeRect(x-2,y-2,w+4,13)
 for(const q of cuts){c.beginPath();c.moveTo(x+w*q,y-4);c.lineTo(x+w*q,y+13);c.stroke()}c.restore()
}
