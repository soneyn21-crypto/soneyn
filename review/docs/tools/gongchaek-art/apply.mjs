// node apply.mjs <목록.txt> <영어.txt> <lang/en 파일명> : 번호가 같은 줄끼리 "한국어 | English" 로 붙여 lang/en 에 더한다(이미 있는 한국어는 건너뜀).
import fs from "node:fs"
const [list,en,name]=process.argv.slice(2),G="/home/claude/work/game/lang/en/"
const ko=new Map(fs.readFileSync(list,"utf8").split("\n").filter(Boolean).map(r=>{const i=r.indexOf("\t");return [r.slice(0,i),r.slice(i+1)]}))
const have=new Set();for(const f of fs.readdirSync(G))for(const r of fs.readFileSync(G+f,"utf8").split("\n")){const at=r.indexOf(" | ");if(at>0)have.add(r.slice(0,at))}
let out="",n=0,bad=0
for(const r of fs.readFileSync(en,"utf8").split("\n")){if(!r.trim())continue;const i=r.indexOf("\t"),k=ko.get(r.slice(0,i)),v=r.slice(i+1).trim()
 if(i<0||k===undefined||!v||/[가-힣]/.test(v)||v.includes(" | ")){console.log("틀린 줄:",r.slice(0,60));bad++;continue}
 if(have.has(k))continue;have.add(k);out+=k.replaceAll("\n","⏎")+" | "+v+"\n";n++}
if(bad)process.exit(1);fs.appendFileSync(G+name,out);console.log("더함",n)
