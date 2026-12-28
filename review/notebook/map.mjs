// The relations of the game, read from the code itself so they cannot go stale.
//   node map.mjs                     check, and rewrite MAP.md
//   node map.mjs changed [commit]    what the present changes touch, what to look at, what to test
//   node map.mjs log <part or file>  what was done to it before, and why
//   node map.mjs record "why"        add the passed change to CHANGES.md (ship.sh does this)
import {readFileSync,writeFileSync,readdirSync,existsSync,appendFileSync} from "node:fs"
import {execFileSync} from "node:child_process"
const {parts}=JSON.parse(readFileSync("map.json","utf8")),names=Object.keys(parts),[cmd="",...rest]=process.argv.slice(2)
const sources=readdirSync("src").filter(f=>/\.(ts|js|json)$/.test(f)&&!f.endsWith(".d.ts")),stem=f=>f.replace(/\.\w+$/,"")
const partOf=new Map(),bad=[],norm=t=>names.find(n=>n===t)??names.find(n=>n.startsWith(t)||t&&n.includes(t))
for(const n of names)for(const f of parts[n].files.split(" ")){if(partOf.has(f))bad.push(f+": 두 부분에 들어 있음");partOf.set(f,n);if(!sources.some(s=>stem(s)===f))bad.push(f+": 지도에는 있으나 파일이 없음")}
for(const s of sources)if(!partOf.has(stem(s)))bad.push("src/"+s+": map.json 에 자리가 없음")
for(const n of names)for(const t of parts[n].ties.split(" ").filter(Boolean))if(!norm(t)&&!names.some(m=>m.split(" ").includes(t)))bad.push(n+": 없는 부분을 가리킴 "+t)
// who uses which name of whom
const text=new Map(sources.map(s=>[s,readFileSync("src/"+s,"utf8")])),users=new Map(),pictures=new Map()
const roots=["build.mjs","cached.local.mjs","pwa.mjs","android-pack.mjs"].filter(existsSync).map(f=>readFileSync(f,"utf8")).join("\n")
for(const [s,t] of text){
 if(s.endsWith(".json"))continue
 for(const m of t.matchAll(/import\s+(?:type\s+)?([^"';]*?)\s*from\s*["']\.\/([\w.]+)["']/g)){const to=stem(m[2]);if(!users.has(to))users.set(to,new Map());users.get(to).set(stem(s),(/\{([^}]*)\}/.exec(m[1])?.[1]??m[1]).split(",").map(x=>x.replace(/^\s*type\s+/,"").split(" as ")[0].trim()).filter(Boolean))}
 for(const m of t.replace(/data:[^"'`]*/g,"").matchAll(/["'`]([\w-]+\.(?:webp|png|avif|mp3|woff2))["'`]/g)){if(!pictures.has(m[1]))pictures.set(m[1],new Set());pictures.get(m[1]).add(stem(s))}
}
for(const [f,by] of pictures)if(!existsSync(f)&&!existsSync("src/"+f)&&!roots.includes(stem(f))&&!f.startsWith("lang"))bad.push(f+": "+[...by].join(", ")+" 가 쓰지만 파일도 포장도 없음")
const git=(...a)=>execFileSync("git",a,{encoding:"utf8",maxBuffer:1<<28}),uniq=a=>[...new Set(a)]
// A picture belongs to whoever draws it; families such as cut-*.webp are found by their beginning.
const ownersOf=f=>{const s=stem(f.split("/").pop());if(f.startsWith("src/"))return partOf.has(s)?[s]:[];const hit=pictures.get(f);if(hit)return [...hit];const head=s.replace(/[-\d].*$/,"")+"-";return [...text].filter(([n,t])=>s.includes("-")&&(t.includes('"'+head+'"')||t.includes("`"+head+"$")||t.includes('"'+head))&&!n.startsWith("arcSheets")).map(([n])=>stem(n)).slice(0,4)}
function changed(ref="HEAD"){
 const files=uniq([...git("diff","--name-only",ref).split("\n"),...git("ls-files","-o","--exclude-standard").split("\n")]).filter(Boolean).filter(f=>f!=="MAP.md"&&f!=="CHANGES.md"),out={files,direct:[],through:new Map(),names:new Map()}
 for(const f of files)for(const o of ownersOf(f)){
  out.direct.push(partOf.get(o))
  // Only names whose own lines changed travel on; a repair inside a function stays where it is.
  let diff="";try{diff=f.startsWith("src/")?git("diff","-U0",ref,"--",f):""}catch{}
  const moved=uniq([...diff.matchAll(/^[-+](?:export )(?:async )?(?:const|let|function|type|class)\s+(\w+)/gm)].map(m=>m[1]));if(moved.length)out.names.set(o,moved)
  for(const [u,use] of users.get(o)??[]){const via=moved.filter(n=>use.includes(n));if(via.length||f.endsWith(".json")){const p=partOf.get(u);if(p!==partOf.get(o)){if(!out.through.has(p))out.through.set(p,new Set());out.through.get(p).add((via[0]??stem(f))+" → "+u)}}}
 }
 out.direct=uniq(out.direct.filter(Boolean))
 for(const p of out.direct)for(const t of names.filter(n=>n!==p&&parts[p].ties.length&&(parts[p].ties.includes(n)||parts[p].ties.split(" ").some(w=>w.length>1&&n.split(" ").includes(w)))))if(!out.direct.includes(t)){if(!out.through.has(t))out.through.set(t,new Set());out.through.get(t).add("함께 보기")}
 for(const d of out.direct)out.through.delete(d)
 out.tests=uniq([...out.direct,...out.through.keys()].flatMap(p=>parts[p].test.split(" ")));return out
}
if(bad.length){console.error("관계도 오류\n"+bad.join("\n"));process.exit(1)}
if(cmd==="changed"){
 const c=changed(rest[0]);console.log("바뀐 파일 "+c.files.length+"개\n\n직접 바뀐 곳");for(const p of c.direct)console.log("- "+p+"  | 볼 곳: "+parts[p].look)
 console.log("\n따라 확인할 곳");for(const [p,why] of c.through)console.log("- "+p+"  ("+[...why].slice(0,4).join(", ")+")  | 볼 곳: "+parts[p].look)
 console.log("\n검사: "+c.tests.join(", "));for(const p of c.direct){const old=existsSync("CHANGES.md")?readFileSync("CHANGES.md","utf8").split("\n## ").slice(1).filter(e=>e.includes(p)).slice(0,2):[];if(old.length)console.log("\n지난 기록 · "+p+"\n"+old.map(e=>"  "+e.split("\n").slice(0,2).join("\n  ")).join("\n"))}
}else if(cmd==="log"){
 const q=rest.join(" "),p=norm(q)&&!partOf.has(q)?norm(q):partOf.get(q)??q;console.log((existsSync("CHANGES.md")?readFileSync("CHANGES.md","utf8"):"").split("\n## ").slice(1).filter(e=>e.includes(p)||e.includes(q)).map(e=>"## "+e.trim()).join("\n\n")||"변경 기록 없음")
 const files=partOf.has(q)?[q]:(parts[p]?.files.split(" ")??[]);if(files.length)console.log("\n커밋\n"+git("log","--format=%h %ad %s","--date=short","-15","--",...files.flatMap(f=>sources.filter(s=>stem(s)===f).map(s=>"src/"+s))))
}else if(cmd==="record"){
 const why=rest.join(" ").trim();if(!why){console.error("무엇을 왜 바꿨는지 적어야 한다");process.exit(1)}
 const c=changed();if(!c.files.length){console.log("바뀐 것 없음");process.exit(0)}
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"short"}).format(new Date()),head="# 변경 기록\n\n검사를 모두 통과할 때 ship.sh 가 맨 위에 적는다. 찾기: node map.mjs log <부분이나 파일>\n",old=existsSync("CHANGES.md")?readFileSync("CHANGES.md","utf8").replace(head,""):""
 const entry=`\n## ${day} · ${why}\n- 바뀐 곳: ${c.direct.join(", ")||"도구와 문서"}\n- 따라 확인: ${[...c.through.keys()].join(", ")||"없음"}\n- 파일: ${c.files.slice(0,24).join(", ")}${c.files.length>24?" 밖 "+(c.files.length-24)+"개":""}\n- 통과한 검사: ${process.env.PASSED||c.tests.join(", ")}\n`
 writeFileSync("CHANGES.md",head+entry+old);console.log("기록함: "+why)
}else{
 const link=(a,b)=>[...text.keys()].filter(s=>partOf.get(stem(s))===a).reduce((n,s)=>n+[...(users.get(stem(s))??new Map()).keys()].filter(u=>partOf.get(u)===b).length,0)
 const rows=names.map(n=>{const to=names.filter(m=>m!==n).map(m=>[m,link(n,m)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]+" "+x[1]);return `### ${n}\n- 파일: ${parts[n].files.split(" ").join(", ")}\n- 이것을 쓰는 곳(연결 수): ${to.join(", ")||"없음"}\n- 연결이 코드에 안 보여도 함께 볼 곳: ${names.filter(m=>m!==n&&(parts[n].ties.includes(m)||parts[n].ties.split(" ").some(w=>w.length>1&&m.split(" ").includes(w)))).join(", ")||"없음"}\n- 볼 화면: ${parts[n].look}\n- 검사: ${parts[n].test}\n`})
 writeFileSync("MAP.md",`# 관계도\n\nnode map.mjs 가 코드에서 읽어 만든다. 손으로 고치지 않는다. 새 파일의 자리는 map.json 에 적는다.\n\n바꾸기 전: node map.mjs log <부분>\n바꾼 뒤: node map.mjs changed\n검사와 기록: sh ship.sh "무엇을 왜 바꿨는지"\n\n${rows.join("\n")}`)
 console.log("map ok",sources.length,"files",names.length,"parts",pictures.size,"pictures")
}
