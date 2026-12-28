// node backup-test.mjs : 저장 옮기기와 오류 기록을 처음부터 끝까지. 두 기기는 서로 다른 브라우저 저장을 쓴다. 그림: /tmp/backup-*.png
import {createServer} from "node:http"
import {readFileSync,existsSync,writeFileSync} from "node:fs"
import {chromium} from "playwright-core"
const html=readFileSync("dist/index.html","utf8"),type={webp:"image/webp",png:"image/png",js:"text/javascript"}
const srv=createServer((q,r)=>{const f=q.url.split("?")[0];if(f==="/"){r.setHeader("content-type","text/html");return r.end(html)}const p="dist"+f;if(!existsSync(p)){r.statusCode=404;return r.end()}r.setHeader("content-type",type[p.split(".").pop()]??"application/octet-stream");r.end(readFileSync(p))}).listen(9064)
const b=await chromium.launch({executablePath:process.env.CHROME}),bad=[],ok=(t,v,more="")=>{console.log(v?"ok":"틀림",t,more);if(!v)bad.push(t)}
async function person(size=[390,800]){
 const ctx=await b.newContext({viewport:{width:size[0],height:size[1]},serviceWorkers:"block",acceptDownloads:true,permissions:["clipboard-read","clipboard-write"]}),p=await ctx.newPage();p.errs=[];p.on("pageerror",e=>p.errs.push(e.message))
 p.wake=async()=>{await p.goto("about:blank");await p.goto("http://127.0.0.1:9064/");await p.waitForTimeout(1800)}
 p.main=()=>p.evaluate(()=>localStorage.getItem("notebook.duel.v1")?"notebook.duel.v1":"notebook.owner.v1")
 p.saved=async()=>{const k=await p.main();return p.evaluate(k=>JSON.parse(localStorage.getItem(k)||"{}"),k)}
 p.open=async()=>{await p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());document.querySelector("#backupOpen").click()});await p.waitForTimeout(300)}
 p.btn=t=>p.evaluate(t=>[...document.querySelectorAll("#backup button")].find(b=>b.textContent===t&&!b.hidden)?.click(),t)
 p.fits=()=>p.evaluate(()=>{const d=document.querySelector("#backup"),q=d.getBoundingClientRect();return q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight&&[...d.querySelectorAll("p,button,h3,output")].every(e=>e.hidden||e.scrollWidth<=e.clientWidth+1)})
 await p.wake();return p}
