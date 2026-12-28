import {masterSteel} from "./masterSteel"
import {cartoonArmor,cartoonWeapon,lineShield,lineSuit} from "./marginArt"
import {state} from "./state"
import {suit} from "./plates"
import {shieldArt} from "./shieldArt"
import {armorArt} from "./armorArt"
import {ink,red,blue,paper,hatch} from "./ink"
import {ARMORS,SHIELDS,legendary} from "./registry"
type Pen=CanvasRenderingContext2D
export function nib(c:Pen){
  const full=Math.hypot(c.getTransform().a,c.getTransform().b)>2.08
  function line(d:string,col=ink,w=.46){
    const path=new Path2D(d)
    c.strokeStyle=col;c.lineWidth=w;c.stroke(path)
    if(state.rough){c.save();c.translate(.62,-.45);c.lineWidth=.51;c.stroke(path);c.restore()}else if(full){
      c.save();c.translate(.17,-.22);c.globalAlpha*=.54;c.lineWidth=.21;c.stroke(path);c.restore()
    }
  }
  function metal(d:string,tone=1,col=ink,dir=-.9){
    const p=new Path2D(d)
    c.fillStyle=paper;c.fill(p)
    if(state.rough&&tone)hatch(c,p,2.5,.78,col,66)
    else if(full&&tone){
      hatch(c,p,state.master?(tone===1?.78:.56):tone===1?1.25:.86,dir,col,68)
      if(tone>1||state.master)hatch(c,p,tone>1?.97:1.6,dir+1.25,state.master&&col===ink?blue:col,68)
    }else if(tone){
      c.fillStyle=col+(tone>1?"88":"44");c.fill(p)
      if(state.master)hatch(c,p,1.45,dir,col,68)
    }
    line(d,ink,full?.57:.88)
  }
  function ring(x:number,y:number,r:number,col=ink){
    c.beginPath();c.arc(x,y,r,0,7)
    c.fillStyle=paper;c.fill();c.strokeStyle=col;c.lineWidth=.59;c.stroke()
    c.beginPath();c.arc(x+.05,y+.1,r*.72,.1,2.8);c.lineWidth=.37;c.stroke()
    if(full&&r>1.5){c.beginPath();c.arc(x,y,r*.46,0,7);c.strokeStyle=ink;c.lineWidth=.33;c.stroke();c.fillStyle=col;c.fillRect(x-.33,y-.33,.66,.66)}
  }
  return {line,metal,ring}
}
// The palm stays at x=0. Keep the tip close to x=60 for contact poses.
const sockets:Record<string,number>={lance:20,leaf:23,halberd:20,cross:22,trident:19,moon:21,glaive:19,spade:22}
function polearm(c:Pen,id:string){
  const {line,metal,ring}=nib(c)
  // Measure the head from the collar, independently of the shaft and palm.
  const neck=sockets[id]
  const [sx,sy]=id==="leaf"?[.52,.48]:id==="lance"?[.54,.5]:
    id==="halberd"?[.49,.43]:id==="cross"?[.51,.43]:id==="trident"?[.53,.51]:[.68,.56]
  const shift=61*(1-sx),joint=shift+neck*sx
  const fine=Math.hypot(c.getTransform().a,c.getTransform().b)>2.4
  function mirror(draw:()=>void){
    c.save();draw();c.scale(1,-1);draw();c.restore()
  }
  // A hollow ground blade with a narrow bright cutting edge.
  function facet(outline:string,shadow:string,groove:string){
    metal(outline,0)
    metal(shadow,2,ink,-1.18)
    line(groove,blue,.34)
    if(fine){
      c.save();c.clip(new Path2D(outline))
      hatch(c,new Path2D(outline),1.55,-1.32,ink+"55",80)
      c.translate(.1,.32);line(groove,paper,.21);c.restore()
    }
  }
  c.save()
  c.scale(1,.63)
  metal("M-20 -1.12L"+joint+" -.91v1.82L-20 1.12Z",0)
  line("M-20 .49H"+joint,ink,.72)
  line("M-20 -.43H"+joint,id==="leaf"?red:blue,.35)
  metal("M-25 0L-19 -2.6L-17 0L-19 2.6Z",2)
  line("M-24 0H-19",paper,.58)
  metal("M-11 -1.28H5V1.28H-11Z",2,id==="halberd"?red:ink)
  if(fine)for(let i=-11;i<4;i+=1.85)line("M"+i+" -1.18l1.6 2.36",paper,.4)
  for(const x of [-17,-11,5,joint-8,joint-6]){
    metal("M"+x+" -1.55h1.12v3.1h-1.12Z",1)
  }
  metal("M"+(joint-6)+" -1.35l5 -1 2 2.35 -2 2.35 -5 -1Z",1)
  line("M"+(joint-5)+" 0h5",blue,.43)
  c.restore()
  c.translate(shift,0)
  c.scale(sx,sy)
  c.save();c.translate(neck,0)
  if(id==="leaf"||id==="moon"||id==="glaive"){
    metal("M-4 1Q-8 6 -15 5T-26 10Q-21 8 -18 9L-20 10Q-16 9 -12 8Q-6 7 -4 1Z",2,red)
    line("M-4 1Q-8 8 -17 7T-29 12M-5 3Q-13 13 -22 12M-4 2Q-11 4 -16 4T-25 7",red,.51)
    line("M-6 3Q-11 8 -15 7T-24 9",red,.83)
    line("M-4 0Q-10 -6 -15 -4T-23 -5M-4 0Q-12 -4 -15 -3T-21 -4",red,.49)
  }
  metal("M-3 -1.2L3 -2.6L6 0L3 2.6L-3 1.2Z",2,blue)
  line("M-2 -.5L4 -1",paper,.46)
  c.restore()
  if(id==="lance"){
    mirror(()=>{
      facet("M17 0L20 -9Q25 -4 34 -6L27 -1Z","M19 0L21 -7L24 -3L30 -5L25 0Z","M22 -4L24 -2")
    })
    facet("M20 0L28 -4L31 -3L50 -2L62 0L50 2L31 3L28 4Z",
      "M22 0H61L49 1.7L29 3Z","M26 0L31 -1.7L52 0")
    ring(27,0,2,blue)
  }else if(id==="leaf"){
    facet("M23 0Q27 -6 34 -6C42 -6 53 -2 62 0Q47 3 36 6Q29 7 23 0Z",
      "M24 0H61L36 4.6Q29 5 24 0Z","M25 0L34 -3.9L56 0M28 0L34 -2L44 0")
    line("M29 1Q35 4 48 1M37 .6L52 .35",paper,.53)
    line("M26 0L33 -1.4L40 0L33 1.4Z",red,.56)
  }else if(id==="halberd"){
    facet("M22 -1C31 -4 31 -10 23 -16Q38 -14 39 -3L39 2Q42 9 51 6Q43 19 14 17Q26 12 22 -1Z",
      "M24 -1Q34 -6 26 -14Q37 -9 36 0Q37 11 47 9Q37 15 21 15Q29 9 24 -1Z",
      "M29 -9Q35 -5 31 5Q30 11 26 13L38 11")
    line("M27 12L33 5L35 10L29 11L33 8M31 -8L35 -4M20 16Q40 15 48 9",paper,.55)
    facet("M20 -2L32 -4L39 -3L44 -4L61 0L44 4L39 3L32 4L20 2Z",
      "M24 0H60L43 2.7L38 1.5L32 3Z","M36 0L45 -2L56 0")
    for(const x of [24,34])ring(x,0,1.18)
  }else if(id==="cross"){
    mirror(()=>{
      facet("M23 -1Q32 -6 26 -17L32 -14Q37 -11 37 -3L41 0H26Z",
        "M27 -1Q33 -7 28 -15L32 -11L35 -3L38 0Z","M31 -12L35 -7L36 -3")
      line("M31 -9L33 -3L31 -2",paper,.46)
    })
    facet("M21 0L32 -4L40 -2.3L48 -3.7L62 0L48 3.7L40 2.3L32 4Z",
      "M23 0H61L48 2.6L40 1L32 2.9Z","M35 0L48 -2L55 0")
    metal("M25 0L31 -3L38 0L31 3Z",2,blue)
    line("M27 0L31 -1.5L35 0L31 1.5Z",paper,.4)
  }else if(id==="trident"){
    mirror(()=>{
      facet("M19 -1Q26 -3 28 -12Q35 -9 43 -12L41 -14L54 -10L42 -6L44 -8Q34 -9 32 -5L30 0Z",
        "M21 -1L29 -10Q39 -8 45 -11L52 -10L42 -9Q32 -10 29 -2Z","M24 -2L30 -7L35 -8")
      line("M26 -4L29 -8L35 -9",paper,.53)
    })
    facet("M19 0L31 -4L32 -2L46 -2L43 -5L61 0L43 5L46 2L32 2L31 4Z",
      "M24 0H60L46 3L48 1L31 1Z","M33 0L48 -1L57 0")
    line("M28 0H39",red,.63)
  }else if(id==="moon"){
    facet("M20 1L23 -6L26 -3L32 -8L33 -5Q44 -4 59 -12Q53 8 38 10Q29 10 20 1Z",
      "M21 0L32 -4Q44 -2 57 -10Q44 8 34 6Q27 5 21 0Z","M24 2Q39 16 55 -4M29 -4L33 -2")
    line("M25 0Q30 -4 35 1T44 -2L40 0L43 -3Q31 0 36 3Q40 5 44 1M27 1L32 3L31 1",paper,.65)
    line("M32 8Q44 13 55 -3",red,.32)
  }else if(id==="glaive"){
    facet("M18 -1Q35 -3 39 -15L39 -8L58 -11Q51 -2 36 2Q40 11 23 15Q31 9 26 4L18 1Z",
      "M21 0L35 -5L38 -11L37 -6L55 -10L33 1Q37 9 26 13Q32 6 28 2Z","M31 2Q36 4 30 10M37 0L50 -6")
    line("M26 0L37 -4L34 -1L45 -6M31 1L32 6L29 10",paper,.55)
  }else{
    facet("M21 -2Q41 -4 54 -19Q46 0 54 19Q41 4 21 2Z",
      "M22 0Q36 -2 51 -15Q40 0 51 15Q36 2 22 0Z","M29 0Q40 -3 46 -9Q42 0 46 9Q40 3 29 0Z")
    line("M25 0L39 -3L43 0L39 3ZM31 0H41M43 -5L38 0L43 5",paper,.6)
  }
  ring(neck+1,0,1.57)
  line("M"+neck+" 0h2",red,1.2)
}
// Outline, shaded bevel and engraved fuller, in grip-relative coordinates.
const blades:Record<string,[string,string,string]>={
 saber:["M5 -2Q29 0 49 -13Q40 7 5 3Z","M6 -1Q27 1 47 -11Q34 1 6 1Z","M10 2Q30 4 41 -5"],
 rings:["M4 -3L37 -3L47 -8Q43 7 30 6L5 3Z","M6 -3H37L44 -6L37 2L7 1Z","M10 2L32 4Q39 4 43 -1"],
 twins:["M4 -1Q24 -2 40 -12Q33 0 5 2Z","M5 -1Q27 -2 39 -11Q27 -1 5 0Z","M7 1Q23 0 32 -5"],
 jade:["M4 -3L42 -2L52 0L42 2L4 3Z","M5 0H51L42 2L5 3Z","M10 -1L42 -.6M8 0L13 -2L18 0L13 2Z"],
 saw:["M5 -3L14 -3L18 -6V-3L23 -6V-3L28 -6V-3L33 -6V-3L38 -6L37 -3L49 -4L40 3L5 4Z","M6 -2L45 -3L37 1L6 2Z","M9 0L36 -1L41 -2"],
 fork:["M5 -5L37 -4L48 -8L43 -2L14 0L43 2L48 8L37 4L5 5Z","M5 -4L38 -3L46 -6L42 -2L10 0L42 2L46 6L38 3L5 4Z","M7 -2L14 -1M7 2L14 1"],
}
function engraved(c:Pen,id:string){
  const {line,metal,ring}=nib(c)
  const [shape,shade,etch]=blades[id]
  const start=-12,end=5
  metal("M"+start+" -1.7H"+end+"V1.7H"+start+"Z",2,blue)
  line("M"+start+" -.55H"+end,paper,.36)
  for(let i=-10;i<3;i+=2.1){
    line("M"+i+" -1.6l2 3.2m0 -3.2l-2 3.2",paper,.32)
  }
  metal("M"+start+" -2.3h2v4.6h-2Z",2)
  ring(start,0,1.42,red)
  if(id==="jade"||id==="fork"||id==="saw"){
    for(const sign of [-1,1]){
      c.save();c.scale(1,sign)
      const guard=id==="jade"?"M2 0L3 -7L1 -11Q7 -9 6 -5L10 0Z":
        id==="fork"?"M2 0Q6 -4 0 -10L6 -8L10 -3L15 -5L10 0Z":
        "M2 0L3 -6L1 -10L7 -7L6 -4L11 -5L9 0Z"
      metal(guard,2,blue)
      line("M4 0L5 -5L3 -9M6 -2L8 -3",paper,.4)
      c.restore()
    }
    metal("M-16 0L-12 -2.8L-9 0L-12 2.8Z",2)
    ring(-12,0,1.21,blue)
  }else metal("M1 -7L6 -4L8 0L6 4L1 7L4 3V-3Z",2,blue)
  ring(4,0,2)
  metal(shape,0)
  metal(shade,2,ink,-1.12)
  line(etch,blue,.34)
  if(["jade","fork","saw"].includes(id)){
    metal("M1 0L6 -4L14 0L6 4Z",2,blue)
    line("M3 0L6 -2L12 0L6 2Z",paper,.47)
    line("M14 0L18 -1L24 0L18 1ZM24 0L38 0",id==="jade"?blue:red,.46)
  }
  if(id==="rings")for(let i=0;i<9;i++)ring(9+3.3*i,-3.5,1.44)
  ring(end+1,0,1.25,red)
  line("M"+(end+3)+" 0l2 -1l2 1l-2 1Z",red,.42)
}
const kingdomArms=new Set(["skyji","serpent","silver","pairjian","yitian","tiger","ironji","breaker"])
function kingdomArm(c:Pen,id:string,single:boolean){
  const {metal,line,ring}=nib(c)
  if(!single&&(id==="pairjian"||id==="ironji")){
    c.save();c.translate(-4,7);c.scale(.87,-.87);kingdomArm(c,id,true);c.restore()
    c.translate(0,-6)
  }
  const pole=["skyji","serpent","silver","breaker"].includes(id)
  const start=pole?-23:-11,end=pole?40:id==="ironji"?24:5
  const color=["silver","yitian","pairjian"].includes(id)?blue:red
  metal("M"+start+" -1.1H"+end+"v2.2H"+start+"Z",2,color)
  line("M"+start+" -.5H"+end,paper,.36)
  for(let x=-9;x<4;x+=1.6)line("M"+x+" -1.2l1.3 2.4",ink,.62)
  for(const x of [start+1,-9,4,end-2,end])line("M"+x+" -1.5v3",ink,1)
  if(pole){
    metal("M-22 -1.2L-28 0L-22 1.2Z",1)
    metal("M39 0Q36 5 30 4L32 6Q27 7 22 3Q31 11 39 0Z",2,color)
    line("M39 1Q34 11 25 8",color,.66)
  }else ring(-12,0,id==="tiger"?2.9:1.7,color)
  if(id==="skyji"){
    for(const sign of [1,-1]){
      c.save();c.scale(1,sign)
      line("M42 0L44 5M48 0L47 5",ink,1.35)
      metal("M36 9Q44 2 55 7Q45 0 36 9Z",0)
      metal("M38 7.5Q46 2 53 6L46 5Z",2)
      line("M40 6L46 4.4L50 5",red,.42)
      ring(44,4.9,.76);ring(47.5,4.65,.76)
      c.restore()
    }
    metal("M38 0L44 -1.7L51 -1L61 0L44 1.7Z",1)
    line("M40 0H59",red)
    metal("M36 -1L39 -2L43 0L39 2L36 1Z",2);ring(39,0,.96,red)
  }else if(id==="serpent"){
    metal("M38 -1C43 -8 47 3 51 -2Q55 -6 61 0Q56 -3 53 1C47 6 43 -4 38 2Z",1)
    line("M39 0C43 -6 47 5 52 -1Q56 -5 60 0",red,.72)
    metal("M35 0Q40 -1 40 -5L42 -3L40 0L43 3Q40 4 35 0Z",2);ring(39,0,1,red)
  }else if(id==="silver"){
    metal("M38 0L43 -2L48 -1.5L62 0L48 1.5L43 2Z",0)
    metal("M39 0L44 -1.5L60 0Z",1,blue)
    for(const sign of [1,-1]){
      c.save();c.scale(1,sign)
      metal("M35 0Q39 2 40 5L42 3L47 5L41 1Z",2,blue)
      c.restore()
    }
  }else if(id==="breaker"){
    metal("M37 -2L40 -10L43 -3L51 0L44 2L50 11Q41 17 30 12L37 3Z",2)
    metal("M30 12Q40 13 50 11L52 15Q40 20 28 15Z",0)
    line("M35 11L40 5L46 11L40 9Z",red,.85)
  }else if(id==="ironji"){
    metal("M22 0L28 -2L39 0L28 2Z",2)
    metal("M26 0Q30 -9 14 -8Q24 -6 22 0Z",1)
    line("M23 -1L26 4L18 5",red,1)
  }else if(id==="tiger"){
    metal("M4 -2H45L52 -5Q49 3 41 3H4Z",1)
    line("M6 1H42L49 -1",paper,1)
    metal("M3 -5H5V5H3Z",2)
    metal("M3 -5L7 -3L12 -1L6 2L4 5L2 4L3 1Z",2)
    line("M6 -1L15 -1L18 0H40",blue,.48);ring(7,0,1,red)
  }else{
    const imperial=id==="yitian"
    metal(imperial?"M5 0L10 -4L16 -2.6L43 -2L51 0L43 2L16 2.6L10 4Z":"M5 -1.8L37 -1.4L45 0L37 1.4L5 1.8Z",1)
    line("M6 0H"+(imperial?49:43),blue,.72)
    for(const sign of [1,-1]){
      c.save();c.scale(1,sign)
      metal(imperial?"M2 0L0 6L5 9L4 6L12 4L7 1Z":"M3 0Q3 6 9 5L6 0Z",2,color)
      c.restore()
    }
    if(imperial)for(let x=11;x<29;x+=4)line("M"+x+" 0l2 -1.3l2 1.3l-2 1.3Z",red,.62)
  }
  ring(end,0,1.75,color)
}
export function forge(c:Pen,id:string,single=false){
 if(!state.rough&&(state.master||legendary.has(id)))return masterSteel(c,id,single)
 if(!state.rough&&["han","leaf","glaive","willow"].includes(id)){
   c.save()
   const {metal,line}=nib(c),fine=state.master
   const pole=id==="leaf"||id==="glaive"
   const end=pole?40:3
   metal("M"+(pole?-21:-9)+" -1H"+end+"V1H"+(pole?-21:-9)+"Z",2)
   line(pole?"M-20 -.4H39":"M-9 -.5H2",paper,.39)
   for(let j=-8;j<2;j+=1.35)line("M"+j+" -1l.9 2",fine?ink:blue,.38)
   if(pole){
     metal("M-22 0L-20 -1.6H-18V1.6H-20Z",1)
     metal("M37 -1.5H42V1.5H37Z",2)
     if(id==="leaf"){
       metal("M41 0Q44 -3 49 -2.6L62 0L49 2.6Q45 3 41 0Z",0)
       metal("M42 0H61L48 2.2Z",1)
       line("M38 1Q31 5 25 3Q31 7 38 1M37 1L30 8",red,.7)
     }else{
       metal("M40 -1Q45 -2 47 -6L49 -4Q58 -4 65 -12Q60 6 42 2Z",0)
       metal("M42 -1L47 -4L49 -3Q56 -3 63 -9Q55 0 43 0Z",2)
       line("M43 1Q56 4 63 -8",ink,.37)
     }
     if(fine)for(let j=34;j<41;j+=1.3)line("M"+j+" -1.3v2.6",ink,.37)
   }else{
     const bent=id==="willow"
     metal(bent?"M3 -1.2Q26 -.5 46 -8Q42 -3 34 -1Q21 2 3 1.6Z":"M3 -1.85L33 -1.48L40 0L33 1.48L3 1.85Z",0)
     metal(bent?"M4 -.9Q25 0 45 -7Q30 0 4 .45Z":"M4 0L39 0L33 1.24L4 1.5Z",1)
     metal(bent?"M2 -4Q5 -6 5 0Q5 6 2 4Z":"M1 -4L5 -5L4 -1L4 1L5 5L1 4L2 0Z",2)
     metal("M-11 -1.5H-9V1.5H-11L-12 0Z",1)
     if(fine)line(bent?"M6 -.45Q28 -1 42 -6":"M6 -.85L32 -.66L36 -.24",blue,.22)
   }
   c.restore();return
 }
 return baseSteel(c,id,single)
}
function baseSteel(c:Pen,id:string,single=false){
  if(state.rough)return cartoonWeapon(c,id,single)
  c.save()
  const {metal,line,ring}=nib(c)
  c.lineJoin="round"
  if(["ge","willow","baton","tassel","crescent","maul"].includes(id)){
    const pole=id==="ge"||id==="crescent"
    const end=pole?43:id==="maul"?29:5
    const start=pole?-19:-10
    metal("M"+start+" -1.15H"+end+"v2.3H"+start+"Z",2,blue)
    for(let i=-9;i<4;i+=2)line("M"+i+" -1l1.4 2",red,.62)
    ring(start,0,1.68);ring(end,0,1.85,red)
    if(pole){
      metal("M42 -1L50 -2.3L62 0L50 2.3L42 1Z")
      line("M45 0H59")
      for(let i=0;i<3;i++)line("M42 1Q41 6 "+(33-i)+" "+(4+i),red,.75)
      if(id==="ge"){
        metal("M45 -2L47 -12L50 -15L49 -3L48 4L43 7L46 2Z",2)
        line("M47 0L49 -11",paper)
      }else{
        metal("M40 -2Q51 -4 54 -11Q41 -6 35 -10Q37 -6 42 -5Z",1,blue)
        metal("M43 1Q51 4 49 8L41 5Z",2)
        line("M39 -8Q43 -6 50 -8",red)
      }
    }else if(id==="willow"){
      metal("M5 -1Q31 0 48 -12Q41 2 5 2Z",1)
      line("M6 0Q33 1 45 -9",blue);metal("M3 -4L6 -5V5L3 4Z",2)
    }else if(id==="tassel"){
      metal("M5 -2L37 -2L49 0L37 2L5 2Z",1,blue)
      line("M7 0H47");metal("M2 -7L8 -4L6 0L8 4L2 7L5 0Z",2)
      for(let i=0;i<7;i++)ring(11+i*4,.7*Math.sin(i*1.6),.69,red)
      for(let j=0;j<4;j++)line("M-10 1Q-13 6 "+(-6+j)+" "+(10-j),red,.65)
    }else if(id==="maul"){
      for(const side of [-1,1]){
        c.save();c.scale(1,side)
        metal("M28 0L26 -7L32 -5L36 -11L40 -5L46 -6L43 0Z",2,blue)
        metal("M29 0Q35 -4 36 -8L43 0Z",1)
        c.restore()
      }
      ring(36,0,3,red);ring(36,0,1)
    }else{
      metal("M5 -2L32 -1.5L35 0L32 1.5L5 2Z",2)
      line("M6 0H34",paper,.7)
      for(let i=5;i<32;i+=4)line("M"+i+" -2v4",blue,.84)
      metal("M3 -4H5V4H3Z",1)
      if(!single){c.translate(-5,9);c.rotate(-.08);forge(c,id,true)}
    }
    c.restore();return
  }
  if(id==="fan"){
    for(let j=-5;j<=5;j++){
      c.save();c.rotate(j*.106)
      metal("M4 0Q17 -6 31 0Q17 5 4 0Z",j%2?0:1,blue)
      line("M3 0H28",blue,.36);c.restore()
    }
    metal("M-9 -1H7V1H-9Z",2);ring(6,0,2,red);c.restore();return
  }
  if(id==="whips"){
    metal("M-9 -1H35L39 0L35 1H-9Z",2)
    for(let j=4;j<34;j+=3)metal("M"+j+" -2l2 0v4h-2Z",1)
    ring(3,0,2,red);c.restore();return
  }
  if(id==="han"||id==="qing"){
    metal("M-10 -1H4V1H-10Z",2)
    ring(-11,0,2.25)
    metal(id==="han"?"M3 -1.4H32L38 0L32 1.4H3Z":"M3 -3L11 -2L38 -1.6L48 0L38 1.6L11 2L3 3Z",1)
    line(id==="han"?"M4 0H36":"M5 0H46",blue,.55)
    metal(id==="han"?"M2 -3H4V3H2Z":"M2 -6L9 -4L5 0L9 4L2 6Z",2,blue)
    ring(4,0,1.4,red);c.restore();return
  }
  if(id==="gourd"){
    metal("M-9 -1H15V1H-9Z",2)
    for(let j=0;j<9;j++)ring(15+j*2,Math.sin(j*.5)*2,1.25)
    ring(38,-1,7);metal("M31 -1L38 -8L45 -1L38 6Z",2);ring(38,-1,2,red);c.restore();return
  }
  if(kingdomArms.has(id)){kingdomArm(c,id,single);c.restore();return}
  if(sockets[id]){polearm(c,id);c.restore();return}
  if(blades[id]){
    c.scale(1,id==="fork"?.72:.83)
    if(id==="twins"&&!single){
      c.save();c.translate(0,5);c.scale(1,-1);engraved(c,id);c.restore()
      c.translate(0,-5)
    }
    engraved(c,id)
    c.restore();return
  }
  if(id==="claw"){
    metal("M-9 -6L6 -10L12 -5L12 8L-5 8Z",2)
    for(let i=-1;i<=1;i++){
      c.save();c.translate(7,i*6);c.rotate(i*.08)
      metal("M0 -2Q17 -6 34 2Q25 -1 0 2Z",1)
      line("M4 0Q18 -3 33 1",red)
      ring(1,0,2.1)
      c.restore()
    }
    c.restore();return
  }
  if(id==="nunchaku"){
    metal("M-14 -3H14V3H-14Z",2)
    for(let i=0;i<7;i++)ring(14+i,Math.sin(i*.25)*7,1.45)
    c.translate(20,7);c.rotate(2.94)
    metal("M0 -3H29V3H0Z",2)
    for(let i=3;i<28;i+=5)ring(i,0,1.3,red)
    c.restore();return
  }
  if(id==="wheelblade"){
    metal("M-13 -1.8H36V1.8H-13Z",2)
    c.translate(36,0)
    for(let i=0;i<22;i++){
      c.rotate(2*Math.PI/22)
      metal("M10 -3L16 0L11 1Z",1)
    }
    ring(0,0,12);ring(0,0,9);ring(0,0,5,blue)
    for(let i=0;i<9;i++){c.rotate(2*Math.PI/9);ring(7,0,1)}
    c.restore();return
  }
  if(id==="ring"){
    ring(0,0,20);ring(0,0,17);ring(0,0,14)
    for(let i=0;i<9;i++){c.rotate(2*Math.PI/9);metal("M16 -5L24 -8L20 0L15 4Z",2,blue)}
    metal("M-16 -2H16V2H-16Z",2);ring(0,0,3,red)
    c.restore();return
  }
  if(id==="staff"){
    metal("M-24 -1.5H24V1.5H-24Z",2)
    for(let i=0;i<2;i++){
      metal("M20 0L27 -6L26 -2L40 0L26 2L27 6Z",1)
      ring(22,0,2,red);c.rotate(Math.PI)
    }
    c.restore();return
  }
  if(id==="katana")c.scale(1,.73)
  const pole=["venom","morning","hammer","chain","sickle","flail"].includes(id)
  const end=id==="flail"?32:pole?40:9
  metal("M-12 -1.9H"+end+"V1.9H-12Z",2)
  line("M-11 -1H"+end,paper,.55)
  for(let i=-11;i<7;i+=2)line("M"+i+" -1.8l1.6 3.6",i%3?ink:red,.7)
  ring(-12,0,2.1)
  if(pole){
    metal("M26 -2.6H33V2.6H26Z",2,blue)
    for(const x of [26,29,32])ring(x,0,.6)
  }
  if(id==="hook"||id==="kris"||id==="pike"||id==="club"){
    const blade=id==="hook"?"M6 -1L26 -2Q43 -4 37 -17Q53 -7 37 3L6 3Z":
      id==="kris"?"M5 -3C13 -12 17 3 23 -4S32 0 44 -9C34 7 30 -2 24 3S14 -3 6 4Z":
      id==="club"?"M7 -3L17 -5L22 -4L28 -7L40 -6L44 0L40 6L28 7L22 4L17 5L7 3Z":
      "M5 -1.6H38L35 -6L59 0L35 6L38 1.6H5Z"
    metal(blade,id==="club"?2:1)
    if(id==="club")for(let i=14;i<39;i+=6)ring(i,0,1.45,red)
    if(id==="hook")line("M8 1Q42 3 40 -10",blue)
    if(id==="pike")line("M34 0H55")
    metal("M5 -5L8 0L5 5L3 0Z",2)
  }else if(["saw","venom","katana","kukri","machete","fang"].includes(id)){
    const bend=id==="katana"?-11:id==="kukri"?9:id==="fang"?-14:-6
    const root=id==="venom"?25:5
    c.translate(root,0)
    if(pole)c.scale(.72,.88)
    const wide=id==="katana"?2.1:id==="kukri"?7:5
    metal("M-2 -7Q3 -2 2 6L-1 8L-2 0Z",2)
    metal("M0 -2Q26 "+(-wide+1)+" 47 "+bend+"Q35 "+(wide+5)+" 0 3Z",1)
    line("M1 1Q28 "+(wide+1)+" 46 "+bend,ink,.6)
    line("M1 2Q28 "+(wide+2)+" 44 "+(bend+1),paper,1.1)
    if(id==="fang"||id==="venom")metal("M0 -2Q4 -10 14 -10L9 -6L19 -7L13 -2L4 2Z",2,red)
    if(id==="saw"||id==="machete")for(let i=4;i<(id==="saw"?32:17);i+=2.4)metal("M"+i+" "+(-2-i*.065)+"l2 -2v2Z",1)
    if(id==="katana")line("M0 -1Q25 -3 45 -10",blue,.43)
    if(id==="kukri")metal("M6 -1L13 0L24 3L11 2Z",2)
    ring(0,0,1.15)
  }else if(["chain","sickle","halberd","hammer","morning","flail"].includes(id)){
    if(id==="chain"||id==="sickle"||id==="halberd"){
      const k=id==="sickle"?-1:1
      c.scale(1,k)
      metal("M34 0Q29 -11 10 -18Q39 -17 41 -2Z",2)
      line("M34 -2Q28 -13 12 -17",paper,1.3)
      if(id==="halberd"){
        metal("M36 -2L59 0L36 3L29 13Q40 14 44 7L40 2Z",1)
        line("M38 0H56")
      }else{
        for(let i=0;i<16;i++)ring(3+i*1.8,2+Math.sin(i*.17)*(id==="sickle"?12:8),1.53)
        ring(32,7,4.1)
        line("M29 8L34 5M30 10L35 7",blue)
      }
      ring(37,0,2.4)
    }else if(id==="hammer"){
      metal("M31 -7L43 -7L45 7L42 12H32L29 6Z",2)
      metal("M30 -5L37 -16L43 -7L37 -9Z",1)
      metal("M29 8H45V13H29Z",1,blue)
      ring(37,0,3)
    }else{
      if(id==="flail"){

        for(let i=0;i<9;i++)ring(32+i*2,-Math.sin(i*.4)*4,1.55)
        c.translate(10,0)
      }
      c.translate(40,0)
      for(let i=0;i<9;i++){c.rotate(Math.PI*2/9);metal("M6 -2L12 0L6 2Z",1)}
      ring(0,0,8)
      metal("M-7 1Q2 7 7 -4Q8 7 0 8Q-6 7 -7 1Z",2)
      for(let i=0;i<5;i++){c.rotate(Math.PI*.4);ring(4,0,1)}
      ring(0,0,2,blue)
    }
  }else if(["twins","pair","sai","tonfa"].includes(id)){
    for(let i=0;i<(single?1:2);i++){
      c.save();if(!single){c.translate(i*5,(i?1:-1)*5);c.rotate(i?.065:-.065)}else c.translate(-5,6)
      metal("M-10 -1.5H6V1.5H-10Z",2)
      if(id==="tonfa"){
        metal("M-8 -2H37V2H-8Z",2)
        metal("M4 -1V-9H7V1Z",1,red)
      }else{
        metal(id==="sai"?"M5 -1.5L39 0L5 1.5Z":id==="pair"?"M4 -3L25 -2L36 -6L27 2L4 3Z":"M4 -2Q24 -1 33 -7Q29 6 4 3Z",1)
        line("M5 0L29 -1")
        line(id==="sai"?"M17 -5Q4 -8 5 0Q5 6 16 4":"M4 -5V5",ink,1.17)
        ring(5,0,1.3,red)
      }
      c.restore()
    }
  }else if(id==="whip"){
    for(let i=0;i<11;i++){
      c.translate(4.7,0);c.rotate(.19*Math.sin(i*.65))
      metal("M-1 -2L6 -1L7 0L5 2H-1L1 0Z",i%2?2:1)
      ring(1,0,.75)
    }
    metal("M1 -4L14 0L0 4L4 0Z",2,blue)
  }else if(id==="fist"||id==="katar"){
    if(id==="katar"){
      metal("M-10 -7H12L35 0L12 7H-10V5H10V-5H-10Z",2)
      metal("M12 -5L35 0L12 5L16 0Z",1,red);line("M16 0H32")
    }else{
      metal("M-9 -6L7 -9L16 -4L16 7L6 10L-9 6Z",2)
      for(let i=0;i<4;i++){c.save();c.translate(12,-7+i*4);metal("M0 0L6 -1L9 2L6 4H0Z",1);c.restore()}
      ring(3,0,5,blue);ring(3,0,2)
    }
  }else if(id==="foil"){
      metal("M7 -1L56 0L7 1Z",0)
      line("M-9 0Q5 18 9 0Q4 -14 0 -5Q-2 2 12 6",ink,1)
      metal("M5 -7Q14 0 5 7L2 4L6 0L2 -4Z",2)

  }else{
    const wide=id==="great"?8:id==="cleaver"?7:id==="magic"?3:4.7
    const tip=id==="magic"?33:id==="rune2"?57:49
    metal("M5 -"+wide+"H"+(tip-9)+"L"+tip+" "+(id==="cleaver"?wide:0)+"L"+(tip-8)+" "+wide+"H5Z",id==="rune2"?2:1)
    metal("M6 0H"+(tip-3)+"L"+(tip-9)+" "+(wide-1)+"H6Z",1,ink,.9)
    if(id==="chainblade"||id==="slide2")for(let i=9;i<42;i+=3)line("M"+i+" -5l-3 9",id==="slide2"?blue:ink,.7)
    if(id==="chainblade")for(let i=10;i<43;i+=2)line("M"+i+" 4l-1 2L"+(i+2)+" 4")
    if(id==="rune2"||id==="magic")for(let i=12;i<tip-8;i+=5)line("M"+i+" -2l2 2l-2 2l-2 -2Z",id==="magic"?blue:red,.8)
    metal(id==="clay"?"M2 -12H6V12H2Z":"M0 -8L8 -6L6 0L8 6L0 8L4 4V-4Z",2)
    ring(5,0,2,id==="magic"?blue:red)
  }
  c.restore()
}

