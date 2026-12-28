import {sheetImage} from "./sheetImage"
import {witness} from "./goods"
import {ink,paper,red,penSurface} from "./ink"
declare const CAST_ART:string[]
export const heroSheets=CAST_ART.map(data=>sheetImage(data))
const cells=[5,6,0,7,8,9,10,11,12,1,2,3,16,17,18,19,20,21,22,23,15,4,24,25,26,27,28,29,30,13,14]
const edges=[[0,316,621,941,1254],[0,307,606,938,1254],[0,306,618,946,1254],[0,323,609,935,1254],[0,318,622,938,1254],[0,307,621,934,1254],[0,320,617,934,1254],[0,318,619,933,1254]]
export function drawLook(c:CanvasRenderingContext2D,look:number,x:number,y:number,h:number){
 witness.log?.add("cast:"+look)
 const i=cells[look],img=heroSheets[i>>4],row=i>>2,col=i%4
 if(!img?.naturalWidth)return
 const e=edges[row],a=e[col],w=e[col+1]-a,t=[0,312,625,939][row%4],r=img.naturalWidth/1254
 c.save();c.translate(x,y);c.scale(h/314,h/314);c.translate(-a-w/2,-t-157)
 c.imageSmoothingQuality="high"
 if(i===9)c.clip(new Path2D("M306 625H618V938H307V864L320 824H306Z"))
 if(i===26)c.clip(new Path2D("M617 625H934V804L921 830V938H617Z"))
 if(i===19)c.clip(new Path2D("M948 0H1254V312H938V80L958 35H948Z"))
 if(i===13)c.clip(new Path2D("M323 939H609V1252H323V1025L341 990H323Z"))
 c.drawImage(penSurface(img,false,true),a*r,t*r,w*r,313*r,a,t,w,313)
 accents(c,i)
 c.restore()
}