const A=await person(),ka=await A.main()
// A 는 한참 한 사람
await A.evaluate(k=>{const v=JSON.parse(localStorage.getItem(k));v.unlocked=42;v.coins=77777;if(Array.isArray(v.routes))v.routes=v.routes.map((n,i)=>i?n:42);localStorage.setItem(k,JSON.stringify(v));localStorage.setItem("notebook.duel.v1.invite",JSON.stringify({by:"",friends:["ABCDEF"],bonus:[]}));localStorage.setItem("notebook.duel.v1.outbox","[1]")},ka);await A.wake()
await A.open();ok("설정에 저장 옮기기, 창이 열림",await A.evaluate(()=>document.querySelector("#backup")?.open));ok("창이 화면 안, 글이 넘치지 않음",await A.fits());await A.screenshot({path:"/tmp/backup-1.png"})
ok("오류가 없으면 오류 기록 단추 없음",await A.evaluate(()=>![...document.querySelectorAll("#backup button")].some(b=>b.textContent.includes("오류"))))
const [dl]=await Promise.all([A.waitForEvent("download"),A.btn("저장 파일 내보내기")]);const path=await dl.path(),text=readFileSync(path,"utf8"),pack=JSON.parse(text)
ok("파일 이름",/^mumyeong-save-\d{8}\.txt$/.test(dl.suggestedFilename()),dl.suggestedFilename())
ok("파일에 공책과 초대 기록, 결제 대기는 빠짐",!!pack.keys[ka]&&!!pack.keys["notebook.duel.v1.invite"]&&!("notebook.duel.v1.outbox" in pack.keys)&&JSON.parse(pack.keys[ka]).coins===77777)
// B 는 새 기기
const B=await person(),kb=await B.main();await B.evaluate(()=>localStorage.setItem("other.app","keep"))
const give=async(p,body,name="save.txt")=>{writeFileSync("/tmp/"+name,body);await p.open();await p.setInputFiles("#backup input[type=file]","/tmp/"+name);await p.waitForTimeout(400)}
await give(B,"hello");ok("엉뚱한 파일은 거절",/저장 파일이 아닙니다/.test(await B.evaluate(()=>document.querySelector("#backup output").textContent)))
await give(B,text.replace("77777","99999"));ok("고친 파일은 거절",/잘렸거나 바뀌었습니다/.test(await B.evaluate(()=>document.querySelector("#backup output").textContent)))
await give(B,JSON.stringify({...pack,keys:{...pack.keys,"other.app":"x"}}));ok("남의 키가 섞인 파일은 거절",/맞지 않습니다/.test(await B.evaluate(()=>document.querySelector("#backup output").textContent)))
ok("거절 뒤에도 공책은 그대로",(await B.saved()).coins!==77777)
await give(B,text);ok("맞는 파일은 한 번 더 묻는다(41승)",await B.evaluate(()=>/41승/.test(document.querySelector("#backup .sure").textContent)&&!document.querySelector("#backup .sure").hidden));ok("묻는 창이 화면 안",await B.fits());await B.screenshot({path:"/tmp/backup-2.png"})
await B.btn("그만두기");ok("그만두면 그대로",(await B.saved()).coins!==77777&&await B.evaluate(()=>document.querySelector("#backup .sure").hidden))
await give(B,text);await Promise.all([B.waitForNavigation(),B.btn("덮어쓰고 불러오기")]);await B.waitForTimeout(2000)
const sb=await B.evaluate(k=>({v:JSON.parse(localStorage.getItem(k)||"{}"),inv:localStorage.getItem("notebook.duel.v1.invite"),other:localStorage.getItem("other.app")}),ka)
ok("불러오면 공책이 옮겨짐",sb.v.coins===77777&&sb.v.unlocked===42);ok("초대 기록도 옮겨짐",/ABCDEF/.test(sb.inv||""));ok("남의 저장은 건드리지 않음",sb.other==="keep")
await B.wake();ok("다시 열어도 그대로",(await B.saved()).coins===77777);ok("불러온 뒤 오류 없음",!B.errs.length,B.errs.join(" / "))
// 오류 기록
await B.evaluate(()=>{setTimeout(()=>{throw new Error("시험 오류 하나")},0);setTimeout(()=>{throw new Error("시험 오류 하나")},10);Promise.reject(new Error("약속 오류"))});await B.waitForTimeout(400)
const log=await B.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1.trouble")||"[]"));ok("오류가 기기에 남음(같은 것은 한 번)",log.length===2&&log[0].m.includes("시험 오류")&&log[1].m.includes("약속 오류"),JSON.stringify(log).slice(0,160))
ok("기록에 주소·토큰 없음",!/https?:|\?/.test(JSON.stringify(log.map(e=>e.w))))
await B.open();await B.btn("오류 기록 복사");await B.waitForTimeout(300);const copied=await B.evaluate(()=>navigator.clipboard.readText());ok("오류 기록 복사",copied.startsWith("무명전 ")&&copied.includes("시험 오류 하나"));ok("오류 단추가 있어도 화면 안",await B.fits());await B.screenshot({path:"/tmp/backup-3.png"})
ok("오류 기록은 저장 파일에 안 들어감",await B.evaluate(async()=>{const k=[];for(let i=0;i<localStorage.length;i++)k.push(localStorage.key(i));return k.includes("notebook.duel.v1.trouble")})&&!("notebook.duel.v1.trouble" in pack.keys))
// 작은 화면
const C=await person([320,568]);await C.open();ok("작은 화면에서도 화면 안",await C.fits());ok("처음 사람 오류 없음",!A.errs.length&&!C.errs.length,[...A.errs,...C.errs].join(" / "))
console.log(bad.length?"틀림 "+bad.length+"건: "+bad.join(", "):"저장 옮기기 통과");await b.close();srv.close();process.exit(bad.length?1:0)
