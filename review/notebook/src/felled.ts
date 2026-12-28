import {still} from "./swift"
import {state as s} from "./state"
import {night} from "./night"
import {ink,paper,red} from "./ink"
import type {Fighter} from "./types"
// The fall of a general, a king or the marshal. One stroke crosses the whole page, the world goes slowly for a breath,
// and his name is written large with the red seal on it. fell-stroke.webp is that stroke in six moments (3 x 2 cells of 448 x 378).
type Pen=CanvasRenderingContext2D
const LIFE=1.5,W=448,H=378
let now:{x:number,y:number,flip:number,name:string,at:number,grand:boolean}|undefined
let art:HTMLCanvasElement[]|null|undefined
export function warmFelled(){
 if(art!==undefined)return;art=null;const im=new Image();im.src="fell-stroke.webp"
 void im.decode().then(()=>{art=[0,1].map(dark=>{const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!;g.drawImage(im,0,0)
  // On the black page the whole frame is turned over at the end: the stroke stays black ink turned white, the red stays red.
  if(dark){const d=g.getImageData(0,0,c.width,c.height),p=d.data;for(let i=0;i<p.length;i+=4)if(p[i]-p[i+1]>70){p[i]=255-p[i];p[i+1]=255-p[i+1];p[i+2]=255-p[i+2]}g.putImageData(d,0,0)}return still(c)})}).catch(()=>{art=undefined})
}
export function clearFelled(){now=undefined}
export function fell(f:Fighter,angle:number,name:string,grand=false){now={x:f.x,y:f.y,flip:Math.cos(angle)<0?-1:1,name,at:s.time,grand};s.shake=Math.max(s.shake,grand?18:12)}
// How fast the fight runs just after: only for this one blow, and never for a common soldier.
export const fellPace=()=>{if(!now)return 1;const t=s.time-now.at;return t<0||t>.24?1:t<.12?.24:.24+.76*(t-.12)/.12}
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
export function paintFelled(c:Pen){
 if(!now)return
 const t=s.time-now.at;if(t<0||t>LIFE){now=undefined;return}
 const im=art?.[night.dark?1:0],big=now.grand?1.25:1
 c.save()
 // The page itself goes dark for an instant, once.
 if(t<.1){c.globalAlpha=.82*(1-t/.1);c.fillStyle=ink;c.fillRect(-60,-60,500,700)}
 if(im){
  const n=t<.05?0:t<.1?1:t<.34?2:t<.52?3:t<.7?4:5,k=(n===2?1.06-.06*clamp((t-.1)/.24):1)*1.5*big
  c.globalAlpha=t>.75?clamp(1-(t-.75)/.25):1
  if(t<1){c.save();c.translate(now.x*.45+190*.55,now.y*.6+280*.4);c.scale(now.flip*k,k);c.drawImage(im,n%3*W,Math.floor(n/3)*H,W,H,-W/2,-H/2,W,H);c.restore()}
 }
 const say=clamp((t-.42)/.12)
 if(say>0&&now.name){
  // His name in one breath, and the seal struck beside it.
  const y=now.y>300?150:410,out=clamp((LIFE-t)/.25),z=1+.5*(1-say)
  c.globalAlpha=say*out;c.translate(190,y);c.scale(z,z);c.textAlign="center";c.textBaseline="middle";c.lineJoin="round"
  let size=62;c.font="700 "+size+"px Gaegu,sans-serif";const wide=c.measureText(now.name).width;if(wide>220){size*=220/wide;c.font="700 "+size+"px Gaegu,sans-serif"}
  const half=c.measureText(now.name).width/2
  c.strokeStyle=paper;c.lineWidth=11;c.strokeText(now.name,-24,0);c.fillStyle=ink;c.fillText(now.name,-24,0)
  const hit=clamp((t-.6)/.09);if(hit>0){c.save();c.translate(half+10,-2);c.rotate(-.1);const q=1+.7*(1-hit);c.scale(q,q);c.globalAlpha*=hit;c.fillStyle=red;c.fillRect(-21,-27,42,54);c.fillStyle=paper;c.font="700 25px Gaegu,sans-serif";c.fillText("격",0,-11);c.fillText("파",0,13);c.restore()}
 }
 c.restore()
}
