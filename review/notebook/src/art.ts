import {witness} from "./goods"
import {coatOf,coatReady,coatBody,coatHand,coatArm,coatLeg} from "./coats"
import {currentEffect} from "./effectLoadout"
import {penColor} from "./effectInk"
import {binding,pendant,pennant} from "./equipmentInk"
import {afloat} from "./naval"
import {tips} from "./bladeDimensions"
import {bladeInk} from "./bladeInk"
import {currentSlash,paintSlash,slashHeld} from "./slashes"
import {crestPortrait,heroBody} from "./castArt"
import {lineHead} from "./lineHelm"
import {roadCoat,roadHead} from "./wardrobe"
import {layInk} from "./ink"
import {gallops} from "./folded"
import {ensemble,dressArm} from "./ensemble"
import {rideSeat,saddleLeg,seatOf,seatOfLook,seatReady,sleeveOf,riderReady,wholeRider} from "./riding"
import {future} from "./techSteel"
import {bound,specialTorso,armorChain,masterTorso,plateIndex,suitIndex} from "./master"
import {clothed,lamellar} from "./penFigure"
import {cartoonFighter,cartoonWeapon,lineShield,lineSuit} from "./marginArt"
import {newCrown} from "./legendTrail"
import {state} from "./state"
import {wornHead,wornHelm} from "./growth"
import {active,extras} from "./relics"
import {generalHorse,findOfficer,regalia,insignia,warhorse,type Officer} from "./officers"
import {headpiece,engravedHead} from "./portraits"
import {masks,grips,extraLooks} from "./registry"
import {family} from "./engine"
import {warrior} from "./warrior"
import {forge,protection} from "./forge"
import {penStroke,scrawl} from "./ink"
import {drawBow,sweep,ink,paper,red,blue,hatch as shade} from "./ink"
export function weapon(c:CanvasRenderingContext2D,id:string){
  if(state.rough)return cartoonWeapon(c,id)
  if(state.master||!["cutter","dragon","axe"].includes(id))return forge(c,id)
  c.save()
  c.strokeStyle="#1c1c24"
  c.lineWidth=1.15
  c.lineJoin="round"

  const detailed=c.getTransform().a**2+c.getTransform().b**2>5

  const steel=paper
  function line(d:string,color="#1c1c24",width=.45){
    c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))
  }
  function shape(d:string,fill:string|CanvasGradient=steel,hatch=0){
    const p=new Path2D(d)
    c.fillStyle=fill;layInk(c,p)

    if(detailed){
      const density=hatch||(fill===paper?0:1)
      if(density){
        const spacing=state.master?.58:density===2?.76:1.05
        shade(c,p,spacing,-.92,ink,72)
        if(density===2)shade(c,p,1.1,.87,ink,72)
      }
    }
    line(d,ink,detailed?.41:.82)
    if(detailed){c.save();c.translate(.17,-.18);c.globalAlpha*=.52;line(d,blue,.15);c.restore()}
  }
  function stud(x:number,y:number,r=.77){
    c.beginPath();c.arc(x,y,r,0,7);c.fillStyle="#faf7eb";c.fill()
    c.lineWidth=.4;c.strokeStyle="#1c1c24";c.stroke()
  }
  const silver="#faf7eb"
  if(id!=="cutter"){
    shape("M-11 -1.65H12V1.65H-11Z",id==="dragon"?"#1c1c24":"#1c1c2477",2)
    for(let i=-10;i<9;i+=2){
      line("M"+i+" -1.6l1.7 3.2","#1c1c24",.6)
      line("M"+i+" -1.4l1.2 2.5","#faf7eb",.23)
    }
    shape("M-15 0L-12 -2.6L-9 0L-12 2.6Z")
    stud(-12,0)
  }
  if(id==="cutter"){
    shape("M4 -2.95L48 -2.95L41 2.95H4Z","#1c1c2433",1)
    shape("M5 1.3L43 1.3L41 2.95H5Z",silver)
    line("M5 -2H45",silver,.8)
    for(let x=13;x<44;x+=5.5)line("M"+x+" -2.8l-5 5.5","#1c1c24",.38)
    shape("M-13 -1L-10 -3.8L5 -3.8L9 -1L8 3L4 4L-11 3.4Z",steel,1)
    shape("M-8 -1.7H3L4 0L3 1.5H-8Z","#1c1c24")
    shape("M-3 -2.2H1V2H-3Z","#1c1c2433",1)
    for(let x=-2.5;x<1;x+=.8)line("M"+x+" -2v4")
    stud(-10,0,1.1);stud(6,0)
    line("M-9 2.5H4",silver)
    line("M-9 3L-7 5H0L4 3M9 -1.5H43",blue,.25)
    shape("M3 3Q5 8 0 10Q4 5 1 3Z",steel,2)
    for(let x=12;x<40;x+=5.5)line("M"+x+" -2.5l-2 2.2",paper,.75)
  }else if(id==="axe"){
    shape("M6 -1.45H39L46 0L39 1.45H6Z",steel,1)
    for(let n=0;n<2;n++){
      shape("M26 0Q29 -9 18 -11Q30 -21 43 -11Q32 -10 35 0Z","#1c1c2433",2)
      shape("M18 -11Q30 -21 43 -11Q30 -16 18 -11Z",silver)
      shape("M29 -1L26 -10L30 -12L35 -10L32 -1Z","#1c1c2477",1)
      line("M28 -9L30 -11L33 -9L30 -5Z",silver,.52)
      line("M24 -11Q29 -14 37 -11","#1c1c24",.55)
      line("M24 -11Q29 -13 29 -8L30 -4L32 -8Q31 -12 38 -11M25 -10L27 -9M35 -10L33 -9",paper,.41)
      c.scale(1,-1)
    }
    shape("M22 0L26 -2.5H35L39 0L35 2.5H26Z",steel,1)
    for(const x of [26,30.5,35])stud(x,0)
    for(const x of [7,9,18,21])line("M"+x+" -2V2","#1c1c24",1)
  }else{
    shape("M4 -3L12 -7Q16 -4 19 -5L30 -4L32 -5L44 -3L55 0L44 3L32 5L30 4L19 5Q16 4 12 7L4 3Z","#1c1c2477",2)
    for(let n=0;n<2;n++){
      line("M9 -3L13 -5L18 -4L39 -3.4L53 0","#faf7eb",.82)
      line("M14 -3L22 -2L36 -2L45 -1","#bb2334",.6)
      shape("M-1 -10L4 -5L14 -7L10 -3L6 0L3 0L3 -4Z","#1c1c24",2)
      line("M1 -8L5 -4L12 -6","#faf7eb",.47)
      c.scale(1,-1)
    }
    line("M7 0L15 -1L21 1.6L26 -1.6L30 0H50M14 0L18 3M23 -3L27 1","#bb2334",.92)
    for(const n of [1,-1]){
      c.save();c.scale(1,n)
      shape("M-4 -12Q2 -5 6 -6L12 -10L9 -4L5 -2L1 -4Z",steel,2)
      line("M11 -4L17 -2L21 -3L25 -2L32 -3L44 -2",paper,.47)
      line("M-7 -1L-3 -3L0 -2",red,.46)
      c.restore()
    }
    shape("M2 0L6 -3L10 0L6 3Z","#bb2334")
    stud(6,0)
  }
  c.restore()
}
// A tempered blade in the drawn edition: thin tapering wisps along the edge and a few glints, no scribbled wires.
function honed(c:CanvasRenderingContext2D,rank:number,end:number,wind:number){
  const hue=rank>=5?red:blue
  c.save();c.fillStyle=hue
  for(let j=0;j<Math.min(3,rank-2);j++){
    const s=j%2?1:-1,a=end*(.5+j*.1),b=end+2+j*2,y=s*(5+j*1.6+Math.sin(wind*3+j*2)*.8)
    c.globalAlpha=.3-j*.05
    c.fill(new Path2D(`M${a} ${s*3}Q${(a+b)/2} ${y*1.7} ${b} ${y*.25}Q${(a+b)/2} ${y*1.35} ${a} ${s*3}Z`))
  }
  for(let j=0;j<Math.min(3,rank-3);j++){
    const x=end*(.62+j*.17),y=(j%2?1:-1)*(7+j),r=1.1+.5*Math.sin(wind*4+j*2.1)
    c.globalAlpha=.75
    c.fill(new Path2D(`M${x-r*1.8} ${y}Q${x} ${y} ${x} ${y-r*1.8}Q${x} ${y} ${x+r*1.8} ${y}Q${x} ${y} ${x} ${y+r*1.8}Q${x} ${y} ${x-r*1.8} ${y}Z`))
  }
  c.restore()
}
// How far each back lies from the common seat: folded paper, elephant, tiger and crane differ most.
const saddles:Record<number,[number,number]>={14:[2,1],15:[2,1],16:[2,1],17:[2,1],18:[-2.5,-1.5],19:[2,1],20:[2,1],21:[2,1],22:[2,1],23:[2,1],24:[2,1],25:[2,1],26:[2,1],27:[2,1]}
export function person(c:CanvasRenderingContext2D,skin:number,armor:number,id:string,pose=0,wind=0,motion?:{singleGrip?:boolean,orbitArm?:{angle:number,extension:number,paired:boolean},lean?:number,angle:number,length:number,width:number,coil:number,stride:number,sign:number,trail:number,echo:number,critical:boolean},armorId="",shieldId="bare",unit="",officer?:Officer,yellow=false,rank=0,helm=0){
  // A full outfit is an engraving, so its rider, horse and weapon are all drawn that way whatever the page style.
  if(armorId&&!officer&&!unit&&!state.master&&!state.rough&&(coatOf(skin)&&coatReady(coatOf(skin)!)||ensemble(coatOf(skin)??(skin===29?"axis":skin===30?"rift":"")))){
    state.master=true
    try{return person(c,skin,armor,id,pose,wind,motion,armorId,shieldId,unit,officer,yellow,rank,helm)}finally{state.master=false}
  }
  c.save()
  c.lineJoin=c.lineCap="round"
  const aboard=afloat()&&!!motion
  if(aboard&&officer?.mount)officer={...officer,mount:0}
  const player=!!armorId&&!officer&&!unit
  const seated=!aboard&&player&&active("mount")
  const lean=motion?.lean??0
  const mounted=state.master&&!state.rough&&(seated||unit==="기마병"||!!officer?.mount&&officer.mount!==6)
  const tilt=mounted?Math.max(-.21,Math.min(.39,lean*.65)):seated?Math.max(-.19,Math.min(.32,lean*.56)):0
  const runPhase=motion?.stride??0
  // Riders in the drawn edition sit in a saddle of their own; everyone else keeps the old short leg.
  const costume=player&&state.showSkin,metal=player?costume?seatOfLook(skin):seatOf(armorId,blue):-1
  const seatId=mounted?player?metal:seatOf("",officer?.color??(unit?red:blue)):-1,settled=seatId>=0&&seatReady(seatId),rise=settled?12.4:7
  if(mounted){
    c.rotate(-lean)
    const gait=Math.sin(state.time*23)*runPhase
    c.translate(0,-2.2*runPhase*Math.abs(Math.cos(state.time*23)))
    const mount=officer?.mount??0
    const horse=seated?state.horse:unit==="기마병"&&!officer?0:generalHorse(mount)
    // Mount and rider bound together; the rider sits on this animal's own saddle.
    if(!state.rough)bound(c,runPhase*(gallops(horse)?.5:1))
    c.translate(3,-2)
    warhorse(c,gait,horse,runPhase)
    const [sx,sy]=saddles[horse]??[2.4,-1.8]
    c.translate(-3+sx,2+gait*.68+sy)
    c.strokeStyle=ink;c.lineWidth=.32
    if(horse<5)c.stroke(new Path2D(`M${24.6-sx} ${-3-sy}Q17 3 6 -6M${24.6-sx} ${-3-sy}Q18 6 6 -5`))
    c.rotate(tilt);c.scale(.87,.96);c.translate(0,-rise)
    if(officer)regalia(c,{...officer,mount:0},wind,runPhase)
  }else{
    if(unit==="기마병")warhorse(c,Math.sin(wind*4))
    if(officer&&!state.rough){c.scale(officer.build,1);regalia(c,officer,wind,runPhase)}
  }
  if(seated&&!mounted){
    c.rotate(-lean)
    const gait=Math.sin(state.time*25)*runPhase
    const pony=false
    c.translate(0,-2+gait*.64)
    warhorse(c,gait,state.horse,runPhase)
    c.translate(pony?-3:-4,pony?1:0)
    c.rotate(tilt)
    c.translate(3,-6)
  }
  // A sold outfit rides as itself. Only looks without a figure of their own borrow a ready-made rider.
  const ownCoat=coatOf(skin),whole=mounted&&seated&&costume&&settled&&riderReady(skin)&&!(ownCoat&&coatReady(ownCoat))
  let fist:ReturnType<typeof wholeRider>|undefined,held:DOMMatrix|undefined
  if(whole){
    // Undo the squeeze meant for the old jointed body, then sit the single drawing down.
    c.translate(0,rise);c.scale(1/.87,1/.96)
    fist=wholeRider(c,skin,.018*Math.sin(wind*1.3)+.05*runPhase-.05*(motion?.coil??0),seatId,tilt);held=c.getTransform()
  }
  const geared=player&&!state.showSkin
  // The engraved edition already wears its cape in the drawing itself.
  if(geared&&active("cape")&&(!state.master||state.rough))pennant(c,state.time)
  if(player&&!whole)extras(c,state.time,runPhase>.25)
  if(armorId&&!officer&&!unit){
    if(state.showSkin){armor=0;helm=0;armorId="none"}else skin=21
  }
  const look=skin,coatId=coatOf(skin),coat=!state.rough&&!officer&&!unit&&!!coatId&&coatReady(coatId)
  if(player&&!coat&&!state.master&&!state.rough)witness.log?.add("pen:"+look)
  const rough=state.rough
  const tech=look===29||look===30,master=!rough&&state.master
  const special=master&&!unit&&!officer&&[2,9,10,11].includes(look)
  const road=!master&&!officer&&!unit&&!helm&&!armor&&[0,1,3,4,5,6,7,8,21].includes(look)
  const ownHead=master&&look>=0&&look<31&&!unit&&!officer&&!special&&!helm&&!armor
  const extra=extraLooks[look-22]
  const disguise=extra?findOfficer(extra[1]):look>=12&&look<20?findOfficer(masks[look-12]):undefined
  if(rough){
    if(officer?.mount)warhorse(c,wind,officer.mount===6?14:generalHorse(officer.mount))
    cartoonFighter(c,look,id,armorId,helm,shieldId,unit,officer??disguise,!!(seated||officer?.mount||unit==="기마병"),wind,(motion?.angle??(-.69+pose*1.65))+(seated?lean-tilt:0),motion?.length??.86,runPhase,motion?.coil??0,motion?.trail??0,geared,rank)
    c.restore();return
  }
  if(extra&&disguise&&!seated)c.scale(disguise.build,1)
  if(disguise&&!master)regalia(c,{...disguise,mount:0},wind,motion?.stride??0)
  if(master)skin=0
  else if(look===21)skin=0
  else if(look>=3)skin=look===3?0:1
  const black=skin===2?"#1c1c24":"#202051"
  function path(d:string,width:number,fill="",ink=black){
    c.strokeStyle=ink;c.lineWidth=width
    const p=new Path2D(d)
    if(fill===black||fill==="#1c1c24"){scrawl(c,p,black,13);c.lineWidth=.36}
    else if(fill){c.fillStyle=fill;layInk(c,p)}
    c.stroke(p)
  }
  function boot(){
    c.save();c.translate(-3,6);c.rotate(-tilt)
    path("M-4 -2Q2 -4 8 3L6 7L0 5L-6 2Z",.9,paper,ink)
    path("M-3 0L6 4M-1 3L4 5",.66,"",blue)
    path("M4 4L8 5L5 13L9 15L8 16H1L2 12Z",.84,ink,ink)
    path("M4 6L7 7M3 9L6 10M2 13L5 14",.57,"",paper)
    path("M-3 1L0 16Q4 18 9 16L7 13",.92,"",ink)
    path("M1 16H8",.56,"",paper)
    c.restore()
  }
  const grip=grips[id]
  const techKind=tech&&["검","도","창","언월도"].includes(family(id))?family(id):""
  const dressed=player&&!rough?ensemble(coatId||(look===29?"axis":look===30?"rift":"")):""
  const guarding=grip==="한손"&&shieldId!=="bare"
  const arm=motion?.orbitArm
  const ax=Math.cos(arm?.angle??0),ay=Math.sin(arm?.angle??0)
  if(grip==="쌍수"&&!motion?.singleGrip){
    c.save()
    if(fist)c.translate(fist.x+7,fist.y-1)
    if(arm?.paired){c.translate(-2-ax*14,-4-ay*14);c.rotate(arm.angle+Math.PI)}else{
    c.translate(skin===2?-12:-17,skin===2?-3:5-(motion?.stride||0)*9)
    c.rotate(2.8-(motion?.stride||0)*.45-(motion?.echo||0)*2.3)
    }
    c.scale(arm?.paired?.95:.68,.72)
    if(dressed&&dressArm(c,dressed,id)){}else if(techKind&&master)future(c,techKind,look===30,0)
    else forge(c,id,true)
    c.restore()
  }
  if(fist)c.translate(fist.x,fist.y)
  else if(skin===2){
    if(seated)boot()
    warrior(c,wind,motion?.stride||0,motion?.coil||0,armorId,helm,seated,arm?.angle)
  }else{
    if(!road&&!master&&look>3&&look!==21&&!disguise){
      const cloak=look===5||look===7||look===11?red:look===4||look===8||look===20?blue:ink
      const fabric=look===10||look===5?paper:cloak
      c.save()
      c.translate(-2,-6)
      c.rotate(wind*.12+(motion?.stride||0)*.26)
      if(look!==5&&!(armorId&&!state.showSkin&&active("cape"))){
        path("M3 0Q-13 -6 -22 5L-16 3L-31 13L-23 11L-28 17Q-14 10 1 10Z",.75,fabric)
        path("M-3 1Q-13 1 -24 10M-5 4L-18 10M-7 8L-20 13",.6,"",look===10?blue:paper)
      }
      if(!armor&&!seated){
      path("M-5 2L3 0L5 12L13 19L-1 16L-7 23L-6 17L-17 21L-6 10Z",1,look===8?blue:paper)
      shade(c,new Path2D("M-5 2L3 0L5 12L12 18L0 14L-16 20L-6 10Z"),1.18,-.68,ink,24)
      path("M-6 1L1 8L3 2M-8 9L5 8M-7 10Q-18 8 -28 14",1.35,"",cloak)
      }
      c.restore()
    }else if(!road&&!master&&!disguise&&!officer&&(skin||armor>1)&&!(geared&&active("cape"))){
      for(let i=0;i<3;i++){
        const y=wind*6+i*4
        path("M0 -8Q-14 "+y+" -30 "+(y-7)+"Q-18 "+(y+8)+" 0 -3",.7,blue)
      }
    }
    const w=(motion?2.05:1.72)+skin*.61
    const run=motion?.stride||0,coil=motion?.coil||0
    const slash=motion?.trail||0
    const drive=Math.max(0,-coil)*5+slash*3
    const crouch=Math.max(0,coil)*4
    const color=road&&(look===6||look===4)?ink:special?(look===10?paper:ink):officer?.color??disguise?.color??(unit?red:look===11||look===5||look===30?red:blue)
    const detail=Math.abs(c.getTransform().a)+Math.abs(c.getTransform().b)>2.65
    const draw=(pts:number[][],seed:number,weight=w)=>{
      if(seed===63||pts.length<3)penStroke(c,pts,weight,black,seed)
      else {
        const leg=seed===11||seed===39
        if(!master||!armorChain(c,seed===11?pts.slice(1):pts,leg,metal>=0?sleeveOf(metal):""))clothed(c,pts,seed,color,detail)
        if(geared&&!master){
          const i=leg?pts.length-2:pts.length-1
          binding(c,leg?"boots":"gloves",pts[i][0],pts[i][1],pts[i-1][0],pts[i-1][1])
        }
      }
    }
    const riding=!aboard&&(officer?.mount||unit==="기마병"||(!unit&&!officer&&!!armorId&&active("mount")))
    if(coat){}else if((seated||master&&riding)&&!road){
      if(!settled)draw([[-1,-7],[-3,6]],11)
    }else if(riding){
      draw([[-1,-7],[-4,5],[4,7],[1,14],[5,14]],11)
      draw([[-4,5],[-8,8],[-6,12]],39)
    }else{
    if(!motion&&!pose){
      draw([[-1,-7],[-2,6],[-9,12],[-13,21],[-9,21]],11)
      draw([[-2,6],[6,12],[5,21],[10,21]],39)
    }else{
    draw([[-1,-7],[-4-drive*.3,7+crouch],[-13-drive,11+run*3],[-19-run*5-drive,19-run*9],[-15-run*5-drive,19-run*9]],11)
    draw([[-4-drive*.3,7+crouch],[6+drive,10-run*6+crouch],[10-run*10+drive,20-run*5],[15-run*10+drive,20-run*5]],39)
    }
    }
    if(coat){}
    else if(arm?.paired)draw([[-2,-5],[-3-ax*7+ay*4,-5-ay*7-ax*4],[-2-ax*14,-4-ay*14]],17)
    else if(guarding)draw([[-1,-5],[-6,2],[9,4]],17)
    else if(mounted&&grip==="한손")draw([[-2,-6],[0,0],[7,-2]],17)
    else if(grip!=="양손"&&!coat)draw([[-1,-5],[-12-drive*.6,-2+coil*5],[-17-drive,5-run*9-slash*7]],17)
    if(road)roadCoat(c,look,!!riding,wind,run)
    if(coat&&mounted){c.save();c.translate(5,rise-7);c.scale(1/.87,1/.96);c.rotate(-tilt);coatLeg(c,coatId!,Math.sin(state.time*23)*runPhase);c.restore()}
    else if(settled){c.save();c.translate(costume?-1.5:0,rise);c.scale(1/.87,1/.96);c.rotate(-tilt);rideSeat(c,seatId);c.restore()}
    const wholeLook=master&&!unit&&!officer&&!helm&&!armor&&look>=0&&look<31&&player
    if(coat)coatBody(c,coatId,!!riding,wind,run,coil)
    const painted=coat?true:wholeLook&&heroBody(c,look,!!riding,wind,run,coil)?true:road?true:special?specialTorso(c,look,!!riding,wind,run,coil):master&&masterTorso(c,tech?(look===29?30:31):geared&&!disguise?suitIndex(armorId):plateIndex(look,unit,yellow,helm,officer??disguise),!!riding,wind,run,coil,ownHead||!!helm)
    if(painted&&!master&&armor&&player&&!state.showSkin){c.save();c.translate(-1,0);protection(c,armorId,18);c.restore()}
    if(!painted){
    if(!armor&&!officer?.bare&&look!==23){
      lamellar(c,color,!!riding,detail,look===21||look===0&&!unit)
      if(look===20||disguise&&disguise.name!=="제갈량"){
        c.save();c.translate(-2,0);lineSuit(c,disguise?.armor??"yun",19);c.restore()
      }
    }
    if(officer?.bare||look===23&&!unit&&!officer){path("M-12 -7Q-9 -12 -3 -7L7 -8L5 6H-7Z",1.3,paper);path("M-10 -5L-3 0L4 -4M-3 0V4M-8 5H7",1,"",ink)}else if(armorId&&armor){c.save();c.translate(-2,1);path("M-8 -7L-4 -9H5L9 -6L7 5L1 9L-7 6Z",.5,paper,ink);lineSuit(c,armorId,21);c.restore()}else if(armor){
      const metal=["","#1c1c2433","#1c1c2433","#1c1c24"][armor]
      path("M-8 -6L4 -7L6 2L-3 9L-10 4Z",1.1,metal)
      path("M-11 -8L-4 -9L-2 -4L-12 -1ZM2 -8L6 -9L10 -4L5 -2Z",1.1,metal)
      path("M-8 -1L-3 2L4 -2M-8 2L-3 5L4 1",.7,"","#faf7eb")
      if(c.getTransform().a**2+c.getTransform().b**2>3){
        shade(c,new Path2D("M-9 -4L-2 0L-3 8L-10 4Z"),.95,-.85,ink,18)
        shade(c,new Path2D("M-2 0L5 -5L6 2L-3 8Z"),1.1,.76,ink,18)
        shade(c,new Path2D("M-11 -8L-4 -9L-2 -4L-12 -1ZM2 -8L6 -9L10 -4L5 -2Z"),.7,.9,ink,18)
        path("M-10 -7L-6 -8L-4 -5M3 -7L5 -8L8 -5",.65,"",paper)
      }
      if(armor===3)path("M-10 -7L-14 -14L-6 -9M5 -8L9 -14L9 -6",1,metal)
    }
    }
    if(geared&&!master)pendant(c,wind)
    if(seated&&!painted){
      boot()
      if(geared)binding(c,"boots",1,18,3,10)
    }
    if(settled||coat&&mounted){}
    else if(mounted&&!road){c.save();c.translate(0,7);c.scale(1/.87,1/.96);c.rotate(-tilt);c.scale(.84,.84);c.translate(0,-5);if(!armorChain(c,[[-3,5],[5,9],[2,18]],true))saddleLeg(c,blue);if(geared&&!master)binding(c,"boots",2,18,5,9);c.restore()}
    else if(painted&&riding&&!road)draw([[-3,-4],[-2,4],[5,6],[2,13],[6,13]],11)
    let handX=arm?1+ax*(12+arm.extension):13-coil*8+slash*1.8
    let handY=arm?-5+ay*(12+arm.extension):(mounted?-4:seated?-6:-1)-coil*11+slash*Math.sin(motion?.angle??0)*4
    if(coat){[handX,handY]=coatHand(coatId,handX,handY,coil,!!riding,wind,run);coatArm(c,coatId,handX,handY,coil,!!riding,wind,run)}
    else draw([special?[-2,-6]:[1,-6],arm?[handX*.5-ay*4,(handY-6)*.5+ax*4]:[special?1:5-coil*7,(special?1:painted?3:1)+coil*3-slash*3],[handX,handY]],46)
    if(grip==="양손"&&!coat)draw([[painted?5:-3,-5],[painted?7:-6,3],[handX-5*ax,handY+(arm?-5*ay:2)]],17)
    c.save()
    if(coat||wholeLook&&painted){}
    else if(ownHead&&painted){c.translate(1,(riding?-13:-14)+coil);crestPortrait(c,look)}
    else if(road)roadHead(c,look,wind)
    else if(painted&&helm){
      // The helmet leans with the chest and sits on a wrapped neck, never above it.
      c.translate(0,(riding?2.5:1.7)+coil*1.4);c.rotate(.035*wind+.07*run)
      if(!wornHead(c,helm)){
      const neck=new Path2D("M-3.4 -13L-5 -8Q0 -4.6 5.4 -8.2L4.2 -13Z")
      c.fillStyle=paper;c.fill(neck);shade(c,neck,.42,-.5,ink,16);shade(c,neck,.5,.75,ink,14)
      path("M-3.4 -11L-5 -8Q0 -4.6 5.4 -8.2L4.2 -11",.55,"",ink)
      wornHelm(c,helm)}
    }
    else if(painted&&!ownHead){
      if(tech){
        const band=new Path2D("M-6.4 -14Q-2.6 -16.6 3 -16Q6.4 -15.4 7.4 -14Q4 -12.6 0 -12.9Q-3.6 -12.6 -6.4 -14Z"),tint=look===29?blue:red
        c.fillStyle=paper;c.fill(band);shade(c,band,.34,-.5,tint,14);shade(c,band,.42,.75,tint,14);shade(c,band,.7,1.5,ink,12)
        path("M-6.4 -14Q-2.6 -16.6 3 -16Q6.4 -15.4 7.4 -14Q4 -12.6 0 -12.9Q-3.6 -12.6 -6.4 -14Z",.42,"",ink)
        path("M-1 -15.3Q3 -15.7 5.4 -14.4",.3,"",paper)}
    }else if(helm||look===20){
      wornHelm(c,helm||7,disguise?.name==="관우")
      if(disguise?.name==="관우")path("M-5 -11Q0 -7 7 -11Q12 3 -2 15L2 7L-6 12Q-1 2 -5 -11Z",.9,ink,ink)
    }else if(engravedHead(c,officer?masks.indexOf(officer.name)+12:look)){
      // The engraved portrait contains its own headwear, beard and ribbons.
    }else if(officer)insignia(c,officer,wind)
    else if(disguise&&!master&&look>=22&&look<29){c.save();c.translate(1,-14);lineHead(c,look);c.restore()}
    else if(disguise){
      insignia(c,disguise,wind)
      if(extra&&extra[1]!=="조조"&&extra[1]!=="유비"){c.save();c.translate(1,-14);newCrown(c,[14,15,11,16,17,18,19][look-22]);c.restore()}
    }
    else if(tech){
      path("M-7 -16L-3 -22L5 -21L9 -15L6 -8L2 -6L-5 -10Z",1,paper,ink)
      path("M-7 -15L-4 -18L9 -16L5 -12L-1 -13L-10 -10Z",.7,look===29?blue:red,ink)
      path("M1 -20L-12 -26L-6 -20L-17 -21L-5 -16",.75,ink,ink)
    }else if(look===10){
      path("M-5 -9Q-10 -23 2 -22Q10 -21 7 -10Q0 -4 -5 -9Z",.8,paper,ink)
      path("M-3 -7C-16 -11 -10 -19 -22 -14Q-26 -11 -20 -11Q-13 -11 -18 -15M-6 -10Q-10 -20 -16 -17Q-24 -17 -28 -10M-6 -7Q-4 1 4 2",.83,"",blue)
      for(let j=0;j<8;j++){c.beginPath();c.arc(-6+j,-6+7*Math.sin(j*.24),1.13,0,7);c.fillStyle=ink;c.fill()}
    }else if(look===21){
      path("M-6 -16Q-6 -23 2 -22Q10 -21 8 -13Q7 -7 2 -6Q-6 -7 -6 -16Z",1.15,paper,ink)
      path("M-6 -16Q-1 -19 9 -17L8 -20Q2 -23 -6 -19L-12 -16L-8 -16L-11 -12Z",.7,paper,ink)
      path("M-6 -17Q1 -21 8 -19M-4 -16L-3 -13M-5 -14L-4 -11",.55,"",blue)
    }
    else if(look>=2){c.beginPath();c.arc(1,-14,7.1,0,7);c.fillStyle=paper;c.fill();headpiece(c,look)}
    else {
    c.beginPath();c.arc(1,-14,8,0,7);c.fillStyle=paper;c.fill()
    const ring=Array.from({length:23},(_,i)=>[1+8*Math.cos(i*.31),-14+8.1*Math.sin(i*.31)])
    draw(ring,63,w*.76)
    if(skin){
      path("M-7 -16L8 -18M-6 -16Q-13 -22 -19 -17T-30 -17",2.4,"",blue)
    }
    }
    c.restore()
    if(!officer&&!painted&&unit&&yellow){
      const cloth="M-9 -16L-6 -23L3 -25L10 -18L8 -15L-7 -15L-17 -10L-15 -15L-23 -12L-13 -19Z"
      path(cloth,1.05,paper,ink);shade(c,new Path2D(cloth),1.05,-.58,red,27)
    }else if(!officer&&!painted&&unit){
      const heavy=unit==="철퇴병"||unit==="도끼병",guard=unit==="방패병"||unit==="등갑병",spear=unit==="창병"||unit==="장창병",flank=unit==="쌍도병"||unit==="갈고리병"
      const dome=spear?"M-11 -15L0 -26L11 -16L5 -14Z":flank?"M-9 -14L-6 -21L6 -22L9 -16Z":"M-10 -14Q-9 -24 0 -24Q9 -24 10 -15Z"
      path(dome,1.05,paper,ink)
      shade(c,new Path2D(dome),1.22,-1.02,ink,32)
      path("M-10 -14L-7 -21L-2 -23L-4 -17L9 -16L11 -14L-4 -13L-5 -7L-10 -8Z",.95,ink,ink)
      path("M-7 -17L6 -17M-8 -12L-5 -11",.68,"",paper)
      path("M-1 -23L2 -17L0 -15L-2 -17Z",.8,red,red)
      if(guard||heavy){
        path("M0 -13L10 -14L7 -7L2 -5Z",.85,ink,ink)
        path("M2 -12L8 -12M3 -10L4 -7M6 -10L6 -8",.85,"",paper)
      }
      if(heavy)path("M-6 -20Q-14 -22 -14 -28Q-13 -19 -9 -17ZM6 -20L11 -27L9 -18Z",1.4,ink)
      else if(flank)path("M-5 -17Q-16 -22 -23 -14L-15 -17L-9 -14L-15 -11L-5 -15Z",.9,red,red)
      else path(spear?"M0 -24Q6 -31 -2 -34L-5 -29Z":"M0 -23Q-3 -29 -14 -23L-8 -24L-12 -21Z",.92,red,red)
      path("M-6 -6L-1 -4L5 -6L2 -3L-3 -2Z",.85,red,red)
    }
    c.translate(handX,handY)
  }
  if(fist)c.rotate(lean-tilt)
  else if(mounted){c.scale(1/.87,1/.96);c.rotate(lean-tilt)}
  else if(seated)c.rotate(lean-tilt-(motion?0:.18))
  const resting=skin===2&&motion&&!motion.trail&&!motion.coil&&!motion.stride&&Math.abs(motion.angle+.69)<.01
  c.rotate(resting?.38:motion?.angle??(skin===2?(pose?-.18:.56):-.69+pose*1.65))
  const worn=player?currentSlash():"pen",cut=worn==="first"?"pen":worn
  if(cut!=="pen"&&motion&&motion.trail>0&&c.globalAlpha>.6){
    if(!slashHeld()){
      const r=(tips[id]?.[state.rough?0:state.master?2:1]??48)*motion.length*.95
      c.save();c.rotate(motion.sign*-1.2);paintSlash(c,cut,r,r*(family(id)==="창"?.5:.92),motion.sign,.16+.72*(1-Math.min(1,motion.trail)),3);c.restore()
    }
  }else if(motion&&motion.trail>0&&c.globalAlpha>.6){
    const pen=player?currentEffect("pen"):"default"
    const tint=penColor(pen,motion.critical||id==="dragon"?red:id==="axe"?ink:blue)
    const radius=(tips[id]?.[state.rough?0:state.master?2:1]??48)*motion.length
    if(motion.echo>0){
      c.save()
      c.rotate(-1.5)
      c.globalAlpha*=.58
      sweep(c,radius*.94,1,motion.echo,tint,false,false)
      c.restore()
    }
    if(player||officer)bladeInk(c,id,radius,motion.sign,motion.trail,pen)
    sweep(c,radius*.91,motion.sign,motion.trail*(id==="skyji"||id==="moon"?.52:1),id==="skyji"?penColor(pen,red):tint,id==="axe"||id==="dragon"||family(id)==="언월도",family(id)==="창")
  }
  c.scale(motion?.length??(skin===2&&!pose?.69:.85+pose*.42),motion?.width??.85)
  if(rank>=3&&master)honed(c,rank,["창","언월도"].includes(family(id))?61:42,wind)
  else if(rank>=3){
    const end=["창","언월도"].includes(family(id))?61:42
    const hue=rank>=5?red:blue
    for(let j=0;j<Math.min(5,rank-2);j++){
      c.save()
      c.globalAlpha*=.68-j*.14
      c.strokeStyle=hue;c.lineWidth=.9
      const y=Math.sin(wind*3+j*2)*4
      c.stroke(new Path2D("M4 1Q18 "+(y-10)+" 31 "+y+"T"+end+" -3"))
      if(rank>=4){
        c.translate(12+j*13+wind*3,y-5)
        c.stroke(new Path2D("M-2 0H2M0 -3V3"))
      }
      c.restore()
    }
  }
  if(!officer&&unit==="궁병")drawBow(c)
  else if(dressed&&dressArm(c,dressed,id)){}
  else if(techKind&&master)future(c,techKind,look===30,motion?.trail??0)
  else if(grip==="쌍수")forge(c,id,true)
  else weapon(c,id)
  if(!master&&(skin===2||grip==="양손")){
    c.fillStyle=ink
    for(const x of grip==="양손"?[-5,0]:[0]){
      c.beginPath();c.ellipse(x,0,1.55,2.25,-.4,0,7);c.fill()
      c.strokeStyle=paper;c.lineWidth=.34;c.stroke()
    }
  }
  if(fist&&held){c.setTransform(held);fist.grip()}
  c.restore()
  if(guarding){
    c.save()
    c.translate((master?seated?9:12:seated?6:10)+(motion?.coil||0)*3,master?seated?1:4:seated?-2:3)
    c.rotate(-.15)
    if(master)protection(c,shieldId,14.5);else lineShield(c,shieldId,21)
    c.restore()
  }
}
