import "./champions"
import {gauge} from "./gauge"
import {paintBrute,paintFalls,paintFront,paintLoot} from "./brutes"
import {paintAura,warmAura} from "./aura"
import {hunting} from "./hunt"
import {disarmed,headOf,nameOf,night,pencil,paintTricks,paintGhost,paintSouls,paintShades,paintDark,turnOver,paintGate,blackPage,shadowBody,chief} from "./night"
import {paintEnsemble} from "./ensemble"
import {currentDesk} from "./desk"
import {paintDamage} from "./damage"
import {paintGuard} from "./guard"
import {paintGore,paintStains} from "./gore"
import {paintFelled} from "./felled"
import {paintGoal,paintGoalTop} from "./goals"
import {lastWar,paintLastField,paintMarch} from "./lastwar"
import {effectFont} from "./effectPaper"
import {currentEffect} from "./effectLoadout"
import {drawImpact,penColor,penMaterial} from "./effectInk"
import {moonReleased} from "./cinema"
import {afloat,skiff,rapids} from "./naval"
import {surge} from "./inkPressure"
import {paintScars,graze} from "./scars"
import {sketchProps,chapterScene as sceneForCuts} from "./drama"
import {site as obstacle} from "./battlefield"
import {barricades as barriers} from "./engine"
import {plate,fieldReady,land} from "./fieldArt"
import {tips} from "./bladeDimensions"
import {inSwing} from "./engine"
import {paintPressure,paintPressureHint} from "./pressure"
import {bladeInk} from "./bladeInk"
import {clock,hand,flows,groundMark,pulling} from "./forms"
import {classic,currentSlash,holdSlash,paintSwing,swingOf,trackSwing} from "./slashes"
import {paintSiege} from "./siege"
import {camp,memorial} from "./wancheng"
import {paintScene,paintVerdict} from "./drama"

import {shaken} from "./reputation"
import {paintFocus,paintRelease,strength} from "./focus"
import {scratch} from "./marginArt"
import {orbit,spinning} from "./spin"
import {spinGuide,spinInk,spinPose} from "./spinArt"
import {emblem} from "./regalia"
import {paintBlows,paintFinish} from "./blows"
import {paintOutburst,outburst} from "./release"
import {paintQi} from "./swordqi"
import {paintMyth,paintDeeds,deedLive} from "./myth"
import {paintFuryFloor} from "./fury"
import {paintMarks} from "./edges"
import {paintPosture,staggered} from "./posture"
import {amount} from "./growth"
import {findOfficer,escortOfficer} from "./officers"
import {paintMission,rescue,parcel,task} from "./missions"
import {drillText} from "./rush"
import {paintPlan,plan} from "./plans"
import {drawArt} from "./signature"
import {paintSpatter,paintFallen,paintCuts} from "./warfx"
import {paintSite} from "./battlefield"
import {duelAI,paintTactics,paintDuelCue} from "./tactics"
import {battles} from "./story"
import {pullVector} from "./input"
import {active} from "./relics"
import {loan} from "./loan"
import {dashTrail} from "./trails"
import {family,strokes,thrustBeat,spearSlope,gates,terrain,foldHalf,poolRadius} from "./engine"
import {hatch} from "./ink"
import {rush,paintWar} from "./rush"
import {page} from "./pages"
import {penStroke,pitSketch,ink,blue,red,paper} from "./ink"
const pits=new Map<boolean,HTMLCanvasElement>()
import {bladePulse,camera,motion,accents,bars,locked} from "./cinema"
import {person} from "./art"
import {swift} from "./swift"
import { state } from "./state"
import { grips, WEAPONS, SKINS, ARMORS } from "./registry"
import type { Fighter } from "./types"
import { getStats } from "./shop"

export const canvas = document.querySelector<HTMLCanvasElement>("#gameCanvas")!
const ctx = swift(canvas.getContext("2d")!)

export function resizeCanvas() {

  const rect=canvas.parentElement!.getBoundingClientRect()
  const scale=Math.min(rect.width/380,rect.height/580)
  canvas.style.width=380*scale+"px"
  canvas.style.height=580*scale+"px"
  canvas.width=760;canvas.height=1160
  // The black notebook is one sheet: the shell rules itself with the very lines of the canvas.
  const shell=canvas.closest<HTMLElement>(".app-shell"),a=canvas.getBoundingClientRect(),b=shell?.getBoundingClientRect()
  if(shell&&b&&a.width){const at=(k:string,v:number)=>shell.style.setProperty(k,v.toFixed(2)+"px");at("--mx",a.left-b.left-shell.clientLeft+41.5*scale);at("--line",scale);at("--gap",26*scale);at("--top",a.top-b.top-shell.clientTop+9.5*scale)}
  ctx.setTransform(2,0,0,2,0,0)
}

