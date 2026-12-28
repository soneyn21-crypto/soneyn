import {styleIllustration,type IllustrationMode} from "./illustrationStyle"
import {portraitInk} from "./portraitInk"
import {inkPressure} from "./inkPressure"
import {turningPoints} from "./turningPoints"
import {sayings} from "./sayings"
import {closingNames,epilogues,closingArt,detailArt,closingDetail} from "./aftermath"
import {pageCuts,sequence} from "./pageCuts"
import {sceneCaptions} from "./sceneCaptions"
import {pageTaps} from "./touch"
import {planAt} from "./plans"
import {state} from "./state"
import {missions} from "./missions"
import {vignettes} from "./vignettes"
import {battles,passage,ending} from "./story"
import {AudioFX} from "./audio"
import {releasePrint,penSurface} from "./ink"
declare const STORY_ART:string[]
// The single file carries the sheets inside. The web and app builds hand over file names instead,
// so a sheet is only fetched when its page comes up. A failed sheet is forgotten and asked for again.
function shelf(list:string[]){
 const made:(HTMLImageElement|undefined)[]=[]
 const at=(i:number)=>{
  const ready=made[i];if(ready)return ready
  const im=new Image();made[i]=im
  im.onerror=()=>{if(made[i]===im)made[i]=undefined}
  im.src=list[i].startsWith("plate-")?list[i]:"data:image/avif;base64,"+list[i]
  return im
 }
 // Walking the whole shelf fetches every sheet. Only the review scripts do that.
 return {at,*[Symbol.iterator](){for(let i=0;i<list.length;i++)yield at(i)}}
}
const art=shelf(STORY_ART)
const byPage=new Map(vignettes.map((entry,i)=>{
 const n=battles.findIndex(b=>b.entry.number===entry[0]&&b.number===entry[1])+1
 if(!n)throw Error("Missing vignette "+entry[3])
 return [n,i] as const
}).filter(([n])=>n!==522&&n!==490))
const element=(id:string)=>document.getElementById(id)!
const album=element("album") as HTMLDialogElement
const list=element("plateList") as HTMLSelectElement
const jobs=new WeakMap<HTMLCanvasElement,AbortController>()
const hero=element("hero") as HTMLCanvasElement,storyText=element("story")

