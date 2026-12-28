import {witness} from "./goods"
import {binding,pendant} from "./equipmentInk"
import {layInk} from "./ink"
import {hatch,drawBow,ink,blue,red,paper} from "./ink"
import {grips,ARMORS,SHIELDS,WEAPONS} from "./registry"
import {knows,doodleBlade,drawnGear,drawnPart} from "./gearInk"
import {lineHelm} from "./lineHelm"
import {newCrown} from "./legendTrail"
type Pen=CanvasRenderingContext2D
export function scratch(c:Pen){
 return (d:string,col=ink,w=1.3,fill="")=>{
   const p=new Path2D(d)
   c.lineCap=c.lineJoin="round"
   if(fill){c.fillStyle=fill;layInk(c,p)}
   c.strokeStyle=col;c.lineWidth=w;c.stroke(p)
   c.save();c.globalAlpha*=.6;c.rotate(-.031);c.translate(.43,-.53);c.lineWidth=w*.42;c.stroke(p);c.restore()
 }
}
const tip:Record<string,string>={
 leaf:"M-10 -2L-6 -5L4 0L-6 4L-5 1H-10Z",silver:"M-16 -6L-8 -3L6 0L-9 3L-16 6L-12 0Z",
 trident:"M-14 0L-8 -6H3L-6 -4L-9 -1L6 0L-9 1L-6 5H3L-8 7Z",
 cross:"M-10 -10L-7 -2L6 0L-7 2L-10 9L-11 1Z",ge:"M-8 0L-3 11L-15 3L-9 3L3 -3Z",
 serpent:"M-15 0Q-8 -6 -5 -3L6 -6L-3 1L-7 0Z",
 moon:"M-22 0L-16 -7L-12 -4L-4 -9L8 -14Q3 -2 -12 3Z",
 skyji:"M-15 -10Q0 -7 -8 0Q0 7 -15 10L-11 2L6 0L-11 -2Z",
 halberd:"M-18 -2L6 0L-10 2L-7 10L-21 7L-14 5Z",glaive:"M-20 2L-16 -6L-12 -3L-8 -9L-6 -6L6 -11Q-7 6 -20 2Z",
 crescent:"M-19 -9Q-5 -8 0 -1L5 0L0 1Q-5 9 -19 8L-10 0Z",
 hammer:"M-12 -10L-2 -11L-3 11L-14 10Z",breaker:"M-14 -5L-6 -9L-2 -1L-5 4L0 11Q-9 16 -20 7L-12 3Z",
 maul:"M-8 -8L-5 -13L-3 -7L2 -8L0 -3L5 1L0 3L2 9L-6 7L-9 12L-12 6L-17 5L-14 -2L-16 -8Z",
 gourd:"M-18 0C-21 -14 3 -12 1 1C0 14 -21 9 -18 0Z",
 club:"M-26 -3L0 -5L3 3L-24 4Z",ironji:"M-14 -9Q1 -6 -7 0L6 1L-14 2L-9 -3Z"
}
export function cartoonWeapon(c:Pen,id:string,single=false){
 const d=scratch(c)
 if(id==="han"){d("M-7 0L4 0M3 -4L3 4",ink,2.1);d("M4 -1.6L32 -1.4L39 0L32 1.6L4 1.8Z",ink,.92,paper);d("M5 0H34",blue,.63);return}
 if(id==="fist"){d("M-6 4L-6 -4L5 -7L10 -5L9 6L3 7Z",ink,1.6,paper);d("M1 -4L3 6M4 -4L6 6",red,1.75);return}
 const reach=WEAPONS.find(x=>x.id===id)?.reach??42
 for(let k=0;k<(!single&&grips[id]==="쌍수"?2:1);k++){
   c.save();if(k){c.translate(-6,10);c.rotate(.12)}
   if(knows(id)){doodleBlade(c,id,reach,!!k);c.restore();continue}
   d("M-10 1L8 0",ink,4);d("M-7 -2L-5 2M-3 -2L0 2",red)
   if(tip[id]){
     d("M2 -1L"+reach+" 0",ink,3);d("M2 -1L"+reach+" 0",blue,.95)
     c.translate(reach,0);d(tip[id],ink,1.25,paper)
     d("M-12 0L-19 6L-16 2L-23 3",red,1.6)
   }else if(id==="fan"){
     d("M1 0Q10 -23 27 -14L26 -9L33 -6L31 1L35 6L22 16Z",ink,1.25,paper)
     d("M1 0L23 -11M3 0L29 -4M2 0L30 5M1 0L20 11",blue)
   }else{
     c.scale(reach/44,1)
     const curve=["saber","willow","tiger","rings","twins"].includes(id)
     d(curve?"M4 -2Q31 -2 46 -12Q43 3 4 4Z":id==="cleaver"?"M5 -5L44 -8L42 6L4 5Z":"M5 -3L36 -4L46 0L36 3L5 2Z",ink,1.4,paper)
     d("M5 -7L4 7",ink,2.6)
     d(curve?"M7 2Q27 0 41 -7":"M9 0L38 -1",blue)
     for(let i=0;i<3+id.length;i++)d("M"+(9+i*3)+" -2l-2 3",ink,.55)
     if(id==="rings")d("M10 -2q-3 -8 3 0m4 0q-3 -8 3 0m4 -1q-3 -8 3 0",red)
   }
   c.restore()
 }
}
export function cartoonArmor(c:Pen,id:string,size:number){
 const shield=SHIELDS.findIndex(s=>s.id===id),armor=ARMORS.findIndex(a=>a.id===id)
 if(armor<1&&shield<1)return false
 if(drawnGear(c,id,size*1.18,shield>0))return true
 const n=shield>0?shield:armor,d=scratch(c),col=[red,ink,blue][n%3]
 c.save();c.scale(size/35,size/35)
 if(shield>0){
   d(["M-13 -14H14L12 14L-13 16Z","M-14 0C-15 -19 18 -22 14 3C13 20 -15 17 -14 0Z","M-13 -12L0 -16L14 -11L10 8L-1 16L-12 7Z"][n%3],ink,1.4,paper)
   d(n%2?"M-10 -3L10 -5M-8 3L9 2M-2 -11L0 10":"M0 -10L4 -3L9 -1L4 2L0 9L-4 2L-9 -2L-3 -4Z",col,2)
 }else{
   d("M-15 -9L-7 -13L1 -7L7 -13L15 -9L18 -2L11 0L9 12L-9 13L-11 0L-16 -1Z",ink,1.3,paper)
   d(n%2?"M-9 -9L8 8M-10 7L8 -9":"M-8 -3L1 1L8 -4M-8 3L0 7L8 2",col,2.5)
   if(n>4)d(n%4<2?"M-14 -8L-16 -16L-7 -10M7 -12L17 -16L14 -7":"M-16 -6L-10 -8L-12 -1M13 -7L8 -8L10 0",col,1.8)
   d("M-10 9H10M-3 7H2V11H-3Z",ink,1.4)
 }
 for(let j=0;j<n%5+1;j++)d("M"+(j*3-7)+" 4l-1 3",col,.8)
 c.restore();return true
}
// Plain pen style: one clean outline with open hatching, matching the body at figure size.
export function lineShield(c:Pen,id:string,size:number){
 const n=SHIELDS.findIndex(s=>s.id===id);if(n<1||drawnGear(c,id,size*1.12,true))return
 const col=[red,blue,ink][n%3],round=[1,4,7,8,10].includes(n),tower=[2,6,9,12].includes(n)
 const d=(v:string,color=ink,w=1.7,fill="")=>{const p=new Path2D(v);if(fill){c.fillStyle=fill;c.fill(p)};c.strokeStyle=color;c.lineWidth=w;c.stroke(p);return p}
 c.save();c.scale(size/40,size/40);c.lineJoin=c.lineCap="round"
 const rim=round?"M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0Z":tower?"M-13 -20L0 -23L13 -20V18L0 22L-13 18Z":"M-16 -16L0 -21L16 -16Q18 8 0 22Q-18 8 -16 -16Z"
 hatch(c,d(rim,ink,2.4,paper),3.4,-.84,col,40);d(rim,ink,2.4)
 if(round){d("M-11 0A11 11 0 1 0 11 0A11 11 0 1 0 -11 0Z",col,1.8);d("M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0Z",ink,1.8,paper)}
 else{d(tower?"M0 -18V17M-9 -6H9M-9 8H9":"M0 -15V15M-11 -4H11",col,2.4);d("M0 -6L5 0L0 6L-5 0Z",ink,1.6,n%2?paper:col)}
 if(["thorn","spike","round","wheel"].includes(id))for(let i=0;i<8;i++){c.rotate(Math.PI/4);d("M-2 "+(round?-17:-15)+"L0 "+(round?-23:-21)+"L2 "+(round?-17:-15),ink,1.5,paper)}
 c.restore()
}
// Breastplates in the same bold line. Shape, trim and emblem keep every suit distinct.
export function lineSuit(c:Pen,id:string,size:number){
 const n=ARMORS.findIndex(a=>a.id===id);if(n<1||drawnGear(c,id,size*1.14,false))return
 const tone:Record<string,string>={paper:ink,plate:ink,rune:red,shadow:ink,guard:blue,holy:blue,merc:ink,cloak:blue,lord:red,yun:blue,guan:blue,fei:ink,lu:red,ma:ink,huang:red,cao:ink,sun:red,scales:blue,falcon:ink,tidecoat:blue,flamecoat:red}
 const col=tone[id]??[red,ink,blue][n%3],heavy=ARMORS[n].tier>2
 const d=(v:string,color=ink,w=1.5,fill="")=>{const p=new Path2D(v);if(fill){c.fillStyle=fill;c.fill(p)};c.strokeStyle=color;c.lineWidth=w;c.stroke(p);return p}
 c.save();c.scale(size/38,size/38);c.lineJoin=c.lineCap="round"
 const chest="M-13 -14L-6 -17Q0 -11 7 -17L14 -14L13 3L10 16Q0 20 -10 16L-13 3Z"
 hatch(c,d(chest,ink,2.2,paper),n%2?2.7:3.3,n%3?-.84:.8,col,36);d(chest,ink,2.2)
 // Emblem family follows the suit's place in the armoury.
 if(id==="paper")d("M-11 -13L10 11M11 -13L-10 11",red,3)
 else if(n%4===0)for(const y of [-6,0,6])d("M-12 "+y+"Q0 "+(y+5)+" 13 "+y,col,1.9)
 else if(n%4===1)d("M0 -12L7 -3L0 6L-7 -3Z",ink,1.8,col)
 else if(n%4===2)d("M-8 -9L0 -2L9 -9M-8 -2L0 5L9 -2",col,2.4)
 else {d("M-6 -4A6 6 0 1 0 6 -4A6 6 0 1 0 -6 -4Z",ink,1.8,paper);d("M0 -8V0M-4 -4H4",col,2)}
 for(const k of [-1,1]){
  c.save();c.scale(k,1)
  hatch(c,d(heavy?"M9 -17L20 -20L23 -8L15 -4Z":"M9 -16Q19 -17 20 -7L13 -5Z",ink,1.9,paper),2.6,-.5,col,30)
  if(heavy)d("M17 -19L22 -26L22 -17",ink,1.6,paper)
  c.restore()
 }
 d("M-11 9Q0 13 12 9V13Q0 17 -11 13Z",ink,1.5,ink);d("M-2 9H4V15H-2Z",ink,1.2,red)
 c.restore()
}
// Gauntlets, boots and charms for the shop. Higher tiers gain plates, spikes and a set stone.
export function linePart(c:Pen,i:number,tier:number){
 if(tier<4){c.save();c.scale(1.18,1.18);drawnPart(c,i,tier);c.restore();return}
 const col=[ink,red,blue][tier%3],rank=Math.min(4,Math.floor(tier/4)),v=tier%4
 const d=(q:string,color=ink,w=1.5,fill="")=>{const p=new Path2D(q);if(fill){c.fillStyle=fill;c.fill(p)};c.strokeStyle=color;c.lineWidth=w;c.stroke(p);return p}
 const body=(q:string,tone=col)=>{hatch(c,d(q,ink,2.1,paper),3.1,-.8,tone,36);d(q,ink,2.1)}
 const stone=(x:number,y:number,r:number)=>d("M"+x+" "+(y-r)+"L"+(x+r)+" "+y+"L"+x+" "+(y+r)+"L"+(x-r)+" "+y+"Z",ink,1.3,col===red?blue:red)
 c.save();c.lineJoin=c.lineCap="round"
 if(i===1){
  for(let k=0;k<rank;k++)d("M"+(-10-k)+" "+(14-k*6)+"L"+(-18-rank)+" "+(9-k*6)+"L"+(-9)+" "+(9-k*6)+"Z",ink,1.4,paper)
  body("M-10 20L-12 3L10 3L9 20Q0 24 -10 20Z")
  d("M-10 3L-12 -7L-9 -15L-4 -17L1 -18L6 -17L10 -14L11 -4L10 3Z",ink,2.1,paper)
  d("M10 1L18 -5Q20 -10 15 -10L10 -5",ink,1.9,paper)
  d("M-6 -16L-5 -6M0 -17V-6M6 -16L5 -6",ink,1.5)
  if(v%2)d("M-12 -5H11",col,3);else for(const x of [-8,-2.5,3,8])d("M"+x+" -9L"+(x+2.6)+" -5.5L"+x+" -2L"+(x-2.6)+" -5.5Z",ink,1.1,col)
  d("M-12 4Q0 8 10 4",ink,2.6);d(v>1?"M-10 12Q0 16 10 12M-10 16Q0 20 9 16":"M-6 9L0 18L6 9",col,2)
  if(rank>1)stone(0,13,3+rank*.4)
 }else if(i===2){
  if(rank)for(let k=0;k<rank;k++)d("M-9 "+(-9+k*6)+"L"+(-17-rank)+" "+(-15+k*5)+"L-9 "+(-3+k*6)+"Z",ink,1.4,k%2?paper:col)
  body("M-10 -20H7L6 4Q17 5 21 12V17H-11Z")
  d("M-11 17H22V21H-11Z",ink,1.6,ink)
  d("M-11 -20Q-2 -15 8 -20V-14Q-2 -10 -10 -14Z",ink,1.6,v%2?col:paper)
  if(v<2)for(const y of [-7,-1,5])d("M-9 "+y+"Q-1 "+(y+4)+" 6 "+y,ink,1.7);else d("M-8 -8L5 1M5 -8L-8 1M-8 6H6",ink,1.7)
  d(v%2?"M8 6Q9 12 7 16M14 8Q14 13 12 16":"M6 10H20",col,2.1)
  if(rank>1)stone(-2,-3,3+rank*.4)
  if(rank>2)d("M20 13L28 9L22 17",ink,1.5,paper)
 }else{
  d("M-14 -20Q-10 -4 0 -5Q10 -4 14 -20",ink,1.8)
  for(const x of [-13,-9,9,13])d("M"+x+" "+(Math.abs(x)>10?-15:-9)+"h.1",col,4)
  const face=["M0 -7L12 4L0 18L-12 4Z","M-11 5A11 11 0 1 0 11 5A11 11 0 1 0 -11 5Z","M-10 -5H10V11L0 18L-10 11Z","M0 -8L5 1L14 2L7 9L9 18L0 13L-9 18L-7 9L-14 2L-5 1Z"][v]
  if(rank>1)for(const k of [-1,1])d("M"+k*9+" 2L"+k*(18+rank)+" -6L"+k*(16+rank)+" 5L"+k*(21+rank)+" 9L"+k*9+" 11Z",ink,1.5,paper)
  body(face)
  d("M-5 5A5 5 0 1 0 5 5A5 5 0 1 0 -5 5Z",ink,1.5,paper);stone(0,5,3.4)
  d("M0 18V22M-3 28L0 21L3 28",col,2)
 }
 c.restore()
}
export function cartoonHat(c:Pen,n:number){
 const d=scratch(c),col=n%2?blue:red
 d(n===5?"M-11 -6Q-7 -21 5 -13L11 -5L0 -7Z":n===10?"M-10 -6L-8 -19L8 -20L10 -5Z":"M-11 -4Q-4 -20 10 -5L13 -4L-12 -3Z",ink,1.3,paper)
 if(n===4)d("M-5 -9Q-21 -34 -19 0M4 -10Q21 -31 20 -2",red,1.65)
 else if(n===9)d("M-10 -4L10 -1M1 -3Q5 5 8 -2Z",ink,2,ink)
 else if(n===11)d("M-14 -12H14M-12 -11V-4M-8 -12V-5M10 -12V-6",ink,1.8)
 else if(n>1)d(["M-8 -7L-14 -17L-3 -11L8 -15L9 -7","M0 -10Q0 -22 -14 -14L-5 -16L-11 -11","M-5 -9L0 -15L6 -8M0 -9V-5","M-2 -10Q-9 -20 5 -16L1 -10"][n%4],col,1.7)
 d("M-10 -5L10 -6",col)
}
export function cartoonMount(c:Pen,phase:number,i:number){
 const d=scratch(c),col=i%2?red:blue
 c.save();c.translate(0,9)
 if(i>=14){
   if(i===16){
     d("M-5 0L-31 12M-3 4L-29 16M-21 0Q-5 -8 9 -2Q13 -24 23 -17L35 -14L23 -12Q18 -12 17 2Q6 15 -21 0Z",ink,1.7,paper)
     d("M3 0L-32 "+(-18+phase*6)+"L-24 -6L-30 -6L-9 7Z",blue,2,paper)
     d("M19 -18L23 -18",red,3)
   }else{
     for(const j of [-1,1])for(const k of [-1,1]){
       c.save();c.translate(j*12,4);c.rotate(k*(.38+phase*.55))
       d(i===14?"M-3 0V12H4V0":"M-2 0L-3 6L0 12H4",ink,2,paper);c.restore()
     }
     if(i===14){
       d("M-23 7Q-28 -13 1 -7Q28 -19 29 -2Q28 9 36 4Q32 20 23 6Q9 11 -23 7Z",ink,2,paper)
       d("M18 -9Q2 -19 10 4Q22 8 18 -9M21 2Q26 9 31 0",blue,2)
     }else{
       d("M-15 1Q-33 10 -33 -8T-25 -11",ink,2)
       d("M-20 5Q-24 -8 12 -5L14 -13L19 -9L26 -13L31 0Q24 8 17 5Q0 12 -20 5Z",ink,2,paper)
       d("M-16 -3L-12 3M-8 -4L-6 3M21 -8L22 -3M14 -6L10 7L16 11",red,2.5)
     }
   }
   d("M-9 -6L-6 2L3 3L5 -6",red,2);c.restore();return
 }
 for(const j of [-1,1])for(const k of [-1,1]){
   c.save();c.translate(j*11,3);c.rotate(k*(.38+phase*.55))
   d("M0 0L-2 7L1 12H4",ink,2);c.restore()
 }
 d("M-11 -3Q-28 -15 -31 3L-24 -1L-28 6L-16 2",col,2)
 d("M-16 -4Q-4 -10 10 -4Q11 -20 22 -15L26 -19L25 -12Q39 2 24 0L17 -2Q18 11 -8 7Q-22 7 -16 -4Z",ink,1.55,paper)
 if(i===14)d("M25 -2Q29 15 35 6M17 -10Q3 -22 12 -1Z",ink,2)
 else if(i===15)d("M-9 -6L-7 1M0 -6L2 1M7 -6L8 -1",red,2)
 else if(i===16)d("M16 -10L38 -14L25 -6M0 0L-23 -16L-18 -5L-23 -5L-6 4",blue)
 else d("M9 -2L4 -10L12 -9L8 -13L20 -15M25 -10L22 -4L28 -2",col,2)
 d("M-10 -5L-8 5L4 4L6 -5",col,2)
 for(let j=0;j<i%5;j++)d("M"+(j*3-8)+" -4l-2 6",ink,.8)
 c.restore()
}

