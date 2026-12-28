import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
const root='./codex_out/gongchaek_launch/illustrations/before/'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{let p=await b.newPage();await p.goto(pathToFileURL("notebook_game.html").href);await p.click('#enter')
const used=JSON.parse(fs.readFileSync(root+'pages.json')).flatMap(x=>x.seq.map(v=>v[1]))
const url=await p.evaluate(async used=>{await Promise.all([...volumes].map(x=>x.decode()));let c=document.createElement('canvas'),g=c.getContext('2d');c.width=1200;c.height=1600;g.fillStyle='white';g.fillRect(0,0,1200,1600);g.fillStyle='black';g.font='14px Arial'
let j=0;for(let i=0;i<392;i++){if(used.includes(i))continue;let {sheet,x,y,sw,sh}=cell(i),a=j%7*171,d=Math.floor(j/7)*90;g.drawImage(sheet,x,y,sw,sh,a,d,167,72);g.fillText(i,a,d+86);j++}return c.toDataURL('image/jpeg',.9).split(',')[1]},used);fs.writeFileSync(root+'17.jpg',Buffer.from(url,'base64'))}finally{await b.close()}
