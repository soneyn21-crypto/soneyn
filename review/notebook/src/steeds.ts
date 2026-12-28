import {folded} from "./folded"
import {layInk} from "./ink"
import {masterHorse,exotic} from "./master"
import {cartoonMount} from "./marginArt"
import {state} from "./state"
import {ink,blue,red,paper,hatch} from "./ink"
type Pen=CanvasRenderingContext2D
export function steed(c:Pen,phase:number,i=0,run=0){
 if((!state.rough||i>=17)&&folded(c,i,phase,run))return
 if(state.master&&!state.rough&&(i>=14?exotic(c,i,phase,run):masterHorse(c,i,phase,run)))return
 if(state.rough)return cartoonMount(c,phase,i)
 c.save();c.translate(0,8);c.lineJoin="round";c.lineCap="round"
 const col=[1,5,9,11,13,15].includes(i)?red:blue
 const dark=[3,7,9,12].includes(i)
 const coat=dark?ink:i===1?"#ad2436":i===4?blue:paper
 const bright=coat===paper?ink:paper
 function path(d:string,fill="",line=ink,w=.82,tone=""){
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;layInk(c,p)}
   if(tone&&Math.hypot(c.getTransform().a,c.getTransform().b)>1.9)hatch(c,p,.81,-.93,tone,56)
   c.lineWidth=w;c.strokeStyle=line;c.stroke(p)
 }
 function tack(){
   path("M-12 -5Q-2 -2 6 -5L7 5L-3 10L-12 5Z",col,ink,.8,ink)
   path("M-10 -3L-9 4L-3 7L5 3V-3M-6 2L-3 -1L0 2L-3 5Z","",paper,.65)
   path("M-10 -8Q-6 -5 3 -7L6 -9L6 -4Q-4 -2 -11 -5Z",ink)
   path("M-3 -4V3L-5 6H0L-2 3V-4","",paper,.5)
 }
 if(i===16){
   path("M-8 1L-36 13M-6 4L-33 17","",ink,1.2)
   path("M-29 1Q-13 -9 6 -4Q19 1 13 -10Q14 -23 26 -18L36 -15L25 -14Q17 -17 19 -9Q24 12 0 10Z",paper,ink,.9,blue)
   path("M17 -17Q20 -22 25 -17Z",red)
   for(let j=0;j<8;j++)path("M4 2Q-16 "+(-17+phase*6)+" "+(-35+j)+" "+(-17+j*4+phase*6)+"Q-18 "+(j*2)+" 4 6Z",paper,ink,.62,j%2?blue:ink)
   path("M25 -17L36 -15L25 -14Z",ink)
   tack();c.restore();return
 }
 if(i===5)c.scale(.87,.88)
 const elephant=i===14,tiger=i===15
 for(const side of [-1,1])for(const k of [-1,1]){
   c.save();c.translate(12*side,3);c.rotate(k*(.26+phase*.38)+side*-.2)
   path(elephant?"M-4 -3L-3 16H5L3 12L4 -2Z":side>0?"M-3 -3Q-4 4 2 7L-1 15L4 17L2 14L5 6L2 1L3 -5Z":"M-5 -4Q-6 2 -1 5L-5 10L-6 16H-1L-4 13L-2 11L3 6L5 -4Z",k<0?ink:coat,ink,.95,bright)
   path("M-3 14L1 14L3 17H-3Z",ink)
   c.restore()
 }
 if(elephant){
   path("M-25 8Q-24 -12 -5 -9L10 -7Q20 -18 29 -6Q31 4 32 11L36 7Q35 21 28 16L24 5Q18 13 8 9L-14 8L-19 13Z",paper,ink,1,blue)
   path("M19 -8Q4 -17 10 2L16 6Z",paper,ink,.85,ink)
   path("M21 2Q28 6 36 -2Q31 8 21 5Z",paper)
   path("M17 -11L28 -8L24 -1Z",red)
 }else if(tiger){
   path("M-16 0Q-37 5 -32 -12Q-29 -18 -25 -11","",ink,2)
   path("M-22 0Q-20 -9 -8 -6L11 -7L16 -13L20 -9L28 -8L31 0L26 4L17 4L13 9L-14 6Z",paper,ink,1,ink)
   for(let j=-18;j<=15;j+=5)path("M"+j+" -5l5 8l-2 -9Z",ink)
   path("M19 -6L25 -4L21 -2ZM26 2L28 7L29 2Z",ink)
   path("M13 -9L18 6L9 12L11 6L5 10Z",red)
 }else{
   path("M-13 -5Q-24 -13 -34 -2L-28 -3L-37 4Q-27 1 -25 3L-34 10Q-21 9 -15 0Z",dark?blue:ink,ink,.8,paper)
   path("M-19 3Q-22 -9 -10 -7Q4 -4 8 -12Q13 -21 20 -17L22 -22L23 -16L29 -8L28 -5L24 -5L18 -10Q18 4 12 8L6 9Q0 6 -9 7L-15 9Z",coat,ink,1,bright)
   path("M19 -17Q10 -23 3 -16L8 -16L-5 -10L1 -10L-6 -6Q7 -6 11 -12L8 -8L15 -15Z",dark?col:ink,ink,.6,paper)
   path("M-18 1Q-15 -6 -10 -4M9 6Q6 3 11 -2L15 -12M21 -13L24 -12M25 -8L28 -7", "",bright,.68)
   path("M18 -16L17 -10L26 -6L28 -9M26 -6Q13 4 2 -7","",dark?paper:col,.95)
   path("M6 -7L16 3L9 7Z",col,ink,.7,paper)
   if(i===1||i===10||i===13)path("M19 -16Q15 -28 4 -19L10 -20L5 -16L16 -19Z",col,ink,.65,paper)
   if(i===2||i===11)path("M17 -16L22 -14L19 -11L16 -13Z",i===2?ink:red)
   if(i===3||i===4||i===8||i===12)path("M14 -15Q3 -23 -12 -15L-4 -16L-16 -10L-2 -12L-8 -8Z",i===3?ink:col,ink,.67,paper)
   if([6,7,9,10,11,12,13].includes(i)){
     path("M10 -9L16 -17L24 -16L27 -10L21 -12L14 1Z",paper,ink,.64,col)
     if(i===7||i===9)path(i===7?"M21 -15L13 -24L18 -23L23 -15Z":"M20 -16L29 -25L24 -14Z",col)
     for(let j=-17;j<9;j+=4)path("M"+j+" -4l4 0v"+(i===7?13:9)+"l-2 3l-2 -3Z",i===12?ink:col,ink,.65,paper)
   }
 }
 tack();c.restore()
}
