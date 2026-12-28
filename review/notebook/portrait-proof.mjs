import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({reducedMotion:'reduce'})
await p.goto(pathToFileURL('notebook_game.html').href);await p.click('#enter')
const r=await p.evaluate(async()=>{
await Promise.all([...volumes,...vows,...vignettes.map(v=>quoteArt(v[2]))].map(i=>i.decode()))
let g=document.createElement('canvas');g.width=940;g.height=735
let c=g.getContext("2d");c.fillStyle="#fffbed";c.fillRect(0,0,940,735)
for(let [j,id] of [20,56,140,156,281,378,371,373,374,388,389,390,391,385,386].entries()){
 c.save();c.translate(j%3*313,Math.floor(j/3)*147);let a=document.createElement('canvas');a.width=900;a.height=460;frameArt(a.getContext("2d"),cell(id),900,460,id);c.drawImage(a,0,0,310,147);c.restore()
}
return [g.toDataURL(),[20,230,420,525,650].map(n=>sayings.get(n)?.line),battles.filter(b=>!b.title).length]
})
writeFileSync('test-proof.png',Buffer.from(r[0].split(',')[1],'base64'));console.log(r.slice(1))
}finally{await b.close()}
