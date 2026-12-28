import fs from "node:fs"
const root="./codex_out/gongchaek_launch/",files=fs.readdirSync(root).filter(f=>/^bot-\d+.json$/.test(f)),runs=files.map(f=>JSON.parse(fs.readFileSync(root+f)))
if(runs.length!==5||runs.some(r=>r.length!==650))throw Error('incomplete')
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length
const table=runs[0].map(({n,title,ch},i)=>{
 const samples=runs.map(a=>a[i]),wins=samples.filter(s=>s.result==='win').length
 return {n,ch,title,wins,seconds:+avg(samples.map(s=>s.seconds)).toFixed(2),status:wins===0?'0승':wins<=1?'병목':wins===5&&avg(samples.map(s=>s.seconds))<3?'단기 전승':''}
})
for(const r of table){
 const prev=table.slice(Math.max(0,r.n-6),r.n-1)
 if(prev.length>=3&&avg(prev.map(r=>r.wins))-r.wins>=2.5)r.status+=' 급락'
}
fs.writeFileSync(root+'stages.csv','\ufeff페이지,장,전투,5회중승,승률,평균초,표시,시드별결과 '+files.join(' ')+'\n'+table.map((r,i)=>[r.n,r.ch,'"'+r.title+'"',r.wins,r.wins*20+'%',r.seconds,r.status,runs.map(a=>a[i].result).join('/')].join(',')).join('\n'))
console.log('wins',avg(table.map(x=>x.wins))/5,'secs',avg(table.map(x=>x.seconds)),table.slice(0,10).map(x=>x.wins))
for(let key of ['0승','병목','급락','단기 전승']){let a=table.filter(x=>x.status.includes(key));console.log(key,a.length,a.slice(0,15).map(x=>x.n))}
for(let i=0;i<650;i+=100)console.log(i+1,avg(table.slice(i,i+100).map(x=>x.wins))*20)
console.log(table.filter(x=>!x.wins).slice(0,5))

