import fs from "node:fs"
import assert from "node:assert/strict"
const dir="./codex_out/gongchaek_launch/illustrations/"
const [a,b]=["before","after"].map(k=>JSON.parse(fs.readFileSync(dir+k+"/pages.json")))
assert.equal(b.length,650)
let rows=['P,장,전투,전,후,변경,본문,목표'],seen=[],repeat=[],count=0
const quote=v=>'"'+String(v).replaceAll('"','""').replace(/\s+/g,' ')+'"'
for(const [i,p] of b.entries()){
 assert.equal(p.n,i+1)
 const changed=JSON.stringify(a[i].seq)!==JSON.stringify(p.seq)
 if(changed)count++
 for(const [,id] of p.seq){
 if(seen.slice(-5).includes(id))repeat.push(p.n)
 seen.push(id)
 }
 rows.push([p.n,p.ch,p.step,...[a[i],p].map(x=>x.seq.map(v=>v[1]).join(' → ')),changed?'수정':'유지',p.seq.map(v=>v[2]).join(' / '),p.mission].map(quote).join(','))
}
console.log({count,cuts:seen.length,art:new Set(seen).size,repeat})
fs.writeFileSync(dir+"review.csv","\uFEFF"+rows.join("\r\n"))
assert.deepEqual(repeat,[])
