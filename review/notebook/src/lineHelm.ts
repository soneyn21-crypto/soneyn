import {ink,paper,blue,red,hatch,layInk} from "./ink"
type Pen=CanvasRenderingContext2D
// Line-drawn helmets for the plain pen style: the same bold outline and open hatching
// as the body, horse and blade. The engraved sheets belong to the master style only.
export function lineHelm(c:Pen,tier:number,worn=false){
 const line=(d:string,w=.7,col=ink)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
 const flat=(d:string,col:string,w=.8)=>{const p=new Path2D(d);c.fillStyle=col;layInk(c,p);c.strokeStyle=ink;c.lineWidth=w;c.stroke(p)}
 const metal=(d:string,col=ink,gap=1.35,angle=-.84)=>{const p=new Path2D(d);c.fillStyle=paper;c.fill(p);hatch(c,p,gap,angle,col,32);c.strokeStyle=ink;c.lineWidth=.95;c.stroke(p)}
 // Hair, tails and feathers sit behind the head.
 const tail=(col:string,d="M-1 -13Q-7 -23 -17 -17Q-23 -14 -28 -17Q-24 -10 -16 -12Q-21 -8 -24 -8Q-14 -5 -6 -11Z")=>{
  flat(d,col);line("M-3 -14Q-11 -20 -22 -14M-5 -12Q-12 -15 -19 -10",.5,paper)}
 const dome=(col=ink,gap=1.35)=>{
  metal("M-10 2Q-12 -14 0 -14Q12 -14 11 0L8 3L7 -5Q1 -8 -5 -5L-6 7L-9 6Z",col,gap)
  line("M0 -14V-7M-9 -4Q-3 -9 10 -6",.65)
 }
 const brim=(col:string)=>flat("M-10 -3Q0 -10 11 -4L10.5 -1.5Q0 -7 -9.5 -.3Z",col,.7)
 const gem=(y=-6)=>flat("M1 "+(y-3)+"L3.6 "+y+"L1 "+(y+3)+"L-1.6 "+y+"Z",red,.6)
 c.save();c.lineJoin=c.lineCap="round"
 if(tier===2)tail(red)
 if(tier===3)tail(red,"M0 -14Q-6 -29 -20 -23Q-27 -20 -31 -23Q-29 -14 -19 -16Q-27 -12 -31 -13Q-26 -5 -15 -9L-5 -11Z")
 if(tier===4){
  line("M-3 -11Q-8 -34 -25 -27Q-35 -22 -33 -9M5 -11Q12 -35 -6 -34Q-17 -33 -21 -24",2.7)
  line("M-3 -11Q-8 -34 -25 -27Q-35 -22 -33 -9M5 -11Q12 -35 -6 -34Q-17 -33 -21 -24",1.5,red)
 }
 if(tier===5)flat("M-8 -5Q-17 -5 -20 3L-26 5L-20 7L-23 12Q-12 9 -6 2Z",blue)
 if(tier===7)tail(paper)
 if(tier===8)metal("M-9 -12L-15 -13L-14 -8L-20 -5L-15 -2L-20 4L-14 5L-15 12L-9 9L-6 13L-3 7L9 6L12 1L15 -4L12 -8L13 -14L7 -13L4 -18L0 -14L-5 -18Z",ink,2.3)
 if(tier===9)tail(blue)
 if(tier===10)flat("M-8 -4Q-16 1 -17 13L-13 11L-11 14Q-9 5 -5 1Z",blue)
 if(tier===12)flat("M-9 -5Q-18 -5 -23 2L-18 2L-21 7Q-12 4 -7 0Z",red)
 if(worn){
  c.beginPath();c.ellipse(1,0,7.6,8,0,0,7);c.fillStyle=paper;c.fill();c.strokeStyle=ink;c.lineWidth=1.15;c.stroke()
  hatch(c,new Path2D("M-7 -5L-2 -5L-4 7Q-7 4 -7 -5Z"),1.4,-.84,ink,16)
 }
 if(tier===1){dome();brim(blue);metal("M-1.5 -14Q-2 -18 .5 -18Q3 -18 2 -14Z")}
 else if(tier===2){dome(blue);brim(red);line("M-7 -9q2 2 4 -1q2 2 4 -.4q2 2 4 0M-8 -5q2 1.6 3 -1",.6);gem(-10)}
 else if(tier===3){
  metal("M-6 -9Q-15 -8 -19 -17Q-13 -14 -9 -15Q-5 -15 -2 -13Z",blue);metal("M8 -10Q16 -9 20 -18Q14 -15 10 -16Q6 -16 4 -13Z",blue)
  dome(blue,1.1);brim(red);gem(-9)
 }else if(tier===4){
  metal("M-10 -1L-11 -9L-6 -8L-3 -16L1 -11L5 -16L7 -8L12 -9L11 0L8 -3Q0 -8 -7 -2Z",ink);brim(red);gem(-9)
  metal("M-9 -1L-6 -3L-6 6L-9 4Z");metal("M8 -2L11 -1L10 4L7 4Z")
 }else if(tier===5){
  flat("M-10 1Q-13 -9 -7 -12Q-8 -18 0 -18Q8 -18 8 -12Q13 -9 11 -1Q0 -8 -10 1Z",blue,.95)
  line("M-8 -7Q0 -12 10 -7M-6 -12Q1 -15 7 -12",.75,paper);c.beginPath();c.arc(1,-8,2.7,0,7);c.fillStyle=paper;c.fill();c.strokeStyle=ink;c.lineWidth=.7;c.stroke()
 }else if(tier===6){
  flat("M-9 -9L-11 -17L-4 -14ZM10 -10L11 -17L4 -14Z",ink)
  metal("M-10 3Q-14 -15 0 -15Q14 -15 11 2L8 4L7 -5L3 -3L0 -6L-3 -3L-6 -5L-6 7Z",ink,1.9)
  line("M-8 -8L-4 -7M-9 -4L-6 -3M10 -8L6 -7M10 -4L8 -3M-1 -15L0 -11M3 -15L2 -11",1.5)
  flat("M-5 -11L-1 -9L-5 -8ZM7 -11L3 -9L7 -8Z",red,.5)
 }else if(tier===7){
  metal("M-8 -5L-19 -11L-13 -4L-18 -3L-9 1Z",blue,1.8);dome(blue,2.1);brim(paper);gem(-9)
 }else if(tier===8){
  metal("M-9 1Q-12 -14 0 -14Q12 -14 11 0L8 -4Q0 -8 -6 -4Z",ink,2.4);line("M-5 -10L-2 -9M7 -10L4 -9M0 -8L1 -6L2 -8",1.1);gem(-12)
 }else if(tier===9){dome(blue,1.2);brim(blue);line("M-7 -5L11 2",1.3);flat("M1 -1Q5 -3 7 1Q5 5 1 2Z",ink)}
 else if(tier===10){
  flat("M-10 -1L-12 -16Q0 -21 13 -16L11 -2Q0 -8 -10 -1Z",blue,.95)
  line("M-8 -5L-9 -15M-4 -7L-5 -17M1 -8V-18M5 -7L6 -17M9 -5L10 -15",.8,paper);flat("M-10 -1Q0 -8 11 -2L11 -5Q0 -11 -10 -4Z",paper,.7)
 }else if(tier===11){
  metal("M-8 -4L-7 -14H9L10 -4Q1 -8 -8 -4Z",ink,1.1);flat("M-14 -15L15 -18L16 -15L-13 -12Z",ink)
  for(const x of [-12,-9,12,15]){line("M"+x+" -13V-1",.45);c.fillStyle=red;for(let j=0;j<4;j++){c.beginPath();c.arc(x,-10+j*3,.85,0,7);c.fill()}}
  brim(red)
 }else if(tier===12){
  flat("M-9 -2L-7 -13H8L11 -3Q0 -8 -9 -2Z",red,.95);line("M-6 -9H9",.7,paper)
  line("M0 -13Q-1 -18 2 -20L5 -21L3 -19Q6 -15 2 -13M1 -16L-6 -18L-1 -14",.95);gem(-8)
 }
 c.restore()
}

