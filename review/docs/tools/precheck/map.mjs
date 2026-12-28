// 냠냠디펜스 관계도:  node map.mjs [changed|log <부분·파일>|record "이유"]   (환경변수 GAME = nyamnyam 저장소, 기본은 옆 폴더)
// 파일마다 만드는 전역 이름과 가져다 쓰는 이름을 코드에서 읽어 잇는다. 손으로 고칠 것은 map.json 의 자리뿐이다.
import {readFileSync,writeFileSync,readdirSync,existsSync} from "node:fs"
import {execFileSync} from "node:child_process"
import {fileURLToPath} from "node:url"
const here=fileURLToPath(new URL(".",import.meta.url)),game=process.env.GAME||here+"../../../nyamnyam",root=game+"/play/"
const {parts}=JSON.parse(readFileSync(here+"map.json","utf8")),names=Object.keys(parts),[cmd="",...rest]=process.argv.slice(2)
const files=readdirSync(root).filter(f=>/\.(js|css)$/.test(f)||f==="index.html"),stem=f=>f.replace(/\.\w+$/,""),bad=[],partOf=new Map()
for(const n of names)for(const w of parts[n].files.split(" ")){const hit=files.filter(f=>f===w||stem(f)===w);for(const f of hit){if(partOf.has(f)&&partOf.get(f)!==n)bad.push(f+": 두 부분에 있음");partOf.set(f,n)}}
for(const f of files)if(!partOf.has(f))bad.push(f+": map.json 에 자리가 없음")
if(bad.length){console.error("관계도 오류\n"+bad.join("\n"));process.exit(1)}
const code=new Map(files.map(f=>[f,readFileSync(root+f,"utf8")])),makes=new Map(),uses=new Map()
for(const [f,t] of code){if(f.endsWith(".css"))continue
 for(const m of t.matchAll(/\b(?:window|globalThis|self)\.([A-Za-z_$][\w$]{3,})\s*=(?!=)/g)){if(/^on[a-z]+$/.test(m[1]))continue;if(!makes.has(m[1]))makes.set(m[1],new Set());makes.get(m[1]).add(f)}
 if(f==="index.html")for(const m of t.matchAll(/^(?:async )?(?:function|const|let|class)\s+([A-Za-z_$][\w$]{4,})/gm)){if(!makes.has(m[1]))makes.set(m[1],new Set());makes.get(m[1]).add(f)}}
