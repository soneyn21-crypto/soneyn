import {arms,underlay} from "./goods"
import {engravedSteel,steelSheets} from "./armament"
import {grips} from "./registry"
import {still} from "./swift"
type Pen=CanvasRenderingContext2D
const poles="leaf silver skyji serpent moon glaive spade halberd trident cross ge crescent".split(" ")
for(const a of arms)if(poles.includes(a.like))poles.push(a.id)
// On black paper the pen is white: dark strokes turn pale, coloured ones keep their hue and grow bright.
function gelPen(p:Pen,tile:HTMLCanvasElement){
 const im=p.getImageData(0,0,tile.width,tile.height),d=im.data
 for(let i=0;i<d.length;i+=4){
  if(!d[i+3])continue
  const hi=Math.max(d[i],d[i+1],d[i+2]),lo=Math.min(d[i],d[i+1],d[i+2]),hue=hi-lo
  // Steel engraved in blue-black is still steel; only a true colour stays a colour.
  const own=Math.max(0,Math.min(1,(hue-55)/60)),k=hi<8?0:235/hi
  for(let j=0;j<3;j++)d[i+j]=Math.min(255,(k?d[i+j]*k+24:240)*own+(240-hi*.62)*(1-own))
 }
 p.putImageData(im,0,0)
}
const cache=new Map<string,HTMLCanvasElement>()
export function masterSteel(c:Pen,id:string,single=false){
 if(!single&&grips[id]==="쌍수"){
   c.save();c.translate(-5,7);c.rotate(.12);masterSteel(c,id==="ganjang"?"makya":id,true);c.restore()
 }
 const key=underlay.black?id+"*":id;let tile=cache.get(key)
 const pole=poles.includes(id),x=id==="ring"?32:pole?26:id==="staff"?55:24,y=pole?17:23
 const w=x+(pole?68:60),h=y*2
 if(!tile){
   tile=document.createElement("canvas");tile.width=w*8;tile.height=h*8
   const p=tile.getContext("2d")!;p.setTransform(8,0,0,8,x*8,y*8)
   p.imageSmoothingQuality="high"
   if(!engravedSteel(p,id))return
   if(underlay.black)gelPen(p,tile)
   if(steelSheets.every(img=>img.naturalWidth))cache.set(key,still(tile))
 }
 const fine=c.imageSmoothingQuality;c.imageSmoothingQuality="medium"
 c.drawImage(tile,-x,-y,w,h);c.imageSmoothingQuality=fine
}
