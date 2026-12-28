// node flight-test.mjs : what left the blade must fly on to its end, whatever the page is doing: between two waves,
// while the next stroke is being drawn, and through the short stops of a blow. Found on 25 December 2026 with Gan Jiang.
import {chromium} from "playwright-core"
const url=process.argv[2]||"http://127.0.0.1:9047/index.html"
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage(),errors=[];p.on("pageerror",e=>errors.push(e.message))
await p.goto(url);await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector("#enter").click()})
const bad=await p.evaluate(async()=>{
 const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>document.querySelectorAll("dialog[open]").forEach(d=>d.close()),out=[];shut();setTrial(false);openVolume(1)
 Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:"ganjang",equippedSlash:"pen",xp:9000});for(const id of ["ganjang","myeonghong","sunsin"])state.ownedWeapons.add(id);menu("rush");await rest(120);document.querySelector("#overlayBtn").click();await rest(400);shut();state.paused=true
 const go=n=>{for(let i=0;i<n;i++){state.paused=false;breathe=0;gates.half=0;state.player.hp=state.player.maxHp;update(1/120);state.time+=1/120}state.paused=true};go(300)
 const flying=()=>[...waves.filter(w=>w.spent===undefined&&w.t>=0),...casts.filter(c=>["gash","bird","ship"].includes(c.k)&&c.spent===undefined)]
 for(const id of ["ganjang","myeonghong","sunsin"])for(const [name,set] of [["파 사이",()=>{rush.foes=[];rush.delay=9}],["당기는 중",()=>Object.assign(state.drag,{active:true,startX:200,startY:300,curX:150,curY:300})],["맞는 순간",()=>{state.hitstop=.12}]]){
  state.drag.active=false;rush.delay=0;rush.foes=[];state.hitstop=0;state.equippedWeapon=id;rush.delay=9;clearQi();state.player.x=80;state.player.y=300;state.player.dashTime=0;rush.delay=0;fireBlade(150,1,1);go(10);
  // The admiral's sword takes turns: when the whirlpool came, ask once more for the ship.
  if(!flying().length){clearQi();state.player.dashTime=0;fireBlade(150,1,1);go(10)}
  set();const list=flying();if(!list.length){out.push(id+" "+name+": 나가지 않음");continue}
  const was=list.map(w=>[w.x,w.y]);go(10);list.forEach((w,i)=>{if(w.spent===undefined&&Math.hypot(w.x-was[i][0],w.y-was[i][1])<(w.v||400)*10/120*.2)out.push(id+" "+name+": 멈춤")});state.drag.active=false;go(210);if(flying().length)out.push(id+" "+name+": 사라지지 않음 "+flying().length)
 }
 return [...new Set(out)]})
await b.close();if(errors.length||bad.length){console.error([...errors,...bad].join(" · "));process.exit(1)}console.log("날아가는 기술 통과")