// 흔한 낱말(start, season 따위)은 이어짐으로 치지 않는다
for(const n of [...makes.keys()])if(!/[A-Z0-9_]/.test(n))makes.delete(n)
for(const [f,t] of code){if(f.endsWith(".css"))continue;const words=new Set(t.match(/[A-Za-z_$][\w$]{3,}/g));for(const [n,by] of makes)if(words.has(n)&&!(by.size===1&&by.has(f))){if(!uses.has(n))uses.set(n,new Set());uses.get(n).add(f)}}
const git=(...a)=>execFileSync("git",["-C",game,...a],{encoding:"utf8",maxBuffer:1<<28}),uniq=a=>[...new Set(a)],tied=n=>names.filter(m=>m!==n&&parts[n].ties.split(" ").some(w=>w.length>1&&(m===w||m.replaceAll(" ","")===w||m.split(" ").includes(w))))
function changed(){
 // 갈라진 뒤 아직 공개되지 않은 것과 저장만 한 것까지 모두 본다
 const ref=process.env.SINCE||"origin/gh-pages",list=uniq([...git("diff","--name-only",ref,"--","play").split("\n"),...git("ls-files","-o","--exclude-standard","--","play").split("\n")]).filter(Boolean),direct=[],through=new Map()
 for(const p of list){const f=p.replace("play/","");let own=partOf.get(f);const by=own?[]:files.filter(x=>code.get(x).includes(f.split("/").pop()));if(own)direct.push(own);else direct.push(...by.map(x=>partOf.get(x)))
  if(!own||f.endsWith(".css"))continue;const diff=git("diff","-U0",ref,"--",p),lines=diff.split("\n").filter(l=>/^[-+](?![-+])/.test(l)).join("\n"),words=new Set(lines.match(/[A-Za-z_$][\w$]{3,}/g))
  for(const [n,by] of makes)if(by.has(f)&&words.has(n))for(const u of uses.get(n)??[])if(partOf.get(u)!==own){const q=partOf.get(u);if(!through.has(q))through.set(q,new Set());through.get(q).add(n+" → "+u)}}
 const d=uniq(direct);for(const n of d)for(const t of tied(n)){if(!through.has(t))through.set(t,new Set());through.get(t).add("함께 보기")}for(const n of d)through.delete(n);return {list,direct:d,through}
}
const book=here+"CHANGES.md",head="# 냠냠디펜스 변경 기록\n\n검사를 통과한 뒤 map.mjs record 가 맨 위에 적는다.\n",old=()=>existsSync(book)?readFileSync(book,"utf8").replace(head,""):""
if(cmd==="changed"){const c=changed();console.log("바뀐 파일 "+c.list.length+"개\n\n직접 바뀐 곳");for(const n of c.direct)console.log("- "+n+"  | 볼 곳: "+parts[n].look);console.log("\n따라 확인할 곳");for(const [n,w] of c.through)console.log("- "+n+"  ("+[...w].slice(0,4).join(", ")+")  | 볼 곳: "+parts[n].look);console.log("\n검사: node check.mjs")
}else if(cmd==="log"){const q=rest.join(" "),p=names.find(n=>n===q||n.includes(q))??partOf.get(q)??q;console.log(old().split("\n## ").slice(1).filter(e=>e.includes(p)||e.includes(q)).map(e=>"## "+e.trim()).join("\n\n")||"변경 기록 없음");const f=partOf.has(q)?[q]:files.filter(x=>partOf.get(x)===p);if(f.length)console.log("\n커밋\n"+git("log","--format=%h %ad %s","--date=short","-15","--",...f.map(x=>"play/"+x)))
}else if(cmd==="record"){const why=rest.join(" ").trim();if(!why){console.error("무엇을 왜 바꿨는지 적어야 한다");process.exit(1)}const c=changed(),day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"short"}).format(new Date());writeFileSync(book,head+`\n## ${day} · ${why}\n- 바뀐 곳: ${c.direct.join(", ")||"없음"}\n- 따라 확인: ${[...c.through.keys()].join(", ")||"없음"}\n- 파일: ${c.list.slice(0,24).join(", ")}\n- 커밋: ${git("rev-parse","--short","HEAD").trim()}\n`+old());console.log("기록함")
}else{
 const link=new Map(names.map(n=>[n,new Map()]));for(const [n,by] of makes)for(const a of by)for(const u of uses.get(n)??[]){const x=partOf.get(a),y=partOf.get(u);if(x!==y)link.get(x).set(y,(link.get(x).get(y)??0)+1)}
 writeFileSync(here+"MAP.md","# 냠냠디펜스 관계도\n\nnode map.mjs 가 코드에서 읽어 만든다. 손으로 고치지 않는다.\n\n바꾸기 전: node map.mjs log <부분이나 파일>\n바꾼 뒤: node map.mjs changed\n올리기 전: node check.mjs, 통과하면 node map.mjs record \"이유\"\n\n"+names.map(n=>`### ${n}\n- 파일: ${files.filter(f=>partOf.get(f)===n).join(", ")}\n- 이것을 쓰는 곳(이름 수): ${[...link.get(n)].sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]+" "+x[1]).join(", ")||"없음"}\n- 함께 볼 곳: ${tied(n).join(", ")||"없음"}\n- 볼 화면: ${parts[n].look}\n`).join("\n"))
 console.log("map ok",files.length,"files",names.length,"parts",makes.size,"shared names")
}
