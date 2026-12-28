import {sheetImage} from "./sheetImage"
import {witness} from "./goods"
import {crestPortrait,heroSheets,backing} from "./castArt"
import {state} from "./state"
import {coat} from "./riding"
import {penSurface,hatch,ink,paper,blue,red} from "./ink"
import type {Officer} from "./officers"
declare const MASTER_ART:string[]
const sheets=MASTER_ART.map(data=>sheetImage(data))
export const printsReady=()=>sheets.every(im=>im.naturalWidth>0)&&heroSheets.every(im=>im.naturalWidth>0)
// Every sheet a fight may reach for, printed one by one while the lobby is up.
export const fightSheets=()=>[...sheets,...heroSheets]
export const costumeReady=()=>Promise.all([...sheets,...heroSheets].map(v=>v.decode()))
const names:Record<string,number>={
 여포:8,관우:9,장비:10,조운:11,하후돈:12,마초:13,황충:14,조조:15,
 제갈량:16,사마의:17,유비:18,주유:19,전위:20,허저:21,손책:22,장료:23,
 손상향:24,맹획:25,위연:26,장보:27,장량:27,조비:28,조모:28,황개:29,엄안:29,등애:29,
 올돌골:25,방통:17,서서:16,강유:5,동탁:15,손권:15,감녕:1,문추:26,서황:7,화웅:4,장합:23,육손:19,여몽:18,관해:1
}
const hats:Record<string,number>={band:7,crest:3,king:28,cap:17,sage:16,yellow:27,tail:2,fur:4,silver:5,bun:20}
const troop:Record<string,number>={기마병:2,방패병:3,등갑병:3,철퇴병:4,도끼병:4,장창병:5,창병:2,쌍도병:6,갈고리병:6,도병:7,선봉기수:3}
const crowns=[0,0,3,5,8,9,10,11,13,12,16,15,19,14,20,21,18,22,23,24]
// The engraved body already wears a full suit, so each armour picks its own body
// instead of a flat chest piece being pasted over a finished drawing.
const suits:Record<string,number>={none:7,paper:6,plate:0,rune:15,shadow:6,guard:5,holy:11,merc:4,cloak:23,lord:3,yun:11,guan:9,fei:10,lu:8,ma:13,huang:14,cao:15,sun:28,reed:30,scales:29,falcon:1,gate:20,tidecoat:16,flamecoat:22}
export const suitIndex=(armor:string)=>suits[armor]??0
export function plateIndex(look:number,unit:string,yellow:boolean,helm:number,o?:Officer){
 if(o)return names[o.name]??hats[o.hat]??0
 if(unit)return yellow?1:troop[unit]??0
 if(helm)return crowns[helm]??0
 return [0,7,31,28,7,1,6,18,5,30,16,26,12,14,13,19,16,10,9,8,11,7][look]??30
}
type Pen=CanvasRenderingContext2D
// Lift only the drawn head off the sheet, once. The collar, shoulders and the whole
// cape stay exactly as engraved, so a helmet can sit on the same neck.
const bodies=new Map<string,HTMLCanvasElement>()
function bodyOnly(img:HTMLImageElement,n:number,x:number,y:number,w:number,h:number,r:number,unitX:(u:number)=>number,unitY:(v:number)=>number){
 const source=penSurface(img),key=n+":"+state.master
 const old=bodies.get(key);if(old)return old
 const cv=document.createElement("canvas");cv.width=Math.round(w*r);cv.height=Math.round(h*r)
 const g=cv.getContext("2d")!
 // Whole source pixels only: a fractional offset would soften every engraved line.
 g.drawImage(source,Math.round(x*r),Math.round(y*r),cv.width,cv.height,0,0,cv.width,cv.height)
 const px=g.getImageData(0,0,cv.width,cv.height),d=px.data
 for(let j=0;j<cv.height;j++){
  const v=unitY(j/r);if(v>-6)break
  for(let i=0;i<cv.width;i++){
   const u=unitX(i/r)
   // Above the shoulders everything belongs to the old headwear. Over the back the edge follows the cape.
   const edge=u>-6?-9.4:-9.4-Math.min(2.4,(-6-u)*.3)
   const keep=Math.max(0,Math.min(1,(v-edge)/.9+.5))
   if(keep<1)d[(i+j*cv.width)*4+3]*=keep
  }
 }
 islands(d,cv.width,cv.height)
 g.putImageData(px,0,0);backing(cv,d);bodies.set(key,cv);return cv
}
// Scraps of the old plume that no longer touch the figure.
function islands(d:Uint8ClampedArray,w:number,h:number){
 const mark=new Int32Array(w*h),sizes=[0]
 for(let start=0;start<w*h;start++){
  if(mark[start]||d[start*4+3]<24)continue
  const id=sizes.length,queue=[start];mark[start]=id;let n=0
  while(queue.length){
   const i=queue.pop()!,x=i%w;n++
   for(const j of [x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<w*h&&!mark[j]&&d[j*4+3]>=24){mark[j]=id;queue.push(j)}
  }
  sizes.push(n)
 }
 const main=Math.max(...sizes)
 for(let i=0;i<w*h;i++)if(!mark[i]||sizes[mark[i]]<main*.2)d[i*4+3]=0
}
const centers=[215,523,835,1146,223,536,843,1150,216,516,844,1160,210,531,822,1141,226,529,830,1164,210,532,842,1158,218,535,841,1166,210,529,844,1173]
export function masterTorso(c:Pen,n:number,riding:boolean,wind:number,run:number,coil:number,headless:boolean){
 const img=sheets[n>>4]
 if(!img.naturalWidth)return false
 const i=n%16,row=i>>2,x=[0,316,626,940][i%4],end=[312,623,935,1254][i%4]
 const y=[0,309,620,937][row],b=[304,614,930,1249][row],face=[92,392,719,1030][row]
 const k=.134,dx=1+(x-centers[n])*k,dy=-14+(y-face)*k
 c.save();c.translate(0,coil*1.4);c.rotate(.035*wind+.07*run)
 c.imageSmoothingQuality="high"
 if(riding){c.clip(new Path2D("M-40 -40H18V5Q6 8 0 7L-10 11L-9 8L-23 10L-40 15Z"));c.scale(1,.94)}
 c.fillStyle=n===9||n===26?red:paper;c.beginPath();c.ellipse(1,-14,3.5,3.6,0,0,7);c.fill()
 const ratio=img.naturalWidth/1254
 c.drawImage(headless?bodyOnly(img,n,x,y,end-x,b-y,ratio,u=>dx+u*k,v=>dy+v*k):penSurface(img),...(headless?[0,0]:[x*ratio,y*ratio]) as [number,number],(end-x)*ratio,(b-y)*ratio,dx,dy,(end-x)*k,(b-y)*k)
 if(!headless){
   c.save();c.translate(1,-14)
   const jaw=new Path2D("M-4 -1L-3 -3L4 -3L4.5 .4L3.3 3L1.7 4.4L-1 3.7L-3 2Z")
   c.fillStyle=paper;c.fill(jaw);c.strokeStyle=ink;c.lineWidth=.43;c.stroke(jaw)
   c.fillStyle=ink;c.fill(new Path2D("M-4 -2L-2 2L-2 -1L1 -2L4 -2L4 -3.5L-4 -3Z"))
   if(n===12)c.fill(new Path2D("M-4 -2L4 .1L4 1L2 .7Q.4 3 -1 .1L-4 -1Z"))
   c.restore()
 }
 if(!headless&&(n===9||n===26)){c.globalCompositeOperation="multiply";c.fillStyle=red;c.beginPath();c.ellipse(1,n===9?-15:-14,4.55,3.1,0,0,7);c.fill()}
 c.restore();return true
}
// One bound: gather, spring, stretch, land on the forefeet. Grit kicks up behind the hooves.
export function bound(c:Pen,run:number){
 if(run<.015)return
 const t=state.time*17,k=Math.min(1,run),up=Math.max(0,Math.sin(t)),land=Math.max(0,-Math.sin(t))
 c.strokeStyle=ink;c.lineCap="round"
 for(let i=0;i<4;i++){
  const q=(state.time*3.1+i*.25)%1,x=-14-q*26-i*2,y=22-q*7*(1+i%2)
  c.save();c.globalAlpha*=k*(1-q)*.7;c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x-5-3*q,y+.6-i%3);c.stroke();c.restore()
 }
 c.translate(0,14);c.transform(1,0,-.05*k*Math.cos(t),1,0,0);c.scale(1+.055*up*k-.03*land*k,1-.035*up*k-.055*land*k);c.translate(0,-14)
 c.translate(0,-4.6*up*k);c.rotate(-.11*Math.cos(t)*k)
}
const mounts=new Map<number,HTMLCanvasElement>()
export function masterHorse(c:Pen,i:number,phase:number,run=0){
 const img=sheets[2]
 if(!img.naturalWidth||i>13)return false

 const n=[0,1,2,6,3,7,8,4,5,1,0,7,2,5][i]??0
 const x=[0,407,822][n%3],row=Math.floor(n/3),top=[0,397,797][row]
 const h=[390,398,451][row],k=i===5?.118:.136
 c.save();c.translate(0,1.8+phase*.68);c.rotate(.023*phase)
 c.imageSmoothingQuality="high"
 const width=[402,409,431][n%3]
 const ratio=img.naturalWidth/1254
 const sheet=penSurface(img),sy=[162,158,172][row]

 // Seal the silhouette with paper and reinforce the linework before downsampling.
 let sprite=mounts.get(i)
 if(!sprite){
   sprite=document.createElement("canvas")
   sprite.width=Math.round(width*ratio);sprite.height=Math.round(h*ratio)
   const p=sprite.getContext("2d")!
   const print=(source:CanvasImageSource)=>p.drawImage(source,x*ratio,top*ratio,width*ratio,h*ratio,0,0,sprite!.width,sprite!.height)
   print(img)
   p.globalCompositeOperation="source-in";p.fillStyle=paper;p.fillRect(0,0,sprite.width,sprite.height)
   p.globalCompositeOperation="source-over"
   const fill=coat(img,i,x*ratio,top*ratio,width*ratio,h*ratio)
   if(fill)p.drawImage(fill,0,0,sprite.width,sprite.height)
   print(sheet);p.globalAlpha=.82;print(sheet)
   mounts.set(i,sprite)
 }
 const stamp=()=>c.drawImage(sprite!,-213*k,-sy*k,width*k,h*k)
 // The drawing already gallops. Cutting its legs apart only broke them, so the whole animal bounds instead.
 stamp()
 c.restore();return true
}

