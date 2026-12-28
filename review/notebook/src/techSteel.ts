import {arms} from "./techArms"
import {red,blue} from "./ink"
type Pen=CanvasRenderingContext2D
const pictures=Object.fromEntries(Object.entries(arms).map(([k,v])=>{const i=new Image();i.src=v[3];return [k,i]}))
// Same palm anchor and contact distances as the normal forge.
export function future(c:Pen,kind:string,scarlet:boolean,trail:number){
 const key=(scarlet?"red ":"blue ")+kind,row=arms[key],im=pictures[key]
 if(!row||!im.naturalWidth)return
 const [w,h,axis]=row,staff=kind==="창"||kind==="언월도"
 const from=staff?-28:-14,k=((staff?64:49)-from)/w
 c.save();c.imageSmoothingQuality="high"
 c.drawImage(im,from,-axis*k,w*k,h*k)
 if(trail>0){
  c.globalAlpha*=trail;c.strokeStyle=scarlet?red:blue;c.lineWidth=.57;c.translate(staff?34:5,0)
  c.stroke(new Path2D("M5 -6L11 -7L14 -6H23M7 6H13L15 7H19"))
 }
 c.restore()
}