const hats="여포 관우 장비 조운 마초 하후돈 제갈량 조조 주유 황충 전위 허저 유비 손책 장료 손상향".split(" ")
type Captain={name:string,hat:string,color:string,armor:string,prop:string}
export function cartoonFighter(c:Pen,look:number,id:string,armor:string,helm:number,shield:string,unit:string,o:Captain|undefined,riding:boolean,wind:number,angle:number,length:number,run:number,coil:number,swing:number,geared=false,rank=0){
 witness.log?.add("plain:"+look)
 const d=scratch(c),name=o?.name??(look===20?"조운":"")
 const hat=helm||(name?hats.includes(name)?4+hats.indexOf(name):1+name.charCodeAt(0)%3:unit?1:0)
 const tint=o?.color??(unit?red:blue)
 c.save()
 if(o?.prop==="깃"&&o.name!=="여포"){
   d("M-6 3L-16 -27L-31 -24L-26 -21L-30 -16L-13 -18",ink,1.25)
   d("M-18 -24L-24 -21L-20 -21",tint,1.75)
 }
 if(o?.prop==="부적")d("M-9 -5L-20 1L-16 13L-23 15L-27 2L-20 1M-24 5L-20 4L-22 8L-19 8",red,1.25,paper)
 if(!geared&&(look||unit||o)){
   c.save();c.translate(-3,-4);c.rotate(wind*.18+.27*run)
   d("M2 1Q-14 -7 -19 -2L-27 -7L-24 0L-35 0Q-26 6 -17 4L-23 8Q-12 8 2 1",tint,1.4)
   d("M-8 0L-27 2L-13 3",tint,2);c.restore()
 }
 d("M-1 -5L-3 6",ink,2.4)
 if(riding)d("M-3 5L6 8L3 15L9 16",ink,2.6)
 else{
   d("M-3 6L-12 12L-20 "+(20-run*12)+"l5 1",ink,1.85)
   d("M-3 6L7 "+(11-run*7)+"L"+(11-run*14)+" 19l5 1",ink,1.85)
 }
 if(armor&&armor!=="none"||o||unit){c.save();c.translate(-2,2);cartoonArmor(c,o?.armor??(armor&&armor!=="none"?armor:"paper"),16);c.restore()}
 if(geared){
   pendant(c,wind)
   if(!riding){
     binding(c,"boots",-20,20-run*12,-12,12)
     binding(c,"boots",11-run*14,19,7,11-run*7)
   }else binding(c,"boots",3,15,6,8)
 }
 const dual=grips[id]==="쌍수"
 d(dual?"M-2 -3L-14 1":"M0 -4L-9 4L-17 -3",ink,1.6)
 if(dual){c.save();c.translate(-14,1);c.rotate(angle+Math.PI);c.scale(.78,.78);cartoonWeapon(c,id,true);c.restore()}
 c.save();c.translate(0,-12);c.rotate(-.15+.11*wind);c.scale(.76,.76)
 d("M0 11C-16 12 -16 -11 -2 -12C14 -14 18 9 0 11Z",ink,1.65,name==="관우"?red:paper)
 d("M-9 6Q-19 -11 3 -13M3 11Q14 9 13 -6",ink,.6)
 if(hat){c.save();c.translate(0,1);c.scale(1.32,1.32);cartoonHelm(c,hat);c.restore()}
 else if(look===2){
   d("M-4 -11Q-6 -25 -29 -14Q-11 -17 -6 -8Z",red,2.5,red)
   d("M-10 6L-13 -10L-6 -7L0 -16L8 -8L13 -5L9 6L3 11L-5 5Z",ink,1.8,ink)
   d("M-8 -5L2 2L16 -3",red,2.2)
 }else if(look>=29)d("M-11 -6L-5 -10L11 -5L9 0L-8 -1Z",ink,1.5,look===29?blue:red)
 else if(look===6){d("M-24 -2L-2 -17L21 -4Z",ink,1.6,paper);d("M-16 -4L-2 -14L-8 -4M-1 -14L11 -5",ink,.8);d("M-8 10Q-23 1 -32 9",red,2.1)}
 else if(look===3)d("M-10 -5L-14 -19L-6 -15L-1 -21L7 -15L12 -18L9 -6Z",ink,1.4,paper)
 else if(look===7||look===11)d("M-10 -3L-13 -18L-4 -10L8 -10L14 -16L11 1L3 10Z",red,2,paper)
 else if(look===9)d("M7 -2L25 7L7 3Z",ink,1.6,paper)
 else if(look===10)d("M-13 -14Q9 -21 14 -13Q11 -9 -13 -14",blue)
 else if(look===8)cartoonHat(c,3)
 else if(look)d(look===21?"M-12 -7Q0 -12 12 -5M-11 -6L-20 -10":"M-11 -2L12 -4M-9 -3Q-22 -12 -26 -6",look===5?red:blue,look===21?1.8:3.2)
 if(name==="유비")d("M-11 -1Q-20 -8 -13 13L-9 7M11 0Q20 -6 12 12L10 7",ink,1.3,paper)
 if(name==="장비"||name==="허저")d("M-11 5Q-19 13 -10 12Q-12 21 -5 16Q-2 24 4 17Q16 18 11 12Q19 9 10 5Q0 11 -11 5Z",ink,1,ink)
 if(["관우","황충","제갈량","조조"].includes(name))d("M-8 7Q0 12 9 6Q8 18 -4 "+(name==="관우"?32:21)+"L-3 16L-8 21Z",ink,1.2,name==="황충"?paper:ink)
 c.restore()
 const x=11-6*coil,y=-1-coil*8
 d("M0 -3L4 4L"+x+" "+y,ink,2)
 if(geared)binding(c,"gloves",x,y,4,4)
 c.save();c.translate(x,y);c.rotate(angle);c.scale(length,1)
 if(rank>=3)d("M5 -4Q23 -12 37 -4M27 -12V-6M24 -9H30",rank>=5?red:blue,1.2)
 if(swing>.05)d("M30 -28Q49 -18 43 -2M34 -32Q55 -21 47 -4",tint,1.4)
 if(!o&&unit==="궁병")drawBow(c);else cartoonWeapon(c,id,true);c.restore()
 if(shield!=="bare"&&grips[id]==="한손"){c.translate(6,2);cartoonArmor(c,shield,21)}
 c.restore()
}
export function cartoonPart(c:Pen,i:number,tier:number){
 c.save()
 if(!i){const k=tier===4?1.95:tier===3?2.3:2.75;c.translate(tier===3||tier===4?72:62,tier===4?84:74);c.scale(k,k);cartoonHelm(c,tier);c.restore();return}
 c.translate(60,60);c.scale(2.3,2.3);drawnPart(c,i,tier);c.restore()
}
// The same named helmets as the plain pen style, gone over once more by a shaky hand.
export function cartoonHelm(c:Pen,tier:number,worn=false){
 const draw=()=>tier>12?newCrown(c,tier,worn):lineHelm(c,tier,worn)
 draw();c.save();c.globalAlpha*=.4;c.rotate(-.03);c.translate(.3,-.4);draw();c.restore()
}
