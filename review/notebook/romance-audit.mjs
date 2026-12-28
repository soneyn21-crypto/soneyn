import {turningPoints} from "./src/turningPoints.ts"
// Cross-check all source cues against the public-domain text, and placement against the actual game export.
import {readFileSync,writeFileSync,existsSync} from "node:fs"
import assert from "node:assert/strict"
import {romance} from "./src/romance.ts"
const read=f=>readFileSync(f,"utf8")
const game=JSON.parse(read(process.argv[2]||"campaign-run.json"))
const captions=read("sayings-audit.csv").trim().split(/\r?\n/).slice(1)
assert.equal(turningPoints.length,120);assert.equal(game.length,650);assert.equal(captions.length,650);assert.equal(romance.length,120)
const csv=[["원작 회","원작 대조어","원문","게임 쪽","전투","진입 대본","승리 후 소제목","화자","한국어 각색","기록 대조어","그날의 기록"]]
for(const [ch,part,speaker,title,line,cue] of romance){
 assert.equal(ch,csv.length)
 const stage=game.filter(v=>v.ch===ch)[part-1]
 const url="https://zh.wikisource.org/wiki/三國演義/第"+String(ch).padStart(3,"0")+"回"
 const path="test-rote-"+ch+".txt"
 let body
 if(existsSync(path))body=read(path)
 else{
  const res=await fetch(encodeURI(url));assert.ok(res.ok)
  body=(await res.text()).replace(/<[^>]+>/g,"")
  await new Promise(r=>setTimeout(r,600))
 }
 assert.ok(body.includes(cue),"source "+ch+" "+cue)
 assert.ok(captions[stage.n-1].includes('"'+speaker+'","'+line+'"'),"game "+stage.n)
 const [key,note]=turningPoints[ch-1]
 assert.ok(key&&note&&body.includes(key),"journal "+ch+" "+key)
 csv.push([ch,cue,url,stage.n,stage.title,stage.story,title,speaker,line,key,note])
}
writeFileSync("romance-audit.csv","\ufeff"+csv.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n")+"\n")
console.log("120 chapters, source cues and victory placements verified")
