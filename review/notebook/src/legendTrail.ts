import {layInk} from "./ink"
import {plume} from "./master"
import {hatch,ink,red,blue,paper} from "./ink"
type Pen=CanvasRenderingContext2D
function painter(c:Pen){
 return (s:string,color=ink,w=1,fill="")=>{
   const path=new Path2D(s)
   if(fill){c.fillStyle=fill;layInk(c,path)
     if((fill===blue||fill===red)&&w>=1)hatch(c,path,2.65,-.85,ink,165)
   }
   c.strokeStyle=color;c.lineWidth=w;c.stroke(path)
 }
}
const motifs:Record<string,string>={
 여포:"M0 7Q-14 -10 -4 -6L0 2L4 -6Q14 -10 0 7",
 관우:"M-6 -7Q5 -2 -6 7Q12 3 -6 -7Z",
 장비:"M-6 -6L-3 6M-1 -8L1 5M4 -6L6 4",
 조운:"M-6 -4L0 5L6 -4M-6 -8L0 1L6 -8",
 마초:"M-7 0H7M-4 -6L4 6M4 -6L-4 6",
 황충:"M-4 -8Q10 0 -4 8L-1 0Z",
 하후돈:"M-6 7L-1 -2L1 0L6 -7L2 3L0 1Z",
 전위:"M-5 7V-7L0 -2H-5M5 7V-7L0 -2H5",
 허저:"M-6 -7L-3 4M0 -8V7M6 -7L3 4",
 제갈량:"M-6 -4H6M-6 0H-2M2 0H6M-6 4H6",
 주유:"M0 7Q-9 3 -3 -4L-2 0L2 -8Q10 2 0 7Z",
 조조:"M-7 -6L0 0L7 -6L0 6Z",
 유비:"M0 0C-14 -8 1 -9 0 0C12 -9 10 6 0 0C6 11 -8 9 0 0",
 손책:"M-7 6Q4 4 1 0Q-5 -3 -3 2Q-7 -6 2 -6Q12 -3 4 6",
 장료:"M-4 8V-8L6 -4L-4 0",
 손상향:"M0 -7L6 0L0 7L-6 0ZM-3 0H3"
}
export function comicEmblem(c:Pen,name:string,t:number){
 for(let i=0;i<3;i++){
  c.save();c.translate(-38-i*41,Math.sin(t*6+i*4)*18);c.rotate(.28*Math.cos(i+t*5))
  painter(c)(motifs[name],i===1?blue:red,2.1,paper);c.restore()
 }
}
export function sealFrame(c:Pen,name:string){
 if(!motifs[name])return
 for(const side of [-1,1]){
   c.save();c.scale(side,1);c.translate(46,0);painter(c)(motifs[name],red,1.6);c.restore()
 }
}
export function legendTrail(c:Pen,name:string,t:number){
 const draw=painter(c)
 const repeat=(n:number,fn:(i:number)=>void)=>{
   for(let i=0;i<n;i++){c.save();fn(i);c.restore()}
 }
 const pulse=Math.sin(t*Math.PI)
 c.save();c.scale(.91,.91);c.lineJoin="round";c.lineCap="round"
 switch(name){
 case "마초":
   repeat(3,i=>{
     c.translate(-i*10,(i-1)*18);c.rotate(.2*Math.cos(t*5+i))
     draw("M-150 13C-86 -34 -36 47 21 -16Q-17 36 -81 8Q-113 0 -150 13",blue,1.4,paper)
     draw("M-111 1Q-88 -1 -65 9M-32 17Q-2 12 9 0",blue,.8)
   })
   repeat(10,i=>{c.translate(-12-i*13,44*Math.sin(i*4+t*5));c.rotate(i+t*3);draw(motifs[name],blue,1.4)})
   break
 case "황충":{
   const x=-38-83*Math.pow(1-t,2)
   draw("M-82 -62C-62 -46 -38 -47 -32 0C-38 47 -62 46 -82 62Q-39 39 -41 0Q-39 -39 -82 -62Z",ink,2,blue)
   draw("M-82 -62L"+x+" 0L-82 62",red,1.7)
   repeat(2,i=>{c.scale(1,i?-1:1);c.translate(x-5,0);draw("M0 0L-36 -17L-52 -15L-27 -1Z",ink,1,paper)
     repeat(7,j=>{c.translate(-5*j,0);draw("M-11 -1L-25 -9",blue,.8)})})
   break
 }
 case "하후돈":
   c.rotate(.6-t*1.2)
   draw("M-144 -23L-58 -10L-87 -18L28 -5L-44 9L-31 13L-121 1L-86 0Z",ink,2,ink)
   draw("M-148 14L-65 -3L-73 4L38 -13L-83 14L-75 7Z",red,1,red)
   repeat(12,i=>{c.translate(-11*i,16*Math.cos(i)*pulse);draw("M0 0L-18 3",i%3?ink:red,1.1)})
   break
 case "전위":
   repeat(2,i=>{
     c.translate(-56,0);c.scale(1,i?-1:1);c.rotate(.18+.78*pulse)
     draw("M-77 -2H28L53 0L28 3H-77Z",ink,2,paper)
     draw("M11 -2L18 -15L8 -25Q39 -16 24 -2Z",ink,2,blue)
     draw("M8 -2L-19 -13L-8 -4L-26 -7",red,2)
     draw("M-72 0H24M17 -20L24 -12",ink,.9)
   })
   break
 case "허저":
   c.translate(-40,20);c.scale(1,.52)
   repeat(11,i=>{
     c.rotate(i*2.4);c.translate(8+t*(32+i*4),0)
     draw("M-26 0L-9 -4L-14 0L16 4L-18 3Z",ink,1,ink)
     c.translate(0,-15*pulse);c.rotate(t*6)
     draw("M-7 1L-1 -9L6 2L3 6Z",ink,1.5,i%3?paper:red)
     draw("M-3 -3L4 3M-4 -1L2 5",ink,1)
   })
   break
 case "제갈량":
   c.translate(-51,0);c.rotate(t*2)
   repeat(8,i=>{c.rotate(i*Math.PI/4);c.translate(49,0)
     repeat(3,j=>{c.translate(j*5,0);draw(i&(1<<j)?"M0 -10V-3M0 3V10":"M0 -10V10",j===2?blue:ink,3)})
     draw("M-44 0Q-20 -20 -7 -2Q-26 -7 -44 0",blue,1,paper)
   })
   break
 case "주유":
   repeat(7,i=>{
     c.translate(-17*i-25,30-12*Math.cos(i));c.scale(.85,.48+.65*Math.abs(Math.sin(i+t*5)))
     draw("M0 0Q-33 -12 -13 -44L-11 -30Q1 -40 -8 -69Q26 -48 6 -21L15 -30Q21 -8 0 0",red,1.3,red)
     draw("M-6 -7Q-14 -15 -7 -25L-5 -17L4 -41Q7 -9 -6 -7",paper,1,paper)
   })
   draw("M-146 21Q-73 54 11 22L-7 38Q-103 62 -146 21",ink,1.7,ink)
   break
 case "조조":
   repeat(7,i=>{
     c.translate(-22*i,42*Math.sin(i*4+t*3));c.rotate(.32*Math.cos(i))
     c.scale(.8,Math.cos(i+9*t))
     draw("M0 0Q-18 -22 -33 -15L-22 -12L-28 -10L-7 -2L-15 6L-2 3L9 0L3 -1Q-6 -20 -18 -27Z",ink,1,ink)
     draw("M-17 -10L-6 -4",paper,.7)
   })
   break
 case "유비":
   repeat(3,i=>{c.translate(-35-i*36,28*Math.sin(4*t+i*3));c.rotate(i+2*t)
     repeat(5,j=>{c.rotate(j*Math.PI*.4);draw("M0 0C-13 -8 -12 -25 0 -18C12 -25 13 -8 0 0",red,1.3,paper)
       draw("M0 -2L-3 -12M1 -5L3 -14",red,.8)})
   })
   break
 case "손책":
   repeat(3,i=>{c.translate(-25*i-20,11*i-15);c.rotate(t*.42)
     draw("M-113 24Q-65 26 -50 -19C-28 -70 15 -38 -4 -12Q-10 -33 -23 -13L-19 -20Q-19 2 -45 16L-36 14Q-55 40 -113 24",blue,1.5,blue)
     draw("M-87 25Q-59 24 -42 -9Q-25 -41 -13 -30M-63 23Q-37 7 -30 -12",paper,1.8)
   })
   break
 case "장료":
   repeat(8,i=>{c.translate(-132+i*14,39*Math.sin(i*3.7+t*4));c.rotate(-.53)
     draw("M-29 0H30L16 -3V3L30 0",ink,1.5)
     draw("M12 -2V-20Q-4 -15 -29 -23L-18 -12L-28 -7Z",ink,1,i%2?red:blue)
     draw("M6 -6L-9 -13L6 -16Z",paper,1)
   })
   break
 case "손상향":
   repeat(2,i=>{c.scale(1,i?-1:1);c.translate(0,13*Math.sin(t*6))
     draw("M7 0C-74 99 -96 -59 -143 6C-98 -79 -63 89 7 0Z",red,1.5,red)
     c.translate(-80+50*Math.cos(t*5),38*Math.sin(t*5));c.rotate(-.4)
     draw("M15 0L2 -4Q-4 -22 -22 -23L-6 -5L-29 -10L-15 0L-26 9L-5 4Q-11 12 -12 22L3 3Z",ink,1,blue)
   })
 }
 c.restore()
}

