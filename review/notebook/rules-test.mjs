// node rules-test.mjs [url] : the standing rules of the fight, checked on the real build.
//  1 one kind of weapon, one way of cutting      2 paired blades never land two strokes at once
//  3 a glaive's sweep is a true circle            4 a shot flies where it was aimed, whoever it cuts on the way
//  5 a one-handed blade may raise a shield, a two-handed one may not
import {readFileSync} from "node:fs"
import {chromium} from "playwright-core"
const url=process.argv[2]||"http://127.0.0.1:9047/index.html",sold=JSON.parse(readFileSync("src/goods.json","utf8")).weapons.map(w=>w.id)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage(),errors=[]
p.on("pageerror",e=>errors.push(e.message.slice(0,200)));await p.goto(url);await p.waitForTimeout(1500)
await p.evaluate(()=>{if(typeof owner!=="undefined")owner.asked=true;document.querySelector("#enter")?.click()});await p.waitForTimeout(600)
const bad=await p.evaluate(async sold=>{
 const bad=[],sig=(id,shot)=>strokesOf(id,.6,shot).map(s=>[s.at,s.run,s.w,s.path.len,s.path.x[0],s.path.y[0],s.path.x[s.path.n],s.path.y[s.path.n]].map(v=>Math.round(v*100)).join()).join("|")
 // 1
 const kinds={};for(const w of WEAPONS){if(sold.includes(w.id)||["fan","baton","tonfa"].includes(w.id))continue;(kinds[schoolOf.get(w.id)??"sword"]??=[]).push(w.id)}
 for(const [k,ids] of Object.entries(kinds))for(const shot of [0,1,2]){const want=sig(ids[0],shot);for(const id of ids)if(sig(id,shot)!==want)bad.push("1 "+k+": "+id+" 의 "+(shot+1)+"번째 수가 "+ids[0]+" 과 다르다")}
 // 2
 for(const w of WEAPONS)if(schoolOf.get(w.id)==="twin"&&!["baton","tonfa"].includes(w.id))for(const shot of [0,1,2]){const at=strokesOf(w.id,0,shot).map(s=>s.at).sort((a,b)=>a-b);for(let i=1;i<at.length;i++)if(at[i]-at[i-1]<.03){bad.push("2 "+w.id+" "+(shot+1)+"번째 수: 두 획이 동시에 나간다");break}}
 // 3
 for(const id of [...(kinds.sweep??[]),...(kinds.ji??[])].slice(0,6))for(const shot of [0,1,2])for(const s of strokesOf(id,0,shot)){if(Math.abs(s.path.turn)<1)continue
  const n=s.path.n+1,xs=[...s.path.x],ys=[...s.path.y],mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let xx=0,yy=0,xy=0,xz=0,yz=0,zz=0
  for(let i=0;i<n;i++){const u=xs[i]-mx,v=ys[i]-my,k=u*u+v*v;xx+=u*u;yy+=v*v;xy+=u*v;xz+=u*k;yz+=v*k;zz+=k}
  const d=2*(xx*yy-xy*xy),cx=mx+(xz*yy-yz*xy)/d,cy=my+(yz*xx-xz*xy)/d,r=xs.map((x,i)=>Math.hypot(x-cx,ys[i]-cy)),mean=r.reduce((a,b)=>a+b)/n,off=Math.max(...r.map(v=>Math.abs(v-mean)))/mean
  if(off>.035)bad.push("3 "+id+" "+(shot+1)+"번째 수: 둥글지 않다 ("+Math.round(off*100)+"% 찌그러짐)")}
 // 5
 if(!raised("han",30))bad.push("5 한손검이 방패를 못 든다");if(raised("moon",30))bad.push("5 양손 무기가 방패를 든다");if(!(blockWait(10)>blockWait(50)))bad.push("5 좋은 방패가 더 자주 막지 않는다")
 // 4
 document.querySelectorAll("dialog[open]").forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:false,rough:false,mount:false});choose2(groundOf("hulao"));state.mode="rush";menu("rush");await new Promise(r=>setTimeout(r,300));document.querySelector("#overlayBtn").click();await new Promise(r=>setTimeout(r,1200))
 state.paused=false;for(let k=0;k<90;k++){state.player.hp=state.player.maxHp=1e6;state.time+=1/60;update(1/120);update(1/120)}
 for(const id of ["han","saber","twins","claw","leaf","moon","skyji","maul","gourd",...sold])for(const [ang,q] of [[-.35,0],[2.6,.6],[1.2,1]]){
  state.ownedWeapons.add(id);state.equippedWeapon=id;const P=state.player;P.x=190;P.y=300;P.vx=P.vy=0;P.dashTime=0;P.power=0;P.hp=P.maxHp=1e6;state.hitstop=0;clearGuard?.()
  for(const f of rush.foes)if(f.officer||f.brute)f.hp=0
  // Walls, fences and pits turn a shot by design, and so do a stage's wind and current (plans.ts): only bodies are in the way here.
  // The river current, the fence and the war drum are laid at random by battlefield.ts: cleared before every shot as well.
  if(typeof plan!=="undefined")plan.spec=undefined;deploy(undefined)
  // A wall is known by its mirror: one of the two directions turned over and nothing else changed (a heavy arm barely squashes).
  for(const list of [typeof barricades!=="undefined"?barricades:[],typeof holes!=="undefined"?holes:[],typeof terrain!=="undefined"?terrain:[]])list.length=0
  fireBlade(150*Math.cos(ang),150*Math.sin(ang),q);let worst=0
  for(let k=0;k<26;k++){P.hp=P.maxHp;P.squash=1;state.time+=1/60;state.hitstop=0;update(1/120);update(1/120);const v=Math.hypot(P.vx,P.vy),fx=P.vx*Math.cos(ang)<0,fy=P.vy*Math.sin(ang)<0,m=Math.atan2(fy?-P.vy:P.vy,fx?-P.vx:P.vx)-ang,wall=Math.abs(P.squash-1)>.12||v>80&&fx!==fy&&Math.abs(Math.atan2(Math.sin(m),Math.cos(m)))<.3;if(wall)break;if(P.dashTime>0&&P.power>0&&v>80){const d=Math.atan2(P.vy,P.vx)-ang;worst=Math.max(worst,Math.abs(Math.atan2(Math.sin(d),Math.cos(d))))}}
  if(worst>.035)bad.push("4 "+id+": 쏜 방향에서 "+Math.round(worst*57.3)+"도 틀어졌다 (각 "+ang+", 모으기 "+q+", 자리 "+Math.round(P.x)+","+Math.round(P.y)+", 곁 "+rush.foes.filter(f=>f.hp>0&&Math.hypot(f.x-P.x,f.y-P.y)<70).map(f=>f.name).join("·")+")")
 }
 state.paused=true;return bad
},sold).catch(e=>["검사가 멈췄다: "+e.message.slice(0,300)])
await b.close()
for(const e of errors)bad.push("오류 "+e)
console.log(bad.length?"전투 규칙 어김 "+bad.length+"건\n"+bad.join("\n"):"전투 규칙 다섯 가지 통과")
if(bad.length)process.exit(1)