function drawPaperArena() {
  const w = state.viewW;
  const h = state.viewH;
  const margin = 24;
  const {top,bottom,left,right,half}=gates

  // The underworld has its own black paper; a bought sheet would leave holes that turn white.
  const sheet=night.on?"":currentDesk("page")
  if(night.on)blackPage(ctx)
  else if(sheet)ctx.clearRect(-60,-60,w+120,h+120)
  else{ctx.fillStyle = "#faf7eb";ctx.fillRect(0, 0, w, h);}

  ctx.strokeStyle = "rgba(25,72,151,0.18)";
  ctx.lineWidth = 1;
  if(!sheet&&!night.on){ctx.beginPath();for (let y = 36; y < h; y += 26) {ctx.moveTo(0, y); ctx.lineTo(w, y);}ctx.stroke();}

  ctx.strokeStyle = "rgba(187,35,52,0.32)";
  if(!night.on&&(!sheet||sheet==="grid")){ctx.beginPath(); ctx.moveTo(margin + 18, 0); ctx.lineTo(margin + 18, h); ctx.stroke();}

  if(state.crowd>=15){
    for(const x of [47,333]){
      ctx.save();ctx.translate(x,45);ctx.scale(x===47?1:-1,1)
      ctx.globalAlpha=.68
      penStroke(ctx,[[0,44],[0,-6]],1.4,ink,98)
      const banner=new Path2D("M0 0Q13 -4 27 3L20 10L27 17Q13 11 0 16Z")
      ctx.fillStyle=paper;ctx.fill(banner);ctx.strokeStyle=red;ctx.lineWidth=1.1;ctx.stroke(banner)
      hatch(ctx,banner,1.6,.93,red,40)
      ctx.restore()
    }
  }
  paintLastField(ctx)
  if(night.on)paintGate(ctx)
  else if(state.mode==="rush"){paintFront(ctx,1);ctx.save();ctx.globalAlpha=.24;ctx.translate(190,63);land(ctx,(hunting()?.land??["tent","city","snow","forest","blaze"][rush.wave%5]) as "tent");ctx.restore()}
  state.stains.forEach(st => {
    ctx.fillStyle = st.color;
    ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
  });

  paintStains(ctx)
  for(const t of terrain){
    ctx.save();ctx.translate(t.x,t.y)
    if(state.master&&fieldReady()){
      if(t.kind==="ink")plate(ctx,"ink",poolRadius*2,poolRadius*2)
      else{ctx.rotate(t.sign*Math.PI/4);plate(ctx,"fold",foldHalf*2,21);penStroke(ctx,[[-foldHalf,0],[0,0],[foldHalf,0]],1.4,blue,4);penStroke(ctx,[[-15,-17],[0,-6],[14,-19],[13,-12]],1.3,blue,5)}
    }else if(state.rough){
      const line=scratch(ctx)
      if(t.kind==="ink")line("M-24 -8Q-33 9 -13 18Q-9 34 4 17Q32 24 22 0Q33 -20 8 -17Q-6 -35 -10 -15ZM-14 8L6 -11L-2 6L12 -3",blue,2,paper)
      else line("M-32 0L-14 -9L29 0L12 8ZM-26 0H27M7 -7L17 -11L17 -4",blue,1.8,paper)
    }else if(t.kind==="ink"){
      const pool=new Path2D("M-26 -5Q-27 -19 -13 -21C4 -33 8 -20 21 -19Q31 -10 25 2Q32 22 10 23Q-9 33 -14 21Q-32 17 -26 -5Z")
      ctx.scale(poolRadius/27,poolRadius/27)
      ctx.fillStyle=blue+"20";ctx.fill(pool)
      hatch(ctx,pool,2.3,-.67,blue+"99",40)
      hatch(ctx,pool,3.4,1.2,blue+"66",40)
      ctx.strokeStyle=blue;ctx.lineWidth=.82;ctx.stroke(pool)
      ctx.fillStyle=blue
      for(const [x,y,r] of [[-22,-23,2],[15,26,1.8],[-30,12,1],[27,-21,1.2],[-26,-20,1]]){
        ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()
      }
      penStroke(ctx,[[-18,-1],[-11,5],[-18,11]],1.5,blue,3)
      penStroke(ctx,[[-9,-1],[-2,5],[-9,11]],1.5,blue,4)
    }else{
      ctx.rotate(t.sign*Math.PI/4)
      const flap=new Path2D("M-32 0L-13 -8L32 0L15 6Z")
      ctx.fillStyle=paper;ctx.fill(flap);ctx.strokeStyle=ink;ctx.lineWidth=.8;ctx.stroke(flap)
      hatch(ctx,new Path2D("M-32 0H32L15 6Z"),1.2,.93,ink,40)
      penStroke(ctx,[[-foldHalf,0],[0,0],[foldHalf,0]],1.5,ink,5)
      penStroke(ctx,[[-15,-18],[0,-6],[14,-19]],1.15,blue,9)
      penStroke(ctx,[[8,-18],[14,-19],[13,-13]],1.25,blue,8)
    }
    ctx.restore()
  }
  state.holes.forEach(hole => {
    ctx.save()
    ctx.translate(hole.x,hole.y)
    const r=hole.r*2
    if(plate(ctx,"pit",r*1.36,r*1.36)){ctx.restore();return}
    if(state.rough){ctx.scale(r/32,r/32);scratch(ctx)("M-14 0C-15 -24 25 -14 14 6C3 25 -24 7 -11 -8Q7 -25 13 3L-8 6L10 -7L-7 -5L5 8",ink,2.8,paper)}else {if(!pits.has(state.master))pits.set(state.master,pitSketch());ctx.drawImage(pits.get(state.master)!,-r,-r,r*2,r*2)}
    ctx.restore()
  })
  if(!night.on)fence(ctx)
}
// The wall of the page is thirty-six pen strokes that stay the same for minutes. While the camera rests it is laid down from a print made
// at exactly the size of the page, dot for dot the same; while the camera moves, or a gate is moving, it is drawn stroke by stroke.
let fenced:{key:string,seen:number,made?:string,cv?:HTMLCanvasElement}={key:"",seen:0}
function fence(c:CanvasRenderingContext2D){
  const {top,bottom,left,right,half}=gates,key=[top,bottom,left,right,half,state.rough,state.master].join(),m=c.getTransform()
  if(fenced.key!==key)fenced={key,seen:0,cv:fenced.cv,made:fenced.made}
  if(++fenced.seen<4||m.a!==2||m.d!==2||m.b||m.c||m.e||m.f){pickets(c);return}
  let cv=fenced.cv
  if(!cv||fenced.made!==key){
    cv??=Object.assign(document.createElement("canvas"),{width:760,height:1160})
    const g=cv.getContext("2d")!;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,760,1160);g.setTransform(2,0,0,2,0,0);pickets(g);fenced.cv=cv;fenced.made=key
  }
  // Only the four edges have anything on them.
  c.save();c.setTransform(1,0,0,1,0,0)
  for(const [x,y,w,h] of [[0,0,760,80],[0,1080,760,80],[0,80,80,1000],[680,80,80,1000]])c.drawImage(cv!,x,y,w,h,x,y,w,h)
  c.restore()
}
function pickets(ctx:CanvasRenderingContext2D){
  const {top,bottom,left,right,half}=gates
  const wall=(pts:number[][],seed:number)=>state.rough?scratch(ctx)("M"+pts.map(p=>p.join(" ")).join("L"),ink,1.9):penStroke(ctx,pts,2.3,ink,seed)
  wall([[24,left-half],[24,24],[top-half,24]],13)
  wall([[top+half,24],[356,24],[356,right-half]],26)
  wall([[356,right+half],[356,556],[bottom+half,556]],81)
  wall([[bottom-half,556],[24,556],[24,left+half]],21)
  if(half<=0)return
  ctx.save()
  ctx.fillStyle="rgba(187,35,52,.25)"
  ctx.fillRect(top-half,18,half*2,12)
  ctx.fillRect(bottom-half,550,half*2,12)
  ctx.fillRect(18,left-half,12,half*2)
  ctx.fillRect(350,right-half,12,half*2)
  ctx.strokeStyle=red;ctx.lineWidth=2.6
  ctx.setLineDash([6,5])
  ctx.strokeRect(top-half,21,half*2,6)
  ctx.strokeRect(bottom-half,553,half*2,6)
  ctx.strokeRect(21,left-half,6,half*2)
  ctx.strokeRect(353,right-half,6,half*2)
  ctx.restore()
}


