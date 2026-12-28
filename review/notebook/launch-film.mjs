import {chromium} from "playwright-core"
import fs from "node:fs"
import {pathToFileURL} from "node:url"
import {execFileSync} from "node:child_process"
import sharp from "sharp"
const out="./codex_out/gongchaek_launch/",dir=out+"trailer/",frames=process.env.TEMP+"/gong-film-1221/"
for(const f of [dir,frames,out+"store"])fs.mkdirSync(f,{recursive:true})
const url=pathToFileURL("notebook_game.html").href+"?trailer=1"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:432,height:768},deviceScaleFactor:2.5})
p.on('pageerror',e=>console.log('ERR',e.message))
await p.clock.install({time:new Date("2026-12-20T05:00:00Z")})
await p.clock.pauseAt(new Date("2026-12-20T05:00:01Z"))
await p.goto(url)
await p.evaluate(()=>document.fonts.ready)
await p.waitForSelector('body[data-reel=on]',{timeout:10000})
await p.waitForTimeout(1200)
const quick=process.argv.includes('--quick')
const fps=quick?2:25,N=fps*6.4
let prev=0
for(let i=0;i<(quick?51:640);i++){
 const ms=Math.round((i+.5)*1000/fps)
 await p.clock.runFor(ms-prev);prev=ms
 if(quick&&![1,5,10,14,20,26,32,37,41,47].includes(i))continue
 if(!quick&&[70,210,351,500].includes(i)){
 const png=await p.evaluate(i=>document.getElementById(i===500?'coverHero':'hero').toDataURL().split(',')[1],i)
 fs.writeFileSync(frames+'art'+Math.floor(i/160)+'.png',Buffer.from(png,'base64'))
 }
 const buf=await p.screenshot({type:'jpeg',quality:95,timeout:8000})
 if(quick)await sharp(buf).resize(225).png().toFile(dir+'check'+i+'.png')
 else fs.writeFileSync(frames+String(i).padStart(4,'0')+'.jpg',buf)
}
}finally{await browser.close()}
