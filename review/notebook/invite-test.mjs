// node invite-test.mjs : 친구 초대를 처음부터 끝까지. 초대한 사람과 초대받은 사람은 서로 다른 브라우저 저장을 쓴다. 그림: /tmp/invite-*.png
import {createServer} from "node:http"
import {readFileSync,existsSync} from "node:fs"
import {chromium} from "playwright-core"
const html=readFileSync("dist/index.html","utf8"),type={webp:"image/webp",png:"image/png",js:"text/javascript"}
const srv=createServer((q,r)=>{const f=q.url.split("?")[0];if(f==="/"){r.setHeader("content-type","text/html");return r.end(html)}const p="dist"+f;if(!existsSync(p)){r.statusCode=404;return r.end()}r.setHeader("content-type",type[p.split(".").pop()]??"application/octet-stream");r.end(readFileSync(p))}).listen(9063)
const b=await chromium.launch({executablePath:process.env.CHROME}),bad=[],ok=(t,v,more="")=>{console.log(v?"ok":"틀림",t,more);if(!v)bad.push(t)}
async function person(hash="",size=[390,800]){
 const ctx=await b.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:"block",permissions:["clipboard-read","clipboard-write"]}),p=await ctx.newPage();p.on("pageerror",e=>bad.push(e.message))
 p.wake=async(h="")=>{await p.goto("about:blank");await p.goto("http://127.0.0.1:9063/"+h);await p.waitForTimeout(1800)}
 p.saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")||localStorage.getItem("notebook.owner.v1")||"{}"))
 p.open=async()=>{await p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());document.querySelector("#inviteOpen").click()});await p.waitForTimeout(300)}
 p.fits=()=>p.evaluate(()=>{const d=document.querySelector("#invite"),q=d.getBoundingClientRect();return q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight&&[...d.querySelectorAll("p,button,h3,input")].every(e=>e.scrollWidth<=e.clientWidth+1)&&[...d.querySelectorAll("b,span,button,input,output")].every(e=>{const r=e.getBoundingClientRect();return r.right<=q.right-8&&r.left>=q.left+8})})
 await p.wake(hash);return p}
const A=await person()
const me=await A.evaluate(()=>{document.querySelector("#postOpen").click();const v=document.querySelector("#postbox small b").textContent;document.querySelector("#postbox").close();return v})
await A.open();ok("설정에 친구 초대, 창이 열림",await A.evaluate(()=>document.querySelector("#invite")?.open));ok("창이 화면 안, 글이 넘치지 않음",await A.fits());await A.screenshot({path:"/tmp/invite-1.png"})
await A.evaluate(()=>[...document.querySelectorAll("#invite button")].find(b=>b.textContent==="초대 링크 보내기").click());await A.waitForTimeout(300)
const sent=await A.evaluate(()=>navigator.clipboard.readText());ok("초대 글에 내 링크",sent.includes("#invite="+me),sent.split("\n").pop())
// 초대받은 새 사람
const B=await person("#invite="+me);await B.waitForTimeout(1500)
const sb=await B.saved();ok("친구: 환영 선물이 들어옴 "+sb.coins+"/"+sb.tickets,sb.coins===3000&&sb.tickets===3);await B.screenshot({path:"/tmp/invite-2.png"})
ok("친구: 선물 알림이 뜸",await B.evaluate(()=>document.querySelector("#invite h3")?.textContent.includes("선물")));ok("친구: 주소에서 번호가 지워짐",!(await B.evaluate(()=>location.hash)))
await B.wake("#invite="+me);const sb2=await B.saved();ok("친구: 같은 링크를 또 열어도 한 번만",sb2.coins===3000)
await B.open();ok("친구: 아직 고마워 코드 없음",await B.evaluate(()=>!/[A-Z2-9]{6}-[A-Z2-9]{6}-[A-Z2-9]{5}/.test(document.querySelector("#invite").textContent)&&/다섯 판/.test(document.querySelector("#invite").textContent)))
// 다섯 판을 이긴 것으로: 저장을 고쳐 다시 연다
await B.evaluate(()=>{for(const k of ["notebook.duel.v1","notebook.owner.v1"]){const v=JSON.parse(localStorage.getItem(k)||"null");if(v){v.unlocked=6;if(Array.isArray(v.routes))v.routes=v.routes.map((n,i)=>i?n:6);localStorage.setItem(k,JSON.stringify(v))}}});await B.wake();await B.open()
await B.evaluate(()=>[...document.querySelectorAll("#invite button")].find(b=>b.textContent==="고마워 코드 보내기")?.click());await B.waitForTimeout(300)
const note=await B.evaluate(()=>navigator.clipboard.readText()),thanks=/[A-Z2-9]{6}-[A-Z2-9]{6}-[A-Z2-9]{5}/.exec(note)?.[0]??""
ok("친구: 다섯 판 뒤 고마워 코드가 나옴",thanks.startsWith(me+"-"),thanks);await B.screenshot({path:"/tmp/invite-3.png"})
const tryB=await B.evaluate(t=>{const d=document.querySelector("#invite");d.querySelector("input").value=t;[...d.querySelectorAll("button")].find(b=>b.textContent==="받기").click();return d.querySelector("output").textContent},thanks);ok("친구: 제 코드를 제가 쓰지 못함",/내가 받은 코드/.test(tryB),tryB)
// 초대한 사람이 코드를 넣는다
const before=await A.saved();await A.open()
const put=t=>A.evaluate(t=>{const d=document.querySelector("#invite");d.querySelector("input").value=t;[...d.querySelectorAll("button")].find(b=>b.textContent==="받기").click();return d.querySelector("output").textContent},t)
ok("틀린 코드 거절",/맞지 않/.test(await put(thanks.slice(0,-1)+(thanks.endsWith("A")?"B":"A"))))
const said=await put("무명전 고마워 코드: "+thanks.toLowerCase()+"\n친구 초대 창에");await A.waitForTimeout(300);const after=await A.saved()
ok("코드를 넣으면 보석 30, 강화권 2",after.diamonds-(before.diamonds??0)===30&&after.tickets-(before.tickets??0)===2,said);await A.screenshot({path:"/tmp/invite-4.png"})
ok("친구 수가 1로",await A.evaluate(()=>document.querySelector("#invite .count b").textContent==="1"))
ok("같은 친구 두 번 거절",/이미 받은/.test(await put(thanks)))
await A.wake();const kept=await A.saved();ok("다시 열어도 그대로",kept.diamonds===after.diamonds&&kept.tickets===after.tickets)
ok("하던 사람은 초대받지 못함",await (async()=>{const d0=(await A.saved()).coins;await A.evaluate(()=>{const k=localStorage.getItem("notebook.duel.v1")?"notebook.duel.v1":"notebook.owner.v1",v=JSON.parse(localStorage.getItem(k));v.unlocked=4;localStorage.setItem(k,JSON.stringify(v))});await A.wake("#invite=ABCDEF");return (await A.saved()).coins===d0})())
// 영어, 좁은 화면
const E=await person("",[360,640]);await E.evaluate(()=>{localStorage.setItem("notebook.lang","en")});await E.wake();await E.open();await E.screenshot({path:"/tmp/invite-en.png"});ok("좁은 화면에서도 넘치지 않음",await E.fits())
await b.close();srv.close();if(bad.length){console.log("실패",bad);process.exit(1)}console.log("친구 초대 통과")
