import {state as s} from "./state"
import {battles} from "./story"
import {front,encounterMode,siegeMissions,columns} from "./fronts"
import {groupSize} from "./pages"
import {missions} from "./missions"
import {planAt} from "./plans"
import {loan} from "./loan"
import {night} from "./night"
import {ink,blue,red,paper} from "./ink"
import {prop} from "./brutes"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"
import type {Fighter} from "./types"
// What a page of the story asks for (대표 2026-12-25): not "kill them all" but the thing that scene is about. Until it is done the enemy
// keeps coming. Great armies (15 and more), sieges, schemes, duels and the ten hand-made missions keep their own rules.
type Pen=CanvasRenderingContext2D
type Kind="letter"|"grain"|"flags"|"gate"|"fire"|"hold"|"captain"|"chase"|"cross"
type Spot={x:number,y:number,done:number}
// title: what is asked, in one short line. unit: what the counter counts.
const words:Record<Kind,[string,string]>={
 letter:["밀서 두 통을 전령에게 전하라","밀서"],grain:["군량 세 자루를 수레에 실어라","군량"],flags:["적 군기 셋을 베어라","군기"],gate:["성문을 부숴라","성문"],
 fire:["장작더미 셋에 불을 붙여라","불길"],hold:["푸른 원을 지켜라","사수"],captain:["붉은 표적 셋을 베어라","표적"],chase:["추격대를 뿌리쳐라","격파"],cross:["나루 셋을 차례로 점거하라","나루"]}
