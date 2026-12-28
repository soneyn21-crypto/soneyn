import {story} from "./story"
import {blue,ink,paper,red,penStroke} from "./ink"
import {person} from "./art"
import {state} from "./state"
export function panorama(c:CanvasRenderingContext2D,index:number){
 const {officer,number,kind}=story[index]
 let seed=number*1777
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const rough=state.rough
 const river=kind==="강변"||kind==="화공",city=kind==="성문",night=kind==="기습"
 c.save()
 c.scale(c.canvas.width/720,c.canvas.height/330)
 if(number%2){c.translate(720,0);c.scale(-1,1)}
 const line=(points:number[][],color=blue,w=1)=>penStroke(c,points,w,color,Math.floor(rand()*100))
 const path=(d:string,color=ink,fill=paper,w=2)=>{
  const p=new Path2D(d);c.strokeStyle=color;c.lineWidth=w
  if(fill){c.fillStyle=fill;c.fill(p)}
  c.stroke(p)
 }
 const sun=320+rand()*184
 c.save();c.translate(sun,57+rand()*42)
 const disc=new Path2D();disc.arc(0,0,35,0,7);c.strokeStyle=night?blue:red;c.lineWidth=2;c.stroke(disc)
 c.clip()
 for(let y=-36;y<=36;y+=rough?8:3)line([[-38,y],[39,y]],night?blue:red,1)
 c.restore()
 for(let layer=0;layer<2;layer++){
  c.globalAlpha=.42+layer*.2
  for(let x=-60;x<780;x+=80){
   const y=35+rand()*100+layer*40
   path("M"+(x-115)+" 216L"+(x-34)+" "+(y+47)+"L"+(x-24)+" "+(y+51)+"L"+x+" "+y+"L"+(x+87)+" 216",blue)
   for(let j=0;j<(rough?3:26);j++){
    const z=rand()*55
    line([[x+z,y+z*2],[x+z-6,y+z*2+14],[x+z-30,211]],blue,.7)
   }
  }
 }
 c.globalAlpha=1
 c.fillStyle=paper;c.fillRect(0,209,720,125)
 for(let j=0;j<(rough?10:65);j++){
  const x=rand()*710,y=208+rand()*113
  line([[x,y],[x+10+rand()*66,y-rand()*3]],river?blue:ink,.74)
 }
 if(city){
  c.save();c.translate(499,90)
  path("M-180 127V70H220V127M-49 128V30H49V128M-18 128V99Q0 72 18 99V128",ink)
  for(let j=0;j<2;j++){
    c.translate(0,29);path("M-75 0Q-24 0 0 -30Q22 -1 75 0L47 9H-47Z",blue)
    for(let k=-40;k<=40;k+=10)line([[k,9],[k,24]],red,2)
  }
  c.restore()
 }
 for(let i=0;i<(river?4:6);i++){
  c.save();c.translate(315+i*83+rand()*42,river?219+rand()*42:202+rand()*24)
  const k=.52+rand()*.55;c.scale(k,k)
  if(river)path("M-67 0H63L45 18H-44ZM-1 -9Q-24 -32 -5 -83L-41 -76L-48 -12Z",blue)
  line([[0,0],[0,-116]],ink,2)
  path("M0 -116Q30 -99 61 -110L46 -96L56 -86L0 -90Z",red,i%2?paper:red)
  if(kind==="화공")path("M-20 0Q-32 -35 -14 -49L-11 -26L-3 -68L12 -27L18 -33Q33 -16 16 0",red)
  c.restore()
 }
 for(let i=0;i<3;i++){
  c.save();c.translate(625-i*74,268-i*12);const k=1.74-i*.34;c.scale(-k,k)
  person(c,0,0,["leaf","han","saber"][i],rand()*.33,0,undefined,"","bare",kind==="기마"?"기마병":["창병","검병","도병"][i],undefined,kind==="황건");c.restore()
 }
 c.save();c.translate(174,176);const scale=officer.mount?3.72:4.6;c.scale(scale,scale)
 person(c,0,3,officer.weapon,.05+rand()*.14,.1,undefined,officer.armor,"bare","",officer);c.restore()
 c.restore()
}