function accents(c:CanvasRenderingContext2D,i:number){
 c.fillStyle=ink
 if(i===16)c.fill(new Path2D("M154 45L180 54L180 60L178 59Q170 70 166 56L154 49Z"))
 if(i===22){
   c.fillStyle=red;c.fill(new Path2D("M773 348L781 348L790 354L789 365L782 363L778 368L773 362Z"))
 }
 if(i===24)c.fill(new Path2D("M165 669Q175 684 189 677L197 694L185 689L189 704L176 692L178 698L165 682Z"))
 if(i===27){
   const ear=new Path2D("M1098 664Q1085 655 1091 673T1098 674Z")
   c.fillStyle=paper;c.fill(ear);c.strokeStyle=ink;c.lineWidth=2;c.stroke(ear)
 }
}
// Face anchors in original drawing coordinates, with an individual shoulder
// boundary. Clip above the weapon hand so live joints and the loadout stay free.
const anchors=[
 [192,62,228,119],[477,55,524,115],[783,55,800,119],[1132,64,1173,119],
 [194,372,220,439],[499,376,538,440],[838,376,864,439],[1127,376,1150,440],
 [184,686,217,740],[505,678,535,730],[813,686,889,755],[1116,679,1141,720],
 [193,1001,213,1059],[504,1009,534,1067],[817,1015,845,1073],[1133,1013,1168,1071],
 [169,61,203,124],[470,54,504,120],[807,65,836,125],[1127,60,1162,126],
 [162,370,177,438],[468,365,510,424],[782,357,820,426],[1113,389,1150,451],
 [179,670,222,729],[477,668,526,730],[790,670,835,731],[1109,671,1150,730],
 [180,999,212,1061],[481,996,517,1056],[799,997,839,1057]
]
// The shop picture and the fighter share one drawing: head, coat, sash and cloak.
// Only the painted weapon side and the legs are left out, because those move live.
const figures=new Map<string,{cv:HTMLCanvasElement,x:number,y:number,r:number}>()
function figure(look:number,riding:boolean){
 const key=look+(riding?"r":""),old=figures.get(key)
 if(old)return old
 const i=cells[look],img=heroSheets[i>>4]
 if(!img?.naturalWidth)return
 const r=img.naturalWidth/1254,[x,y]=anchors[i],left=edges[i>>2][i%4]+4,top=[0,312,625,939][(i>>2)%4]
 const w=edges[i>>2][i%4+1]-6-left,h=313
 const cv=document.createElement("canvas");cv.width=Math.round(w*r);cv.height=Math.round(h*r)
 const g=cv.getContext("2d",{willReadFrequently:true})!
 g.drawImage(penSurface(img,false,true),left*r,top*r,w*r,h*r,0,0,cv.width,cv.height)
 const px=g.getImageData(0,0,cv.width,cv.height),d=px.data
 const ease=(v:number)=>Math.max(0,Math.min(1,v))
 for(let q=0;q<cv.height;q++)for(let p=0;p<cv.width;p++){
  const u=p/r+left-x,v=q/r+top-y,k=(p+q*cv.width)*4+3
  if(!d[k])continue
  // Front edge: free around the head, then along the chest, opening again at the skirt.
  const front=v<24?70:v<62?70-(v-24)*.76:v<112?41:41+(v-112)*.5
  // Hem: frayed, higher in front so the live legs grow out of the cloth.
  const hem=(riding?122:168)+7*Math.sin(u*.19)+4*Math.sin(u*.53)
  d[k]*=ease((front-u)/9)*ease((hem-v)/16)
 }
 g.putImageData(px,0,0);backing(cv,d)
 const out={cv,x:(x-left)*r,y:(y-top)*r,r};figures.set(key,out);return out
}
// Find the closed silhouette on a coarse grid and lay paper behind it,
// so ruled lines and moving legs never shine through a coat.
export function backing(cv:HTMLCanvasElement,d:Uint8ClampedArray){
 const z=4,w=Math.ceil(cv.width/z)+2,h=Math.ceil(cv.height/z)+2,solid=new Uint8Array(w*h),out=new Uint8Array(w*h)
 for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(x+y*cv.width)*4+3]>70)solid[(x>>2)+1+((y>>2)+1)*w]=1
 const queue=[0];out[0]=1
 while(queue.length){
  const i=queue.pop()!,x=i%w,y=(i/w)|0
  for(const [a,b] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
   const j=a+b*w
   if(a<0||b<0||a>=w||b>=h||out[j]||solid[j])continue
   out[j]=1;queue.push(j)
  }
 }
 const mask=document.createElement("canvas");mask.width=w;mask.height=h
 const m=mask.getContext("2d")!,p=m.createImageData(w,h)
 for(let i=0;i<w*h;i++){
  // Pull in one cell so the paper never peeks past the ink outline.
  const inside=!out[i]&&!out[i-1]&&!out[i+1]&&!out[i-w]&&!out[i+w]
  if(inside){p.data.set([250,247,235,255],i*4)}
 }
 m.putImageData(p,0,0)
 const g=cv.getContext("2d")!
 g.save();g.globalCompositeOperation="destination-over";g.imageSmoothingEnabled=true
 g.drawImage(mask,-z,-z,w*z,h*z);g.restore()
}
export function heroBody(c:CanvasRenderingContext2D,look:number,riding:boolean,wind:number,run:number,coil:number){
 witness.log?.add("hero:"+look)
 const f=figure(look,riding)
 if(!f)return false
 const k=(cells[look]===11?.15:.172)/f.r
 c.save();c.translate(riding?3.2:1,-14+coil);c.rotate(.02*wind+.05*run);c.scale(k,k)
 c.imageSmoothingQuality="high"
 // Paper backing keeps the page lines and the far leg from showing through the cloth.
 c.drawImage(f.cv,-f.x,-f.y);c.restore();return true
}
export function crestPortrait(c:CanvasRenderingContext2D,look:number){
 const i=cells[look],img=heroSheets[i>>4],r=img.naturalWidth/1254
 if(!r)return
 const [x,y,right,bottom]=anchors[i],left=edges[i>>2][i%4]+4,top=[0,312,625,939][(i>>2)%4]
 c.save()
 const k=i===11?.146:i===23?.19:.18
 c.scale(k,k);c.translate(-x,-y)
 const cut=new Path2D()
 cut.moveTo(left,top);cut.lineTo(right,top);cut.lineTo(right,y+26)
 cut.lineTo(x+13,bottom-9);cut.lineTo(x-2,bottom+6);cut.lineTo(x-60,bottom-10);cut.lineTo(left,y+38);cut.closePath()
 c.clip(cut)
 c.drawImage(penSurface(img,false,true),left*r,top*r,(right-left)*r,(bottom-top)*r,left,top,right-left,bottom-top)
 accents(c,i)
 c.restore()
}
