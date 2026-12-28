// Keeps the field quick without touching how anything looks.
// The drawings are much larger than what the page shows, and shrinking a big sheet well, anew for every frame, was the
// heaviest work of a fight on a phone. Here every sheet that never changes gets smaller prints of itself (a half, a quarter, an eighth),
// made once, away from the drawing thread, and shrunk with care. A frame then takes the print nearest to the size it needs, which is quick and just as fine.
type Pen=CanvasRenderingContext2D
type Sheet=HTMLImageElement|HTMLCanvasElement
type Prints={size:number,list:(ImageBitmap|undefined)[],used:number,busy:number}
const fixed=new WeakSet<object>(),book=new Map<Sheet,Prints>(),LIMIT=140e6
let weight=0,clock=0
// A canvas that is finished and will never be drawn on again.
export function still<T extends HTMLCanvasElement>(c:T):T{fixed.add(c);return c}
const wide=(s:Sheet)=>s instanceof HTMLImageElement?s.naturalWidth:s.width,tall=(s:Sheet)=>s instanceof HTMLImageElement?s.naturalHeight:s.height
const queue:[Sheet,number][]=[]
let working=0
// The browser opens and shrinks the drawing away from the thread that draws the fight; a sheet opened in the middle of a frame
// used to stop everything for a tenth of a second.
async function shrink(s:Sheet,level:number){
 const w=Math.max(1,wide(s)>>level),h=Math.max(1,tall(s)>>level)
 const im=await createImageBitmap(s,level?{resizeWidth:w,resizeHeight:h,resizeQuality:"high"}:undefined),p=book.get(s)
 if(!p||p.list[level]){im.close();return}
 p.list[level]=im;p.size+=w*h*4;weight+=w*h*4
 if(weight>LIMIT)for(const [k,v] of [...book].sort((a,b)=>a[1].used-b[1].used)){if(k===s)continue;book.delete(k);weight-=v.size;for(const q of v.list)if(q instanceof ImageBitmap)q.close();if(weight<LIMIT*.8)break}
}
function work(){
 const job=queue.shift();if(!job){working--;return}
 const p=book.get(job[0]);void (p?shrink(job[0],job[1]).catch(()=>{}):Promise.resolve()).finally(()=>{if(p)p.busy&=~(1<<job[1]);setTimeout(work,8)})
}
function ask(s:Sheet,level:number){
 let p=book.get(s);if(!p)book.set(s,p={size:0,list:[],used:0,busy:0})
 p.used=++clock
 if(p.list[level])return p.list[level]
 if(!(p.busy&1<<level)){p.busy|=1<<level;queue.push([s,level]);if(working<2){working++;setTimeout(work,0)}}
 return undefined
}
// Prints made ahead, for a sheet that is about to be needed.
export function ready(s:Sheet,level=1){if(wide(s))ask(s,level)}
export function swift(c:Pen){
 const draw=c.drawImage.bind(c) as (...a:unknown[])=>void
 c.drawImage=((s:Sheet,...a:number[])=>{
  if(!(s instanceof HTMLImageElement||fixed.has(s))){draw(s,...a);return}
  const W=wide(s),H=tall(s);if(!W||W*H<40000){draw(s,...a);return}
  const [sx,sy,sw,sh,dx,dy,dw,dh]=a.length===8?a:[0,0,W,H,a[0],a[1],a[2]??W,a[3]??H]
  const m=c.getTransform(),k=Math.max(Math.hypot(m.a,m.b)*Math.abs(dw/sw),Math.hypot(m.c,m.d)*Math.abs(dh/sh))
  const quality=c.imageSmoothingQuality
  // Near its own size: the sheet itself, held open so that it never has to be opened again.
  if(k>.56){const own=s instanceof HTMLImageElement?ask(s,0)??s:s;if(k<=1.02)c.imageSmoothingQuality="low";draw(own,sx,sy,sw,sh,dx,dy,dw,dh);c.imageSmoothingQuality=quality;return}
  const level=k>.28?1:k>.14?2:3,print=ask(s,level)
  if(!print){draw(s,sx,sy,sw,sh,dx,dy,dw,dh);return}
  const px=print.width/W,py=print.height/H
  c.imageSmoothingQuality="low";draw(print,sx*px,sy*py,sw*px,sh*py,dx,dy,dw,dh);c.imageSmoothingQuality=quality
 }) as Pen["drawImage"]
 return c
}
// A figure is printed on a roomy sheet and most of it stays empty; painting that emptiness for thirty fallen men took a third of every frame.
// This keeps only the part with ink on it, and says where that part belongs (in pixels of the first sheet).
export type Snug={im:HTMLCanvasElement,x:number,y:number,w:number,h:number}
export function snug(c:HTMLCanvasElement):Snug{
 const {width:w,height:h}=c,d=new Uint32Array(c.getContext("2d")!.getImageData(0,0,w,h).data.buffer);let l=w,t=h,r=0,b=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[y*w+x]>>>24>2){if(x<l)l=x;if(x>=r)r=x+1;if(y<t)t=y;b=y+1}
 if(r<=l)return {im:still(c),x:0,y:0,w,h}
 l=Math.max(0,l-1);t=Math.max(0,t-1);r=Math.min(w,r+1);b=Math.min(h,b+1)
 const im=document.createElement("canvas");im.width=r-l;im.height=b-t;im.getContext("2d")!.drawImage(c,-l,-t);return {im:still(im),x:l,y:t,w:r-l,h:b-t}
}