export function specialTorso(c:Pen,look:number,riding:boolean,wind:number,run:number,coil:number){
 witness.log?.add("special:"+look)
 const img=sheets[3]
 if(!img.naturalWidth)return false
 const [x,y,w,h,fx,fy]=[[0,0,255,256,180,48],[260,0,260,255,434,50],[0,264,254,252,178,303],[262,256,258,260,448,300]][[2,9,10,11].indexOf(look)]
 const k=(riding?24:32)/(y+h-fy),r=img.naturalWidth/520
 c.save();c.translate(1,(riding?-14:-18)+coil);c.rotate(.045*wind+.09*run)
 if(riding)c.clip(new Path2D("M-34 -20H18V19Q-3 22 -34 26Z"))
 c.imageSmoothingQuality="high"
 c.save()
 if(look===2||look===10)c.clip(new Path2D("M-45 -16H-10L-5 1L-3 3L2 3L5 -10H22V40H-45Z"))
 c.drawImage(penSurface(img),x*r,y*r,w*r,h*r,(x-fx)*k,(y-fy)*k,w*k,h*k)
 c.restore()
 if(look===2||look===10)crestPortrait(c,look)
 c.restore();return true
}

// Joint positions are in the 1536 x 1024 drawing. Rotate the metalwork about
// each pivot, keeping the boots and knuckles independent of stride length.
const joints=[
 [73,504,271,452,220,591,192,861,8.6],
 [461,503,196,443,549,572,569,860,6.1],
 [801,503,267,455,929,576,937,859,9.3],
 [1203,498,258,455,1303,554,1294,881,9.3]
]
// Arms and legs carry their own paper, so a coat or a saddle never shows through them.
const solid=new Map<string,HTMLCanvasElement>()
function limbs(img:HTMLImageElement,tone=""){
 const key=String(state.master)+tone,old=solid.get(key);if(old)return old
 const cv=document.createElement("canvas");cv.width=img.naturalWidth;cv.height=img.naturalHeight
 const g=cv.getContext("2d")!,ink=penSurface(img)
 g.drawImage(img,0,0);g.globalCompositeOperation="source-in";g.fillStyle=paper;g.fillRect(0,0,cv.width,cv.height)
 g.globalCompositeOperation="source-over";g.drawImage(ink,0,0,cv.width,cv.height);g.globalAlpha=.58;g.drawImage(ink,0,0,cv.width,cv.height)
 if(tone){
  // Keep the engraving, change the metal: dark strokes stay ink, the plates between them take the tone.
  const px=g.getImageData(0,0,cv.width,cv.height),d=px.data,to=[1,3,5].map(i=>parseInt(tone.slice(i,i+2),16)),from=[24,24,32]
  for(let i=0;i<d.length;i+=4)if(d[i+3]){
   const l=Math.min(1,Math.max(0,((d[i]*.4+d[i+1]*.45+d[i+2]*.15)-22)/150)),up=Math.max(0,l-.62)*1.5,k=Math.min(1,l*1.75)
   for(let q=0;q<3;q++){const v=from[q]+(to[q]-from[q])*k;d[i+q]=v+(250-v)*Math.min(.8,up)}
  }
  g.putImageData(px,0,0)
 }
 solid.set(key,cv);return cv
}
export function armorChain(c:Pen,points:number[][],leg:boolean,tone=""){
 const img=sheets[4]
 if(!img?.naturalWidth)return false
 const r=img.naturalWidth/1536
 for(let j=0;j<2;j++){
   const [x,y,w,h,ax,ay,bx,by,width]=joints[(leg?2:0)+j]
   const [u,v]=points[j],[a,b]=points[j+1]
   const length=Math.hypot(a-u,b-v)
   if(length<.1)continue
   c.save();c.translate(u,v)
   c.rotate(Math.atan2(b-v,a-u)-Math.atan2(by-ay,bx-ax))
   const sx=width/w*(tone&&!leg?j?.95:.74:1),sy=length/Math.hypot(bx-ax,by-ay)
   c.scale(sx,sy)
   c.drawImage(limbs(img,tone),x*r,y*r,w*r,h*r,x-ax,y-ay,w,h)
   c.restore()
 }
 return true
}
export function exotic(c:Pen,i:number,phase:number,run=0){
 const img=sheets[4]
 if(!img?.naturalWidth)return false
 const r=img.naturalWidth/1536
 const [x,w,seat,top,k]=[[0,552,221,157,.108],[460,591,744,207,.105],[1037,499,1325,195,.113]][i-14]
 c.save()
 c.translate(-3,2+phase*.68);c.scale(k,k);c.translate(-seat,-top)
 c.clip(new Path2D(["M0 0H555V202H450V460H0Z","M458 208H560V0H1034V218H1050V460H458Z","M1038 0H1536V470H1054V230H1038Z"][i-14]))
 c.drawImage(penSurface(img),x*r,0,w*r,448*r,x,0,w,448)
 c.restore();return true
}

export function plume(c:Pen,tier:number,worn=false){
 const img=sheets[6],index=tier-13
 if(index<0||index>6||!img.naturalWidth||state.rough||!state.master)return false
 const row=Math.floor(index/3),col=index%3
 const r=img.naturalWidth/1254,x=[0,426,839][col],y=[0,415,829][row]
 const w=[425,410,411][col],h=row===2?419:412
 const k=worn?.065:.085
 if(worn){
   const face=new Path2D("M-6.4 -3Q-6.6 5 -2.4 7.4Q0 8.6 2.4 7.4Q6.6 5 6.4 -3Q0 -7 -6.4 -3Z")
   c.fillStyle=paper;c.fill(face);c.strokeStyle=ink;c.lineWidth=.42;c.stroke(face)
   hatch(c,new Path2D("M-6.4 -5H6.4V-2.4Q-3 -3 -2.8 7.2Q-6.6 5 -6.4 -5Z"),.5,-.84,ink,14)
 }
 c.drawImage(penSurface(img),x*r,y*r,w*r,h*r,-k*[218,198,196,218,175,195,212][index],worn?-4-k*[287,246,259,193,285,251,234][index]:-22,w*k,h*k)
 return true
}