const byTitle:[RegExp,Kind][]=[[/밀서|서신|전령|군령|격문|급보|편지|보낸 글|유계|계책/,"letter"],[/군량|보급|수레|제물/,"grain"],[/군기|깃발/,"flags"],[/성문|빗장|관문|문지기|궁문|문턱|관사/,"gate"],[/불|화선|동남풍/,"fire"],[/호위|사수|지키|부상병|막아|막다/,"hold"],[/나루|돛|함대|강을|물길/,"cross"],[/추격|기병|말발굽|재방문/,"chase"]]
const byGround:Record<string,Kind>={令:"letter",糧:"grain",旗:"flags",城:"gate",火:"fire",營:"fire",山:"hold",烽:"hold",橋:"hold",水:"cross",河:"cross",騎:"chase",廷:"captain",園:"captain",祭:"captain",林:"captain",雪:"chase"}
const known=new Map<number,Kind|undefined>()
export function goalAt(n:number):Kind|undefined{
 if(known.has(n))return known.get(n)
 const b=battles[n-1];let k:Kind|undefined
 if(b&&n>10&&n<battles.length&&!b.officer&&!missions.has(n)&&!planAt(n)&&!siegeMissions[n]&&!encounterMode(n)&&!columns[n]){const size=groupSize(n);if(size>0&&size<15){k=byTitle.find(q=>q[0].test(b.title))?.[1]??byGround[front(n)]??"captain"
  // Nobody breaks a gate in the emperor's hall, and a mounted man has no gate before him.
  if(k==="gate"&&!"城營旗".includes(front(n)))k=byGround[front(n)]==="gate"?"captain":byGround[front(n)]}}
 known.set(n,k);return k
}
export const goal={kind:undefined as Kind|undefined,page:0,done:0,need:1,held:0,carry:false,spots:[] as Spot[],home:{x:190,y:290},hp:0,shot:-1,base:0,feed:0,mark:undefined as Fighter|undefined,at:-9,over:false}
export const goalOn=()=>!!goal.kind&&s.mode==="solo"&&s.stage===goal.page&&!loan.on&&!night.on
const rnd=(n:number,i:number)=>{const v=Math.sin(n*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)}
export function resetGoal(p:Fighter|null){
 const n=s.stage,k=s.mode==="solo"&&!loan.on&&!night.on?goalAt(n):undefined
 Object.assign(goal,{kind:k,page:n,done:0,need:k==="gate"||k==="hold"?1:k==="letter"?2:3,held:0,carry:false,spots:[],hp:0,shot:-1,base:0,feed:2,mark:undefined,at:-9,over:false})
 if(!k)return
 // The work always lies on the far side of the page from where he stands.
 const down=(p?.y??416)<290,Y=(y:number)=>down?580-y:y,late=Math.min(1,n/650)
 const put=(x:number,y:number)=>({x:x+(rnd(n,x)-.5)*26,y:Y(y)+(rnd(n,y)-.5)*26,done:0}),mirror=rnd(n,3)<.5,X=(x:number)=>mirror?380-x:x
 if(k==="letter"){goal.spots=[put(X(86),232),put(X(296),350)];goal.home=put(X(270),118)}
 else if(k==="grain"){goal.spots=[put(X(84),130),put(X(300),150),put(X(300),330)];goal.home=put(X(88),366)}
 else if(k==="flags"||k==="fire")goal.spots=[put(X(84),260),put(X(292),236),put(X(190),112)]
 else if(k==="cross")goal.spots=[put(X(76),300),put(X(304),216),put(X(110),108)]
 else if(k==="gate"){goal.spots=[{x:190,y:Y(92),done:0}];goal.hp=goal.need=Math.round(12+10*late)}
 else if(k==="hold"){goal.home={x:190,y:Y(226)};goal.need=Math.round(9+6*late)}
 else if(k==="chase")goal.need=Math.round(26+24*late)
}
export const goalTitle=(n=s.stage)=>{const k=goalAt(n);return k?words[k][0]:""}
export function goalCaption(){
 const k=goal.kind;if(!k||!goalOn())return ""
 if(k==="letter")return (goal.carry?"밀서를 전령에게 전하라":"떨어진 밀서를 주워라")+" · "+goal.done+"/2"
 if(k==="hold")return words[k][0]+" · "+Math.max(0,goal.need-goal.held).toFixed(0)+"초"
 if(k==="gate")return words[k][0]+" · "+Math.round((1-goal.hp/goal.need)*100)+"%"
 return words[k][0]+" · "+Math.min(goal.done,goal.need)+"/"+goal.need
}
const cheer=(x:number,y:number,text:string)=>{goal.at=s.time;s.texts.push({x,y:y-34,text,color:blue,life:.76});s.shake=Math.max(s.shake,5);AudioFX.pickup();rumble([18,20,24],.6)}
// Returns true at the moment the page's work is finished. hits: does his blade pass here just now?
export function tickGoal(dt:number,p:Fighter,foes:Fighter[],kills:number,hits:(x:number,y:number,r:number)=>boolean){
 if(!goalOn()||goal.over)return goal.over
 const k=goal.kind!,near=(q:{x:number,y:number},r:number)=>Math.hypot(p.x-q.x,p.y-q.y)<r
 if(k==="letter"){const q=goal.spots.find(q=>!q.done)
  if(!goal.carry&&q&&near(q,32)){goal.carry=true;q.done=1;cheer(q.x,q.y,"밀서를 주웠다")}
  else if(goal.carry&&near(goal.home,40)){goal.carry=false;goal.done++;cheer(goal.home.x,goal.home.y,"전했다!")}
 }else if(k==="grain"){
  if(!goal.carry){const q=goal.spots.find(q=>!q.done&&near(q,32));if(q){q.done=1;goal.carry=true;cheer(q.x,q.y,"군량을 멨다")}}
  else if(near(goal.home,42)){goal.carry=false;goal.done++;cheer(goal.home.x,goal.home.y,goal.done+"/3 실었다")}
 }else if(k==="flags"||k==="fire"){
  for(const q of goal.spots)if(!q.done&&(k==="flags"?hits(q.x,q.y,20)||p.dashTime>0&&near(q,26):near(q,38)&&(goal.held+=dt)>.4)){q.done=s.time||1;goal.held=0;goal.done++;cheer(q.x,q.y,(k==="flags"?"군기를 베었다 ":"불이 붙었다 ")+goal.done+"/3")}
 }else if(k==="cross"){const q=goal.spots[goal.done];if(q&&near(q,40)){goal.held+=dt;if(goal.held>.35){goal.held=0;q.done=1;goal.done++;cheer(q.x,q.y,"점거 "+goal.done+"/3")}}else goal.held=0
 }else if(k==="gate"){const q=goal.spots[0]
  if(p.shot!==goal.shot&&(p.dashTime>0&&Math.abs(p.x-q.x)<74&&Math.abs(p.y-q.y)<48||hits(q.x,q.y,40))){goal.shot=p.shot;goal.hp=Math.max(0,goal.hp-1-(p.power>.75?1:0));goal.at=s.time;s.shake=Math.max(s.shake,9);AudioFX.crush(.9);rumble([26,18,16],.6);s.texts.push({x:q.x+(Math.random()-.5)*60,y:q.y-26,text:goal.hp?"쾅!":"성문이 무너졌다!",color:red,life:.8});if(!goal.hp){q.done=s.time||1;goal.done=goal.need}}
 }else if(k==="hold"){if(near(goal.home,62))goal.held+=dt;if(goal.held>=goal.need){goal.done=goal.need;cheer(goal.home.x,goal.home.y,"지켜 냈다!")}
 }else if(k==="chase"){goal.done=kills
 }else if(k==="captain"){
  if(!goal.mark){const f=foes.filter(f=>f.hp>0&&!f.mob&&!f.brute&&f.unit?.name!=="선봉기수").sort((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)-Math.hypot(a.x-p.x,a.y-p.y))[0];if(f){goal.mark=f;f.hp=f.maxHp=Math.ceil(f.maxHp*2.4);f.r=Math.max(f.r,16);f.rally=true}}
  else if(goal.mark.hp<=0){goal.done++;cheer(goal.mark.x,goal.mark.y,"표적을 베었다 "+goal.done+"/3");goal.mark=undefined;goal.feed=Math.min(goal.feed,.6)}
 }
 goal.feed-=dt
 return goal.over=goal.done>=goal.need
}
// While the work is not done the field never runs dry.
export function moreMen(men:number){if(!goalOn()||goal.over||men>2||goal.feed>0)return 0;goal.feed=3.6;return Math.min(3,Math.max(1,s.crowd))}
let sheet:HTMLImageElement|undefined
export function warmGoals(){if(!sheet){sheet=new Image();sheet.src="goal-things.webp";void sheet.decode().catch(()=>{})}}
function thing(c:Pen,i:number,x:number,y:number,h:number){const im=sheet;if(!im?.naturalWidth)return;const w=im.naturalWidth/4,H=im.naturalHeight/2;c.imageSmoothingQuality="high";c.drawImage(im,i%4*w,Math.floor(i/4)*H,w,H,x-h*w/H/2,y-h*.86,h*w/H,h)}
function ring(c:Pen,x:number,y:number,r:number,col=blue){const t=1+.03*Math.sin(s.time*4);c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.ellipse(x,y,r*t,r*t*.8,.05,0,7);c.stroke();c.lineWidth=1;c.beginPath();c.ellipse(x+1,y,r*t+4,r*t*.8+3,-.04,-1,3.8);c.stroke()}
function tag(c:Pen,x:number,y:number,text:string,col=blue){c.font="bold 18px Gaegu";c.textAlign="center";c.lineJoin="round";c.lineWidth=4.5;c.strokeStyle=paper;c.strokeText(text,x,y);c.fillStyle=col;c.fillText(text,x,y)}
export function paintGoal(c:Pen){
 if(!goalOn())return
 const k=goal.kind!,p=s.player!;let aim:{x:number,y:number}|undefined;c.save()
 if(k==="letter"){const q=goal.spots.find(q=>!q.done)
  thing(c,7,goal.home.x,goal.home.y+22,62);if(goal.carry)ring(c,goal.home.x,goal.home.y,40);tag(c,goal.home.x,goal.home.y+42,"전령")
  if(q&&!goal.carry){ring(c,q.x,q.y,32);prop(c,"scroll",q.x,q.y-6+3*Math.sin(s.time*4),36);tag(c,q.x,q.y+36,"밀서")}
  aim=goal.carry?goal.home:q
 }else if(k==="grain"){
  thing(c,6,goal.home.x,goal.home.y+24,72);for(let i=0;i<goal.done;i++)prop(c,"bag",goal.home.x-16+i*15,goal.home.y-20,26)
  if(goal.carry)ring(c,goal.home.x,goal.home.y,42);tag(c,goal.home.x,goal.home.y+42,"수레")
  for(const q of goal.spots)if(!q.done){if(!goal.carry)ring(c,q.x,q.y,30);prop(c,"bag",q.x,q.y-4,38);tag(c,q.x,q.y+34,"군량")}
  aim=goal.carry?goal.home:goal.spots.filter(q=>!q.done).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]
 }else if(k==="flags"||k==="fire"){
  for(const q of goal.spots){thing(c,(k==="flags"?0:4)+(q.done?1:0),q.x,q.y+22,q.done&&k==="fire"?74:68);if(!q.done){ring(c,q.x,q.y+6,34,k==="flags"?red:blue)}}
  aim=goal.spots.filter(q=>!q.done).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]
 }else if(k==="cross"){for(const [i,q] of goal.spots.entries()){if(i>goal.done)continue;thing(c,q.done?7:0,q.x,q.y+20,54);if(!q.done){ring(c,q.x,q.y,40);tag(c,q.x,q.y+40,"나루 "+(i+1))}}aim=goal.spots[goal.done]
 }else if(k==="gate"){const q=goal.spots[0],jolt=Math.max(0,.16-(s.time-goal.at))*26*Math.sin(s.time*90);thing(c,q.done?3:2,q.x+jolt,q.y+46,124);if(!q.done){const w=110;c.fillStyle=paper;c.fillRect(q.x-w/2,q.y+50,w,7);c.fillStyle=red;c.fillRect(q.x-w/2,q.y+50,w*goal.hp/goal.need,7);c.strokeStyle=ink;c.lineWidth=1.2;c.strokeRect(q.x-w/2,q.y+50,w,7)}aim=q
 }else if(k==="hold"){const q=goal.home;ring(c,q.x,q.y,62);thing(c,7,q.x,q.y+14,50);c.strokeStyle=red;c.lineWidth=5;c.lineCap="round";c.beginPath();c.ellipse(q.x,q.y,62,50,0,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,goal.held/goal.need));c.stroke();aim=q
 }else if(k==="captain"&&goal.mark&&goal.mark.hp>0){const f=goal.mark;ring(c,f.x,f.y+12,26,red);aim=f}
 // The pen points the way when the thing is far from him.
 if(aim&&!goal.over){const dx=aim.x-p.x,dy=aim.y-p.y,d=Math.hypot(dx,dy);if(d>96){const a=Math.atan2(dy,dx),r=44+3*Math.sin(s.time*6);c.save();c.translate(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);c.rotate(a);c.fillStyle=k==="flags"||k==="captain"||k==="gate"?red:blue;c.strokeStyle=paper;c.lineWidth=2.5;const w=new Path2D("M13 0L-6 -8L-2 0L-6 8Z");c.stroke(w);c.fill(w);c.restore()}}
 c.restore()
}
// What he carries, and the mark over the man he is after: above every body on the page.
export function paintGoalTop(c:Pen){
 if(!goalOn())return;const p=s.player!
 if(goal.carry)prop(c,goal.kind==="grain"?"bag":"scroll",p.x-12,p.y-40+2*Math.sin(s.time*9),26)
 const f=goal.mark;if(goal.kind==="captain"&&f&&f.hp>0){c.save();c.translate(f.x,f.y-50+3*Math.sin(s.time*5));c.fillStyle=red;c.strokeStyle=paper;c.lineWidth=3;const w=new Path2D("M0 12L-9 -3H-4V-13H4V-3H9Z");c.stroke(w);c.fill(w);c.restore()}
}
