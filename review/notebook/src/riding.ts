import {still} from "./swift"
import {witness} from "./goods"
import {layInk} from "./ink"
import {legArt} from "./arcSheets"
import {riderCuts} from "./riderCuts"
import {blue,red,ink,paper} from "./ink"
type Pen=CanvasRenderingContext2D
const coats=new Map<number,HTMLCanvasElement>()
// Stroke density creates the coat. The contours and harness remain a separate ink pass.
export function coat(img:HTMLImageElement,i:number,x:number,y:number,w:number,h:number){
 const color=[null,red,null,ink,blue,red,blue,ink,null,ink,null,null,blue,null][i]
 if(!color)return
 if(coats.has(i))return coats.get(i)!
 const canvas=document.createElement("canvas")
 canvas.width=410;canvas.height=450
 const c=canvas.getContext("2d")!
 const dark=color===ink
 function lines(angle:number,space:number,width:number,tone:string){
  c.save();c.translate(205,220);c.rotate(angle)
  c.strokeStyle=tone;c.lineWidth=width;c.beginPath()
  for(let j=-340;j<=340;j+=space){
   const v=Math.sin(j*4.157)*.72
   c.moveTo(-320,j+v);c.bezierCurveTo(-90,j+40+v*3,14,j-24-v*2,320,j+16)
  }
  c.stroke();c.restore()
 }
 lines(-1.04,3.1,dark?2.6:color===red?2.1:1.65,color)
 lines(.37,4.15,dark?1.34:1,dark?ink:color)
 // Keep a strip of reflected light on the rump, neck, legs and saddlecloth.
 c.globalCompositeOperation="destination-out"
 c.fill(new Path2D("M126 220Q140 163 191 180Q151 184 126 220M270 167Q293 79 339 67Q305 87 270 167M269 197Q247 224 273 240Q258 218 269 197M169 165L266 162L255 215L234 241L183 220ZM101 317L77 354L88 327Z"))
 c.filter="blur(15px)"
 c.globalAlpha=.43
 c.fill(new Path2D("M235 187L287 12H415V150L365 132L329 96L308 111L288 162ZM0 0H214V154L78 263H0ZM98 321H410V450H0ZM107 210Q127 143 218 165Q167 165 153 212Z"))
 c.filter="none"
 c.globalAlpha=1
 c.globalCompositeOperation="destination-in"
 c.drawImage(img,x,y,w,h,0,0,410,450)
 const pixels=c.getImageData(0,0,410,450),data=pixels.data
 for(let a=3;a<data.length;a+=4)data[a]=data[a]<32?0:Math.min(238,(data[a]-32)*(dark?1.05:color===red?1:.83))
 c.putImageData(pixels,0,0)
 coats.set(i,canvas)
 return canvas
}
// The rider from the belt down: skirt, bent knee, boot in the iron, all sitting in one saddle.
const seats=new Map<number,HTMLImageElement>()
const seat=(i:number)=>{let im=seats.get(i);if(!im){im=new Image();im.src=legArt[i];seats.set(i,im)}return im}
export const seatReady=(i:number)=>seat(dyed[i]?.[0]??i).naturalWidth>0
export const seatDecoded=(i:number)=>seat(dyed[i]?.[0]??i).decode()
const wear:Record<string,number>={none:5,paper:5,plate:0,rune:3,shadow:1,guard:0,holy:2,merc:5,cloak:1,lord:1,yun:2,guan:4,fei:1,lu:3,ma:2,huang:0,cao:1,sun:3,reed:5,scales:4,falcon:4,gate:0,tidecoat:4,flamecoat:3}
export const seatOf=(armor:string,color:string)=>wear[armor]??(color===red?3:color===blue?4:color===paper?2:1)
const K=.094
// 0 steel, 1 black and red, 2 white, 3 red, 4 blue, 5 plain cloth. Dyed cloths share the plain drawing: 6 black, 7 hemp, 8 black steel, 9 blue cloth.
const dyed:Record<number,[number,string,number]>={6:[5,"#4a4850",1],7:[5,"#a08a72",1],8:[1,"#8f8c94",0],9:[5,"#5c74b4",1]}
// Every outfit rides in legs of its own cloth and moves an arm of the same metal.
const looks=[5,6,8,1,6,6,6,5, 0,6,2,3,0,1,2,3, 2,1,4,3,2,6,6,1, 4,1,3,0,3,0,1,3, 3,7,8,0,0,6,7,6, 6,6,9,9]
export const seatOfLook=(look:number)=>looks[look]??0
const sleeves=["#8d95a8","#4d4a55","#e4e6ee","#c23c48","","#d9d2c6","#4a4850","#a08a72","#4a4850","#5c74b4"]
export const sleeveOf=(seat:number)=>sleeves[seat]??""
const vats=new Map<number,HTMLCanvasElement>()
function dye(i:number){
 let cv=vats.get(i);if(cv)return cv
 const [from,tone,soft]=dyed[i],im=seat(from);if(!im.naturalWidth)return
 cv=document.createElement("canvas");cv.width=im.naturalWidth;cv.height=im.naturalHeight
 const g=cv.getContext("2d")!;g.drawImage(im,0,0)
 if(!soft){g.globalCompositeOperation="saturation";g.fillStyle="#808080";g.fillRect(0,0,cv.width,cv.height)}
 g.globalCompositeOperation="multiply";g.fillStyle=tone;g.fillRect(0,0,cv.width,cv.height)
 g.globalCompositeOperation="destination-in";g.drawImage(im,0,0);vats.set(i,still(cv));return cv
}
export function rideSeat(c:Pen,i:number){
 const im=dyed[i]?dye(i):seat(i);if(!im||!seatReady(i))return
 c.imageSmoothingQuality="high";c.drawImage(im,-128*K,-124*K,286*K,318*K)
}
export function saddleLeg(c:Pen,tint:string){
 const mark=(d:string,fill:string,w=.7,line=ink)=>{
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;layInk(c,p)}
   c.lineWidth=w;c.strokeStyle=line;c.stroke(p)
 }
 // Thigh over the skirt, knee forward, heel tucked into the iron.
 mark("M-5 4Q0 2 5 6L6 9L3 11L-4 8Z",ink)
 mark("M-5 4Q-2 4 3 6L0 9L-6 7Z",tint)
 mark("M-4 5L0 6M-5 6L-1 7","",.38,paper)
 mark("M-2 7L0 18Q3 22 6 18L1 9","",.68)
 mark("M3 8L6 9L3 16L7 18L6 19H0L1 14Z",ink)
 mark("M2 10L5 11M1.5 12L4 13M1 14L3 15M1 18H6","",.44,paper)
 mark("M3 6L6 7L5 10L2 9Z",paper)
 mark("M3 7L5 8","",.9,tint)
}

