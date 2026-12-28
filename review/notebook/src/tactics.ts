import {west} from "./thirdGate"
import {schoolOf} from "./affinity"
import {pressCharge} from "./focus"
import {planLunge,commitLunge,checkStep,misread} from "./footwork"
import {type Stats} from "./engine"
import type {Fighter} from "./types"
import {state as s} from "./state"
import {staggered} from "./posture"
import {AudioFX} from "./audio"
import {red,blue,ink,penStroke} from "./ink"
import {officers} from "./officers"
import type {Officer} from "./officers"

// Name, technique, pattern, beats per sequence, recovery, signature strength.
const book=`하후돈 독안광돌 fury 4 1.46 1.22
장비 장판일갈 roar 2 1.55 1.32
관우 일도양단 sweep 1 1.85 1.43
여포 무쌍난무 sweep 3 1.55 1.18
전위 쌍극포박 hook 2 1.4 1.15
허저 호치분쇄 crush 1 1.44 1.42
마초 서량돌파 ride 3 1.3 1.12
황충 노장반격 parry 1 1.31 1.36
조조 유인복병 bait 2 1.43 1.12
유비 쌍검교차 flank 2 1.22 1.05
제갈량 팔진풍진 wind 2 1.6 1.08
사마의 후발제인 parry 2 1.64 1.17
올돌골 거상진각 roar 1 1.98 1.48
맹획 남만쌍아 flank 3 1.58 1.13
손책 강동돌파 ride 2 1.36 1.2
주유 동풍회선 wind 1 1.48 1.17
장료 합비기습 flank 2 1.24 1.21
위연 자오곡급습 flank 3 1.49 1.1
문앙 단기돌파 ride 4 1.65 1.08
서황 대부파진 crush 1 1.72 1.37
방덕 결사백마 ride 2 1.71 1.32
안량 하북일섬 sweep 1 1.58 1.31
문추 추격장창 ride 2 1.22 1.13
태사자 단극역습 parry 2 1.36 1.13
감녕 백기야습 flank 3 1.36 1.05
강유 천수연창 thrust 3 1.51 1.14
장합 교변연창 thrust 2 1.23 1.17
조인 철벽수성 guard 1 1.53 1.24
장보 지진파 roar 1 1.75 1
장량 황건쇄도 flank 2 1.64 1
관해 황건선봉 ride 1 1.55 1.08
배원소 산채기습 bait 2 1.57 1
주창 흑풍돌진 ride 2 1.51 1.14
하후은 청강발검 parry 1 1.44 1.18
공도 협로매복 bait 1 1.34 1.14
유벽 산적갈고리 hook 1 1.6 1.2
한호 후군방진 guard 2 1.77 1.07
조성 기습창 thrust 1 1.09 1.04
송헌 퇴로차단 flank 2 1.55 1.08
조홍 구원돌기 ride 1 1.16 1.15
위속 급전회창 thrust 2 1.42 1.13
고순 함진영 guard 2 1.5 1.2
우금 정렬철진 guard 1 1.29 1.17
강림 명부베기 sweep 3 1.5 1.12
묵귀 이름지우기 sweep 3 1.6 1.2
초강대왕 국자내려찍기 crush 2 1.6 1.2
송제대왕 얼음창 thrust 3 1.45 1.1
오관대왕 칼잎바람 wind 2 1.6 1.1
염라대왕 업경반사 parry 2 1.45 1.15
변성대왕 뱀똬리 hook 2 1.45 1.12
태산대왕 거해톱 flank 3 1.45 1.12
평등대왕 쇠못박기 guard 2 1.45 1.2
도시대왕 이름지우기 wind 3 1.5 1.15
오도전륜대왕 열왕의붓 fury 4 1.35 1.15
기령 삼첨쇄도 sweep 2 1.61 1.14
화웅 사수강격 crush 1 1.81 1.3
이숙 밀계 bait 1 1.52 1.06
동탁 폭군진노 roar 1 1.84 1.2
왕윤 연환계 bait 2 1.71 1.08
이각 서량격창 hook 2 1.59 1.09
도겸 서주수비 guard 1 1.78 1.05
곽사 양익회전 sweep 2 1.43 1.1
차주 성문봉쇄 guard 2 1.68 1.11
유대 선봉압박 thrust 2 1.5 1.08
공수 관문방어 guard 1 1.46 1.15
원상 기마추격 ride 1 1.21 1.19
조비 찬탈반격 parry 2 1.54 1.13
채모 수군회류 wind 1 1.61 1.12
서서 위장퇴각 bait 2 1.35 1.1
손권 강동방벽 guard 2 1.59 1.14
노숙 강안유인 bait 1 1.18 1.13
장간 위서교란 flank 2 1.62 1.06
황개 고육철편 fury 3 1.42 1.17
방통 연환쇄 hook 2 1.7 1.19
조범 계양의덫 bait 2 1.48 1.07
장송 촉도우회 flank 2 1.59 1.04
손상향 쌍인연무 sweep 3 1.54 1.06
엄안 노장불굴 guard 1 1.44 1.31
장임 낙봉매복 bait 3 1.62 1.09
여몽 백의도강 flank 2 1.28 1.18
육손 화선유도 wind 2 1.73 1.15
서성 의성진 guard 2 1.65 1.2
한덕 개산격 crush 2 1.86 1.22
맹달 신성돌파 thrust 2 1.35 1.16
조진 중군방어 guard 2 1.58 1.17
왕쌍 회마철퇴 bait 2 1.55 1.27
정봉 설중단병 flank 3 1.29 1.08
사마소 진군압박 wind 1 1.28 1.13
등애 음평급습 bait 3 1.44 1.15
우전 성벽사수 guard 1 1.34 1.29
조모 최후출검 fury 3 1.28 1.14
종회 검각포위 hook 2 1.45 1.12
두예 파죽지세 ride 3 1.46 1.16
장수 야습돌파 flank 3 1.48 1.09`
const tips:Record<string,string>={
 fury:"반피부터 연속 돌진 · 옆으로 피하기",roar:"붉은 원 밖으로 일갈 피하기",sweep:"마지막 횡베기 뒤에 반격",hook:"갈고리에 끌려가면 즉시 이탈",
 crush:"강타를 비껴 등 노리기",ride:"기마 돌진 종료 후 반격",parry:"반격을 유도한 뒤 재돌진",guard:"정면 방어 · 뒤를 노리기",flank:"옆으로 돌아 들어오는 연격",
 bait:"거짓 후퇴 뒤 추격 주의",wind:"회오리 바깥에서 대기",thrust:"연속 찌르기 옆으로 피하기"
}
// Seconds per warning, then total recovery including the 0.42 s attack.
// Only the opening solo lessons use the longer windows.
type Lesson={tip:string,beats:[number,string][],recovery:number}
const lessons:Record<string,Lesson>={
 장보:{tip:"원 밖으로 나가고 돌진 뒤 반격",beats:[[1.2,"지진파 · 원 밖으로!"],[.9,"돌진 · 옆으로!"]],recovery:1.62},
 장량:{tip:"두 번 피하고 등을 노리세요",beats:[[.96,"첫 돌진 · 옆으로!"],[.8,"두 번째 · 한 번 더!"]],recovery:1.52},
 이숙:{tip:"퇴각을 쫓지 말고 돌진 뒤 반격",beats:[[.72,"유인 · 옆으로!"]],recovery:1.22},
 동탁:{tip:"일갈은 멀리, 돌진은 옆으로",beats:[[1.38,"일갈 · 멀리!"],[.68,"돌진 · 옆으로!"]],recovery:1.42},
 여포:{tip:"세 번째 횡베기 뒤 반격",beats:[[.84,"첫 베기 · 뒤로!"],[.63,"두 번째 · 뒤로!"],[1.02,"마지막 · 멀리!"]],recovery:1.34}
}
export const manuals=new Map(book.split("\n").map(row=>{
 const [name,title,pattern,count,delay,power]=row.split(" ")
 return [name,{title,pattern,count:+count,delay:+delay,power:+power,tip:name==="두예"?"연속 돌진이 끝나면 측면 반격":lessons[name]?.tip??tips[pattern]}]
}))
for(const d of west?.duels??[])manuals.set(d.name,{...d,tip:tips[d.pattern]})
if(officers.some(o=>!manuals.get(o.name)?.tip))throw Error("장수 전법 누락")
export const duelAI={cue:"",untouched:0,tell:0,width:0,read:0,recover:0,phase:0,beat:0,cycle:0,angry:false,angle:0,impact:0,radius:0,warning:0,counter:false,finisher:false,evade:false,origin:{x:0,y:0}}
export function resetTactics(){Object.assign(duelAI,{cue:"",untouched:0,tell:0,width:0,read:0,recover:0,phase:0,beat:0,cycle:0,angry:false,angle:0,impact:0,warning:0,counter:false,finisher:false,evade:false})}
function label(f:Fighter,text:string){
 s.texts.push({x:Math.min(293,Math.max(87,f.x)),y:f.y<100?f.y+70:f.y-46,text,color:red,life:.73})
}

