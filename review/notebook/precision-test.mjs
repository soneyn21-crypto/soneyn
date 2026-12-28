import assert from "node:assert/strict"
import {createFighter,resolveContact,launch} from "./src/engine.ts"
import {WEAPONS} from "./src/registry.ts"
import {chromium} from "playwright-core"
import {readFile} from "node:fs/promises"
import {createServer} from "node:http"
const sword=WEAPONS.find(w=>w.id==="han"),pole=WEAPONS.find(w=>w.id==="leaf")
for(const swap of [false,true]){
 for(const [d,angle,tail,expected] of [[45,Math.PI,.4,"clash"],[45,Math.PI,.08,"빈틈"],[45,Math.PI,0,"hit"],[74,Math.PI,.4,"끝거리"],[45,Math.PI/2,.4,"측면"],[45,0,.4,"후방"],[100,Math.PI,.4,"miss"]]){
  const u=createFighter(!swap,120,250,900),v=createFighter(swap,120+d,250,900)
  launch(u,160,0,560,pole)
  launch(v,160*Math.cos(angle),160*Math.sin(angle),560,sword)
  v.dashTime=tail
  const hit=resolveContact(swap?[v,u]:[u,v],swap?[sword,pole]:[pole,sword],true)
  assert.equal(hit?.detail??hit?.kind??"miss",expected)
  assert.equal(u.hp<900,expected==="clash")
  if(hit&&expected!=="clash")assert.equal(hit.by,Number(swap))
 }
}
console.log("14 mirrored combat checks passed")
const server=createServer(async(req,res)=>{
 const file=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html"
 try{
 const body=await readFile("dist/"+file)
 res.setHeader("Content-Type",file.endsWith("js")?"text/javascript":file.endsWith("html")?"text/html; charset=utf-8":file.endsWith("png")?"image/png":"application/manifest+json")
 res.end(body)
 }catch{res.writeHead(404);res.end()}
})
await new Promise(r=>server.listen(0,"127.0.0.1",r))
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:"reduce"})
 const errs=[]
 p.on("pageerror",e=>{errs.push(e.message);console.log(e.message)})
 await p.goto(process.argv[2]||"http://127.0.0.1:"+server.address().port)
 p.setDefaultTimeout(10000)
 await p.tap("#enter")
 console.log(await p.evaluate(async()=>{
  await Promise.all([...art,...volumes,...steelSheets,...heroSheets].map(img=>img.decode()))
  if(sceneCaptions.length!==392)throw Error("captions "+sceneCaptions.length)
  for(const [key] of traits){
   const cap=({might:120,guard:95,life:135,speed:60,skill:50,force:75,wit:45,range:30})[key]
   state.points={[key]:0};state.xp=9900
   const pane=growthPanel(100,()=>{})
   document.body.append(pane)
   const plus=()=>pane.querySelectorAll('[data-stat="'+key+'"]')[1]
   for(let i=0;i<cap;i++)plus().click()
   if(!plus().disabled)throw Error("limit "+key)
   pane.querySelector("#commitStats").click()
   if(state.points[key]!==cap)throw Error("stat "+key)
   pane.remove()
  }
  state.points={}
  let end=0
  for(let n=1;n<=battles.length;n++){
    const b=battles[n-1],{frames,quote}=storyboard(n)
    if(frames.some(f=>f<0?!vignettes.some(v=>v[2]===-1-f):!sceneCaptions[f]))throw Error("missing "+n)
    if(quote!==undefined&&vignettes[quote][0]!==b.entry.number)throw Error("quote "+n)
    if(b.final)end++
  }
  return {end,stages:battles.length}
 }))
 for(const [n,id] of [[330,"120"],[331,"236"],[333,"117"],[334,"-2"],[335,"351"],[336,"118"],[337,"119"]]){
  const result=await p.evaluate(n=>{
   state.stage=n;state.unlocked=n;menu("solo")
   if(battles[n-1].final)finishCampaignBattle("win")
   return [document.getElementById("hero").dataset.art,document.getElementById("story").textContent]
  },n)
  console.log(n,result)
  assert.equal(result[0],id)
  await p.waitForTimeout(160)
  await p.screenshot({path:"test-page"+n+".png"})
 }
 await p.evaluate(async()=>{await navigator.serviceWorker.ready})
 await p.context().setOffline(true);await p.reload()
 await p.waitForFunction(()=>typeof steelSheets!=="undefined"&&steelSheets.every(im=>im.naturalWidth>0))
 assert.deepEqual(errs,[])
 console.log("PWA offline boot OK")
}finally{await b.close();server.close()}