// Every outfit has one drawing of its own in the saddle, head to boots, so nothing is joined at the waist.
let cast:HTMLImageElement|undefined
const roster=()=>{if(!cast){cast=new Image();cast.src="riders.webp"}return cast}
export const warmRiders=()=>roster().decode().catch(()=>{})
export const riderReady=(look:number)=>!!riderCuts[look]?.[1]&&roster().naturalWidth>0
const R=47/300
// Where each outfit's belt sits in its drawing: centre x and y. Everything above it rides, everything below is
// the shared saddle and seated leg of the same cloth, so any outfit fits any mount without a drawing per pair.
const belts=[[137,157],[145,152],[150,157],[142,150],[151,134],[140,140],[160,157], [165,143],[164,153],[153,153],[142,148],[141,143],[148,138],[149,138], [160,145],[157,134],[148,147],[147,132],[161,142],[170,147],[169,147], [145,151],[144,141],[158,138],[162,146],[146,136],[160,146],[154,141], [165,138],[129,135],[133,135],[167,186],[196,183],[140,173],[190,168], [135,162],[169,172], [180,170],[158,166],[159,200]]
const cuts=new Map<number,HTMLCanvasElement[]>()
// Two layers: the cloak that hangs behind the saddle, and the body with its near hand in front of it.
function layers(look:number){
 let v=cuts.get(look);if(v)return v
 const im=roster(),q=im.naturalWidth/7,k=q/300,[bx,by]=belts[look]
 const cut=(hem:(dx:number)=>number)=>{
  const cv=document.createElement("canvas");cv.width=cv.height=q
  const g=cv.getContext("2d",{willReadFrequently:true})!;g.drawImage(im,look%7*q,Math.floor(look/7)*q,q,q,0,0,q,q)
  const px=g.getImageData(0,0,q,q),d=px.data
  for(let x=0;x<q;x++){
   const dx=x/k-bx,end=by+hem(dx)+3.4*Math.sin(dx*.31)+2.2*Math.sin(dx*.83)
   for(let y=Math.max(0,Math.floor((end-9)*k));y<q;y++)d[(x+y*q)*4+3]*=Math.max(0,Math.min(1,(end-y/k)/9))
  }
  g.putImageData(px,0,0);return still(cv)
 }
 const ease=(v:number)=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 v=[cut(dx=>98*ease((-14-dx)/34)),cut(dx=>17+46*ease((-22-dx)/20))];cuts.set(look,v);return v
}
export function wholeRider(c:Pen,look:number,sway:number,seatId:number,tilt:number){
 witness.log?.add("rider:"+look)
 const [,,x,y]=riderCuts[look],[bx,by]=belts[look],[back,front]=layers(look)
 c.imageSmoothingQuality="high"
 const ox=-1.5,oy=-7.6,put=(im:HTMLCanvasElement)=>c.drawImage(im,ox-bx*R,oy-by*R,300*R,300*R)
 c.save();c.rotate(sway);put(back);c.restore()
 c.save();c.translate(-1.5,0);c.rotate(-tilt);rideSeat(c,seatId);c.restore()
 c.rotate(sway);put(front)
 const px=ox+(x-bx)*R,py=oy+(y-by)*R
 return {x:px,y:py,grip(){c.save();c.beginPath();c.ellipse(px+.3,py,2.9,2.7,0,0,7);c.clip();put(front);c.restore()}}
}
