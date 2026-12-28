import {chromium} from 'playwright-core'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import sharp from 'sharp'
import {execFileSync} from 'node:child_process'
const out='./codex_out/gongchaek_launch/',folder=out+'store/',ff=process.env.FFMPEG||process.env.TEMP+'/gong-video/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
fs.copyFileSync("dist/icon-512.png",folder+'icon-512.png')
for(const [i,n,frame] of [[2,"sketch",50],[3,"changban",26],[4,"chibi",71],[7,"shop",40],[8,"shop",109]]){
 execFileSync(ff,['-loglevel','error','-y','-ss',String(frame/25),'-i',out+'trailer/'+n+'-wide.mp4','-frames:v','1',folder+'0'+i+'-'+n+'.png'])
}
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2,hasTouch:true})
await p.goto(pathToFileURL("notebook_game.html").href)
const shot=async key=>{await p.waitForTimeout(800);await p.screenshot({path:folder+key+'.png'})}
await shot('01-cover');await p.tap('#enter');await p.tap('[data-mode=master]');await p.tap('#store');await p.tap('[data-tab=weapons]');await p.evaluate(()=>{const panel=document.querySelector('.shop-panel'),item=[...document.querySelectorAll('.gradeHeading')].find(e=>parseInt(e.textContent.split('·').pop())>=3);if(item)panel.scrollTop+=item.getBoundingClientRect().top-panel.getBoundingClientRect().top-52});await shot('05-weapons')
await p.tap('[data-tab=skins]');await p.evaluate(()=>{const panel=document.querySelector('.shop-panel'),item=[...document.querySelectorAll('.gradeHeading')].find(e=>parseInt(e.textContent.split('·').pop())>=3);if(item)panel.scrollTop+=item.getBoundingClientRect().top-panel.getBoundingClientRect().top-52});await shot('06-skins')
await b.close()
const layers=await Promise.all(fs.readdirSync(folder).filter(x=>/^0\d.*png$/.test(x)).sort().map(async (x,i)=>({input:await sharp(folder+x).resize(368).png().toBuffer(),left:i%2*368,top:Math.floor(i/2)*207})))
await sharp({create:{width:736,height:828,channels:3,background:'#faf7eb'}}).composite(layers).png().toFile(out+'contact.png')