// Heads of the famous generals in the plain pen style: helmet, face paint and beard.
// [hair, ribbon, topknot shape, long hair] follow the engraved portraits.
const HAIR:Record<number,[string,string|undefined,number,boolean]|undefined>={
 13:[paper,red,1,true],15:[ink,red,2,true],17:[ink,red,1,false],22:[ink,undefined,1,false],23:[ink,red,1,false],25:[ink,red,2,true],28:[ink,red,0,true]
}
export function lineHead(c:Pen,look:number){
 const beard=(d:string,col=ink)=>{const p=new Path2D(d);c.fillStyle=col;layInk(c,p);c.strokeStyle=ink;c.lineWidth=.8;c.stroke(p)}
 const hair=HAIR[look]
 if(hair){
  c.save();c.lineJoin=c.lineCap="round"
  const [tone,ribbon,knot,long]=hair
  if(long)beard("M-6 -9Q-15 -7 -17 4Q-20 9 -25 9Q-17 15 -11 9Q-9 14 -12 17Q-4 13 -4 3Z",tone)
  if(ribbon){beard("M-6 -6Q-15 -12 -21 -7L-28 -9Q-24 -2 -16 -3L-21 2Q-11 2 -6 -2Z",ribbon)}
  if(knot)beard(knot===2?"M-2 -12Q-5 -20 2 -21Q8 -20 5 -12Z":"M-1 -12Q-8 -17 -4 -21Q1 -24 5 -20Q8 -16 4 -12Z",tone)
  c.beginPath();c.ellipse(1,0,7.6,8,0,0,7);c.fillStyle=paper;c.fill();c.strokeStyle=ink;c.lineWidth=1.15;c.stroke()
  beard("M-8 4Q-12 -13 1 -13Q12 -13 10 -3Q6 -8 0 -7Q-5 -5 -5 5Z",tone)
  if(ribbon)beard("M-8.5 -5Q0 -10 9.6 -5L9.6 -2.4Q0 -7 -8.5 -2Z",ribbon)
  if(knot===2)beard("M-4 -12L-3 -16L1 -14L5 -16L6 -12Z",ribbon??blue)
  if(look===28){beard("M-9 -9m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z",red);beard("M-5 -14m-2.4 0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z",paper)}
  c.restore()
 }else lineHelm(c,look===26?6:look===27?2:look===24?11:look===12?9:[9,1,8,12,10,6,5,4][look-12],true)
 if(look===24)beard("M0 5Q2 7 5 5L3 12Z")
 if(look===22)beard("M-5 3Q-7 10 -3 11Q2 16 7 10Q10 8 8 3Q2 8 -5 3Z")
 if(look===18){ // red face and the long beard
  c.save();c.globalAlpha*=.9;beard("M-5.6 -3Q0 -6 8 -3Q9 5 1 7.4Q-6 6 -5.6 -3Z",red);c.restore()
  beard("M-3 4Q2 7 7 3Q9 12 3 26L2 19L-1 24Q-5 12 -3 4Z")
 }else if(look===17)beard("M-7 1Q-12 8 -7 9Q-9 15 -3 13Q0 18 4 13Q10 14 9 8Q13 6 8.4 1Q2 7 -7 1Z")
 else if(look===13)beard("M-3 4Q2 6 6 3Q7 11 2 17Q-3 12 -3 4Z",paper)
 else if(look===16)beard("M1 5Q3 6 4 5L3 13Z")
}
export function lineMask(c:Pen,look:number){
 c.save();c.lineJoin=c.lineCap="round"
 const f=(d:string,col:string,w=.95)=>{const p=new Path2D(d);if(col===paper){c.fillStyle=col;c.fill(p)}else{c.fillStyle=col;layInk(c,p)}c.strokeStyle=ink;c.lineWidth=w;c.stroke(p)}
 if(look===9){
  f("M-5 -3Q2 -6 8 -2L20 6Q12 6 6 5Q0 8 -5 4Z",paper);hatch(c,new Path2D("M6 1L20 6Q12 6 6 5Z"),1.2,.4,ink,24)
  c.beginPath();c.arc(3,-.5,2.3,0,7);c.fillStyle=red;c.fill();c.strokeStyle=ink;c.lineWidth=.9;c.stroke()
  f("M-18 -5Q0 -11 19 -6Q10 -2 0 -2.6Q-10 -2 -18 -5Z",ink);f("M-7 -6L-6 -16Q1 -19 8 -15L9 -6Q1 -9 -7 -6Z",ink)
  c.strokeStyle=blue;c.lineWidth=1.6;c.stroke(new Path2D("M-7 -8Q1 -11 9 -8"));f("M-6 -10Q-16 -13 -20 -20Q-12 -19 -5 -14Z",blue,.8)
 }else{
  f("M-5 -9Q-13 -12 -11 -22Q-7 -15 -1 -12ZM6 -9Q14 -12 13 -22Q8 -15 3 -12Z",paper)
  f("M-8 -7Q1 -14 10 -7Q12 4 5 10Q1 12 -4 9Q-10 3 -8 -7Z",red,1.1)
  c.strokeStyle=paper;c.lineWidth=1.5;c.stroke(new Path2D("M-5 -3L0 0M8 -4L4 0M-3 5Q1 3 6 4"))
  f("M-2 4.5L-1 8L0 4.4ZM4 4.2L5 7.6L6 4Z",paper,.5)
 }
 c.restore()
}