declare const CHAPTER_ART:string[]
const volumes=shelf(CHAPTER_ART)
// Source atlases 0..17 contain the 108 chapter illustrations. The four
// wider story sheets follow, then the supplemental encounter plates.
declare const VOW_ART:string[]
const vows=shelf(VOW_ART)
function volumeFor(i:number){if(i>=370)return vows.at(i>=388?4:i>=384?3:i>=380?2:i>=376?1:0);return volumes.at(i<108?Math.floor(i/6):i<124?18+Math.floor((i-108)/4):22+Math.floor((i-124)/6))}
function quoteArt(plate:number){return art.at(plate===40?6:plate<10?0:1+Math.floor((plate-10)/6))}
const sheetOf=(id:number)=>id>=0?volumeFor(id):quoteArt(-1-id)
// This page first, then the next one, so the picture is usually waiting before the page is turned.
// Pictures that cut into a fight have no time to load, so their pages fetch them beforehand.
const midFight:Record<number,number[]>={99:[382],225:[376],232:[375,380]}
export async function warmPages(n:number){
 for(const k of [n,n+1]){
  if(!battles[k-1])continue
  const {quote,frames}=storyboard(k)
  const ids=[...(quote===undefined?[]:[-1-vignettes[quote][2]]),...frames,...midFight[k]??[]]
  for(const im of new Set(ids.map(sheetOf)))await im.decode().catch(()=>{})
 }
}
function six(sheet:HTMLCanvasElement,i:number){
 const w=sheet.width/2,h=sheet.height/3
 return {sheet,x:(i%2)*w+7,y:Math.floor(i%6/2)*h+8,sw:w-14,sh:h-16}
}
function cell(i:number){
 if(i>=370){
  const sheet=print(volumeFor(i)),j=i>=388?i-388:i>=384?i-384:i>=380?i-380:i>=376?i-376:i-370
  const w=sheet.width/2,h=sheet.height/(i>=376?2:3)
  return {sheet,x:(j%2)*w+9,y:Math.floor(j/2)*h+9,sw:w-18,sh:h-18}
 }
 if(i<108||i>=124)return six(print(volumeFor(i)),i<108?i:i-124)
 if(i>=120){
   const sheet=print(volumeFor(i)),row=i-120,r=sheet.width/1024
   const ys=[0,388,771,1156,1536]
   return {sheet,x:0,y:ys[row]*r,sw:sheet.width,sh:(ys[row+1]-ys[row]-9)*r}
 }
 if(i>=116){
   const sheet=print(volumeFor(i)),row=i-116,r=sheet.width/1024
   const ys=[0,395,800,1176,1536]
   return {sheet,x:0,y:ys[row]*r,sw:sheet.width,sh:(ys[row+1]-ys[row]-10)*r}
 }
 if(i>=112){
  const sheet=print(volumeFor(i)),r=sheet.width/1536,second=i>=114
  return {sheet,x:(i%2*768+5)*r,y:(second?502:4)*r,sw:758*r,sh:(second?516:485)*r}
 }
 if(i>=108){
  const sheet=print(volumeFor(i)),row=i-108,r=sheet.width/1024
  const ys=[0,395,770,1151,1536]
  return {sheet,x:0,y:(ys[row]+5)*r,sw:sheet.width,sh:(ys[row+1]-ys[row]-10)*r}
 }
 throw Error("Missing scene "+i)
}
const strip=document.createElement("div")
strip.id="storyStrip";strip.hidden=true;hero.after(strip)
export function clearPlate(){
 strip.hidden=true;strip.replaceChildren()
 delete hero.dataset.finished;delete hero.dataset.art;delete hero.dataset.ending;delete hero.dataset.page
 jobs.get(hero)?.abort()
 hero.onclick=storyText.onclick=null
 if(hero.width!==620){hero.width=620;hero.height=300}
 storyText.style.whiteSpace=""
 hero.classList.remove("engraving");storyText.classList.remove("lineArt")
 hero.removeAttribute("aria-label")
}
// The unaltered detail edition is the common source for all three drawing modes.
const recentSheets=new Set<HTMLImageElement>()
function print(img:HTMLImageElement){
 recentSheets.delete(img);recentSheets.add(img)
 if(recentSheets.size>4){
   const oldest=recentSheets.values().next().value!
   recentSheets.delete(oldest);releasePrint(oldest)
 }
 return penSurface(img,false,true,true)
}
type Panel=ReturnType<typeof cell>
// Preserve the centre at native contrast. Vary the end of each pen stroke instead of outlining the sheet.
const vignetting=new Map<number,HTMLCanvasElement>()
function fringe(id:number){
 const key=Math.abs(id)%7
 const prior=vignetting.get(key)
 if(prior)return prior
 const mask=document.createElement("canvas")
 mask.width=900;mask.height=480
 const g=mask.getContext("2d")!,pixels=g.createImageData(900,480)
 const edge=(t:number)=>.020*Math.sin(t*.037+key)+.012*Math.cos(t*.081)+.009*Math.sin(t*.37+key)
 const jitter=Array.from({length:1400},(_,i)=>edge(i))
 for(let y=0;y<480;y++)for(let x=0;x<900;x++){
   const u=x/900,v=y/480
   const d=Math.min(u,1-u),h=Math.min(v,1-v)
   const pen=jitter[(x+2*y)%900]+jitter[(x+480-y)%1200]
   const fiber=.009*Math.sin(1.71*x+1.13*y)+.006*Math.sin(.39*x-.72*y)
   const sides=d-.015+fiber+jitter[y+(u<.5?0:540)]+pen*.43
   const ends=h-.025+fiber+jitter[x+(v<.5?0:480)]+pen
   const t=Math.max(0,Math.min(1,Math.min(sides*10,ends*6.6,(d+h+pen)*3.8-.39,d*22,h*15)))
   pixels.data[(y*900+x)*4+3]=255*t*t*(3-2*t)
 }
 g.putImageData(pixels,0,0);vignetting.set(key,mask);return mask
}
// Positions follow the tilt of each head in the uncropped master.
const traces:Record<number,string>={
 281:"M1090 90 Q1082 91 1078 85 Q1064 90 1064 108 Q1061 122 1077 137",
 283:"M1055 368 L1043 374 Q1050 380 1059 392 Q1068 400 1059 408 L1063 428",
 284:"M366 780 Q354 772 353 779 L354 800",
 285:"M990 729 Q990 738 981 737 Q978 740 986 768",
 330:"M385 460 Q378 458 374 464 Q364 471 358 491 L358 498",
 335:"M1166 165 Q1157 166 1155 172 L1150 191"
}
function mode():IllustrationMode{return state.master?"master":state.rough?"rough":"detail"}
function frameArt(c:CanvasRenderingContext2D,{sheet,x,y,sw,sh}:Panel,w:number,h:number,id:number,style=mode()){
 // Wide group scenes keep their outer figures. Portraits can come closer.
 const ratio=id===13||id===96||id===121||id===122?sw/sh:Math.min(sw/sh,[281,283,284,285,328,329,330,331,332,334,335,336,337,338,339].includes(id)?1.66:1.91)
 const width=Math.min(w,h*ratio),height=width/ratio
 const crop=Math.max(0,sw-sh*ratio)
 const offset=id===285||id===329?.16:id===111?.2:.5
 c.save();c.translate((w-width)/2,(h-height)/2)
 c.imageSmoothingQuality="high"
 c.drawImage(sheet,x+crop*offset,y,sw-crop,sh,0,0,width,height)
 portraitInk(c,id,width,height,crop/(sw-crop),offset)
 const trace=traces[id]
 if(trace){
   c.save()
   c.scale(width/(sw-crop),height/sh)
   c.translate(-x-crop*offset,-y)
   c.scale(sheet.width/1536,sheet.height/1024)
   c.strokeStyle="#b4192a";c.lineWidth=2.6;c.lineCap="round";c.lineJoin="round"
   c.stroke(new Path2D(trace))
   c.restore()
 }
 inkPressure(c,id,width,height)
 c.globalCompositeOperation="destination-in"
 // Keep the rider’s helmet and the infant clear of the faded paper edges.
 if(id===13||id===96||id===121||id===122)c.drawImage(fringe(id),-width*.09,0,width*1.18,height)
 else if(id===114)c.drawImage(fringe(id),0,-height*.16,width,height*1.16)
 else if(id===373)c.drawImage(fringe(id),0,0,width,height*1.18)
 else c.drawImage(fringe(id),0,0,width,height)
 c.restore()
 styleIllustration(c.canvas,style)
}
// Interludes call drawBeat on every animation frame. Retain only the current
// styled still for each destination instead of reading back pixels every frame.
const stills=new WeakMap<HTMLCanvasElement,{key:string,layer:HTMLCanvasElement}>()
export function drawBeat(canvas:HTMLCanvasElement,id:number){
 const c=canvas.getContext("2d")!
 c.clearRect(0,0,canvas.width,canvas.height)
 if(!volumeFor(id).naturalWidth)return
 if(mode()==="detail"){frameArt(c,cell(id),canvas.width,canvas.height,id);return}
 const key=[id,mode(),canvas.width,canvas.height].join(":")
 let still=stills.get(canvas)
 if(still?.key!==key){
  const layer=document.createElement("canvas")
  layer.width=canvas.width;layer.height=canvas.height
  frameArt(layer.getContext("2d")!,cell(id),layer.width,layer.height,id)
  still={key,layer};stills.set(canvas,still)
 }
 c.drawImage(still.layer,0,0)
}
function region(plate:number,comic:HTMLCanvasElement|null,img:HTMLImageElement){
 const sheet=comic??print(img)
 if(comic||plate===40)return {sheet,x:0,y:0,sw:sheet.width,sh:sheet.height}
 if(plate>=10)return six(sheet,plate-10)
 return {sheet,x:0,y:[0,514,1020][plate],sw:sheet.width,sh:[506,499,516][plate]}
}
export async function chapterPicture(index:number){
 const canvas=element("chapterArt") as HTMLCanvasElement,c=canvas.getContext("2d")!
 jobs.get(canvas)?.abort()
 const job=new AbortController();jobs.set(canvas,job)
 c.clearRect(0,0,canvas.width,canvas.height)
 const entry=vignettes.find(row=>row[0]===index+1)
 const id=({16:383,18:382,25:370,30:110,41:376,42:380,49:384,77:386,88:388,89:389,90:390,96:385,60:120,61:236,62:237,119:165,120:89} as Record<number,number>)[index+1]??(entry?-1-entry[2]:pageCuts[index][0])
 const img=sheetOf(id)
 try{await img.decode()}catch{return}
 if(job.signal.aborted)return
 frameArt(c,id>=0?cell(id):region(-1-id,null,img),canvas.width,canvas.height,id)
}
function draw(i:number,canvas:HTMLCanvasElement,text:HTMLElement){
 const [ch,,plate,title,speaker,first,last]=vignettes[i]
 const img=quoteArt(plate)
 jobs.get(canvas)?.abort()
 const job=new AbortController()
 jobs.set(canvas,job)
 const ctx=canvas.getContext("2d")!
 const w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 canvas.setAttribute("aria-label",title+" · "+speaker)
 const credit=document.createElement("small")
 credit.textContent=(canvas===hero?ch+"장 · "+title+"  /  ":"연의 각색 · ")+speaker
 const lines=[document.createElement("span"),document.createElement("span")]
 text.replaceChildren(credit,...lines)
 const full=["“"+first,last+"”"]
 let skip=matchMedia("(prefers-reduced-motion: reduce)").matches
 canvas.onclick=text.onclick=()=>{skip=true}
 const comic=null
 void (comic?Promise.resolve():img.decode()).then(()=>{
   if(job.signal.aborted)return
   const {sheet,x,y,sw,sh}=region(plate,comic,img)
   const layer=document.createElement("canvas")
   layer.width=w;layer.height=h
   frameArt(layer.getContext("2d")!,{sheet,x,y,sw,sh},w,h-8,-1-plate)
   const begin=performance.now()
   function frame(now:number){
     if(job.signal.aborted)return
     const ms=skip?5000:now-begin
     const t=Math.min(1,ms/650)
     ctx.clearRect(0,0,w,h)
     ctx.save()
     if(t<1){
       ctx.beginPath()
       for(let row=0;row<62;row++){
         const j=row/62
         const edge=w*(1.34*t-.26*j+.032*Math.sin(row*12.4))
         ctx.rect(0,h*j,Math.max(0,edge),h/62+1)
       }
       ctx.clip()
     }
     ctx.drawImage(layer,0,0)
     ctx.restore()
     for(let k=0;k<2;k++){
       const start=k?590+first.length*42:180
       const line=full[k].slice(0,Math.max(0,Math.floor((ms-start)/42)))
       if(lines[k].textContent!==line)lines[k].textContent=line
     }
     if(ms<650+(first.length+last.length+2)*42)requestAnimationFrame(frame)
   }
   requestAnimationFrame(frame)
 }).catch(()=>lines.forEach((line,k)=>line.textContent=full[k]))
}
// Negative numbers reference the original full-page engravings.
function storyboard(n:number,won=false){
 const b=battles[n-1],ch=b.entry.number
 if(n===225||n===99){const base=n===225?376:382;return {quote:undefined,frames:[base],base}}
 const quote=n===640?undefined:won||n<battles.length?byPage.get(n):undefined
 const base=pageCuts[ch-1][b.number-1]
 const key=quote===undefined?undefined:-1-vignettes[quote][2]
 const frames=won?[315]:[...new Set([base,...sequence[n]??[]])].filter(x=>x!==key)
 return {quote,frames,base}
}
export function quotation(n:number){
 const j=byPage.get(n)
 if(j===undefined||n===640||n===battles.length)return ""
 const [,,,,speaker,a,b]=vignettes[j]
 return speaker+"  “"+a+" "+b+"”"
}
const farewell:Record<number,[number,string][]>={
 90:[[-29,"맹획이 스스로 무릎을 꿇었다. 이번에는 누구도 그를 묶지 않았다."],[304,epilogues[90]]],
 119:[[88,"강유의 손에서 칼이 떨어졌다. 두 동강 난 칼날 사이로 빗물이 흘렀다."],[313,"훗날 낙양의 연회에서 유선이 잔을 높이 들었다. “여기가 이렇게 즐거운데 촉나라 생각이 나겠습니까?” 곁에 앉은 옛 신하들이 소매로 눈을 가렸다."]],
 16:[[383,"말발굽 소리가 끊겼다. 적군은 한참 뒤에야 진문을 넘었다. 전위는 이미 숨을 거둔 뒤였다. 그래도 문 앞에 서 있었다."]],
 77:[[386,"관우가 돌아오지 못한다는 전갈이었다. 유비가 다 읽고도 놓지 못한 서찰이 두 손 안에서 구겨졌다."],[381,"“아우야.” 잔이 넘어졌다. 손에 쥔 흰 소매는 구겨져 펴지지 않았다. 유비는 한참 뒤에야 같은 두 글자를 다시 불렀다."]],
 25:[[370,"관우  “저야 무슨 대수겠습니까. 아우 장익덕은 백만 군중에서 적장의 목을 주머니 속 물건 꺼내듯 합니다.”"],[371,"조조  “장익덕을 만나거든 가볍게 보지 마라.” 잊지 않도록 옷깃 안에 그 이름을 적게 했다."]],
 41:[[373,"갑옷 안이 조용했다. 자룡이 떨리는 손으로 포대기를 풀었다. 그 난리 속에, 아두는 잠이 들어 있었다."],[372,"자룡  “공자는 무사합니다. 허나 미부인을 모셔 오지 못했으니, 만 번 죽어도 가벼운 죄입니다.”"],[374,"“이 아이 때문에 내 대장을 잃을 뻔했구나!” 유비가 아두를 땅에 던졌다. 자룡은 얼른 아두를 안아 올렸고, 유비는 그런 자룡을 감싸 안았다."]]
}
export function illustrate(n:number,won=false,finished=false){
 const b=battles[n-1]
 if(!b)return false
 const board=storyboard(n,won)
 const ch=b.entry.number
 const custom=finished?farewell[ch]:undefined
 const quote=finished?undefined:board.quote,frames=custom?custom.map(x=>x[0]):finished?[closingArt[ch]??board.base,...(detailArt[ch]?[detailArt[ch]]:[])]:board.frames
 const narrative=won?ending:planAt(n)?.story??missions.get(n)?.story??passage(n)
 hero.dataset.finished=String(finished)
 const count=frames.length+Number(quote!==undefined)
 hero.width=900;hero.height=546
 hero.classList.add("engraving");storyText.classList.add("lineArt")
 hero.dataset.page=String(n);hero.dataset.ending=String(won)
 storyText.hidden=false
 const prev=document.createElement("button"),next=document.createElement("button"),label=document.createElement("small")
 prev.textContent="‹";next.textContent="›"
 prev.ariaLabel="이전 삽화";next.ariaLabel="다음 삽화"
 strip.replaceChildren(prev,label,next);strip.hidden=count<2
 if(finished||won){
   strip.hidden=false
   if(count===1)prev.hidden=label.hidden=next.hidden=true
   const more=document.createElement("button")
   more.className="chapterNote";more.textContent="그날의 기록"
   more.onclick=e=>{
     e.stopPropagation()
     const note=document.createElement("dialog"),header=document.createElement("h3"),body=document.createElement("p"),close=document.createElement("button")
     note.className="paperInfo";header.textContent=ch+"장 · "+b.entry.title
     body.textContent=turningPoints[ch-1][1];close.textContent="돌아가기"
     close.onclick=()=>note.close();note.onclose=()=>note.remove()
     note.append(header,body,close);document.body.append(note);note.showModal()
   }
   strip.append(more)
 }
 let pos=0
 function show(delta:number){
   pos=(pos+delta+count)%count
   label.textContent="삽화 "+(pos+1)+" / "+count
   if(delta)AudioFX.paper()
   if(pos===0&&quote!==undefined){hero.dataset.art=String(-1-vignettes[quote][2]);draw(quote,hero,storyText);return}
   jobs.get(hero)?.abort()
   const job=new AbortController();jobs.set(hero,job)
   const c=hero.getContext("2d")!,w=hero.width,h=hero.height
   c.clearRect(0,0,w,h)
   const i=frames[pos-Number(quote!==undefined)]
   hero.dataset.art=String(i)
   if(i>=316&&i<370&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
     const a=hero.animate([{translate:"0"},{translate:"1px -0.5px"},{translate:"-1px 0"},{translate:"0"}],{duration:170,iterations:3})
     job.signal.addEventListener("abort",()=>a.cancel(),{once:true})
   }
   hero.setAttribute("aria-label",won?"마지막 장":ch+"장 · "+b.title)
   hero.onclick=storyText.onclick=null
   const scene=vignettes.find(row=>row[2]===-1-i)
   const line=i>=0?sceneCaptions[i]:scene?scene[4]+"  “"+scene[5]+" "+scene[6]+"”":""
   storyText.style.whiteSpace=finished?"pre-line":""
   storyText.textContent=custom?custom[pos][1]:won?epilogues[120]:finished?ch+"장 · "+b.entry.title+"\n"+(pos?closingDetail[ch]:epilogues[ch]):
      pos?line:narrative
   const img=i>=0?volumeFor(i):quoteArt(-1-i)
   const render=()=>{
     if(job.signal.aborted)return
     const {sheet,x,y,sw,sh}=i>=0?cell(i):region(-1-i,null,img)
     frameArt(c,{sheet,x,y,sw,sh},w,h,i)

   }
   if(img.naturalWidth)render()
   else void img.decode().then(render).catch(()=>{if(!job.signal.aborted)storyText.textContent=narrative})
 }
 prev.onclick=()=>show(-1);next.onclick=()=>show(1);show(0)
 if(!won&&!finished)void warmPages(n)
 if(custom&&count>1){
   const button=element("overlayBtn"),done=button.onclick!,caption=button.textContent
   let furthest=0
   const advance=(delta:number)=>{
     show(delta);furthest=Math.max(pos,furthest)
     button.textContent=furthest===count-1?caption:"이야기 계속  〉"
   }
   prev.onclick=()=>advance(-1);next.onclick=()=>advance(1)
   button.textContent="이야기 계속  〉"
   button.onclick=e=>{if(furthest<count-1)advance(1);else done.call(button,e)}
 }
 if(finished&&!custom&&detailArt[ch]&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
   const token=jobs.get(hero)
   setTimeout(()=>{if(token===jobs.get(hero)&&!token?.signal.aborted&&pos===0&&hero.closest(".show"))show(1)},4350)
 }
 return true
}
vignettes.forEach(([ch,,,title],i)=>list.add(new Option(ch+"장 · "+title,String(i))))
const memories=(battles).filter(b=>b.final).flatMap(b=>{
 const ch=b.entry.number
 if(farewell[ch])return farewell[ch].map(([id,words],i)=>({page:battles.indexOf(b)+1,ch,title:b.entry.title+" · "+(i+1),words,id}))
 const main={page:battles.indexOf(b)+1,ch,title:closingNames[ch]??b.entry.title,words:epilogues[ch],id:closingArt[ch]??pageCuts[ch-1][b.number-1]}
 return detailArt[ch]?[main,{...main,title:main.title+" · 여운",words:closingDetail[ch],id:detailArt[ch]}]:[main]
})
{
const memoryGroup=document.createElement("optgroup")
memoryGroup.label="무명의 기록 · 1장부터 마지막 장까지"
memories.forEach((m,i)=>memoryGroup.append(new Option(m.ch+"장 · "+m.title,String(i+vignettes.length))))
list.append(memoryGroup)
const sayingsGroup=document.createElement("optgroup")
sayingsGroup.label="전투 뒤에 남은 말 · 연의 각색"
for(const [page,{ch,speaker,title,line}] of sayings){
 const b=battles[page-1]
 const id=page===490?-29:page===640?88:page===650?315:pageCuts[ch-1][b.number-1]
 sayingsGroup.append(new Option(ch+"장 · "+title,String(memories.length+vignettes.length)))
 memories.push({page,ch,title,id,words:speaker+"　·　"+title+"\n"+line})
}
list.append(sayingsGroup)
}
export function selectedBattle(){
 const i=list.selectedIndex
 if(i>=vignettes.length)return memories[i-vignettes.length].page
 const [ch,part]=vignettes[i]
 return battles.findIndex(b=>b.entry.number===ch&&b.number===part)+1
}
const plate=element("plate") as HTMLCanvasElement
function browse(delta=0){
 list.selectedIndex=(list.selectedIndex+delta+list.length)%list.length
 const m=memories[list.selectedIndex-vignettes.length],words=element("words")
 AudioFX.paper()
 if(!m){draw(list.selectedIndex,plate,words);return}
 jobs.get(plate)?.abort()
 const job=new AbortController()
 jobs.set(plate,job)
 words.onclick=plate.onclick=null
 words.style.whiteSpace="pre-line";words.textContent=m.words
 const id=m.id,img=id>=0?volumeFor(id):quoteArt(-1-id)
 const c=plate.getContext("2d")!
 c.clearRect(0,0,plate.width,plate.height)
 void img.decode().then(()=>{
   if(job.signal.aborted)return
   frameArt(c,id>=0?cell(id):region(-1-id,null,img),plate.width,plate.height,id)
 }).catch(()=>{if(!job.signal.aborted)words.textContent=m.words+"\n(그림을 불러오지 못했습니다. 연결을 확인해 주세요.)"})

}
{
element("openScenes").textContent="명장면 다시 보기 · "+list.length+"편 〉"
element("openScenes").onclick=()=>{album.showModal();browse()}
element("prevPlate").onclick=()=>browse(-1)
element("nextPlate").onclick=()=>browse(1)
element("exitPlate").onclick=()=>album.close()
album.onclose=()=>jobs.get(plate)?.abort()
list.onchange=()=>browse()
pageTaps(album,()=>album.open,browse)
}
pageTaps(element("overlay"),()=>!strip.hidden&&hero.classList.contains("engraving"),by=>{
 const arrows=strip.querySelectorAll("button")
 arrows[by<0?0:1]?.click()
})

export async function plateCanvas(id:number){
 const cv=document.createElement("canvas");cv.width=900;cv.height=480
 await volumeFor(id).decode();frameArt(cv.getContext("2d")!,cell(id),900,480,id);return cv
}
// One still from chapter three. No paging or links into the locked story.
export async function nextVolumeStill(canvas:HTMLCanvasElement){
 const id=pageCuts[2][0]
 await volumeFor(id).decode()
 drawBeat(canvas,id)
}

// Preview the opening oath without changing the equipped style or story progress.
export async function previewIllustration(canvas:HTMLCanvasElement,style:IllustrationMode){
 const plate=vignettes[0][2],img=quoteArt(plate)
 await img.decode()
 const ctx=canvas.getContext("2d")!
 ctx.clearRect(0,0,canvas.width,canvas.height)
 frameArt(ctx,region(plate,null,img),canvas.width,canvas.height-8,-1-plate,style)
}
export function previewDoodle(canvas:HTMLCanvasElement){return previewIllustration(canvas,"rough")}
