import {ink,paper,blue,red} from "./ink"

type Pen=CanvasRenderingContext2D
const palettes:Record<string,readonly string[]>={
 gold:["#8b4d08","#d5920d","#523106"],
 neon:["#007f89","#db167c","#184459"],
 brush:["#292b37","#4c4450","#16161b"]
}
export function penColor(id:string,base:string):string{
 const tones=palettes[id]
 return tones?tones[base===red?1:base===ink?2:0]:base
}

// Material pass on an existing stroke. The caller owns save/restore and the
// combat geometry. No filters, readback, per-frame textures or particles.
export function penMaterial(c:Pen,id:string,r:number){
 if(id==="gold"){
   const gold=c.createLinearGradient(-r,0,r,0)
   gold.addColorStop(0,"#794003");gold.addColorStop(.37,"#b7790c")
   gold.addColorStop(.58,"#ffe589");gold.addColorStop(.7,"#a96b0c");gold.addColorStop(1,"#804604")
   c.strokeStyle=gold
 }else if(id==="neon"){
   c.lineCap="square";c.lineWidth*=2.2;c.globalAlpha*=.79
 }else if(id==="brush"){
   c.lineWidth*=1.6;c.setLineDash([12,.55,5,.8,1,.45]);c.lineCap="butt"
 }
}
const cache=new Map<string,Path2D>()
const shape=(d:string)=>{
 let p=cache.get(d)
 if(!p){p=new Path2D(d);cache.set(d,p)}
 return p
}
const crescent="M-17 -42C24 -30 26 21 -20 43C7 17 8 -17 -17 -42Z"
const moonTip="M-17 -42C24 -30 26 21 -20 43"
const blot="M-18 -8Q-19 -18 -9 -16L-12 -24L-5 -18Q2 -23 8 -16L15 -20L14 -14Q20 -13 18 -6L29 -9L20 -4Q25 7 16 8L25 21L13 13Q8 24 -2 17L-9 26L-8 19Q-23 20 -19 8L-30 10L-20 3Q-23 -3 -18 -8ZM-28 -19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M30 -11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
const seal="M-18 -19L17 -18L19 17L-19 19ZM-15 -15L-15 15L15 14L14 -15Z"
const chop="M-12 11Q-10 7 -10 3V-11H-5V11H-7M-10 -4H-5M-10 2H-5M-1 -11L1 -8M10 -11L8 -8M-2 -6H11M-2 -2H11M5 -12Q4 -4 -2 3M7 -6Q9 0 13 2M0 3H10L9 11H6M5 0Q5 9 -2 12"
const torn="M-55 6L-42 -1L-34 2L-23 -5L-16 -2L-7 -4L2 -2L10 -8L17 -4L29 -10L34 -7L56 -12L35 -4L26 -1L21 -3L12 1L5 -1L-3 5L-11 3L-20 8L-26 5L-37 8Z"

// Normalized preview and battle renderer share the same four beats. The
// first half of the crescent follows the blade. Only a real hit shows the rest.
export function drawImpact(c:Pen,id:string,x:number,y:number,t:number):void{
 if(t<0||t>=1||id==="default")return
 const u=Math.min(1,t*3),fade=Math.min(1,(1-t)*3)
 c.save();c.translate(x,y);c.globalAlpha*=fade;c.lineJoin="round";c.lineCap="round"
 if(id==="hero"){
   const charge=Math.min(1,t*5),flight=Math.min(1,Math.max(0,(t-.2)/.3))
   const contact=Math.max(0,(t-.5)*2)
   const size=(.22+charge*.42+flight*.36)*(1+.42*contact)
   c.scale(size,size);c.rotate(-.9*(1-charge)+.32*contact)
   if(t<.74){
     c.fillStyle="#154c50";c.fill(shape(crescent))
     c.lineWidth=1.4;c.strokeStyle=ink;c.stroke(shape(crescent))
     c.strokeStyle=paper;c.lineWidth=.97;c.stroke(shape("M-11 -36C16 -20 19 13 -9 33"))
   }
   c.lineWidth=2.2-contact;c.strokeStyle=blue;c.translate(3+14*contact,0);c.stroke(shape(moonTip))
   c.translate(-10-21*contact,0);c.lineWidth=1.4;c.strokeStyle=red;c.stroke(shape("M-12 -31Q18 0 -14 34"))
   if(t>=.5&&t<.74){
     c.strokeStyle=ink;c.lineWidth=2.2;c.stroke(shape("M-38 26L38 -28M-20 9L-36 13M20 -18L30 -32"))
   }
 }else if(id==="tear"){
   c.rotate(-.42)
   c.scale(.24+.76*u,.24+u)
   c.fillStyle=ink;c.fill(shape(torn))
   c.translate(0,-3*u);c.strokeStyle=ink;c.fillStyle=paper;c.lineWidth=.95;c.fill(shape(torn));c.stroke(shape(torn))
   c.strokeStyle=blue;c.stroke(shape("M-38 2L-26 0M-12 -4H-5M27 -6L42 -10"))
 }else if(id==="seal"){
   const size=1+.86*(1-u)**3-.12*Math.sin(Math.PI*u)
   c.rotate(-.17);c.scale(size,size)
   c.fillStyle=paper;c.fillRect(-18,-18,36,36)
   c.fillStyle=red;c.fill(shape(seal),"evenodd");c.strokeStyle=red;c.lineWidth=2.05;c.stroke(shape(chop))
   c.lineWidth=.79;c.stroke(shape("M-22 4L-21 -22L3 -21M7 21L22 20L21 -7"))
 }else if(id==="bloom"){
   c.rotate(-.42);const size=.12+1.19*(1-(1-t)**4);c.scale(size,size)
   c.globalAlpha*=.43;c.fillStyle=blue;c.fill(shape(blot))
   c.rotate(.51);c.scale(.88,.93);c.fillStyle=ink;c.fill(shape(blot))
   c.rotate(.64);c.scale(.79,.85);c.fill(shape(blot))
   c.lineWidth=1.15;c.strokeStyle=paper;c.stroke(shape("M-12 4Q-2 -2 3 -1L20 -7M-23 10L-9 5"))
 }
 c.restore()
}