const shieldPictures=Object.fromEntries(Object.entries({...shieldArt,...armorArt}).map(([k,v])=>{const i=new Image();i.src=v[2];return [k,i]}))
export function engravedShield(c:Pen,id:string,size:number){
  const row=shieldArt[id]??armorArt[id],im=shieldPictures[id]
  if(!row||!im.naturalWidth)return false
  const [w,h]=row,k=size/Math.max(w,h)
  c.save();c.imageSmoothingQuality="high";c.drawImage(im,-w*k/2,-h*k/2,w*k,h*k);c.restore();return true
}
export function protection(c:Pen,id:string,size=185){
  if(state.rough)return cartoonArmor(c,id,size)
  const shield=SHIELDS.findIndex(s=>s.id===id)
  const armor=ARMORS.findIndex(s=>s.id===id)
  if(shield<=0&&armor<=0)return false
  if(state.master&&engravedShield(c,id,size))return true
  if(!state.master){if(shield>0)lineShield(c,id,size*.9);else lineSuit(c,id,size*.86);return true}
  const n=["reed","scales","falcon","gate","tidecoat","flamecoat"].indexOf(id)
  if(n>=0){
    const tint=[ink,blue,red,ink,blue,red][n]
    c.save();c.scale(size/55,size/55);c.lineJoin="round"
    const {metal,ring,line}=nib(c)
    const chest=["M-16 -15L-8 -20Q0 -12 8 -20L16 -15L12 20L-12 20Z","M-17 -14L-8 -20Q0 -10 8 -20L17 -14L12 14L0 24L-12 14Z","M-12 -16L-5 -20L0 -14L6 -20L12 -16L9 12L0 19L-9 12Z","M-18 -14L-9 -21H9L18 -14L15 21H-15Z","M-13 -16L-5 -21L0 -17L5 -21L13 -16L10 2L17 22L0 17L-17 22L-10 2Z","M-17 -15L-6 -21L0 -15L6 -21L17 -15L11 12L0 23L-11 12Z"][n]
    metal(chest,n===3?2:1,tint)
    c.save();c.clip(new Path2D(chest))
    for(let i=0;i<7;i++){
      const y=i*5-12
      if(n===1)for(let j=-18;j<17;j+=6)metal("M"+(j+(i%2)*3)+" "+y+"q3 7 6 0v-3h-6Z",1,blue)
      else if(n===0||n===3)metal("M-18 "+y+"l18 3l18 -3v4l-18 3l-18 -3Z",n===3?2:1,tint)
      else line("M-16 "+y+"Q-2 "+(y+12)+" 16 "+(y-1),tint,.9)
    }
    c.restore()
    for(const k of [-1,1]){
      c.save();c.scale(k,1)
      if(n===2||n===5)for(let j=0;j<5;j++)metal("M7 -12L"+(27-j)+" "+(-23+j*5)+"Q19 "+(-9+j*4)+" 8 -2Z",j%2+1,tint)
      else if(n===4)metal("M10 -17Q21 -18 25 5L16 11L11 0Z",1,blue)
      else for(let j=2;j>=0;j--)metal("M10 "+(-18+j*5)+"q12 -2 15 8l-12 3Z",j===1?2:1,tint)
      metal("M0 -9L9 -21L12 -17L0 -4Z",2,tint)
      for(let j=0;j<3;j++)ring(5+j*3,10,1,red)
      c.restore()
    }
    if(n===0||n===4)metal("M-11 -16L13 8L10 12L-14 -13Z",2,tint)
    if(n===3||n===5){ring(0,-1,8);metal(n===3?"M0 -8L6 -1L0 6L-6 -1Z":"M-7 -7L0 -4L7 -7L5 1L0 6L-5 1Z",2,tint)}
    metal("M-13 8Q0 11 13 8V12Q0 15 -13 12Z",2,ink);ring(0,11,2.5,red)
    c.restore();return true
  }
  if(armor>0){suit(c,armor,size);return true}
  c.save()
  c.scale(size/51,size/51)
  const {metal,ring,line}=nib(c)
  c.lineJoin="round"
  if(shield>0){
    const round=[1,4,7,8,10].includes(shield)
    const tower=[6,9,12].includes(shield)
    const col=shield%3===0?red:blue
    if(round){
      if(shield===4)c.scale(.72,1.04)
      ring(0,0,22);ring(0,0,20)
      metal("M-18 0A18 18 0 1 0 18 0A18 18 0 1 0 -18 0",1)
      for(let i=0;i<12;i++){
        c.rotate(Math.PI/6)
        ring(19,0,.6)
        if(shield!==1&&i%2===0)metal(shield===8?"M5 0L15 -6L10 0L16 6Z":"M10 -2L17 0L10 2Z",2,col)
      }
      if(shield===1)for(let i=-12;i<=12;i+=4){
        const y=Math.sqrt(17*17-i*i)
        line("M"+i+" "+(-y)+"v"+y*2)
      }
      ring(0,0,shield===10?10:7)
      ring(0,0,4,col)
      if(shield===8)line("M-6 -6L-3 -1L0 -3L3 -1L6 -6L4 4L0 7L-4 4Z",ink,.8)
    }else{
      const d=tower?"M-15 -21L0 -24L15 -21V20L0 24L-15 20Z":"M-18 -16L0 -23L18 -16Q20 9 0 24Q-19 9 -18 -16Z"
      metal(d,2)
      c.scale(.87,.87);metal(d,1,ink,.83)
      if(tower){
        metal("M-11 -15H11V-8H-11Z",2)
        line("M-8 -12H8",paper,1)
        for(let i=0;i<4;i++)line("M-12 "+(i*5-3)+"H12",col,.9)
        if(shield===9)ring(0,4,6)
        if(shield===12)metal("M-4 -5L0 0L4 -5V18L0 21L-4 18Z",2)
      }else{
        metal(shield===5?"M0 -19L12 -6L0 18L-12 -6Z":"M-3 -15H3V-8H12V-3H3V13L0 19L-3 13V-3H-12V-8H-3Z",1,col)
        if(shield===3||shield===11){
          for(const side of [1,-1]){c.save();c.scale(side,1);metal("M1 -8L21 -22L14 -6L22 -9L10 7L1 11Z",2,col);c.restore()}
        }
        ring(0,-5,3,col)
      }
    }
  }
  c.restore()
  return true
}