export function newCrown(c:Pen,tier:number,worn=false){
 if(plume(c,tier,worn))return
 const d=painter(c)
 const metal=(shape:string,color=blue)=>{
   d(shape,ink,.65,paper)
   hatch(c,new Path2D(shape),.82,-.84,color,28)
 }
 c.save();c.lineJoin="round"
 if(worn)d("M-8 -3Q-9 5 1 9Q9 6 8 -3Z",ink,.7,paper)
 if(tier===15){
   metal("M-9 5Q-14 -4 -9 -11L-11 -15L-4 -12Q0 -14 5 -12L10 -15L9 -10Q14 -4 9 5Q6 -8 -1 -3Q-9 -6 -9 5Z",ink)
   d("M-7 -10L-2 -8L-6 -6M7 -10L2 -8L6 -6M0 -12V-7",ink,1.3)
   d("M-9 -3Q0 -1 9 -3",red,1.5)
 }else{
   const crest=tier===13?"M-1 -9Q-1 -23 -17 -21L-13 -19L-18 -17L-10 -17L-14 -15Q-5 -17 -1 -9Z":
     tier===14?"M-4 -8L-10 -23L-12 -11L-9 -14L-7 -6ZM4 -8L10 -23L12 -11L9 -14L7 -6Z":
     tier===16?"M-6 -9L-5 -19L0 -16L5 -19L6 -9ZM-11 -14H11V-13H-11Z":
     tier===17?"M0 -8Q-4 -18 -16 -12Q-10 -26 1 -16L6 -22L4 -11Z":
     tier===18?"M-2 -9Q-13 -12 -8 -22Q0 -10 9 -22Q12 -12 2 -9Z":
     "M0 -9Q-6 -23 -17 -22L-12 -17L-17 -18Q-12 -11 0 -9Q12 -11 17 -18L12 -17L17 -22Q6 -23 0 -9Z"
   metal(crest,tier===17||tier===19?red:ink)
   if(tier!==16){
     metal("M-10 7L-9 -5Q-8 -12 0 -12Q10 -11 10 -4L11 7L7 4L7 -3H-6L-6 4Z",tier===14?ink:blue)
     d("M-9 2L-6 0M-10 4L-7 2M8 0L10 2M8 2L10 4M-6 -4Q-6 -9 0 -12Q6 -9 6 -4",ink,.52)
   }
   d("M-10 -2Q0 -9 10 -2L9 0Q0 -5 -9 0Z",ink,.7,tier===16||tier===19?red:paper)
   d("M0 -9L3 -5L0 -1L-3 -5Z",ink,.6,tier===13?paper:red)
   d("M-8 -2L-4 -4M4 -4L8 -2",blue,.55)
 }
 c.restore()
}
