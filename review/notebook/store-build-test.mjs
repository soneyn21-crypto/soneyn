// node store-build-test.mjs : the ONE store build in an iframe, with a pretend SDK and the real ledger rules behind /till.
// Build first: ONESTORE_SDK=/fake-sdk.js TILL_URL=/till REWARD_PLACE=place-1 npm run web
import http from "node:http"
import {readFileSync,existsSync} from "node:fs"
import {chromium} from "playwright-core"
import assert from "node:assert/strict"
import {skuOf} from "./src/tariff.js"
import {openTill} from "./server/till/till.mjs"
const kinds={html:"text/html;charset=utf-8",js:"text/javascript",webp:"image/webp",avif:"image/avif",png:"image/png",mp3:"audio/mpeg"}
const rows=new Map(),pay=new Map()
const till=openTill({store:{look:async(k,t)=>pay.get(t)??{missing:true},consume:async(k,t)=>{pay.get(t).consumptionState=1;return {}},acknowledge:async(k,t)=>{pay.get(t).acknowledgeState=1;return {}}},db:async(op,q)=>{if(op==="record"){if(!rows.has(q.purchase_id))rows.set(q.purchase_id,{...q,state:"held",delivered:null});return {...rows.get(q.purchase_id)}}if(op==="settled")rows.get(q.id).state="settled";if(op==="delivered")rows.get(q.id).delivered="x";if(op==="list")return [...rows.values()].filter(x=>x.player===q.player).map(x=>({...x}));return true}})
const sdk=`const steps=window.fakeSdkLog=[],on=window.fakeSdkOn={}
export const createSDK=()=>({on:(n,f)=>{on[n]=f},onBackPressed:f=>{on.back=f},quit(){},initializeAsync:async()=>{steps.push("init");return {playerId:"p-1"}},setLoadingProgress:n=>steps.push(n),startGameAsync:async()=>{steps.push("start")},
iap:{isSupported:()=>true,purchase:async q=>{on.pause?.();const r=await(await fetch("/pay",{method:"POST",body:JSON.stringify(q)})).json();on.resume?.();return r}},
ads:{isSupported:()=>true,loadRewarded(){},showRewardedAsync:async q=>{steps.push("ad "+q.placementId);return {status:"rewarded"}},getRewardStatusAsync:async()=>"received"}})`
const body=async q=>{let s="";for await(const c of q)s+=c;return JSON.parse(s)}
const server=http.createServer(async(q,r)=>{const p=new URL(q.url,"http://x").pathname,json=v=>r.writeHead(200,{"content-type":"application/json"}).end(JSON.stringify(v))
 if(p==="/frame")return r.writeHead(200,{"content-type":"text/html"}).end('<body style="margin:0"><iframe src="/" style="border:0;width:390px;height:844px"></iframe>')
 if(p==="/fake-sdk.js")return r.writeHead(200,{"content-type":"text/javascript"}).end(sdk)
 if(p==="/pay"){const d=await body(q),t="t"+(pay.size+1);pay.set(t,{purchaseId:"P"+t,purchaseState:0,consumptionState:0,acknowledgeState:0,developerPayload:d.developerPayload});return json({purchaseToken:t,productId:d.productId})}
 if(p==="/till")return json(await till.game(await body(q)))
 const f="dist"+(p==="/"?"/index.html":p);if(!existsSync(f))return r.writeHead(404).end();r.writeHead(200,{"content-type":kinds[f.split(".").pop()]??"application/octet-stream"}).end(readFileSync(f))}).listen(0,"127.0.0.1");await new Promise(r=>server.on("listening",r))
const b=await chromium.launch({executablePath:process.env.CHROME}),url="http://127.0.0.1:"+server.address().port+"/frame",errors=[]
const open=async()=>{const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:"block"}),p=await c.newPage();p.on("pageerror",e=>errors.push(e.message));await p.goto(url);await p.waitForTimeout(2500);const g=p.frames().find(f=>!f.url().endsWith("/frame"));return {c,g,click:s=>g.evaluate(s=>{const x=[...document.querySelectorAll(s)].pop();if(!x)throw Error("missing "+s);x.click()},s)}}
{const {c,g,click}=await open();assert.deepEqual((await g.evaluate(()=>window.fakeSdkLog)).slice(0,3),["init",100,"start"])
 assert.equal(await g.evaluate(()=>[...document.querySelectorAll("[data-install]")].every(x=>getComputedStyle(x).display==="none")),true)
 await click("#store");await g.waitForTimeout(200);await click("[data-tab=skins]");await g.waitForTimeout(300);await click("#openBundle");await g.waitForTimeout(300);await click("#bundle .buy");for(let n=0;n<16&&!await g.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")??"{}").ownedSkins?.includes("axis"));n++)await g.waitForTimeout(250)   /* the purchase is waited for, not timed: a busy machine took longer than 0.7 s */
 const save=()=>g.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")));let v=await save();assert(v.ownedSkins.includes("axis"));assert.equal([...rows.values()][0].delivered,"x");assert.equal(pay.get("t1").consumptionState,1)
 const before=v.tickets;await click("[data-tab=special]");await g.waitForTimeout(400);await click("[data-pay=ticketGift]");await g.waitForTimeout(500);v=await save();assert.equal(v.tickets,before+1);assert((await g.evaluate(()=>window.fakeSdkLog)).includes("ad place-1"))
 assert.equal(await g.evaluate(()=>window.fakeSdkOn.back()),true);await g.evaluate(()=>window.fakeSdkOn.exit());await c.close()}
{const {c,g,click}=await open();await click("[data-pay=restore]");await g.waitForTimeout(700);const v=await g.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")));assert(v.ownedSkins.includes("axis"));assert.equal(v.trialBook.paid,+skuOf(pay.get("t1").developerPayload.split("|").slice(1).join("|")).slice(4));await c.close()}
assert.deepEqual(errors,[]);console.log("ok store build in an iframe: start order, purchase through the ledger, reward ad, back key, new phone restore");await b.close();server.close()
