// node perf-test.mjs [url] [set] : how long one moment of the thickest fight takes, and how heavy the build is.
// Compared with perf.json. More than two and a half times slower (after dividing by a fixed piece of work, best of three; the same build swings by half on a busy machine, so less than that is only noted) or 8% heavier stops ship.sh. "set" as last word writes a new baseline (say why in CHANGES.md).
// The figure is this machine's, not a phone's: it only tells better from worse.
import {readFileSync,writeFileSync,existsSync,readdirSync,statSync} from "node:fs"
import os from "node:os"
import {chromium} from "playwright-core"
const args=process.argv.slice(2),set=args.includes("set"),url=args.find(a=>a.startsWith("http"))||"http://127.0.0.1:9047/index.html"
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage()
await p.goto(url);await p.waitForTimeout(1500);await p.evaluate(()=>{if(typeof owner!=="undefined")owner.asked=true;document.querySelector("#enter")?.click()});await p.waitForTimeout(600)
const one=cut=>p.evaluate(async cut=>{
 document.querySelectorAll("dialog[open]").forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:"snowTiger",equippedWeapon:"moon",equippedSlash:cut,mount:false});await warmCoat("snowTiger");warmSlash(cut)
 choose2(groundOf("hulao"));state.mode="rush";menu("rush");await new Promise(r=>setTimeout(r,300));document.querySelector("#overlayBtn").click();await new Promise(r=>setTimeout(r,1500))
 state.paused=false;const P=state.player,step=()=>{P.hp=P.maxHp=1e6;state.time+=1/60;state.hitstop=0;update(1/120);update(1/120)}
 for(let k=0;k<240;k++)step()
 const times=[];let a=0
 for(let k=0;k<420;k++){if(k%32===0){P.x=190;P.y=300;P.dashTime=0;fireBlade(150*Math.cos(a),150*Math.sin(a),k%64?1:.2);a+=2.4}const t=performance.now();step();render();times.push(performance.now()-t)}
 times.sort((x,y)=>x-y);state.paused=true;return [times[Math.floor(times.length/2)],times[Math.floor(times.length*.95)],rush.foes.length]
},cut)
// The machine is busier some minutes than others, so every figure is divided by a fixed piece of work timed in the same breath,
// and the best of three tries is kept.
const yard=()=>p.evaluate(()=>{const c=document.createElement("canvas");c.width=c.height=400;const g=c.getContext("2d");let best=1e9;for(let n=0;n<5;n++){const t=performance.now();let s=0;for(let i=0;i<400000;i++)s+=Math.sin(i)*Math.sqrt(i);for(let i=0;i<1500;i++){g.save();g.translate(200,200);g.rotate(i);g.beginPath();g.ellipse(0,0,90,20,0,0,7);g.fill();g.restore()}best=Math.min(best,performance.now()-t)}return best})
const runs={};for(const cut of ["pen","snow"]){let best;for(let n=0;n<3;n++){const y=await yard(),[mid,slow,foes]=await one(cut),score=mid/y*100;if(!best||score<best.점수)best={점수:+score.toFixed(1),보통:+mid.toFixed(2),잣대:+y.toFixed(1),적:foes}}runs[cut]=best}
await b.close()
const files=readdirSync("dist"),bytes=files.reduce((n,f)=>n+statSync("dist/"+f).size,0),code=files.filter(f=>f.endsWith(".js")).reduce((n,f)=>n+statSync("dist/"+f).size,0)
const now={장면:runs,빌드MB:+(bytes/1048576).toFixed(1),코드MB:+(code/1048576).toFixed(1),파일:files.length}
console.log(JSON.stringify(now))
// The figure belongs to the machine that measured it, so each machine keeps its own baseline under its own name.
// A machine seen for the first time writes its baseline and passes; build weight is the same everywhere.
const who=(process.env.PERF_NAME||os.hostname()+" · "+(os.cpus()[0]?.model||"cpu")).slice(0,80),book=existsSync("perf.json")?JSON.parse(readFileSync("perf.json","utf8")):{about:"Baselines of perf-test.mjs, one per machine. 점수 = one moment of a war fight (two steps and one drawing) divided by a fixed piece of work, times 100. Lower is faster.",기계:{}}
book.기계??={};const save=()=>writeFileSync("perf.json",JSON.stringify(book,null,1))
if(set||!book.빌드MB){book.빌드MB=now.빌드MB;book.코드MB=now.코드MB;book.파일=now.파일}
if(set||!book.기계[who]){book.기계[who]=runs;save();console.log("이 기계("+who+")의 기준을 새로 적었다");process.exit(0)}
const was={장면:book.기계[who],빌드MB:book.빌드MB},bad=[]
for(const k of Object.keys(runs)){const a=runs[k].점수,z=was.장면[k]?.점수;if(z&&a>z*2.5)bad.push(k+" 베기 전쟁 장면: 점수 "+z+" → "+a+" (낮을수록 빠름)");else if(z&&a>z*1.5)console.log("참고: "+k+" 베기 장면 점수 "+z+" → "+a+". 기계가 바쁘면 이만큼은 흔들린다. 연달아 나오면 살펴본다.")}
if(now.빌드MB>was.빌드MB*1.08)bad.push("빌드 용량: "+was.빌드MB+"MB → "+now.빌드MB+"MB")
if(bad.length){console.log("느려지거나 무거워졌다\n"+bad.join("\n"));process.exit(1)}
console.log("속도와 용량 통과 (기준 "+JSON.stringify(was.장면)+", "+was.빌드MB+"MB)")
