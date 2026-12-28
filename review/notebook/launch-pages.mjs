import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({reducedMotion:"reduce",viewport:{width:360,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:2})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL("notebook_game.html").href)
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
       if(rect.sw<500||rect.sh<300)throw Error("low res "+n+" "+id+" "+rect.sw+"x"+rect.sh)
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
         for(let j=1;j<Number(document.querySelector("#storyStrip small").textContent.split("/")[1]);j++){document.querySelector("#storyStrip button:nth-child(3)").click();await read("마지막 장")}
         }
     }
     pages.push({n,ch,title:b.entry.title,step:b.title,mission:planAt(n)?.tip||missions.get(n)?.tip||passage(n),seq})
   }
   return {pages,images}
 })
 const fs=await import('node:fs'),dir='./codex_out/gongchaek_launch/illustrations/'+(process.argv[2]||'after')
 fs.mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/pages.json',JSON.stringify(pages,null,1))
 console.log(pages.length,Object.keys(images).length,pages.flatMap(b=>b.seq).length,errors)
 await p.evaluate(async images=>{window.pics={};for(const [k,url] of Object.entries(images)){let i=new Image;i.src=url;await i.decode();window.pics[k]=i}},images)
 const extra=pages.flatMap(x=>x.seq.slice(1).map(v=>({...x,seq:[v]})));const prev=JSON.parse(fs.readFileSync('./codex_out/gongchaek_launch/illustrations/before/pages.json'))
 const diff=pages.flatMap(x=>x.seq.filter((v,i)=>JSON.stringify(v)!==JSON.stringify(prev[x.n-1].seq[i])).map(v=>({...x,seq:[v]})))
 for(let n=0;n<800+diff.length;n+=50){
 const url=await p.evaluate(data=>{
 let c=document.createElement('canvas');c.width=1200;c.height=1500
 let g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height)
 data.forEach(({n,ch,step,seq},j)=>{
 let x=j%5*240,y=Math.floor(j/5)*150
 const [kind,id,words]=seq[0]
 g.drawImage(pics[id],0,30,660,325,x,y,178,80)
 g.font='bold 13px Malgun Gothic';g.fillStyle='#922';g.fillText(n+'',x+179,y+17);g.fillText('#'+id,x+179,y+34);g.fillText(step,x+179,y+54,58)
 g.fillStyle='black';let s='',l=0
 for(let a of words.replace(/\s+/g,' ')){if(g.measureText(s+a).width>234){g.fillText(s,x,y+95+l++*16);s=''}s+=a}g.fillText(s,x,y+95+l*16)
 })
 return c.toDataURL('image/jpeg',.91).split(',')[1]
 },n<650?pages.slice(n,n+50):n<800?extra.slice(n-650,n-600):diff.slice(n-800,n-750))
 writeFileSync(dir+'/'+(1+n/50)+'.jpg',Buffer.from(url,'base64'))
 }
 }finally{await browser.close()}
