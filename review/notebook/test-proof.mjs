import {chromium} from 'playwright-core'
import fs from 'fs'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
let p=await b.newPage({viewport:{width:1350,height:1340}})
let a=fs.readFileSync('story-review.html','utf8')
let rows=JSON.parse(a.split('const pages=')[1].split(',images=')[0]),images=JSON.parse(a.split(',images=')[1].split(';let start=')[0])
let battle=JSON.parse(fs.readFileSync('campaign-run.json'))
for(let i=0;i<650;i+=50){
await p.setContent('<style>body{margin:0;display:grid;grid-template-columns:repeat(5,270px);font:12px/14px Malgun Gothic}div{height:132px;overflow:hidden;border:1px solid #aaa}img{max-width:100%;height:73px;min-width:0;flex:1}section{display:flex;height:73px}b{color:#a11}</style>'+rows.slice(i,i+50).map(x=>'<div><section>'+x.seq.map(y=>'<img src="'+images[y[1]]+'">').join('')+'</section><b>'+x.n+' '+battle[x.n-1].leader+' '+x.seq.map(y=>y[1]).join('/')+'</b> '+x.mission+'</div>').join(''))
await p.screenshot({path:'test-strip'+i+'.png'})
}
await b.close()
