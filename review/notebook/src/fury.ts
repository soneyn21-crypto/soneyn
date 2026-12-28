import {cuts} from "./goods"
import {along,ease,type Stroke} from "./forms"
import {state} from "./state"
import {night} from "./night"
import {still} from "./swift"
import actBook from "./acts.json" with {type:"json"}
// The sold cuts. Every one is six drawings of a single force of nature, and lives through four moments:
// it wakes, it cuts, it breaks on the body, and something of it stays on the ground.
type Pen=CanvasRenderingContext2D
export type Fury={flick?:number,chain?:boolean,ghosts?:number,rise?:number,linger:number}
const furies:Record<string,Fury>=Object.fromEntries(cuts.map(q=>[q.id,q.fx]))
export const fury=(id:string)=>id in furies
const ARC=0,LONG=1,DART=2,BURST=3,GROUND=4,PILLAR=5,S=400
type Pair=()=>HTMLCanvasElement
// The night print is only made when the underworld is open: by day it would be weight for nothing.
function prints(im:HTMLImageElement,w=im.naturalWidth,h=im.naturalHeight):Pair{
 const made:(HTMLCanvasElement|undefined)[]=[]
 return ()=>{const dark=night.dark?1:0;return made[dark]??=(()=>{const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d")!;g.drawImage(im,0,0)
  if(dark){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,w,h);g.globalCompositeOperation="destination-in";g.drawImage(im,0,0)}return still(c)})()}
}
const sheets=new Map<string,Pair|null>()
// Day print and night print: the underworld turns the whole page over once more, so its copy is turned beforehand.
export function warmFury(id:string){
 if(!fury(id))return;warmActs(id);if(sheets.has(id))return;sheets.set(id,null)
 const im=new Image();im.src="cut-"+id+".webp"
 void im.decode().then(()=>{const v=prints(im,S*3,S*2);v();sheets.set(id,v)}).catch(()=>sheets.delete(id))
}
const sheet=(id:string)=>{const v=sheets.get(id);if(!v){warmFury(id);return}return v()}
// ---- Acts: a cut that has them plays its own drawn moments instead of the six shared shapes.
// Each act is one drawing of six moments (3 x 2) made for that motion alone: act-<cut>-<act>.webp, measured in acts.json by acts/make.py.
type Act={w:number,h:number,box:number[][],circle?:number[],full?:number,from?:number,first?:number,foot?:number}
const book=actBook as Record<string,Record<string,Act>>
const drawn=new Map<string,Pair|null>()
function warmActs(id:string){
 // Only the two that are shown: the animal of a full blow and the last act.
 for(const name of Object.keys(book[id]??{})){if(name!=="swing"&&name!=="finish")continue;const k=id+"-"+name;if(drawn.has(k))continue;drawn.set(k,null)
  const im=new Image();im.src="act-"+k+".webp"
  void im.decode().then(()=>{const v=prints(im);v();drawn.set(k,v)}).catch(()=>drawn.delete(k))}
}
function act(id:string,name:string){const meta=book[id]?.[name],v=meta&&drawn.get(id+"-"+name);return v?{meta,im:v()}:undefined}
// One moment of an act, its point (ax,ay) of the cell laid on the origin. Moments are shown whole, one after another, as drawn animation is.
function moment(c:Pen,a:{meta:Act,im:HTMLCanvasElement},n:number,k:number,ax:number,ay:number){
 // The sixth moment of every sheet has a corner missing, so a play ends on the fifth and fades there.
 const {w,h}=a.meta;n=Math.max(0,Math.min(4,Math.floor(n)));c.drawImage(a.im,n%3*w,Math.floor(n/3)*h,w,h,-ax*k,-ay*k,w*k,h*k)
}
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const noise=(n:number)=>{const v=Math.sin(n*91.7+47.3)*43758.5453;return v-Math.floor(v)}
function stamp(c:Pen,im:CanvasImageSource,n:number,w:number,h=w,x=0,y=0){c.drawImage(im,n%3*S,Math.floor(n/3)*S,S,S,x-w/2,y-h/2,w,h)}
const START=-1.95,TURN=3.9,P=300,MID=.44
// The part of a crescent between two moments of the swing. The tail hangs at the upper left, the point ends at the lower left, both on one circle.
// Each part is cut out once and kept: cutting it anew for every picture made the phone set up a fresh sheet dozens of times a second.
const cutouts=new Map<string,HTMLCanvasElement>(),names=new WeakMap<HTMLCanvasElement,number>()
let named=0
function swept(im:HTMLCanvasElement,n:number,from:number,to:number){
 const f=Math.round(clamp(from)*32)/32,t=Math.min(1.02,Math.round(Math.min(1.02,to)*32)/32)
 let id=names.get(im);if(id===undefined)names.set(im,id=named++)
 const key=id+":"+n+":"+f+":"+t,old=cutouts.get(key)
 if(old){cutouts.delete(key);cutouts.set(key,old);return old}
 const pad=cutouts.size>71?cutouts.get(cutouts.keys().next().value!)!:Object.assign(document.createElement("canvas"),{width:P,height:P});if(cutouts.size>71)cutouts.delete(cutouts.keys().next().value!)
 const g=pad.getContext("2d")!;g.globalCompositeOperation="copy";g.drawImage(im,n%3*S,Math.floor(n/3)*S,S,S,0,0,P,P)
 if(f>0||t<1){
  const m=g.createConicGradient(START,P*MID,P*.5),k=TURN/(Math.PI*2),a=Math.max(0,f)*k,b=Math.min(1,t)*k
  if(f>0){m.addColorStop(0,"#0000");m.addColorStop(a,"#0000");m.addColorStop(Math.min(1,a+.12),"#000")}else m.addColorStop(0,"#000")
  if(t<1){m.addColorStop(Math.max(Math.min(1,a+.12),b-.03),"#000");m.addColorStop(Math.min(1,b+.02),"#0000")}
  g.globalCompositeOperation="destination-in";g.fillStyle=m;g.fillRect(0,0,P,P)
 }
 cutouts.set(key,pad);return pad
}
type Shape={arc:boolean,from:number,turn:number,x:number,y:number,a:number,r:number,sign:number,x0:number,y0:number,x1:number,y1:number}
const shapes=new WeakMap<object,Shape>()
function shapeOf(s:Stroke){
 const old=shapes.get(s.path);if(old)return old
 const pts=Array.from({length:17},(_,i)=>along(s.path,i/16));let turn=0
 for(let i=1;i<17;i++){const d=pts[i][2]-pts[i-1][2];turn+=Math.atan2(Math.sin(d),Math.cos(d))}
 const [x0,y0]=pts[0],[x1,y1]=pts[16],mid=pts[8],arc=Math.abs(turn)>.75
 let x=(Math.min(...pts.map(p=>p[0]))+Math.max(...pts.map(p=>p[0])))/2,y=(Math.min(...pts.map(p=>p[1]))+Math.max(...pts.map(p=>p[1])))/2
 const wide=Math.abs(turn)>4,bx=mid[0]-(wide?x:(x0+x1)/2),by=mid[1]-(wide?y:(y0+y1)/2),a=arc?Math.atan2(by,bx):Math.atan2(y1-y0,x1-x0)
 const r=Math.max(...pts.map(p=>Math.hypot(p[0]-x,p[1]-y))),sign=bx*Math.sin(mid[2])-by*Math.cos(mid[2])<0?-1:1
 // A round stroke is laid on its own circle, so the crescent never leans away from the blade.
 let u=x,w=y,q=r,b=a
 if(Math.abs(turn)>2.4){
  const m=pts.length,mx=pts.reduce((n,p)=>n+p[0],0)/m,my=pts.reduce((n,p)=>n+p[1],0)/m;let xx=0,yy=0,xy=0,xz=0,yz=0,zz=0
  for(const p of pts){const i=p[0]-mx,j=p[1]-my,k=i*i+j*j;xx+=i*i;yy+=j*j;xy+=i*j;xz+=i*k;yz+=j*k;zz+=k}
  const d=2*(xx*yy-xy*xy);if(Math.abs(d)>1e-6){const i=(xz*yy-yz*xy)/d,j=(yz*xx-xz*xy)/d;u=mx+i;w=my+j;q=Math.sqrt(i*i+j*j+zz/m);b=Math.atan2(mid[1]-w,mid[0]-u)}
 }
 const v={arc,from:Math.atan2(y0-w,x0-u),turn,x:u,y:w,a:b,r:q,sign:Math.abs(turn)>2.4?Math.sign(turn):sign,x0,y0,x1,y1};shapes.set(s.path,v);return v
}
// One stroke of a weapon, in units of its real reach. An everyday blow is a blow of the blade: the keen line is laid by edges.ts,
// and here only what this cut is made of (ice, earth, embers) is breathed thinly along it, opening where the edge has passed. No animal, no copies.
// The animal is kept for the blow that was gathered to the full, where it is worth looking at (대표 2026-12-25).
const VEIL=.72
export function furyStroke(c:Pen,id:string,s:Stroke,R:number,sg:number,u:number,n:number,charge=0){
 const im=sheet(id),t=u-s.at;if(!im||t<0)return
 const g=shapeOf(s),run=ease(clamp(t/s.run)),late=clamp((t-s.run*.95)/.5),out=late*late*(3-2*late),base=c.globalAlpha,big=charge>.35?1.14:1
 if(late>=1)return
 c.save();c.scale(big,sg*big)
 if(!g.arc){
  const L=Math.hypot(g.x1-g.x0,g.y1-g.y0)*R,head=L*run+R*.1,long=Math.min(Math.max(L*1.1,R*1.05),head+R*.12)
  c.translate(g.x0*R,g.y0*R);c.rotate(g.a);c.globalAlpha=base*VEIL*(1-out)
  stamp(c,im,DART,long*(1-.25*late),Math.min(long*.5,R*.62*s.w)*(1-.55*late),head-long*.5*(1-.25*late))
 }else{
  const size=Math.max(g.r*2.5,1.9)*R*(.86+.14*s.w)*(1+.03*late),whirl=Math.abs(g.turn)>3.6
  c.translate(g.x*R,g.y*R);if(whirl)c.rotate(g.from+g.turn*Math.min(1,run)-g.sign*1.72);else c.rotate(g.a);c.scale(1,g.sign)
  const to=whirl?1.02:Math.max(.08,run*1.02),from=whirl?clamp(1-Math.abs(g.turn)*run/3.44):0
  const cv=swept(im,LONG,clamp(from+late*.62),to);c.globalAlpha=base*VEIL*(1-out);c.drawImage(cv,-size*MID,-size/2,size,size)
 }
 c.restore();c.globalAlpha=base
}
// Held, whirled or shown on a counter: the crescent alone.
export function furyArc(c:Pen,id:string,R:number,u:number,still=false){
 const im=sheet(id);if(!im)return
 const run=still?1:clamp(u/.42),late=still?0:clamp((u-.55)/.45),z=R*2.5;c.save();c.imageSmoothingQuality="high"
 c.drawImage(swept(im,ARC,late,run*1.02),-z*MID,-z/2,z,z);c.restore()
}
// ---- What it does to a body, and what it leaves.
type Mark={k:"burst"|"ground"|"link"|"pillar",id:string,x:number,y:number,x2?:number,y2?:number,a:number,at:number,size:number,life:number}
const marks:Mark[]=[]
let last:{x:number,y:number,at:number}|undefined
export const furyLanded=()=>!!last&&state.time-last.at<.2&&state.time>=last.at
export function clearFury(){marks.length=0;last=undefined}
export function furyHit(id:string,x:number,y:number,a:number,force:number){
 const f=furies[id],now=state.time,q=state.player?.charge??0,full=q>.8
  // A common blow leaves one small spark of its own stuff where the edge went in. Only a gathered one marks the ground.
 if(marks.filter(m=>m.k==="burst").length<3)marks.push({k:"burst",id,x,y,a:a+(noise(now*31+x)-.5)*2,at:now,size:38+16*Math.min(1,force),life:.2})
 if(q>.35&&f.chain&&last&&now-last.at<.16&&Math.hypot(last.x-x,last.y-y)>26&&Math.hypot(last.x-x,last.y-y)<190&&marks.filter(m=>m.k==="link").length<4)marks.push({k:"link",id,x:last.x,y:last.y,x2:x,y2:y,a:0,at:now+.03,size:46,life:.22})
 last={x,y,at:now}
 if(q>.35&&marks.filter(m=>m.k==="ground").length<(full?2:1)&&!marks.some(m=>m.k==="ground"&&Math.hypot(m.x-x,m.y-y)<70))marks.push({k:"ground",id,x,y:y+13,a:0,at:now+.06,size:84+26*Math.min(1,force),life:f.linger})
}
export function furyFinish(id:string,x:number,y:number){if(marks.some(m=>m.k==="pillar"&&state.time-m.at<.6))return;marks.push({k:"pillar",id,x,y:y+14,a:0,at:state.time,size:190,life:book[id]?.finish?1.05:.5})}
function drawMark(c:Pen,m:Mark){
 const im=sheet(m.id),t=state.time-m.at;if(!im||t<0)return
 const u=t/m.life,f=furies[m.id];c.save();c.imageSmoothingQuality="high";c.translate(m.x,m.y)
 const fin=m.k==="pillar"?act(m.id,"finish"):undefined
 if(fin){const k=m.size*1.5/fin.meta.h;c.globalAlpha=Math.min(1,(1-u)*3.4);moment(c,fin,u*5.6,k,fin.meta.w/2,fin.meta.h*.8);c.restore();return}
 if(m.k==="burst"){const z=m.size*(.55+.6*ease(Math.min(1,u*2.6))+.08*u);c.rotate(m.a);c.globalAlpha=Math.min(1,(1-u)*2.6);stamp(c,im,BURST,z)}
 else if(m.k==="ground"){const z=m.size*(.7+.3*ease(Math.min(1,u*5))),beat=f.flick?.72+.28*noise(Math.floor(state.time/.05)+m.x):.9;c.globalAlpha=Math.min(1,u*9)*Math.min(1,(1-u)*2.2)*beat;stamp(c,im,GROUND,z,z)}
 else if(m.k==="link"){const dx=m.x2!-m.x,dy=m.y2!-m.y,L=Math.hypot(dx,dy);c.rotate(Math.atan2(dy,dx));c.globalAlpha=(1-u)*(noise(Math.floor(state.time/.03)+m.y)>.25?1:.45);if(Math.floor(state.time/.04)%2)c.scale(1,-1);const l=L*Math.min(1,u*5+.3);stamp(c,im,DART,l*1.1,m.size*(1-.4*u),l/2)}
 else{const z=m.size*(.8+.25*ease(Math.min(1,u*4)));c.globalAlpha=Math.min(1,(1-u)*2.4);c.scale(1-.35*u,Math.min(1,u*8+.25));stamp(c,im,PILLAR,z,z,0,-z*.44)}
 c.restore()
}
export function paintFuryFloor(c:Pen){for(const m of marks)if(m.k==="ground")drawMark(c,m)}
export function paintFury(c:Pen){for(let i=marks.length-1;i>=0;i--)if(state.time-marks[i].at>=marks[i].life||marks[i].at>state.time+2)marks.splice(i,1);for(const m of marks)if(m.k!=="ground")drawMark(c,m)}
// A gathered blow. The ring on the page already shows what it cuts, so nothing flies about to say it again:
// gathered to the full, the animal of this cut comes out once, whole, stays long enough to be seen, and goes.
export function furyOutburst(c:Pen,id:string,R:number,q:number,aim:number,t:number,_seed:number,last=false){
 const im=sheet(id);if(!im)return
 const go=1-(1-clamp(t/.34))**2,out=clamp((t-.62)/.38),base=c.globalAlpha,full=q>.8
 c.save()
 if(!last){c.save();c.translate(0,10);c.globalAlpha=base*.75*Math.min(1,t*8)*(1-out);stamp(c,im,GROUND,R*1.8*(.6+.4*go));c.restore()}
 const fin=last?act(id,"finish"):undefined,sw=!last&&full?act(id,"swing"):undefined
 if(fin&&t<1.05){const k=R*2.6/fin.meta.h;c.globalAlpha=base*Math.min(1,(1-t/1.05)*3.4);moment(c,fin,t/1.05*5.6,k,fin.meta.w/2,fin.meta.h*.8)}
 else if(sw){
  const m=sw.meta,peak=m.full??3,p=t<.2?t/.2*peak:t<.66?peak:Math.min(5.99,peak+1+(t-.66)/.34*(5-peak)),left=Math.cos(aim)<0,k=R*1.72/m.h
  c.scale(left?-1:1,1);c.rotate(Math.max(-.5,Math.min(.5,Math.asin(Math.sin(aim)))));c.globalAlpha=base*Math.min(1,t*12)*(1-out*out);moment(c,sw,p,k*(.9+.1*go),m.w/2,m.h/2)
 }
 c.restore();c.globalAlpha=base
}
// One long pass across the whole page for the finishing move of a set.
export function furyPass(c:Pen,id:string,head:number,length:number,late:number){
 const im=sheet(id);if(!im)return
 const base=c.globalAlpha;c.imageSmoothingQuality="high"
 for(const i of [2,1,0]){c.globalAlpha=base*[1,.4,.18][i]*(1-late);const w=length*(1-i*.08);stamp(c,im,DART,w,w*.52*(1-.4*late),head-w/2-i*length*.16)}
 c.globalAlpha=base
}