// One of the horsemen who only cross the page.
function charger(c:CanvasRenderingContext2D,dir:number,i:number){c.scale(dir,1);person(c,0,1,"silver",0,Math.sin(state.time*9+i),{angle:-.1,length:1.1,width:1,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false},"","bare","기마병")}
// Whoever plays must find himself at a glance: one clean ring under his feet, over the blood and the crowd, under his own figure.
function underfoot(f:Fighter){
  if(f.squash===0||f.hp<=0||afloat())return
  const wide=active("mount")?37:21,y=f.y+(active("mount")?25:21)
  ctx.save();ctx.beginPath();ctx.ellipse(f.x,y,wide,wide*.3,0,0,Math.PI*2)
  ctx.globalAlpha=.5;ctx.fillStyle=paper;ctx.fill();ctx.globalAlpha=.95;ctx.lineWidth=5;ctx.strokeStyle=paper;ctx.stroke()
  ctx.lineWidth=2.4;ctx.strokeStyle=blue;ctx.stroke();ctx.restore()
  // The very first page has nobody else to explain it: the one rule stands right under him until the first blow lands.
  if(loan.on&&!rush.count){ctx.save();ctx.font="bold 19px Gaegu";ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle=paper;ctx.fillStyle=blue;const x=Math.max(110,Math.min(270,f.x)),ty=Math.min(545,y+34);ctx.strokeText("당겼다 놓으면 돌진!",x,ty);ctx.fillText("당겼다 놓으면 돌진!",x,ty);ctx.restore()}
}
// The wearer and what drifts round him.
function auraRound(f:Fighter){
  underfoot(f)
  const look=getStats().skin.look,ring=(front:boolean)=>{ctx.save();ctx.translate(f.x,f.y);paintAura(ctx,look,front,f.vx,f.vy);ctx.restore()}
  if(f.squash!==0&&state.mode!=="battle")ring(false)
  drawFighter(f,true)
  if(f.squash!==0&&state.mode!=="battle")ring(true)
}
let rested:{angle:number,at:number}|undefined
// Bend of the back, depth of the knees, height off the ground, length of the step.
function carry(act:string,q:number,h:number):[number,number,number,number]{
  const arc=Math.sin(Math.PI*h),full=Math.sin(Math.PI*q)
  if(act==="rise")return [.34-.72*Math.min(1,h*1.15),.95-1.5*h,7*full,.5+.3*arc]
  if(act==="lunge")return [.2+.34*h,.5-1.5*h,0,.95]
  if(act==="spin")return [.2*Math.sin(q*Math.PI*2),.35-.7*full,9*full,.75]
  if(act==="leap")return [-.42+.98*h**1.6,1-1.7*full,17*Math.sin(Math.PI*Math.min(1,q*1.12)),.45]
  if(act==="cross")return [.26*Math.sin(q*Math.PI*4),.55-.9*arc,2.5*Math.abs(Math.sin(q*Math.PI*3)),.85]
  if(act==="draw")return [.44-.2*h,1.1-1.75*h,0,.9]
  return [.3*arc,.4-.85*Math.sin(Math.PI*Math.min(1,h*.8+.1)),0,0]
}
function drawFighter(f:Fighter,me:boolean,wakeOnly=false){
  if(f.squash===0)return
  if(f.brute){paintBrute(ctx,f,hunting()?.lv??0,c=>person(c,0,1,"leaf",0,Math.sin(state.time*8),{angle:-.3,length:1,width:1,coil:0,stride:0,sign:1,trail:0,echo:0,critical:false},"","bare","창병"));return}
  const officer=f.officer??(!me&&!state.crowd&&state.mode==="solo"?page(state.stage).officer:undefined)
  const boss=!!officer
  const st=getStats()
  const equipped=me&&state.mode!=="battle"
  const id=equipped?st.weapon.id:state.crowd?f.unit?.weapon??"han":state.mode==="solo"?page(state.stage).weapon.id:"han"
  const boat=afloat()
  const riding=!boat&&(!!officer?.mount||f.unit?.name==="기마병"||equipped&&active("mount"))
  const size=f.trait?1.12:boss?(riding?1.6:1.37):me?(riding?1.29:1):riding?1:state.crowd?(id==="hammer"?.86:.76):state.mode==="solo"?.89:1
  const spin=equipped?spinning(f):undefined
  const pose=motion(f,me,id)
  const m=spin?spinPose(pose,spin,f,!boat&&active("mount")):pose
  let dir=m.dir
  const speed=Math.hypot(f.vx,f.vy)
  ctx.save()
  ctx.translate(m.x,m.y)
  if(f.unit?.name==="궁병"){
    const aim=f.aiCd<=.52+amount("wit")*.01
    m.angle=aim?Math.atan2(f.aimY,dir*f.aimX)-m.lean:-.36
    m.trail=m.echo=0
    if(aim&&f.hitFlash<=0&&f.clashCd<=0&&!shaken(f)){
      ctx.save();ctx.rotate(Math.atan2(f.aimY,f.aimX));ctx.setLineDash([8,6])
      ctx.globalAlpha=.65;ctx.strokeStyle=red;ctx.lineWidth=1.25
      ctx.stroke(new Path2D("M15 0H570"));ctx.restore()
    }
  }
  if(!me&&!boss&&shaken(f)){
    ctx.translate(1.4*Math.sin(state.time*85),0)
    penStroke(ctx,[[6,-23],[10,-29],[9,-23],[15,-27]],1.3,red,33)
  }
  if(boss&&staggered(f)){ctx.translate(1.5*Math.sin(state.time*60),0);ctx.rotate(.09*Math.sin(state.time*17))}
  if(!wakeOnly&&!(night.on&&!me)&&speed>180&&!locked()&&f.hitFlash<=0&&(!me||!f.dashTime)){
    ctx.strokeStyle=me?"#19489723":"#bb233455"
    for(let i=-3;i<=3;i++){
      ctx.lineWidth=i%2?1:2
      ctx.beginPath();ctx.moveTo(i*3,i*3)
      ctx.lineTo(i*3-f.vx*.12,i*3-f.vy*.12);ctx.stroke()
    }
  }
  if(!me&&!locked()&&f.hitFlash<=0&&!state.paused&&state.mode!=="battle"&&(!state.crowd||boss)&&!(boss&&(duelAI.warning>0||duelAI.tell>0))&&f.aiCd<.42){
    ctx.save();ctx.rotate(Math.atan2(f.aimY,f.aimX))
    if(night.on)pencil(ctx,210,1-Math.max(0,f.aiCd)/.42)
    else{
    ctx.strokeStyle=red;ctx.lineWidth=.5;ctx.beginPath();for(let x=0;x<300;x+=6){ctx.moveTo(x,10);ctx.lineTo(x+10,-10)}ctx.stroke()
    ctx.setLineDash([8,5]);ctx.strokeStyle="#bb2334";ctx.lineWidth=1.5
    ctx.strokeRect(0,-10,310,20)
    }
    ctx.restore()
  }
  if(!night.on&&(f.unit?.name==="도끼병"&&f.aiCd<.58||f.unit?.name==="검병"&&f.aiCd<.55&&f.aiCd>.19)){
    ctx.save();ctx.strokeStyle=id==="breaker"?red:blue;ctx.lineWidth=1.7
    ctx.rotate(Math.atan2(f.aimY,f.aimX));ctx.beginPath();ctx.arc(0,0,id==="breaker"?45:21,-1.15,1.15);ctx.stroke();ctx.restore()
  }
  if(!night.on&&f.unit&&!boss&&(id==="leaf"||id==="hammer"||f.unit.name==="기마병")&&f.aiCd<(f.unit.name==="기마병"?.62:id==="leaf"?.44:.38)){
    ctx.save()
    ctx.rotate(Math.atan2(f.aimY,f.aimX))
    ctx.strokeStyle=red;ctx.lineWidth=1.4;ctx.setLineDash([5,4])
    ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(f.unit.name==="기마병"?205:id==="leaf"?112:72,0);ctx.stroke()
    ctx.setLineDash([])
    if(id==="hammer"){ctx.beginPath();ctx.arc(72,0,11,0,Math.PI*2);ctx.stroke()}
    ctx.restore()
  }
  const skin=equipped?st.skin.look:0
  const armor=equipped?st.armor.tier:boss?3:f.unit?.armor??0
  const dashing=me&&f.dashTime>0
  const pen=equipped?currentEffect("pen"):"default"
  const moon=equipped&&dashing&&currentEffect("impact")==="hero"&&!moonReleased(f.shot)
  const squash=locked()||riding?1:f.squash+m.coil*.21
  const weaponStats=equipped?st.weapon:WEAPONS.find(w=>w.id===id)!
  const reach=weaponStats.reach
  const activeEdge=!locked()&&!spin&&speed>=38&&inSwing(f,weaponStats)
  const cut=equipped?currentSlash():"pen",attack=!state.rough&&state.mode!=="battle"&&(me||boss)&&f.dashTime>0&&!locked()&&!spin&&f.power>0,cutting=attack&&me
  if(me)holdSlash(cutting)
  // The arm follows the line of its own form; the ink on the page is laid by paintSwing.
  const form=attack&&flows(id)?hand(f,id):undefined
  if(attack)trackSwing(f,id,reach,me)
  if(form){
    // A turning blow really turns the body: he faces wherever the blade is.
    if(form.act==="spin"&&!riding&&me)dir=Math.cos(f.dashAngle+form.angle)<0?-1:1
    m.angle=Math.atan2(Math.sin(f.dashAngle),dir*Math.cos(f.dashAngle))-m.lean+dir*form.angle
    const [bend,crouch,hop,step]=carry(form.act,form.q,form.h);m.lean+=bend-.12*form.settle;m.angle-=bend-.12*form.settle
    m.coil=crouch;m.stride=Math.max(m.stride,step);if(!riding&&hop)ctx.translate(0,-hop)
    m.length=.8;m.width=.95
  }
  // After the cut the blade is let down from where it stopped, never snapped back.
  if(me&&!spin&&state.mode!=="battle"){
    const facing=(a:number)=>Math.atan2(Math.sin(a),dir*Math.cos(a))-m.lean
    if(form)rested={angle:f.dashAngle+form.angle,at:state.time}
    else if(rested&&!locked()&&!pulling()&&flows(id)){const u=(state.time-rested.at)/.18;if(u<1&&u>=0){const d=facing(rested.angle)-m.angle;m.angle+=Math.atan2(Math.sin(d),Math.cos(d))*(1-u*u*(3-2*u))}}
  }
  if(attack||swingOf(f)){m.trail=0;m.echo=0}
  // The second blade follows half a beat behind the first instead of hanging at the hip.
  if(form&&grips[id]==="쌍수")m.echo=1.25*Math.sin(Math.PI*Math.min(1,Math.max(0,(clock(f)-.06)/.42)))
  function paint(c:CanvasRenderingContext2D,pose=m){
    if(f.unit?.name==="궁병")pose={...pose,length:1,width:1}
    const tip=f.unit?.name!=="궁병"&&tips[id]?.[state.rough?0:state.master?2:1]
    if(tip){
      const norm=id==="ring"?18:id==="fist"?15:reach
      let length=pose.length,width=pose.width
      if((me||boss)&&!spin&&!locked()&&f.dashTime>0&&f.power>0&&speed>=38){
        const point=family(id)==="창",beat=thrustBeat(f)
        const swell=bladePulse(f,id,point?Math.sin(Math.PI*beat.phase**.64):0)
        const factor=point&&beat.final?1+8/norm:1
        length=Math.min(form?.72+.42*Math.min(1.25,form.far)+.16*(swell.length-.82):swell.length*factor,point?1.55:1.6)/Math.sqrt(size)
        width=swell.width
      }else if(activeEdge)length=Math.min(length,1/size)
      pose={...pose,length:length*norm/tip,width}
    }

    if(night.on&&!me){paintGhost(c,f,size);return}
    person(c,skin,armor,me&&disarmed()?"fist":id,f.swing,state.still?0:Math.sin(state.time*9),pose,equipped?state.equippedArmor:officer?.armor??"",equipped?st.shield.id:f.unit?.shield??"bare",f.unit?.name??(!me&&state.mode==="solo"&&!boss?"검병":""),officer,state.mode==="solo"&&battles[state.stage-1]?.entry.kind==="황건",equipped?st.weapon.rank:0,equipped?+state.kit.helm||0:0)
  }
  if(wakeOnly){
    const angle=speed>15&&f.hitFlash<=0&&!locked()?Math.atan2(f.vy,f.vx):f.dashAngle
    ctx.save()
    if(!dashing||locked()||f.hitFlash>.08&&speed<38){ctx.restore();ctx.restore();return}
    dashTrail(ctx,state.equippedTrail,state.time,angle,f.power,c=>{
      c.scale(dir*squash*size,(2-squash)*size)
      c.rotate(m.lean)
      const clean={...m,trail:0,echo:0}
      if(family(id)==="창"&&speed>=38&&!spin){
        const beat=thrustBeat(f)
        clean.angle=Math.atan2(f.vy,dir*f.vx)-m.lean+dir*beat.angle
        clean.length=.76+(beat.final?1.03:strokes(f.charge)===1?.48:.68)*Math.sin(Math.PI*beat.phase**.64)
      }
      paint(c,clean)
    },1-f.dashTime/.42,{owner:f,x:m.x,y:m.y,shot:f.shot})
    ctx.restore();ctx.restore();return
  }
  if(!me&&(!night.on||boss)&&speed>315&&!locked()&&f.hitFlash<=0){
    if(boss){
      dashTrail(ctx,"sumi",state.time,Math.atan2(f.vy,f.vx))
    }
    if((state.crowd?rush.foes.length:0)<12)for(let i=3;i>0;i--){
      ctx.save()
      ctx.globalAlpha=.24/i
      ctx.translate(-f.vx*i*.038,-f.vy*i*.038)
      ctx.scale(dir*size,size)
      ctx.rotate(m.lean)
      paint(ctx,{...m,trail:0,echo:0})
      ctx.restore()
    }
  }
  if(moon&&!locked()&&f.power>0){
    const u=Math.min(1,(.42-f.dashTime)/.24)
    ctx.save();ctx.rotate(f.dashAngle)
    ctx.globalAlpha*=Math.min(1,f.dashTime/.18)
    drawImpact(ctx,"hero",10+reach*.69*u,0,.499*u)
    ctx.restore()
  }
  if(dashing&&!spin&&!locked()&&f.power>0&&speed>=38&&family(id)==="창"){
    const beat=thrustBeat(f),snap=Math.sin(Math.PI*beat.phase**.64)
    const axis=Math.atan2(f.vy,f.vx),reach=12+st.weapon.reach
    m.angle=Math.atan2(f.vy,dir*f.vx)-m.lean+dir*beat.angle
    const quick=strokes(f.charge)===1
    m.length=.76+(beat.final?1.03:quick?.48:.68)*snap;m.coil=.42-.89*snap;m.trail=0;m.echo=0
    ctx.save();ctx.rotate(axis)
    const spread=Math.atan(spearSlope(f.charge))
    for(const [i,a] of [spread,-spread,beat.angle].entries()){
      if((quick||beat.final)&&i<2)continue
      if(quick&&beat.phase>=1)break
      ctx.save();ctx.rotate(a)
      const tip=(reach+(beat.final?18:0))*(i===2?.72+.28*snap:.95)
      ctx.globalAlpha=(i===2?.94:.32)*Math.min(1,f.dashTime*10)
      if(i===2&&!moon&&state.rough)bladeInk(ctx,id,tip,beat.i%2?-1:1,snap,pen)
      if(!state.rough){ctx.restore();continue}
      const col=penColor(pen,i===2&&(beat.final||beat.i%2)?red:blue)
      ctx.fillStyle=col
      ctx.beginPath();ctx.moveTo(9,1);ctx.lineTo(tip-13,-1.65);ctx.lineTo(tip,0);ctx.lineTo(tip-18,1.35);ctx.fill()
      for(let k=0;k<(state.rough?1:state.master?6:3);k++){
        const y=(k%2?1:-1)*(2+k*.7)
        penStroke(ctx,[[18+k*4,y],[tip-4-(k*13+beat.i*7)%25,y*.52]],k?.43:.88,col,k+beat.i)
      }
      ctx.restore()
    }
    ctx.restore()
  }
  if(activeEdge&&me&&(state.rough||classic(id))&&family(id)!=="창"){
    // Use the same world-space leading edge as bladeContact, independent of costume and mount.
    const r=12+reach,half=r*(family(id)==="언월도"?.87:["도","검"].includes(family(id))?.79:.63)
    ctx.save();ctx.translate(f.x-m.x,f.y-m.y);ctx.rotate(Math.atan2(f.vy,f.vx))
    // The outer envelope stays true to collision. Break up the ink inside it.
    const style=family(id),chop=style==="기타",wide=style==="언월도"
    const seed=f.shot*13+id.length,sign=f.shot%2?1:-1
    const layers=moon?1:(state.rough?2:state.master?5:3)+Math.max(0,weaponStats.grade-1)
    ctx.lineCap="round"
    for(let j=0;j<layers;j++){
      const from=j===0?-1.38:-1.33+((seed+j*17)%9)*.108
      const to=j===0?1.38:1.26-(j%5)*.16
      ctx.lineWidth=j===0?1.7:chop&&j===1?2.1:.55+(j%3)*.23
      ctx.globalAlpha=j===0?.83:.54
      ctx.strokeStyle=penColor(pen,j%3===1?ink:j>1&&(wide||chop||j%4===3)?red:blue)
      if(j===0)penMaterial(ctx,pen,r)
      ctx.beginPath()
      for(let i=0;i<=32;i++){
        const a=from+(to-from)*i/32
        const scratch=Math.sin(19*a+seed+j)*.78+Math.sin(44*a-j)*.42
        const depth=j*(wide?1.8:1.23)*(1+.48*Math.sin(a*2+j))+Math.abs(scratch)
        ctx.lineTo((r-depth)*Math.cos(a),sign*(half-depth*.68)*Math.sin(a))
      }
      ctx.stroke()
    }
    ctx.restore()
  }
  if(boat){skiff(ctx,f,me,size,dir,false);ctx.save()}
  ctx.scale(dir*size*squash,size*(2-squash))
  ctx.rotate(m.lean)
  if(f.hitFlash>.08&&!locked()){for(let i=0;i<6;i++){const a=i*1.04;penStroke(ctx,[[Math.cos(a)*19,Math.sin(a)*19],[Math.cos(a)*26,Math.sin(a)*26]],1,red,i)}}
  paint(ctx)
  if(boat){ctx.restore();skiff(ctx,f,me,size,dir,true)}
  ctx.restore()
  if(locked())return
  if(!me&&state.crowd>0&&!boss){
    if(f.hp>0&&(f.hp<f.maxHp||f.trait||night.on&&nameOf(f))){
      const tag=night.on?nameOf(f):f.trait?f.trait+" "+f.unit?.name:"";ctx.save();ctx.translate(f.x-13,night.on?headOf(f):f.y-(riding?39:26));if(tag){ctx.fillStyle=f.trait?red:ink;ctx.font="bold 13px Gaegu";ctx.textAlign="center";ctx.strokeStyle=paper;ctx.lineWidth=3;ctx.strokeText(tag,13,-6);ctx.fillText(tag,13,-6)}
      const g=gauge(f,f.hp/f.maxHp)
      ctx.fillStyle=paper;ctx.fillRect(0,-2,26,4)
      if(g.ghost>g.fill+.02){ctx.fillStyle=ink;ctx.globalAlpha=.22;ctx.fillRect(26*g.fill,-2,26*(g.ghost-g.fill),4);ctx.globalAlpha=1}
      ctx.fillStyle=g.flash?ink:red;ctx.fillRect(0,-2,26*g.fill,4)
      penStroke(ctx,[[0,-2],[26,-2],[26,2],[0,2],[0,-2]],.65,ink,12)
      ctx.restore()
    }
    return
  }
  const top=Math.max(26,f.y-(boss?(riding?77:66):riding?59:skin>=2?47:42))

  ctx.save()
  const g=gauge(f,f.hp/f.maxHp)
  ctx.translate(f.x-25+g.jolt,top)
  ctx.fillStyle=paper;ctx.fillRect(0,0,50,6)
  penStroke(ctx,[[0,0],[50,.4],[50,6],[0,6.3],[0,-.5]],.95,ink,43)
  const hp=48*g.fill,was=48*g.ghost
  const hatch=(from:number,to:number)=>{ctx.beginPath();for(let i=1+Math.ceil(Math.max(0,from-1)/1.15)*1.15;i<to;i+=1.15){ctx.moveTo(i,5.5);ctx.lineTo(i+1.8,1+Math.sin(i)*.4)}ctx.stroke()}
  // What the last blow took stays for a moment as thin pencil, then follows.
  if(was>hp+.6){ctx.lineWidth=.6;ctx.strokeStyle=ink;ctx.globalAlpha=.3;hatch(hp,was);ctx.globalAlpha=1}
  ctx.lineWidth=.84;ctx.strokeStyle=g.flash?ink:me&&g.low?red:me?blue:red
  if(g.low)ctx.globalAlpha=.62+.38*g.low
  hatch(0,hp);ctx.globalAlpha=1
  if(boss){
    ctx.strokeStyle=ink;ctx.lineWidth=.94
    for(const k of [.33,.68]){const dx=1+48*k;ctx.beginPath();ctx.moveTo(dx,-1);ctx.lineTo(dx,7);ctx.stroke()}
    if(f.rally&&f.hp>f.maxHp*.22){
      ctx.strokeStyle=blue;ctx.lineWidth=1.6;ctx.stroke(new Path2D("M-12 -1L-5 -1L-5 4L-8 8L-12 4Z"))
    }
  }
  if(f.officer){
    ctx.fillStyle=red;ctx.font="bold 16px Gaegu";ctx.textAlign="center";ctx.strokeStyle=paper;ctx.lineWidth=3
    const label=night.on?chief():f.officer.name;ctx.strokeText(label,25,-4);ctx.fillText(label,25,-4)
  }
  if(me&&f.clashCd>0){
    const progress=1-f.clashCd/(state.mode==="battle"?.19:st.weapon.recovery)
    penStroke(ctx,[[0,9],[50*Math.max(0,progress),9]],1.5,blue,45)
  }
  ctx.restore()
}
export function render() {
  ctx.save();
  camera(ctx)
  if (state.shake > 0) {
    ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
  }

  drawPaperArena();
  if(!lastWar())paintScene(ctx)
  if(afloat())rapids(ctx)
  paintSpatter(ctx,true)
  if(!lastWar())paintSite(ctx)
  const striker=state.player
  if(striker&&!state.paused&&state.mode!=="battle"&&(striker.dashTime>0||striker.swing>0)){
    const w=getStats().weapon
    if(state.mode==="solo"&&sceneForCuts.chapter)for(const prop of sketchProps)graze(striker,prop,w,prop.wood,21)
    if(obstacle&&!obstacle.broken&&obstacle.kind==="fence")graze(striker,obstacle,w,true)
    for(const b of barriers)graze(striker,b,w,true,b.half)
  }
  paintScars(ctx)
  if(state.crowd)paintMission(ctx)
  paintGoal(ctx)
  if(state.crowd)paintPlan(ctx,rush.foes)
  if(state.mode!=="battle")paintFallen(ctx)
  paintTactics(ctx)

  const drawing=state.mode!=="battle"&&state.drag.active
  if (state.drag.active && state.player && !(drawing&&orbit.ready)) {
    const {x:dx,y:dy,length}=pullVector(canvas,state.drag.curX,state.drag.curY)
    ctx.save()
    ctx.translate(state.player.x,state.player.y)
    ctx.rotate(Math.atan2(dy,dx))
    const q=strength()
    paintFocus(ctx,q,q?getStats().weapon.reach:0)
    if(q>0&&family(getStats().weapon.id)==="창"){
      const reach=getStats().weapon.reach+12
      const width=spearSlope(q)*reach+8
      for(const side of [-1,1])penStroke(ctx,[[8,side*6],[reach,side*width],[reach-6,side*(width-7)]],1,q===1?red:blue,4)
    }
    const pull=length/160
    const distance=222*pull*(state.mode==="battle"?1:getStats().weapon.travel)
    if(pull>=.075){
      ctx.save()
      ctx.rotate(-Math.atan2(dy,dx))
      ctx.fillStyle=pull===1?"#bb2334":blue
      ctx.font="bold 16px Gaegu";ctx.textAlign="center"
      const tx=Math.max(65,Math.min(315,state.player.x))-state.player.x,ty=state.player.y<107?66:active("mount")?-72:-57
      const readout=Math.floor(pull*100)+"%"+(q===1?"  완충":q>0?"  기 +"+Math.round(q*65)+"%":"")
      ctx.lineWidth=4;ctx.strokeStyle=paper;ctx.strokeText(readout,tx,ty);ctx.fillText(readout,tx,ty)
      ctx.restore()
    }
    if(distance>12){
      penStroke(ctx,[[0,0],[distance*.55,-1.6],[distance,0]],1.7,blue,62)
      penStroke(ctx,[[distance-18,-8],[distance,0],[distance-19,7]],2.1,blue,15)
      penStroke(ctx,[[distance-13,-4],[distance-6,0],[distance-16,3]],1,blue,87)
    }
    ctx.restore()
  }
  if(state.crowd>0){
    ctx.save()
    if(rush.reform>0&&!(plan.spec&&(plan.life>0||plan.t<1.65))){
      ctx.save();ctx.font="bold 19px Gaegu";ctx.textAlign="center";ctx.fillStyle="#194897";ctx.fillText("파진 · 재정비 "+rush.reform.toFixed(1)+"초",190,52);ctx.restore()
    }
    const wit=night.on?0:amount("wit")
    if(wit>0){
      ctx.save();ctx.setLineDash([7,5]);ctx.lineWidth=1.6;ctx.strokeStyle="#b02334bb"
      for(const f of rush.foes){
        const u=f.unit
        if(f.veteran&&f.hp>0){
          ctx.save();ctx.textAlign="center";ctx.fillStyle="#a71b2c";ctx.font="bold 13px Gaegu"
          ctx.fillText(f.veteran,f.x,Math.max(18,f.y-(f.veteran==="철기병"?54:42)));ctx.restore()
        }
        if(!u||f.officer||f.hitFlash>0)continue
        const lock=u.name==="도끼병"?.58:u.name==="기마병"?.62:u.weapon==="leaf"||u.name==="장창병"?.44:u.weapon==="hammer"?.38:.14
        if(f.aiCd>lock+wit*.01)continue
        const len=Math.min(152,u.speed*.35)
        ctx.save();ctx.translate(f.x,f.y);ctx.rotate(Math.atan2(f.aimY,f.aimX));ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(len,0);ctx.stroke();ctx.setLineDash([])
        ctx.beginPath();ctx.moveTo(len-10,-5);ctx.lineTo(len,0);ctx.lineTo(len-10,5);ctx.stroke();ctx.restore()
      }
      ctx.restore()
    }
    if(!lastWar()&&!rush.reform&&rush.form>=0&&!plan.spec&&(rush.linked.size||rush.clock<1.25)){
      // The name of the formation is told for a moment under the field; the rings under its men stay as long as it holds.
      // It used to stand on the top line all fight long, where the caption of the page lies over it on a short phone.
      ctx.save();ctx.font="bold 16px Gaegu";ctx.textAlign="center";ctx.lineWidth=4;ctx.strokeStyle=paper;ctx.fillStyle=red
      const note=(rush.linked.size?rush.formation+" · ":"진법 조건 · ")+drillText[rush.form]
      const told=Math.min(1,(3.2-rush.clock)*2);if(told>0&&!(loan.on&&!rush.count)){ctx.globalAlpha=told;ctx.strokeText(note,190,543,326);ctx.fillText(note,190,543,326);ctx.globalAlpha=1}
      for(const t of rush.linked){ctx.beginPath();ctx.ellipse(t.x,t.y+18,15,4,0,0,6.29);ctx.strokeStyle=red+"95";ctx.lineWidth=1;ctx.stroke()}
      ctx.restore()
    }
    if(!lastWar()&&!plan.spec&&rush.clock<1.25&&rush.foes.length&&!duelAI.tell&&!duelAI.warning){
      ctx.globalAlpha=Math.min(1,(1.25-rush.clock)*2)
      ctx.strokeStyle="#19489788";ctx.setLineDash([5,4]);ctx.lineWidth=1.25
      const list=rush.foes
      for(let i=1;i<list.length;i++){
        const b=list[i],a=list.slice(0,i).sort((u,v)=>Math.hypot(u.x-b.x,u.y-b.y)-Math.hypot(v.x-b.x,v.y-b.y))[0]
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()
      }
      ctx.setLineDash([]);ctx.font="bold 30px Gaegu";ctx.textAlign="center"
      ctx.strokeStyle=paper;ctx.lineWidth=5;ctx.strokeText(rush.formation,190,55);ctx.fillStyle=red;ctx.fillText(rush.formation,190,55)
    }
    ctx.restore()
    const flag=rush.foes.find(f=>f.unit?.name==="선봉기수")
    if(flag){
      ctx.save();ctx.translate(flag.x,flag.y);ctx.setLineDash([4,8]);ctx.strokeStyle=red+"66"
      ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.stroke();ctx.setLineDash([])
      if(state.master&&fieldReady()){ctx.scale(-1,1);plate(ctx,"seal",43,54,7,-23)}else{
      penStroke(ctx,[[-9,4],[-12,-49]],2,ink,3)
      ctx.fillStyle=red;ctx.fill(new Path2D("M-12 -48L-44 -42L-32 -39L-41 -32L-12 -34Z"))}ctx.restore()
    }
  }
  paintSpatter(ctx,false)
  if(!state.paused&&state.mode!=="battle")paintPressure(ctx)
  if(state.player&&state.player.dashTime>0)drawFighter(state.player,true,true)
  if(!lastWar())emblem(ctx)
  paintMyth(ctx,true);paintFuryFloor(ctx)
  if(!night.on&&state.crowd>0)paintFalls(ctx,true,charger)
  if(state.crowd>0){
    const line=rush.foes.some(f=>f.brute)?[...rush.foes].sort((a,b)=>a.y-b.y):rush.foes
    line.forEach(f=>{if(!f.officer)drawFighter(f,false)})
    if(rush.foes[0]?.officer)drawFighter(rush.foes[0],false)
    if(!night.on){paintLoot(ctx);paintFalls(ctx,false,charger)}
  }
  else if (state.enemy){
    const f=state.enemy;drawFighter(f,false)
    if(f.veteran&&f.hp>0){ctx.save();ctx.font="bold 15px Gaegu";ctx.textAlign="center";ctx.fillStyle=red;ctx.strokeStyle=paper;ctx.lineWidth=4;const y=Math.max(17,f.y-48);ctx.strokeText(f.veteran,f.x,y);ctx.fillText(f.veteran,f.x,y);ctx.restore()}
  }
  paintWar(ctx)
  paintSiege(ctx)
  paintScars(ctx,true)
  drawArt(ctx)
  if(state.player){
    const spin=spinning(state.player)
    if(spin)spinInk(ctx,state.player,spin)
    if(drawing&&(orbit.ready||Math.abs(orbit.turn)>Math.PI))spinGuide(ctx,state.player,getStats().weapon)
  }
  const escort=state.mode==="solo"&&state.crowd&&rescue()
  const carrier=state.player
  if(escort&&carrier&&task.index>0&&task.index<3){
    const side=carrier.x>190?-1:1
    ctx.save();ctx.translate(carrier.x+side*46,carrier.y-26);ctx.scale(-side*1.3,1.3)
    surge(ctx,task.surge||0,false)
    person(ctx,0,2,"silver",0,Math.sin(state.time*8),{angle:-.38,length:1,width:1,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false},"","bare","",escort.guide===escortOfficer.name?escortOfficer:findOfficer(escort.guide))
    parcel(ctx,9,-10,.85)
    ctx.restore()
  }
  paintRelease(ctx)
  if(night.on&&state.player){paintSouls(ctx);paintTricks(ctx,rush.foes);paintShades(ctx);paintDark(ctx,state.player,rush.foes);const own=state.player,box={x:own.x,y:own.y};turnOver(ctx,box);auraRound(own);turnOver(ctx,box)}
  else if (state.player) auraRound(state.player);


  if(state.crowd)paintCuts(ctx)
  paintBlows(ctx)
  const land=groundMark()
  if(land){
   const t=(state.time-land.at)/.42,r=land.r*(1-(1-t)**2.6);ctx.save();ctx.translate(land.x,land.y);ctx.globalAlpha*=1-t*t
   if(land.gust){ctx.rotate(land.a);for(let i=0;i<4;i++){ctx.strokeStyle=i%2?ink:blue;ctx.lineWidth=2-i*.35;ctx.beginPath();ctx.arc(-r*.4+i*9,0,r*(.7+.16*i),-.75+.08*i,.75-.05*i);ctx.stroke()}}
   else{
    // Cracks in the page and a ring of grit where the heavy head came down.
    for(let i=0;i<11;i++){const a=i*.571+land.x,l=r*(.55+.45*Math.abs(Math.sin(i*7.3)));ctx.strokeStyle=i%4===1?red:ink;ctx.lineWidth=2.4*(1-t)+.5;ctx.beginPath();ctx.moveTo(Math.cos(a)*8,Math.sin(a)*6);ctx.lineTo(Math.cos(a+.16)*l*.5,Math.sin(a+.16)*l*.4);ctx.lineTo(Math.cos(a-.07)*l,Math.sin(a-.07)*l*.78);ctx.stroke()}
    ctx.strokeStyle=ink;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,0,r,r*.78,0,0,7);ctx.stroke()
   }
   ctx.restore()
  }
  // Under the cuts: the ink answers the blade, it never covers it.
  paintGore(ctx)
  paintOutburst(ctx);paintQi(ctx,outburst)
  if(state.equippedSlash==="pen"&&state.mode!=="battle"&&deedLive()){ctx.save();ctx.globalAlpha=.3;paintSwing(ctx);ctx.restore()}else paintSwing(ctx)
  paintDeeds(ctx)
  if(state.mode!=="battle")paintGuard(ctx,getStats().shield.id)
  paintMarks(ctx)
  paintFinish(ctx);paintEnsemble(ctx)
  accents(ctx)
  state.sparks.forEach(sp => {
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = Math.max(0, sp.life * 4);
    ctx.strokeStyle=sp.color;ctx.lineWidth=2
    ctx.beginPath();ctx.moveTo(sp.x,sp.y)
    ctx.lineTo(sp.x-sp.vx*.053,sp.y-sp.vy*.053);ctx.stroke()
  });
  ctx.globalAlpha = 1;

  const digits=state.texts.length?currentEffect("digits"):"default"
  // Two callouts at one spot stack up instead of printing over each other.
  const taken:number[][]=[]
  state.texts.forEach(t => {
    if(t.pop){
      paintDamage(ctx,t,digits);return
    }
    ctx.font = effectFont(digits==="script"&&/^(?:.*−)?[0-9][0-9,.]*$/.test(t.text)?digits:"default",night.on?t.life>.78?27:21:t.life>.78?44:24);
    ctx.fillStyle = t.color;
    ctx.textAlign = "center";
    ctx.globalAlpha = Math.min(1, t.life * 1.6);
    const half=Math.min(176,ctx.measureText(t.text).width/2)
    const x=Math.max(14+half,Math.min(366-half,t.x))
    let y=t.y
    // Nothing is written across the name he is giving back.
    if(night.on&&y>168&&y<238&&Math.abs(x-190)<half+80)y=254
    if(half>20){for(const [u,v,h] of taken)if(Math.abs(u-x)<h+half&&Math.abs(v-y)<26)y=v-28;taken.push([x,y,half])}
    ctx.strokeStyle="#faf7eb";ctx.lineWidth=4;ctx.strokeText(t.text,x,y,352);ctx.fillText(t.text,x,y,352);
  });
  ctx.globalAlpha = 1;

  paintGoalTop(ctx);paintFelled(ctx)
  if(!state.paused&&state.mode!=="battle")paintPressureHint(ctx)
  paintDuelCue(ctx)
  {const general=state.crowd?rush.foes[0]?.officer:state.mode==="solo"?page(state.stage).officer:undefined;if(general)paintPosture(ctx,!afloat()&&!!general.mount)}
  if (state.flash > 0) {
    ctx.fillStyle = `rgba(250,247,235,${state.flash * 0.45})`;
    ctx.fillRect(0, 0, state.viewW, state.viewH);
  }

  ctx.restore();
  if(!state.paused&&lastWar()){const car=rush.foes.find(f=>f.brute==="marshal");if(car)paintMarch(ctx,"대도독 두예",car.hp/car.maxHp,[1/3,2/3])}
  bars(ctx)
  paintVerdict(ctx)
  if(camp.ending)memorial(ctx)
  if(night.on)turnOver(ctx)
}
shadowBody(tint=>{
 const cv=document.createElement("canvas");cv.width=cv.height=384;const c=cv.getContext("2d")!;c.setTransform(2,0,0,2,192,192)
 const st=getStats();person(c,st.skin.look,st.armor.tier,st.weapon.id,.4,0,undefined,state.equippedArmor,st.shield.id,"")
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-in";c.fillStyle=tint;c.fillRect(0,0,384,384);return cv
})

