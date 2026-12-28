import {ink,blue,red,paper,hatch,layInk} from "./ink"
import {state as s} from "./state"
type Pen=CanvasRenderingContext2D
function nib(c:Pen){
 return (d:string,fill="",w=.66,col=ink,shade="",angle=-.93)=>{
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;layInk(c,p)}
   if(shade)hatch(c,p,s.master?.78:1.32,angle,shade,42)
   c.lineWidth=w;c.strokeStyle=col;c.stroke(p)
 }
}
export function plumeHelm(c:Pen,wind:number){
 const draw=nib(c)
 c.save()
 c.lineJoin="round"
 c.save();c.translate(-1,-6);c.rotate(wind*.08)
 draw("M0 1C-1 -14 -18 -8 -24 -5Q-30 -2 -35 -6Q-29 1 -21 -1L-26 1Q-16 1 -12 -3Q-4 -6 0 1Z",red,.56,red,red)
 for(let j=0;j<(s.master?18:6);j++){
   const k=j*.26
   draw("M0 1C-5 "+(-20+k*3)+" -21 "+(5-k*4)+" "+(-29-6*Math.cos(j))+" "+(-5+Math.sin(j)*3+wind*2),"",.23+j%3*.08,j%5?red:ink)
 }
 draw("M-2 -2Q-8 -10 -20 -4M-8 -6Q-18 -3 -23 -3","",.35,paper)
 c.restore()
 draw("M-6 -1L-7 -5L-3 -4L-1 -10L1 -6L5 -7L6 -3L8 -1L6 5L3 9L-2 5L-8 7L-6 2Z",ink,.74,ink,ink)
 draw("M-7 -2L-1 -6L2 -2L6 -4L8 -1L2 0L0 -2L-6 1Z",paper,.5,ink,blue)
 draw("M-6 -2L-10 -7L-8 0L-4 3L-6 6L0 4L2 1L-2 1Z",ink,.48,ink,blue)
 draw("M-8 -3L-4 1L-2 2L-5 4M-4 5L0 3M0 -7L1 -4M2 1L3 7L5 4L7 1M-4 -4L-2 -5","",.36,paper)
 draw("M-3 -1L3 .6L10 -2L4 1L1 1Z",red,.46,red)
 draw("M4 0Q12 -4 16 -2T24 -6","",.34,red)
 if(s.master)for(let i=0;i<7;i++)draw("M"+(i-5)+" 2l-.75 2","",.18,paper)
 c.restore()
}
export function roadCoat(c:Pen,look:number,riding:boolean,wind:number,run:number){
 const d=nib(c),ronin=look===6,ninja=look===4,fox=look===7,knight=look===8
 const tint=fox||look===5?red:ronin||ninja?ink:blue
 c.save()
 if(ronin||ninja||fox||knight||look===1){
   c.save();c.translate(-4,-7);c.rotate(.09*wind+.15*run)
   if(ronin){
     d("M4 -2Q-3 -6 -14 -1L-9 -1Q-25 0 -31 14L-21 8L-24 13L-12 8L-18 14L-5 10L2 7Z",paper,.68,ink,ink,-1)
     for(let j=0;j<(s.master?31:10);j++){
       const a=j*.57
       d("M-1 -2Q"+(-9-a*.42)+" "+(-4+Math.sin(j)*2)+" "+(-30+a*1.48)+" "+(10+Math.cos(j*7)*4),"",j%3?.33:.65,j%5?ink:blue)
     }
     d("M1 -1Q-9 -4 -22 4M-6 -1Q-18 5 -22 9M-10 2L-15 8","",.43,paper)
   }else if(look!==1){
     d("M1 1Q-10 -3 -17 2Q-26 10 -31 2Q-24 14 -13 8L-16 12L0 7Z",fox?paper:tint,.65,ink,fox?red:ink)
     d("M-1 2Q-11 0 -20 6M-7 5Q-15 10 -25 7","",.51,fox?red:paper)
   }
   c.restore()
 }
 if(!riding&&look!==5){
   d(ronin?"M-6 2L5 4Q5 10 14 16L6 15L2 11L-6 18L-6 15L-18 17L-11 11L-16 12Z":"M-5 3L4 3L10 12L3 10L0 7L-4 12L-12 11Z",ronin?ink:paper,.65,ink,tint)
   if(ronin)d("M-3 5L-11 14M-1 5L-6 13M0 6L2 10M4 6L9 13","",.37,paper)
 }
 d("M-6 -8L-1 -10L6 -7L4 6L-6 7L-9 -3Z",ninja||ronin?ink:paper,.69,ink,tint)
 d("M-6 -9L0 -2L5 -8L6 -6L-3 4L-6 3L-2 0L-8 -7Z",paper,.52,ink,tint)
 if(knight)for(let j=-5;j<4;j+=2)d("M-7 "+j+"l6 2l6 -2","",.64,blue)
 d("M-7 2L5 1V4L-7 5Z",ronin?red:tint,.57,ink)
 d("M-6 3L3 2","",.35,paper)
 d("M-7 -10L6 -10L5 -6L-2 -5L-8 -7Z",tint,.62,ink,ink)
 if(ronin||ninja)d("M-6 -8Q-13 -10 -20 -6T-33 -7Q-26 -1 -17 -5L-21 -3L-6 -6Z",ronin?red:blue,.46,tint)
 c.restore()
}
export function roadHead(c:Pen,look:number,wind:number){
 const d=nib(c)
 c.save();c.translate(.4,-12.1);c.scale(.78,.78)
 d("M-6 0Q-6 -8 1 -7Q7 -7 6 1L5 4L2 7L-2 5L-5 2Z",paper,.88)
 if(look===6){
   d("M-5 -3Q-11 0 -8 8L-6 4L-5 9L-2 7Z",ink,.55)
   d("M-7 -2Q-9 8 1 8L7 5M6 -1L4 7","",.46)
   d("M-17 1Q-8 -6 -1 -11Q8 -6 17 -1Q0 -3 -17 1Z",paper,.67,ink,ink,-.85)
   const n=s.master?40:18
   for(let i=0;i<n;i++){
     const x=(i/n-.5)*32
     d("M-1 -10Q"+(x*.42)+" -5 "+x+" "+(-1-x*.073+Math.cos(i*43)*.61),"",i%4?.22:.49,i%5?ink:blue)
   }
   d("M-17 1Q-2 -2 17 -1Q-2 2 -17 1Z",ink,.44)
   d("M-11 -3Q-4 -4 11 -4M-6 -7L6 -7","",.38,paper)
   d("M-14 1l-2 3M-10 1l-1 2M12 0l2 2M-3 -10l4 -1","",.48)
 }else if(look===8){
   d("M-2 -7Q-4 -16 -17 -8Q-13 -14 -8 -15Q1 -15 1 -6Z",blue,.6,ink,blue)
   d("M-8 4L-8 -4L0 -10L7 -5L9 -1L1 -3L-5 0L-4 5Z",paper,.8,ink,blue)
   d("M-1 -9L1 -4L5 -5M-7 -2L-1 -6","",.75)
 }else if(look===7){
   d("M-7 -2L-8 -11L-2 -6L3 -6L9 -10L7 1L2 7L-5 3Z",paper,.69)
   d("M-6 -8L-5 -4L-3 -3M7 -7L5 -4M-5 1L0 5M7 0L3 4M0 -4L2 -1L3 -4","",.65,red)
 }else if(look===3){
   d("M-6 -3L-9 -11L-3 -8L0 -13L4 -8L8 -11L7 -4Z",paper,.71,ink,blue)
   d("M0 -9L2 -6L0 -4L-1 -6Z",red,.29,red)
 }else if(look!==0){
   const t=look===5?red:look===4?ink:blue
   d("M-7 -1Q-9 -7 2 -8Q7 -7 8 -3L-6 0Z",look===21?paper:t,.71,ink,t)
   if(look===4)d("M-6 0L8 1L4 7L-4 6Z",ink,.67,ink,blue)
   d("M-6 -2L5 -5M-4 -5L2 -7","",.37,look===21?ink:paper)
   c.rotate(.1*wind)
   d(look===21?"M-6 -2L-14 2L-11 -2L-15 -3L-6 -4Z":"M-5 -2Q-12 -7 -19 -3T-28 -6Q-25 1 -14 -2L-7 0Z",t,.48,t)
 }
 c.restore()
}