export function command(o:Officer,w:Stats,dt:number):Stats{
 const a=duelAI,p=s.player!,e=s.enemy!
 const original=manuals.get(o.name)!
 const phase=e.hp<=e.maxHp*.33?2:e.hp<=e.maxHp*.68?1:0
 if(phase>a.phase){
   a.tell=a.read=a.recover=0;a.phase=phase;a.cycle|=1;a.beat=0;a.counter=a.evade=false
   e.aiCd=phase===1?.62:.73
   label(e,phase===1?"전법 전환":"결사 항전!")
 }
 const variant=phase&&a.cycle%2===1&&original.pattern!=="fury"
 const k=variant?(phase===1?(o.mount?"ride":"flank"):(original.pattern==="roar"?"sweep":"roar")):original.pattern
 const title=variant?(k==="ride"?"기마 돌파":k==="flank"?"측면 연격":k==="sweep"?"회전 반격":"포위 격퇴"):original.title
 const count=variant?2:original.count,delay=original.delay*(1-phase*.10),power=original.power
 const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1
 const wave=k==="roar"||k==="wind"
 const fury=k==="fury"&&e.hp<=e.maxHp/2
 const dir=a.cycle%2?1:-1
 if(fury&&!a.angry){
   a.angry=true;a.beat=0;e.aiCd=.54
   label(e,title+"!")
 }
 const guard=k==="guard"&&e.aiCd>.45&&e.aimX*dx+e.aimY*dy>d*.38
 if(k==="parry"&&!a.counter&&e.aiCd>.5&&d<164&&p.vx*dx+p.vy*dy< -d*135){
   a.counter=true;e.aiCd=.24;label(e,"반격!")
 }
 if(k==="bait"&&!a.evade&&!a.read&&e.aiCd<.85&&d<201){
   a.evade=true
   commitLunge(e,Math.atan2(-dy,-dx),Math.min(265,d*3.5))
   label(e,"유인!")
 }
 const teach=s.mode==="solo"&&s.difficulty===0
 const opening=teach&&s.stage<=30
 const lesson=opening?lessons[o.name]:undefined
 const beat=variant?undefined:lesson?.beats[a.beat]
 a.cue=beat?.[1]??""
 const baseLock=fury?.19:k==="parry"?.13:k==="thrust"?.22:.36
 const lock=opening?.78:teach?Math.max(.48,baseLock):baseLock
 const pulse=wave&&a.beat===0
 const windowSec=beat?.[0]??(pulse?(opening?1.08:.64):lock)
 const heavy=k==="crush"||k==="sweep"&&a.beat===count-1
 const speed=fury?710:k==="ride"?665:k==="flank"?490:heavy?610:548
 const weapon={...w,travel:k==="ride"?1.38:fury?1.15:w.travel}
 if(teach&&a.read===0&&(!lesson||!a.recover)&&e.aiCd<=windowSec+dt){
   e.aiCd=windowSec
   a.read=windowSec
   if(!pulse){
     a.angle=planLunge(e,Math.atan2(dy,dx)+(k==="flank"&&a.beat<count-1?dir*.4:0),speed,weapon)
   }
 }
 const tempo=teach&&(a.recover>0||lesson&&a.read>0)?1:pressCharge(e,Math.max(.64,lock))
 if((a.recover<=0||a.recover<.15)&&!a.read&&(e.aiCd>lock||a.angle===0&&!e.shot)){
   const flank=k==="flank"&&a.beat<count-1?dir*(a.beat%2?-.54:.54):0
   const lead=Math.min(54/(Math.hypot(p.vx,p.vy)||1),k==="thrust"||k==="ride"?.14:.066+phase*.03)
   a.angle=Math.atan2(dy+p.vy*lead,dx+p.vx*lead)+flank
   if(!staggered(e)&&e.aiCd>lock+.08&&e.dashTime<=0&&e.clashCd<=0&&e.hitFlash<=0&&Math.hypot(e.vx,e.vy)<103){
     const pace=d>180?81:d>(wave?76:110)?49:8,side=dir*(k==="flank"?61:k==="guard"?11:32)
     e.vx=(pace*dx-side*dy)/d;e.vy=(pace*dy+side*dx)/d;checkStep(e)
   }
   if(!teach&&e.aiCd>lock&&e.aiCd-dt*tempo<=lock&&!(wave&&a.beat===0)){
     a.angle=planLunge(e,a.angle,speed,weapon,misread(e,p,fury||k==="ride"&&a.beat>0))
   }
 }
 a.impact=Math.max(0,a.impact-dt)
 e.aiCd-=dt*tempo
 a.recover=Math.max(0,a.recover-dt)
 a.tell=teach&&!pulse&&a.read?1-e.aiCd/windowSec:0
 a.width=(w.reach+25+(k==="sweep"?58:0))*.82
 a.radius=k==="wind"?147:o.name==="올돌골"?163:128
 a.warning=pulse&&(!lesson||a.read>0)&&e.aiCd<windowSec?1-e.aiCd/windowSec:0
 if(a.warning||a.tell&&e.dashTime<=0&&e.hitFlash<=0){e.vx*=Math.exp(-10*dt);e.vy*=Math.exp(-10*dt)}
 if(e.aiCd<=0){
   a.tell=a.read=0
   const total=wave?count+1:k==="fury"&&!fury?1:count
   a.finisher=a.beat===total-1
   if(!a.beat&&(!fury||a.cycle))label(e,title)
   if(pulse){
     a.warning=0;a.impact=.34;a.origin={x:e.x,y:e.y}
     s.shake=7;AudioFX.playClash("hammer")
     if(d<a.radius){
       const force=power*(k==="wind"?330:420)
       const angle=Math.atan2(dy,dx)+(k==="wind"?dir*1.32:0)
       Object.assign(p,{vx:Math.cos(angle)*force,vy:Math.sin(angle)*force,power:0,dragRate:1,squash:1.24})
     }
   }else{
     a.angle=commitLunge(e,a.angle,speed,weapon)
     e.swing=1;AudioFX.dash(0,schoolOf.get(w.id??""))
   }
   if(++a.beat>=total){
     a.beat=0;a.cycle++;a.evade=a.counter=false
     a.untouched=p.hp
     a.recover=lesson?.recovery??(teach?(opening?1.28:.93):0)
     e.aiCd=teach?Math.max(delay,lock+a.recover):delay
   }else e.aiCd=pulse?(o.name==="장보"?(s.mode==="solo"&&s.stage===5&&s.difficulty===0?.96:.55):.76):fury?.32:k==="thrust"?.4:k==="flank"?.49:.59
 }
 e.aimX=Math.cos(a.angle);e.aimY=Math.sin(a.angle)
 if(Math.abs(e.aimX)>.1)e.facing=Math.sign(e.aimX)
 if(a.recover>0&&p.hp<a.untouched)a.untouched=0
 return {...w,counterWindow:a.untouched>0&&a.recover>0&&e.dashTime<=0,atk:w.atk*(a.finisher||a.counter?power:1),def:w.def+(guard?40:0),
   reach:w.reach+(k==="sweep"&&a.finisher?58:k==="thrust"?24:0),
   knockback:w.knockback*(k==="crush"?1.52:k==="ride"?1.16:1),
   blockPct:guard?85:0,mass:(k==="crush"?1.7:(w.mass??1))*(s.mode==="solo"?1.46:1.24),
   recovery:fury?.22:w.recovery,trait:k==="hook"?"끌어오기":w.trait}
}
export function paintTactics(c:CanvasRenderingContext2D){
 const a=duelAI
 const e=s.enemy
 if(e&&e.hp>0&&s.mode==="solo"&&(a.tell>0||a.recover>0||a.warning>0)){
   c.save()
   if(a.tell>0){
     c.save();c.translate(e.x,e.y);c.rotate(a.angle)
     const width=a.width
     c.fillStyle="rgba(187,35,52,.085)";c.fillRect(0,-width,235,width*2)
     c.strokeStyle=red;c.lineWidth=1.4;c.setLineDash([6,5])
     for(const sign of [-1,1]){c.beginPath();c.moveTo(0,width*sign);c.lineTo(235,width*sign);c.stroke()}
     c.setLineDash([])
     const x=215*a.tell
     penStroke(c,[[0,0],[x,0]],2,red,3)
     penStroke(c,[[x-10,-6],[x,0],[x-10,6]],2,red,4)
     c.restore()
   }
   c.restore()
 }
 if(!a.warning&&!a.impact)return
 const f=a.warning?s.enemy!:a.origin
 c.save();c.translate(f.x,f.y)
 const r=a.radius
 if(a.warning){
   c.strokeStyle=red;c.lineWidth=1.8;c.setLineDash([7,4]);c.beginPath();c.arc(0,0,r,0,7);c.stroke()
   c.setLineDash([]);c.lineWidth=3;c.beginPath();c.arc(0,0,r-5,-Math.PI/2,a.warning*6.28-Math.PI/2);c.stroke()
   c.fillStyle=red+"15";c.beginPath();c.arc(0,0,r,0,7);c.fill()
 }else{
   c.globalAlpha=a.impact/.34
   for(let i=0;i<35;i++){
     c.rotate(6.283/35)
     const d=r*(1.07-a.impact*2)+7*Math.sin(i*8)
     penStroke(c,[[d-20,0],[d,3],[d+14,4]],i%3?1:3,i%2?ink:blue,i)
   }
 }
 c.restore()
}


// Draw the cue after the damage counters, independently of the floor telegraph.
export function paintDuelCue(c:CanvasRenderingContext2D){
 const a=duelAI,e=s.enemy
 if(!e||e.hp<=0||s.mode!=="solo"||s.difficulty!==0||staggered(e))return
 if(!(a.tell>0||a.warning>0||a.recover>0&&a.untouched>0&&e.dashTime<=0))return
 const danger=a.warning>0||a.tell>0
 const msg=danger?a.cue||(a.warning?"원 밖으로!":"옆으로!"):"반격!"
 c.save()
 c.font="bold 17px Gaegu";c.textAlign="center";c.lineWidth=5;c.strokeStyle="#faf7eb"
 c.fillStyle=danger?red:blue
 c.strokeText(msg,190,55);c.fillText(msg,190,55)
 c.restore()
}
