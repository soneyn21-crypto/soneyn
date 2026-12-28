import {pictures} from "./src/pictures.mjs"
import sharp from 'sharp'
import {readdirSync} from 'node:fs'
import {writeFile,mkdir,readFile,readdir,copyFile,rm} from 'node:fs/promises'
import {createHash} from 'node:crypto'
await mkdir("dist",{recursive:true})
await import("./policy.mjs")
// Streamed only when a scene needs them, so the first load stays the same size.
for(const file of await readdir("audio/music"))if(file.endsWith(".mp3"))await copyFile("audio/music/"+file,"dist/music-"+file)
for(const n of ["flow","neat"])await copyFile("audio/pen/"+n+".mp3","dist/pen-"+n+"1.mp3")
const html=await readFile("notebook_game.html","utf8")
const art=await readFile("warrior-icon.png")
const revision=createHash('sha256').update(art).digest('hex').slice(0,10)
const icon=size=>'/icon-'+size+'.png?v='+revision
const sizes=[32,180,192,512]
for(const size of sizes){
  await sharp(art).resize(size,size).png().toFile('dist/icon-'+size+'.png')
}
const meta=`
  <link rel="manifest" href="/manifest.webmanifest">
  <meta name="theme-color" content="#faf7eb">
  <link rel="icon" type="image/png" sizes="32x32" href="${icon(32)}">
  <link rel="apple-touch-icon" sizes="180x180" href="${icon(180)}">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta property="og:title" content="공책게임: 무명전">
  <meta property="og:image" content="${icon(512)}">
  <meta property="og:image:alt" content="붉은 망토를 두른 이름 없는 무사">
  <meta name="twitter:card" content="summary">
`
// Preserve the portable single-file build. Separate large assets on the PWA
// so updates reuse unchanged chunks without exceeding transport limits.
const packs=Array.from({length:15},()=>[]),sizesByPack=packs.map(()=>0)
// Story sheets and drawn parts become picture files. Story sheets wait until their page comes up.
const plates=[],arts=[]
const file=async(list,name,ext,body)=>{
 const data=Buffer.from(body,"base64"),path=name+"-"+createHash("sha256").update(data).digest("hex").slice(0,14)+"."+ext
 if(!list.includes(path)){list.push(path);await writeFile("dist/"+path,data)}
 return path
}
for(const old of await readdir("dist"))if(/^(plate|art|ink)-/.test(old))await rm("dist/"+old)
let thin=html
for(const name of ["CHAPTER","STORY","VOW"]){
 const found=new RegExp("var define_"+name+"_ART_default=(\\[[^\\]]*\\])").exec(thin)
 if(!found)throw Error("story sheets not found: "+name)
 const files=[]
 for(const body of JSON.parse(found[1]))files.push(await file(plates,"plate","avif",body))
 thin=thin.replace(found[1],()=>JSON.stringify(files))
}
// The big sheets every fight draws from: files of their own, so the page opens before they arrive. They are kept for offline play.
const needed=[];let cover=""
for(const [name,ext] of [["MASTER","avif"],["CAST","avif"],["FIELD","webp"],["FRONT","avif"],["STEEL","avif"],["PARTS","avif"],["CROWNS","avif"]]){
 const found=new RegExp("var define_"+name+"_ART_default=(\\[[^\\]]*\\])").exec(thin)
 if(found){
  const files=[];for(const body of JSON.parse(found[1])){const f=await file(arts,"art",ext,body);files.push(f);needed.push(f)}
  if(name==="FRONT")cover=files[0]
  thin=thin.replace(found[1],()=>JSON.stringify(files))
 }else needed.push("?"+name)
}
const kit=/kitImages=(\[[^\]]*\])/.exec(thin)
if(kit){const files=[];for(const body of JSON.parse(kit[1])){const f=await file(arts,"art","avif",body);files.push(f);needed.push(f)}thin=thin.replace(kit[1],()=>JSON.stringify(files))}
const lost=needed.filter(f=>f[0]==="?"&&!["?PARTS","?CROWNS"].includes(f));if(lost.length||!kit)throw Error("sheets not found: "+lost+(kit?"":" kit"))
for(let i=needed.length;i--;)if(needed[i][0]==="?")needed.splice(i,1)
const parts=new Map()
for(const [,,ext,body] of thin.matchAll(/(["'`])data:image\/(webp|avif|png);base64,([a-zA-Z0-9+/]{2000,}={0,2})\1/g))if(!parts.has(body))parts.set(body,await file(arts,"art",ext,body))
thin=thin.replace(/(["'`])data:image\/(?:webp|avif|png);base64,([a-zA-Z0-9+/]{2000,}={0,2})\1/g,(_,q,body)=>q+parts.get(body)+q)
const shell=thin.replace(/"([a-zA-Z0-9+/]{90000,}={0,2})"/g,(_,body)=>{
 const slot=sizesByPack.indexOf(Math.min(...sizesByPack))
 sizesByPack[slot]+=body.length
 return "window.inkPack"+slot+"["+(packs[slot].push(body)-1)+"]"
})
const scripts=await Promise.all(packs.map(async(data,i)=>{
 const script="window.inkPack"+i+"="+JSON.stringify(data)+";"
 const path="ink-"+i+".js"
 await writeFile("dist/"+path,script)
 return "/"+path+"?v="+createHash("sha256").update(script).digest("hex").slice(0,12)
}))
const front=cover
const app=shell.replace("<script>",'<button hidden id="packFailure" style="position:fixed;inset:15% 5% auto;z-index:99999;background:#faf7eb;padding:16px;color:#a41e31" onclick="location.reload()">그림을 불러오지 못했습니다. 연결 후 눌러 다시 시도하세요.</button>'+scripts.map(src=>'<script src="'+src+'" onerror="document.getElementById(\'packFailure\').hidden=false"></script>').join("")+"<script>").replace('</title>','</title>'+meta+(front?'  <link rel="preload" as="image" href="'+front+'">\n':'')).replace("</body>",'<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").then(()=>{if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)navigator.serviceWorker.ready.then(r=>r.active&&r.active.postMessage("keep-all"))})</script></body>')
await writeFile("dist/index.html",app)
for(const f of readdirSync(".").filter(f=>/^lang-\w+\.json$/.test(f)))await copyFile(f,"dist/"+f)
for(const n of pictures)await copyFile(n+".webp","dist/"+n+".webp")
const manifest={id:'/',name:'공책게임: 무명전',short_name:'공책게임: 무명전',lang:'ko',scope:'/',start_url:'/',display:'standalone',orientation:'portrait',background_color:'#faf7eb',theme_color:'#faf7eb',icons:[192,512].map(s=>({src:icon(s),sizes:s+'x'+s,type:'image/png',purpose:'any'})).concat({src:icon(512),sizes:'512x512',type:'image/png',purpose:'maskable'})}
await writeFile('dist/manifest.webmanifest',JSON.stringify(manifest))
// Policy-only releases also need a new worker. Revalidate stable URLs when
// populating a release so a long-lived HTTP cache cannot seed it with old HTML.
const pages=["/privacy.html","/terms.html","/manifest.webmanifest"]
const digest=createHash("sha256").update(app)
for(const path of pages)digest.update(await readFile("dist"+path))
const version=digest.digest("hex").slice(0,12)
await writeFile("dist/sw.js",`const version="notebook-${version}"
const pages=${JSON.stringify(pages)}
const needed=${JSON.stringify(needed.map(f=>"/"+f))}
const drawings=${JSON.stringify(arts.map(f=>"/"+f))},sheets=${JSON.stringify(plates.map(f=>"/"+f))}
const stable=["/",...pages].map(path=>new Request(path,{cache:"reload"}))
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll([...stable,...${JSON.stringify([...sizes.map(icon),...scripts])}])).then(()=>self.skipWaiting()).then(()=>void draw(needed))))
// Everything at once only for who has put the game on the home screen; a visitor keeps what he has seen.
self.addEventListener("message",e=>{if(e.data==="keep-all")e.waitUntil(draw(drawings))})
// Picture names follow their contents, so they outlive a release and are only fetched once.
// Drawn parts are filled in behind the game; a story sheet is kept from the first time it is seen.
const draw=async list=>{const c=await caches.open("drawings");for(const path of list)if(!await c.match(path))await c.add(path).catch(()=>{})}
const prune=async()=>{const c=await caches.open("drawings"),live=new Set([...drawings,...sheets]);for(const k of await c.keys())if(!live.has(new URL(k.url).pathname))await c.delete(k)}
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("notebook-")&&k!==version).map(k=>caches.delete(k)))).then(prune).then(()=>self.clients.claim())))
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=="GET"||url.origin!==self.location.origin)return
 const match=key=>caches.match(key,{cacheName:version})
 if(e.request.mode==="navigate"&&(url.pathname==="/"||url.pathname==="/index.html")){
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(async r=>r.ok?r:(await match("/"))||r).catch(()=>match("/")))
 }else{
  const key=pages.includes(url.pathname)?url.pathname:e.request
  // Music outlives a release: its address changes whenever the recording does.
  if(/^\\/(plate|art)-/.test(url.pathname))e.respondWith(caches.open("drawings").then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{if(r.status===200)void c.put(e.request,r.clone());return r})))
  else if(/^\\/(music|pen)-/.test(url.pathname))e.respondWith(caches.open("score").then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{if(r.status===200)void c.put(e.request,r.clone());return r})))
  else e.respondWith(match(key).then(r=>r||fetch(e.request)))
 }
})`)

// What the browser is told about every answer. ONE store shows the game inside its own page, so only that build lets it in.
const home=process.env.ONESTORE_SDK?" https://*.onestore.co.kr https://*.onestore.net":""
await writeFile("dist/vercel.json",JSON.stringify({headers:[{source:"/(.*)",headers:[
 {key:"Content-Security-Policy",value:"frame-ancestors 'self'"+home+"; object-src 'none'; base-uri 'self'"},
 {key:"X-Content-Type-Options",value:"nosniff"},
 {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
 {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
]}]}))
