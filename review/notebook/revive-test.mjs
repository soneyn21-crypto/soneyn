// node revive-test.mjs : falls in a war, in a tale and in volume two, and gets up again by ticket, by gems and by the pretend advertisement.
import {chromium} from "playwright-core"
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:800},hasTouch:true})).newPage(),bad=[],ok=(t,v)=>{console.log(v?"ok":"틀림",t);if(!v)bad.push(t)}
p.on("pageerror",e=>bad.push(e.message));await p.goto(process.argv[2]||"http://127.0.0.1:9047/index.html");await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector("#enter").click()});await p.waitForTimeout(1500)
const enter=kind=>p.evaluate(async kind=>{const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>{document.querySelectorAll(".nightSheet").forEach(d=>d.remove());document.querySelectorAll("dialog[open]").forEach(d=>d.close())};shut();setTrial(false)
 Object.assign(state,{equippedWeapon:"moon",xp:9000,difficulty:0,mount:false});state.ownedWeapons.add("moon")
 if(kind==="night"){openVolume(2);nightGo(3);for(let i=0;i<30&&!(night.on&&rush.foes.length);i++)await rest(200);await rest(500);shut()}
 else{openVolume(1);if(kind==="solo")state.stage=1;for(let i=0;i<6;i++){menu(kind);await rest(250);shut();document.querySelector("#overlayBtn").click();await rest(700);shut();if(state.mode===kind)break}}state.paused=false},kind)
const fall=()=>p.evaluate(async()=>{breathe=0;state.paused=false;state.player.hp=0;for(let i=0;i<60&&!document.querySelector("#revive");i++){await new Promise(r=>setTimeout(r,60));if(state.player.hp>0&&!afterKO&&!state.paused)state.player.hp=0}return !!document.querySelector("#revive")})
const labels=()=>p.evaluate(()=>[...document.querySelectorAll("#revive button")].map(b=>b.textContent))
const press=t=>p.evaluate(t=>[...document.querySelectorAll("#revive button")].find(b=>b.textContent.includes(t))?.click(),t)
const alive=()=>p.evaluate(()=>({hp:state.player.hp/state.player.maxHp,paused:state.paused,open:!!document.querySelector("#revive"),lives:state.lives,gems:state.diamonds}))
await p.evaluate(()=>{state.lives=2;state.diamonds=25;localStorage.removeItem(saveKey+".extras")})
await enter("rush");ok("전쟁에서 쓰러지면 묻는다",await fall());await p.screenshot({path:"/tmp/revive-1.png"});ok("단추 "+(await labels()).join(" / "),(await labels()).length>=3)
const set=await p.evaluate(()=>{const d=document.querySelector("#revive"),r=d.getBoundingClientRect();return {y:Math.round(r.top+r.height/2-innerHeight/2),x:Math.round(r.left+r.width/2-innerWidth/2),over:d.scrollWidth-d.clientWidth,push:Math.max(...[...d.querySelectorAll("button")].map(b=>{const q=b.getBoundingClientRect();return Math.abs(q.left+q.width/2-r.left-r.width/2)}))}});ok("창이 화면 가운데, 버튼이 창 가운데 "+JSON.stringify(set),Math.abs(set.y)<4&&Math.abs(set.x)<3&&set.over<2&&set.push<2);
await press("부활권 쓰기");await p.waitForTimeout(700);let a=await alive();ok("부활권으로 일어남",a.hp>.5&&!a.paused&&!a.open&&a.lives===1);await p.screenshot({path:"/tmp/revive-2.png"})
await p.waitForTimeout(2600);ok("전쟁은 한 번뿐",!(await fall()))
await enter("solo");ok("이야기에서도 묻는다",await fall());await press("광고 보고");await p.waitForTimeout(4300);await p.evaluate(()=>[...document.querySelectorAll(".mockAd button")].at(-1)?.click());await p.waitForTimeout(600);a=await alive();ok("광고로 일어남",a.hp>.5&&!a.open&&a.lives===1)
await p.evaluate(()=>{state.lives=0});await p.waitForTimeout(2600);ok("이야기는 두 번까지",await fall());await press("보석 10개");await p.waitForTimeout(500);a=await alive();ok("보석으로 일어남",a.hp>.5&&a.gems===15)
await p.waitForTimeout(2600);ok("세 번째는 없음",!(await fall()))
await enter("night");ok("2권에서도 묻는다",await fall());await press("그만 싸우기");await p.waitForTimeout(600);await p.screenshot({path:"/tmp/revive-3.png"});console.log(await p.evaluate(()=>[document.querySelector("#overlay").className,document.querySelector("#overlay").textContent.slice(0,200),state.paused,night.on,!!afterKO].join("|")));ok("그만두면 원래 화면",await p.evaluate(()=>document.querySelector("#overlay").classList.contains("show")&&/다시 일어난다|명부/.test(document.querySelector("#overlay").textContent)))
await b.close();if(bad.length){console.error("부활: "+bad.join(" · "));process.exit(1)}console.log("부활 통과")
