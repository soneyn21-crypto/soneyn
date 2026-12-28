import {plate} from "./fieldArt"
import {rescueAt} from "./encounters"
import {battles,passage} from "./story"
import {ink,blue,red,paper} from "./ink"
import type {Fighter} from "./types"
import {state} from "./state"

// A route must be traversed in order. A held point requires an uninterrupted stand.
const routes=[
 [5,8,"호로관의 세 형제","세 형제가 여포를 붙들었다. 장비, 관우, 유비의 푸른 원을 차례로 지나자.",[[83,270,"장비"],[300,232,"관우"],[190,100,"유비"]]],
 [16,9,"완성의 문","전위와 함께 목책 사이의 진문을 지켜라. 조조의 말이 진영을 벗어날 때까지 2.5초!",[[190,305,"진문",2.5]]],
 [30,6,"오소 잠입","횃불을 받아 보급로를 끊고 군량창으로 빠져나가라.",[[277,334,"횃불"],[91,202,"보급로"],[246,94,"군량창"]]],
 [41,5,"아두 구출","미부인과 아두에게 자룡을 안내하고, 추격을 막아 장판교로 가는 길을 열어라.",[[106,120,"미부인과 아두"],[285,264,"자룡의 퇴로"],[108,468,"다리 초입"]]],
 [42,2,"장판교 사수","장비의 일갈에 맞춰 다리 위에서 피란민을 지켜라.",[[190,284,"다리",2]]],
 [49,4,"적벽 화선","화선에 불을 붙이고 쇠사슬로 묶인 두 적선에 옮겨 붙여라.",[[282,370,"화선"],[83,199,"좌선"],[284,128,"우선"]]],
 [71,8,"한수의 빈 진","양쪽 군기를 거두고 조운이 돌아올 때까지 열린 문을 지켜라.",[[86,238,"좌기"],[294,238,"우기"],[190,348,"영문",1.2]]],
 [84,5,"이릉 탈출","화염 속에서 유비와 합류해 백제성 나루로 이끌어라.",[[270,131,"유비"],[104,306,"샛길"],[280,464,"나루"]]],
 [104,2,"오장원의 후군","군기를 수습한 뒤 후군이 빠져나갈 시간을 벌어라.",[[190,124,"군기"],[190,361,"퇴로",2]]],
 [120,9,"마지막 깃발","두 군의 깃발을 내리고 성문을 열어 전란을 끝내라.",[[84,259,"오"],[296,259,"진"],[190,110,"성문",1]]]
] as const
export const missions=new Map(routes.map(([ch,part,title,tip,steps])=>{
 const n=battles.findIndex(b=>b.entry.number===ch&&b.number===part)+1
 if(!n||battles[n-1].officer)throw Error(title)
 const story=[28,388,562].includes(n)?passage(n):tip
 return [n,{ch,title,tip,story,steps,rescue:rescueAt(ch,part)}]
}))
export const task={surge:0,page:0,helped:false,index:0,held:0}
export function resetMission(n:number){task.surge=0;task.page=n;task.helped=false;task.index=task.held=0}
export const rescue=()=>missions.get(task.page)?.rescue
export function target(){return missions.get(task.page)?.steps[task.index] as readonly [number,number,string,number?]|undefined}
export function missionCaption(){
 const spec=missions.get(task.page),t=target()
 if(spec?.ch===16&&t)return "조조 탈출 · 진문 사수 "+(2.5-task.held).toFixed(1)+"초"
 if(spec?.rescue&&t)return spec.title+" · "+(task.index+1)+"/3  "+["미부인과 아두 · 우물가","자룡의 퇴로 확보",task.helped?"다리 또는 징검돌":"다리로 돌파"][task.index]
 return spec?spec.title+" · "+(t?t[2]+(t[3]?" "+(t[3]-task.held).toFixed(1)+"초 버티기":" 돌파")+" "+task.index+"/"+spec.steps.length:"임무 완수"):""
}
export function advanceMission(p:Fighter,dt:number){
 const t=target()
 if(!t)return false
 const side=rescue()?.detour
 const near=([x,y]:readonly [number,number,string])=>Math.hypot(p.x-x,p.y-y)<=39
 if(side&&!task.index&&!task.helped&&near(side.help)){
   task.helped=true
   state.texts.push({x:p.x+24,y:p.y-40,text:side.thanks,color:blue,life:1.3})
 }
 const [x,y,label,hold]=side&&task.helped&&task.index===2&&near(side.exit)?side.exit:t
 if(Math.hypot(x-p.x,y-p.y)>(hold?57:39)){task.held=0;return false}
 if(hold&&(task.held+=dt)<hold)return false
 opened=state.time;task.index++;task.held=0
 state.texts.push({x,y:y-40,text:label+" ✓",color:blue,life:.8})
 return !target()
}
export function paintMission(c:CanvasRenderingContext2D){
 const spec=missions.get(task.page),t=target()
 if(!spec||!t)return
 c.save();c.lineJoin="round";c.font="bold 18px Gaegu";c.textAlign="center"
 const side=spec.rescue?.detour
 if(side&&(!task.index&&!task.helped||task.index===2&&task.helped)){
   const [x,y,label]=task.index?side.exit:side.help
   c.save();c.translate(x,y);c.strokeStyle=blue;c.lineWidth=1.5
   c.setLineDash([6,4]);c.beginPath();c.arc(0,0,39,0,7);c.stroke();c.setLineDash([])
   c.fillStyle=paper;c.strokeStyle=ink
   if(!task.index){
     for(const j of [0,1]){
       c.save();c.translate(j?10:-8,0);if(j)c.scale(.67,.67)
       const robe=new Path2D("M-6 -9Q-12 -6 -15 6L-8 4L-12 16L10 15L6 4L16 8L10 -5L5 -10ZM-6 -8L6 2M5 -9L-6 2M-6 2L-8 13M-3 4L-5 12M-9 1L7 2")
       c.fill(robe);c.stroke(robe);c.beginPath();c.arc(0,-15,7,0,7);c.fill();c.stroke()
       c.stroke(new Path2D("M-10 -14Q-2 -31 11 -15ZM-7 -17L1 -19L7 -17M-5 16V20M5 16V20"));c.restore()
     }
   }else for(let j=-2;j<=2;j++){
     c.beginPath();c.ellipse(j%2*10,j*10,10,4,-.2,0,7);c.fill();c.stroke()
     c.strokeStyle=blue;c.stroke(new Path2D("M-24 "+(j*10+5)+"q5 2 11 0m24 0l12 -1"));c.strokeStyle=ink
   }
   c.lineWidth=4;c.strokeStyle=paper;c.strokeText(label,0,-42);c.fillStyle=blue;c.fillText(label,0,-42);c.restore()
 }
 const fire=spec.ch===49
 for(const [i,[x,y,label]] of spec.steps.entries()){
   if(i>task.index)break
   if(spec.rescue&&i<task.index)continue
   c.save();c.translate(x,y)
   const done=i<task.index
   c.strokeStyle=done?red:blue;c.lineWidth=1.6
   if(!done){
     const r=t[3]?57:38
     c.beginPath();c.ellipse(0,0,r,r-1,.06,0,7);c.stroke()
     c.beginPath();c.ellipse(1,0,r+3,r+1,-.04,-1,3.6);c.stroke()
     if(t[3]){c.strokeStyle=red;c.lineWidth=5;c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI*2*task.held/t[3]-Math.PI/2);c.stroke()}
   }
   c.strokeStyle=ink;c.lineWidth=1.6
   if(spec.ch===16){c.restore();continue}
   if(spec.rescue){
     if(i===0){
       // Well in the courtyard, Lady Mi cradling the child.
       c.save();c.lineJoin="round";c.lineWidth=1.25;c.fillStyle=paper;c.strokeStyle=ink
       const stone=new Path2D("M-29 -7Q-14 -16 3 -7V8Q-12 16 -29 8Z")
       c.fill(stone);c.stroke(stone)
       c.fillStyle=ink;c.beginPath();c.ellipse(-13,-6,14,4,0,0,7);c.fill()
       c.lineWidth=.72;c.stroke(new Path2D("M-29 0Q-11 9 3 0M-19 3V11M-7 3V11M-25 -3V1M-12 -2V4M-2 -4V1"))
       const robe=new Path2D("M3 -9Q9 -16 17 -9L22 4Q29 8 31 15L0 14L5 4L-1 0Z")
       c.fillStyle=paper;c.fill(robe);c.strokeStyle=blue;c.stroke(robe)
       for(let j=2;j<21;j+=2)c.stroke(new Path2D("M10 -7L"+j+" 13"))
       c.fillStyle=ink;c.beginPath();c.arc(15,-25,4,0,7);c.arc(10,-18,8,0,7);c.fill()
       c.fillStyle=paper;c.beginPath();c.ellipse(8,-16,5.6,7,-.5,0,7);c.fill()
       c.lineWidth=1.75;c.strokeStyle=red;c.stroke(new Path2D("M5 4L20 1Q25 -2 30 3M12 -24L20 -22"))
       parcel(c,6,-3,.74);c.restore()
     }else if(i===2){
       const k=Math.min(1,(state.time-opened)*2)
       for(let j=0;j<16;j++){
        c.strokeStyle=blue;c.lineWidth=.75;c.beginPath();c.moveTo(-120,j*2-16);c.bezierCurveTo(-40,j*2-26,40,j*2-6,270,j*2-17);c.stroke()
       }
       c.strokeStyle=ink;c.fillStyle=paper
       if(!(k>0&&plate(c,"bridge",52,53*k,0,26*k-27,true)))for(let j=0;j<11*k;j++){const y=-27+5*j;c.fillRect(-23,y,46,5);c.strokeRect(-23,y,46,5);c.strokeRect(-22,y+2,14+j%5,.3)}
     }
   }else{
   if(plate(c,fire?"ship":"flag",48,44,0,-4,true)){if(done&&fire)plate(c,"fire",41,39,0,-11,true)}else{
   c.stroke(new Path2D(fire?"M-26 5L-13 17H16L26 5Q0 11 -26 5M0 7V-25L18 -2H0M-4 -17L-17 1H-4Z":"M-9 19L-7 -23Q5 -29 20 -19L9 -12L17 -6L-8 -4"))
   c.strokeStyle=done?red:blue
   for(let j=0;j<7;j++){
     c.beginPath();c.moveTo(-7+2*j,-6);c.lineTo(2*j,-20);c.stroke()
     if(done&&fire)c.stroke(new Path2D("M"+(j*4-13)+" 5q-10 -10 4 -34q-2 14 5 26"))
   }
   }}
   c.strokeStyle=paper;c.lineWidth=4;c.strokeText(label,0,32);c.fillStyle=done?red:blue;c.fillText(label,0,32)
   c.restore()
 }
 c.restore()
}

let opened=0
export function parcel(c:CanvasRenderingContext2D,x:number,y:number,k:number){
 c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.6)
 c.beginPath();c.ellipse(0,0,6,10,0,0,7);c.fillStyle=red;c.fill()
 c.strokeStyle=ink;c.lineWidth=1;c.stroke()
 c.beginPath();c.arc(0,-5,3.6,0,7);c.fillStyle=paper;c.fill()
 c.strokeStyle=paper;c.stroke(new Path2D("M-5 -3L5 4M-5 6L5 -2M0 7L4 4"));c.restore()
}
