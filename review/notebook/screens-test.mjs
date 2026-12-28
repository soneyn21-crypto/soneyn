// node screens-test.mjs <page url> <picture> : opens the real screens with every outfit and asks which drawing each one used.
// Lobby of both volumes, equipment page, shelf cards, war board, battles on both papers; on foot and in the saddle; both finer styles.
// One screen that takes another drawing than the others stops the build. BREAK=1 spoils one screen on purpose, to prove the test can see.
import {writeFileSync} from "node:fs"
import {chromium} from "playwright-core"
const url=process.argv[2]||"http://127.0.0.1:9047/index.html",out=process.argv[3]||"/tmp/screens.png",errors=[]
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:844},hasTouch:true})).newPage()
p.on("pageerror",e=>errors.push(e.message));await p.goto(url);await p.waitForTimeout(1500)
await p.evaluate(()=>{owner.asked=true;document.querySelector("#enter").click()});await p.waitForTimeout(600)
const run=await p.evaluate(async spoil=>{
 const bad=[],seen={},rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>{document.querySelectorAll(".nightSheet").forEach(d=>d.remove());document.querySelectorAll("dialog[open]").forEach(d=>d.close())}
 await warmRiders();for(const m of [1,18,19])await foldedArt(m).catch(()=>{});for(const g of SKINS){const q=coatOf(g.look);if(q)await warmCoat(q)}
 for(let i=0;i<10;i++)rideSeat(document.createElement("canvas").getContext("2d"),i);await rest(1500)
 const lookOf=s=>{const [k,v]=s.split(":");return k==="coat"?SKINS.find(g=>coatOf(g.look)===v)?.look:+v}
 const tiles=[]
 const ask=async(where,g,act,wait=60)=>{
  witness.log=new Set();try{await act()}catch(e){bad.push(where+" · "+g.name+": "+e.message);return}await rest(wait);const got=[...witness.log];witness.log=undefined;const own=coatOf(g.look)
  if(!got.length)bad.push(where+" · "+g.name+": 외형이 안 그려짐")
  for(const s of got){if(lookOf(s)!==g.look)bad.push(where+" · "+g.name+": 다른 외형의 그림 "+s);else if(own&&!s.startsWith("coat:"))bad.push(where+" · "+g.name+": 상점 그림과 다른 원본 "+s)}
  seen[where]=(seen[where]??0)+1
 }
 const dress=(g,ride,master)=>Object.assign(state,{master,rough:false,showSkin:true,equippedSkin:g.id,equippedWeapon:"moon",mount:!!ride,horse:ride||1})
 const keep=(where,g,cv,box)=>{if(tiles.length<400)tiles.push({where,name:g.name,cv:(()=>{const q=document.createElement("canvas");q.width=150;q.height=120;const [x,y,w,h]=box??[0,0,cv.width,cv.height];q.getContext("2d").drawImage(cv,x,y,w,h,0,0,150,120);return q})()})}
 for(const [ride,master] of [[0,true],[19,true],[1,false]]){
  const way=(ride?"탈것":"걷기")+(master?"":" 세밀화")
  shut();openVolume(1);menu("rush")
  for(const g of SKINS){dress(g,ride,master);await ask("전쟁판 "+way,g,()=>paintPanel(),20)}
  shut();openVolume(2)
  for(const g of SKINS){dress(g,ride,master);await ask("2권 로비 "+way,g,()=>lobby(),20);if(master)keep("2권 로비 "+way,g,document.querySelector("#lobbyHero"))}
  openVolume(1)
  for(const g of SKINS){dress(g,ride,master);await ask("장비 "+way,g,()=>{state.inventory=true;state.activeTab="trails";renderShop()},20);if(master){const c=[...document.querySelectorAll(".shop-panel canvas")].find(c=>c.width===690);if(c)keep("장비 "+way,g,c)}}
 }
 // the shelf: every card on one page
 Object.assign(state,{master:true,rough:false,mount:false,inventory:false,activeTab:"skins"});witness.log=new Set();renderShop();await rest(900);for(const s of witness.log){const l=lookOf(s);if(l!==undefined&&coatOf(l)&&!s.startsWith("coat:"))bad.push("상점 외형 칸 · "+SKINS.find(g=>g.look===l).name+": 전투와 다른 원본 "+s)}witness.log=undefined
 // what the price tag claims must be visible
 const pay=document.createElement("canvas");pay.width=480;pay.height=260;const pc=pay.getContext("2d",{willReadFrequently:true})
 for(const g of SKINS){dress(g,19,true);paintGift(pay,"clear",0);const a=pc.getImageData(8,40,220,212).data,q=pc.getImageData(250,40,220,212).data;let d=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-q[i])+Math.abs(a[i+3]-q[i+3])>70)d++;if(d<3500){bad.push("상점 명화 비교 칸 · "+g.name+" 착용 중: 양쪽이 같아 보임 ("+d+")")}}
 // two real battles
 for(const vol of [1,2]){
  shut();dress(SKINS[0],0,true);openVolume(vol);if(vol===2)nightGo(3);else{menu("rush");document.querySelector("#overlayBtn").click()}
  await rest(2200);shut();state.paused=true;rush.foes.length=0
  for(const ride of [0,19])for(const g of SKINS){dress(g,ride,true);const P=state.player;P.x=190;P.y=300;P.vx=P.vy=P.dashTime=0
   const where=vol+"권 전투 "+(ride?"탈것":"걷기");await ask(where,g,()=>{if(spoil&&g.look===31&&ride&&vol===1){const o=witness.log;o.add("rider:31")}render()},8);const cv=document.querySelector(".arena-wrap canvas"),k=cv.width/380;keep(where,g,cv,[110*k,220*k,160*k,128*k])}
 }
 const cols=[...new Set(tiles.map(t=>t.where))],who=SKINS.filter(g=>coatOf(g.look)||g.look>27||g.look===0),sheet=document.createElement("canvas");sheet.width=150*cols.length;sheet.height=134*who.length;const z=sheet.getContext("2d");z.fillStyle="#faf7eb";z.fillRect(0,0,sheet.width,sheet.height);z.font="12px sans-serif"
 who.forEach((g,y)=>cols.forEach((w,x)=>{const t=tiles.find(t=>t.where===w&&t.name===g.name);if(t)z.drawImage(t.cv,x*150,y*134+14);z.fillStyle="#b02334";z.fillText((x?w:g.name+" · "+w),x*150+3,y*134+11)}))
 return {bad,seen,url:sheet.toDataURL()}
},!!process.env.BREAK).catch(e=>({bad:["검사 중단: "+e.message],seen:{}}))
if(run.url)writeFileSync(out,Buffer.from(run.url.split(",")[1],"base64"));await b.close()
const bad=[...new Set([...run.bad,...errors])];console.log(run.seen);if(bad.length){console.error("화면 대조 실패 "+bad.length+"건\n"+bad.slice(0,40).join("\n"));process.exit(1)}
console.log("screens-test ok",out)
