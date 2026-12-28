// node film2-shot.mjs [name] : frames of the last film of volume two, for the eye. Pictures go to /tmp/film2-*.jpg
import {chromium} from "playwright-core"
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:360,height:640}})).newPage();p.on("pageerror",e=>console.log("오류",e.message.slice(0,200)))
await p.goto("http://127.0.0.1:9047/index.html");await p.waitForTimeout(2500)
const ok=await p.evaluate(async n=>{if(typeof drawHomecoming!=="function")return "없음";(typeof owner2!=="undefined"?owner2:owner).name=n;await document.fonts.load("700 90px Gaegu");window.kit2=await homecomingKit();return Object.values(kit2).every(Boolean)},process.argv[2]??"***");console.log("그림",ok)
let i=0;for(const t of (process.argv[3]??"1.8,4.8,7.4,8.8,9.8,12.2,14,16,18.5,21.5,23.6,24.9,27.5,31,33,40.5,43,53,58.8,61.5,65.8,69.5").split(",")){
 const url=await p.evaluate(t=>{const v=document.createElement("canvas");v.width=540;v.height=960;const c=v.getContext("2d");c.scale(.5,.5);drawHomecoming(c,t,kit2);return v.toDataURL("image/jpeg",.9)},+t)
 ;(await import("node:fs")).writeFileSync("/tmp/film2-"+String(i++).padStart(2,"0")+".jpg",Buffer.from(url.split(",")[1],"base64"))}
await b.close()
