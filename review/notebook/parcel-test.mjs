// node parcel-test.mjs : a present made with a throwaway seal, sent and opened on the public build. The real seal is never needed.
import {createServer} from "node:http"
import {readFileSync,existsSync} from "node:fs"
import {webcrypto as c} from "node:crypto"
import {chromium} from "playwright-core"
const k=await c.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]),j=await c.subtle.exportKey("jwk",k.privateKey)
const src=readFileSync("src/parcel.ts","utf8"),[,x,y]=/x:"([\w-]+)",y:"([\w-]+)"/.exec(src)
const page=readFileSync("dist/index.html","utf8"),n=page.split(x).length-1;if(n!==1)throw Error("공개 도장이 "+n+"번 나옴")
const html=page.replace(x,j.x).replace(y,j.y),type={webp:"image/webp",png:"image/png",js:"text/javascript"}
const srv=createServer((q,r)=>{const f=q.url.split("?")[0];if(f==="/"){r.setHeader("content-type","text/html");return r.end(html)}const p="dist"+f;if(!existsSync(p)){r.statusCode=404;return r.end()}r.setHeader("content-type",type[p.split(".").pop()]??"application/octet-stream");r.end(readFileSync(p))}).listen(9061)
const pack=b=>Buffer.from(b).toString("base64url"),today=Math.floor(Date.now()/864e5)
const make=async v=>{const b=new TextEncoder().encode(JSON.stringify({n:Math.random().toString(36).slice(2),x:today+3,...v}));return pack(b)+"."+pack(await c.subtle.sign({name:"ECDSA",hash:"SHA-256"},k.privateKey,b))}
const b=await chromium.launch({executablePath:process.env.CHROME}),bad=[],ok=(t,v)=>{console.log(v?"ok":"틀림",t);if(!v)bad.push(t)}
const ctx=await b.newContext({viewport:{width:390,height:800},hasTouch:true,serviceWorkers:"block"}),p=await ctx.newPage();p.on("pageerror",e=>bad.push(e.message))
const wake=async(hash="")=>{await p.goto("about:blank");await p.goto("http://127.0.0.1:9061/"+hash);await p.waitForTimeout(1800)}
const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")||"{}"))
const open=async code=>{await p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());document.querySelector("#postOpen").click()});await p.fill("#postbox textarea",code);await p.waitForTimeout(400);return p.evaluate(()=>({why:document.querySelector("#postbox output").textContent,things:[...document.querySelectorAll("#postbox .things p")].map(e=>e.textContent)}))}
const accept=async()=>{await p.click("#postbox button");await p.waitForTimeout(700)}
await wake()
const me=await p.evaluate(()=>{document.querySelector("#postOpen").click();return document.querySelector("#postbox small b").textContent});ok("내 번호 여섯 자리",/^[A-Z2-9]{6}$/.test(me));await p.screenshot({path:"/tmp/postbox-1.png"})
const gift=await make({l:["gumiho"],m:["20"],g:5000,t:3})
ok("망가진 코드 거절",/맞지 않|읽지 못/.test((await open(gift.slice(0,30)+(gift[30]==="A"?"B":"A")+gift.slice(31))).why))
ok("기한 지난 코드 거절",/날이 지났/.test((await open(await make({g:1,x:today-1}))).why))
ok("남의 선물 거절",/다른 사람/.test((await open(await make({g:1,to:me==="AAAAAA"?"BBBBBB":"AAAAAA"}))).why))
const seen=await open("선물이 도착했어요!\nhttps://x/#gift="+gift);ok("내용 보임 "+seen.things.join("/"),seen.things.length===4);await p.screenshot({path:"/tmp/postbox-2.png"})
const before=await saved();await accept();const after=await saved()
ok("물건과 재화 들어옴",after.ownedSkins.includes("gumiho")&&after.ownedHorses.includes("20")&&after.coins===(before.coins??0)+5000&&after.tickets===(before.tickets??0)+3)
ok("획득 연출",await p.evaluate(()=>!!document.querySelector("#unveil")));await p.evaluate(()=>document.querySelector("#unveil")?.remove())
ok("두 번은 안 됨",/이미 받은/.test((await open(gift)).why))
const all=await make({all:1,to:me});await wake("#gift="+all);for(let i=0;i<20&&!await p.evaluate(()=>!!document.querySelector("#postbox"));i++){await p.evaluate(()=>{const d=[...document.querySelectorAll("dialog[open]")].pop();d?.close()});await p.waitForTimeout(400)}
ok("링크로 열림",await p.evaluate(()=>/전부 해금/.test(document.querySelector("#postbox")?.textContent??"")));await p.screenshot({path:"/tmp/postbox-3.png"})
await accept();await p.waitForTimeout(2500);for(let i=0;i<16&&!await p.evaluate(()=>!!document.querySelector("#postbox"));i++){await p.evaluate(()=>[...document.querySelectorAll("dialog[open]")].pop()?.close());await p.waitForTimeout(400)}
const full=await saved()
{const t=await p.evaluate(()=>document.querySelector("#postbox")?.innerText??"");ok("받은 뒤 들어온 재화를 보여 줌",/모두 받았/.test(t)&&/금화\s?[\d,]{7,}/.test(t));await p.evaluate(()=>document.querySelector("#postbox")?.close())}
ok("전부 해금",full.routes.every(n=>n>650)&&full.ownedSkins.length>30&&full.ownedHorses.length>25&&full.coins>=999999&&full.diamonds>=99999)
ok("구매 내역은 그대로",(full.trialBook?.orders??[]).length===0)
ok("명화와 낙서 열림",await p.evaluate(()=>typeof adFree==="function"?adFree()&&hasDoodle():JSON.parse(localStorage.getItem("notebook.duel.v1.parcels")).own.length===2))
ok("2권 열림",await p.evaluate(()=>secondEarned()));await p.screenshot({path:"/tmp/postbox-4.png"})
// Closed without taking it: it waits and comes back. Inside KakaoTalk: never called received, with a way to copy it.
const shut=async q=>{for(let i=0;i<16&&!await q.evaluate(()=>!!document.querySelector("#postbox"));i++){await q.evaluate(()=>[...document.querySelectorAll("dialog[open]")].pop()?.close());await q.waitForTimeout(400)}}
{const c2=await b.newContext({viewport:{width:390,height:800},serviceWorkers:"block"}),q=await c2.newPage(),one=await make({g:700});await q.goto("http://127.0.0.1:9061/#gift="+one);await q.waitForTimeout(1500);await shut(q);await q.evaluate(()=>document.querySelector("#postbox").close());await q.goto("about:blank");await q.goto("http://127.0.0.1:9061/");await q.waitForTimeout(1500);await shut(q);ok("안 받고 닫으면 다음에 다시 뜸",await q.evaluate(()=>/선물이 왔/.test(document.querySelector("#postbox")?.textContent??"")));await q.screenshot({path:"/tmp/postbox-5.png"});await q.click("#postbox button");await q.waitForTimeout(700);await q.goto("about:blank");await q.goto("http://127.0.0.1:9061/");await q.waitForTimeout(3500);ok("받은 뒤에는 안 뜸",await q.evaluate(()=>!document.querySelector("#postbox")&&!localStorage.getItem("notebook.duel.v1.waiting")));await c2.close()}
for(const os of ["Linux; Android 15","iPhone; CPU iPhone OS 18_5 like Mac OS X"]){const c3=await b.newContext({viewport:{width:390,height:800},serviceWorkers:"block",userAgent:"Mozilla/5.0 ("+os+") KAKAOTALK/25.1"}),q=await c3.newPage();await q.goto("http://127.0.0.1:9061/#gift="+await make({all:1}));await q.waitForTimeout(1500);await shut(q);ok("카톡 안 안내 "+os.slice(0,6),await q.evaluate(()=>{const t=document.querySelector("#postbox")?.textContent??"";return /아직 받기 전/.test(t)&&/코드 복사/.test(t)&&!/선물이 왔/.test(t)}));await q.screenshot({path:"/tmp/postbox-6.png"});await q.click("#postbox .quiet");await q.waitForTimeout(500);await q.screenshot({path:"/tmp/postbox-7.png"});await q.click("#postbox button");await q.waitForTimeout(3500);ok("그래도 받을 수 있음 "+os.slice(0,6),await q.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")).coins>=999999));await q.screenshot({path:"/tmp/postbox-8.png"});await c3.close()}
await b.close();srv.close();if(bad.length){console.error("선물 코드 "+bad.join(" · "));process.exit(1)}console.log("선물 코드 통과")
