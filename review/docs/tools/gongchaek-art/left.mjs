// node left.mjs : 소스의 한국어 글 가운데 영어 묶음(lang-en.json)으로 다 바뀌지 않는 것을 파일별로 센다. 결과: left.json
import fs from "node:fs"
const G="/home/claude/work/game/",pack=JSON.parse(fs.readFileSync(G+"lang-en.json","utf8"))
const words=new Map(Object.entries(pack.exact)),rules=pack.rules.map(([a,b])=>[new RegExp("^(?:"+a+")$"),b]),korean=/[가-힣]/
const known=new RegExp([...words.keys()].filter(k=>!k.includes("#")).sort((a,b)=>b.length-a.length).slice(0,9000).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g")
const figures=/\d[\d,]*(?:\.\d+)?/g,edge=/( ·　|\s+·\s+|\n|　+|\s+[|/]\s+|\s{2,}|\s*[〉▶◀‹›↓↑Ⅱ✓]\s*)/
function exact(t){const hit=words.get(t);if(hit!==undefined)return hit;const nums=t.match(figures);if(!nums)return;const form=words.get(t.replace(figures,"#"));if(form===undefined)return;let i=0;return form.replace(/#(\d?)/g,(_,n)=>nums[n?+n-1:i++]??"")}
function part(t){const core=t.trim();if(!korean.test(core))return t;const put=s=>t.replace(core,()=>s),hit=exact(core);if(hit!==undefined)return put(hit)
 for(const [r,to] of rules){const m=r.exec(core);if(m)return put(to.replace(/\$(\d)/g,(_,n)=>part(m[+n]??"")))}
 const bits=core.split(edge);if(bits.length>1)return put(bits.map((b,i)=>i%2?b:part(b)).join(""));return put(core.replace(known,w=>words.get(w)??w))}
const out={},files=[...fs.readdirSync(G+"src").filter(f=>/\.(ts|js|json)$/.test(f)).map(f=>"src/"+f),"template.html"]
let total=0
for(const f of files){
 const s=fs.readFileSync(G+f,"utf8").replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g,m=>korean.test(m)?"":m),lits=new Set()
 const re=f.endsWith(".html")?/>([^<>]*[가-힣][^<>]*)</g:/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g
 for(const m of s.matchAll(re)){const v=(m[1]??m[2]??m[3]??"");if(!korean.test(v))continue
  for(const piece of v.replace(/\\n/g,"\n").replace(/\$\{[^}]*\}/g,"#").split(/[|\n]/)){const p=piece.trim();if(p&&korean.test(p))lits.add(p)}}
 const left=[...lits].filter(p=>korean.test(part(p)));if(left.length){out[f]=left;total+=left.join("").length}
}
fs.writeFileSync("left.json",JSON.stringify(out,null,1))
for(const [f,l] of Object.entries(out).sort((a,b)=>b[1].join("").length-a[1].join("").length).slice(0,40))console.log(String(l.join("").length).padStart(7),String(l.length).padStart(5),f)
console.log("합",total,"자")
