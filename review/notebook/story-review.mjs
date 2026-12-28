import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({reducedMotion:"reduce",viewport:{width:360,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:2})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 const {pages,images}=await p.evaluate(async()=>{
   await Promise.all([...art,...volumes].map(im=>im.decode()))
   menu('solo');const pages=[],images={}
   const panel=document.getElementById("hero"),text=document.getElementById("story")
   if(pageCuts.flat().length!==650||pageCuts.length!==120)throw Error("wrong chapter count")
   for(const [index,b] of battles.entries()){
     const n=index+1,ch=b.entry.number,seq=[]
     if(pageCuts[ch-1].length!==b.entry.steps.length)throw Error("wrong count "+ch)
     if(!b.title||b.entry.steps.length!==((ch===1||![5,16,25,30,41,49,71,84,92,120].includes(ch))?5:10))throw Error("chapter size "+n)
     const board=storyboard(n)
     const read=async(kind)=>{
       let id=+panel.dataset.art
       if(!Number.isInteger(id))throw Error("missing panel "+n)
       const rect=id>=0?cell(id):region(-1-id,null,quoteArt(-1-id))
       if(rect.sw<740||rect.sh<300)throw Error("low res "+n+" "+id+" "+rect.sw+"x"+rect.sh)
       const v=id<0?vignettes.find(v=>v[2]===-1-id):null
       if(v&&v[0]!==ch)throw Error("unrelated quote "+n)
       if(v&&text.querySelector("small")){panel.click();for(let j=0;j<120&&!text.querySelector("span")?.textContent;j++)await new Promise(resolve=>requestAnimationFrame(resolve))}
       const words=text.querySelector("small")?Array.from(text.children,el=>el.textContent).join("\n"):text.textContent
       if(!words||!words.trim()||words.includes('undefined'))throw Error("missing words "+n)
       if(!images[id]){
         const ctx=panel.getContext("2d")
         if(!ctx.getImageData(100,100,700,400).data.some((v,i)=>i%4===3&&v>80))throw Error("blank "+n)
         const thumb=document.createElement("canvas")
         thumb.width=660;thumb.height=384
         const copy=thumb.getContext("2d")
         copy.fillStyle="#faf8ef";copy.fillRect(0,0,660,384)
         copy.drawImage(panel,0,0,900,546,0,0,660,384)
         images[id]=thumb.toDataURL('image/webp',.82)
       }
       seq.push([kind,id,words])
     }
     illustrate(n)
     await read("첫 컷")
     for(let i=1;i<board.frames.length+Number(board.quote!==undefined);i++){
       document.querySelector('#storyStrip button:last-child').click()
       await read("이어지는 컷")
     }
     if(b.final){
         {
         illustrate(n,n===battles.length,n!==battles.length)
         await read("장 종료")
         if(!document.querySelector("#storyStrip").hidden){document.querySelector("#storyStrip button:last-child").click();await read("마지막 장")}
         }
     }
     pages.push({n,ch,title:b.entry.title,step:b.title,mission:planAt(n)?.tip||missions.get(n)?.tip||passage(n),seq})
   }
   return {pages,images}
 })
 assert.deepEqual(errors,[])
 assert.equal(pages.length,650)
 // Check both entrance and victory. A matching page ID alone cannot detect shifted captions.
 for(const [n,id,word] of [[42,193,'초선'],[64,196,'복양'],[120,163,'두 '],[330,43,'장송'],[334,-2,'순욱'],[335,255,'조운'],[340,152,'수레'],[521,259,'조운'],[522,134,'수레'],[588,274,'물']]){
   for(const [phase,artId,line] of pages[n-1].seq.filter(([k])=>k==='첫 컷')){
     assert.equal(artId,id,n+' '+phase)
     assert.ok(line.includes(word),n+' '+phase+' '+line)
   }
 }
 assert.equal(new Set(pages.map(p=>p.mission)).size,650)
 for(let i=184;i<370;i++)if(i<316||i>=328)assert.ok(images[i],'unused scene '+i)
 console.log(pages.length,Object.keys(images).length)
 writeFileSync('story-review.html',`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>무명전 · 650전 그림과 대사</title>
 <style>body{font:16px/1.6 system-ui;color:#19192a;margin:auto;max-width:1024px;padding:0 16px;background:#faf8ef}header{position:sticky;top:0;padding:10px 0;background:#faf8ef;border-bottom:2px solid} input,button{max-width:40%;padding:9px 10px;font:inherit}article{border-bottom:1px solid #184881;padding:18px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:16px}h2,p{margin:6px 0}h2{color:#174478;font-size:19px}b{color:#a02531}img{width:100%;display:block;height:auto}div{white-space:pre-line}#range{margin-left:8px}</style>
 <header><strong>무명전 · 650전</strong> <input id="q" placeholder="페이지 번호 또는 검색"><button id="back">‹</button><button id="next">›</button><small id="range"></small></header><main></main>
 <script>const pages=${JSON.stringify(pages)},images=${JSON.stringify(images)};let start=0
 const q=document.querySelector('#q')
 function render(){
 const t=q.value.trim(),list=pages.filter(p=>!t||(/^\\d+$/.test(t)?p.n===Number(t):JSON.stringify(p).includes(t)))
 document.querySelector('main').innerHTML=list.slice(start,start+10).map(p=>'<article><section><h2>P.'+p.n+' · '+p.ch+'장 '+p.title+'</h2>'+p.step+'<p>'+p.mission+'</p></section>'+p.seq.map(([k,i,l])=>'<div><b>'+k+'</b><img src="'+images[i]+'">'+l+'</div>').join('')+'</article>').join('')
 range.textContent=list.length?(start+1)+'–'+Math.min(start+10,list.length)+' / '+list.length:'0'
 back.disabled=!start;next.disabled=start+10>=list.length;scrollTo(0,0)}
 q.oninput=()=>{start=0;render()};back.onclick=()=>{start-=10;render()};next.onclick=()=>{start+=10;render()};render()</script></html>`)
}finally{await browser.close()}
