import {layInk} from "./ink"
import {state} from "./state"
import {ink,paper,blue,red,hatch} from "./ink"
type Pen=CanvasRenderingContext2D
// Fit brush contours along the animated bones. Each cuff turns with its own joint.
export function clothed(c:Pen,pts:number[][],seed:number,col:string,detail:boolean){
 const leg=seed===11||seed===39
 const start=seed===11?1:0
 if(pts.length<3||seed===63)return
 const outline=(d:string,w:number,color:string,fill?:string)=>{
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;layInk(c,p)}
   c.lineWidth=w;c.strokeStyle=color;c.stroke(p)
 }
 for(let j=start;j<pts.length-1;j++){
   const [x,y]=pts[j],[a,b]=pts[j+1],len=Math.hypot(a-x,b-y)
   if(len<1)continue
   const upper=j===start,shoe=leg&&j===start+2
   c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));c.scale(len/10,state.master?(leg?.85:.61):leg?1.13:.83)
   outline(upper?"M-1 -2Q4 -4 8 -2L10 -3L11 1L8 2L7 3L2 2L0 3Z":
     shoe?"M-1 -1Q6 -2 12 1L10 2H-2Z":"M-1 -2L3 -2.6L10 -1L11 1L3 2L-1 1Z",.7,ink,upper?col:ink)
   if(state.master&&!leg){
     outline("M0 -1L7 -1.65L9 -1M1 1.5L6 1.2M8 -2L8.8 1.6",.32,upper&&col===paper?ink:paper)
     if(detail)for(let i=1;i<8;i++)outline("M"+i+" -1l1 1.6",.21,i%2?paper:ink)
   }else if(!shoe){
     outline(upper?"M0 -1Q4 -3 8 -1M2 1L5 0M7 1L9 0":"M1 -1L8 -.7M2 -2L3 2",.55,paper)
     if(detail&&!state.master){
       outline("M1 1L4 -2M3 1L6 -2M5 1L8 -1M8 1L10 -1",.31,upper?ink:paper)
       outline("M8 -1.7L8.5 1.3",.67,upper?paper:col)
     }
   }
   c.restore()
 }
}
export function lamellar(c:Pen,col:string,seated:boolean,detail:boolean,plain:boolean){
 const panel=new Path2D(plain?"M-8 -6L0 -8L5 -4L3 5L7 9L-1 8L-6 11L-14 9L-9 5Z":
   "M-9 -6L1 -8L6 -4L3 6L-5 9L-10 6Z")
 c.save()
 function mark(d:string,color=ink,w=.7,fill=""){
   const p=new Path2D(d);if(fill){c.fillStyle=fill;layInk(c,p)}
   c.strokeStyle=color;c.lineWidth=w;c.stroke(p)
 }
 if(!seated&&!plain){
   mark("M-9 4L1 4L9 13L3 11L1 14L-5 9L-13 16L-12 12L-20 14Z",ink,.86,col)
   mark("M-7 6L-15 12M-3 6L-8 11M1 6L5 11",paper,.55)
 }
 c.fillStyle=paper;c.fill(panel);c.strokeStyle=ink;c.lineWidth=1;c.stroke(panel)
 if(detail)hatch(c,panel,.86,-.83,col,20)
 if(plain){
   mark("M-7 -5L0 1L4 -4M-8 -1L-5 2L-9 7M-5 5L-11 9M0 4L3 7",ink,.77)
 }else{
   mark("M-8 -6L-2 -1L4 -6L3 -2L-2 2L-9 -2Z",ink,.68,col)
   for(let j=0;j<3;j++){
     c.save();c.translate(0,j*1.65)
     mark("M-8 -1L-3 1L3 -1M-6 0V1M-3 1V2M0 0V1",ink,.52);c.restore()
   }
   mark("M-6 -6Q-12 -10 -15 -4L-12 0L-6 -2Z",ink,.94,col)
   mark("M-13 -5L-7 -4M-12 -3L-8 -3",paper,.54)
 }
 mark("M-10 3L4 2L3 5L-9 6Z",ink,.75,col)
 mark("M-4 3L-2 2L0 4L-2 5Z",ink,.5,paper)
 c.restore()
}
