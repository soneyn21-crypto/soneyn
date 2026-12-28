// node ui-audit.mjs [url] [width] : opens every screen, every tab and every button one press deep, and reads each result like a proof-reader.
// Finds: text cut off, things past the edge of the phone, buttons too small for a thumb, buttons on top of each other, letters too small,
// one letter left alone on a last line, windows that cannot be shut, and script errors. Pictures go to /tmp/review/ui-*.jpg for the eye.
// Known and accepted findings live in ui-audit.json; anything new stops ship.sh. Run with "accept" as last word to rewrite that list.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs"
import {chromium} from "playwright-core"
const args=process.argv.slice(2),accept=args.includes("accept"),url=args.find(a=>a.startsWith("http"))||"http://127.0.0.1:9047/index.html",W=+(args.find(a=>/^\d+$/.test(a))||360)
const verbose=args.includes('verbose'),only=args.find(a=>a.startsWith('only='))?.slice(5)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:W,height:740},hasTouch:true})).newPage(),errors=[]
p.on("pageerror",e=>errors.push(e.message.slice(0,160)));await p.goto(url);await p.waitForTimeout(1500)
mkdirSync("/tmp/review",{recursive:true});const shots=[],found=new Map()
const lint=()=>p.evaluate(()=>{
 const clips=new Map(),out=[],vw=innerWidth,vh=innerHeight,top=[...document.querySelectorAll("dialog[open]")].pop()??document.body
 const name=e=>(e.id?"#"+e.id:e.className&&typeof e.className==="string"?"."+e.className.trim().split(/\s+/)[0]:e.tagName.toLowerCase())+(e.closest("[id]")&&!e.id?"@"+e.closest("[id]").id:"")
 const seen=e=>{let r=e.getBoundingClientRect();const s=getComputedStyle(e);if(!r.width||!r.height||s.visibility==="hidden"||+s.opacity<.05)return
  // What a scrolling list hides is not on the screen.
  for(let q=e.parentElement;q&&q!==document.body;q=q.parentElement){let c=clips.get(q);if(c===undefined){const o=getComputedStyle(q);c=/auto|scroll|hidden|clip/.test(o.overflowY+o.overflowX)?q.getBoundingClientRect():null;clips.set(q,c)}
   if(c){r=new DOMRect(Math.max(r.left,c.left),Math.max(r.top,c.top),Math.min(r.right,c.right)-Math.max(r.left,c.left),Math.min(r.bottom,c.bottom)-Math.max(r.top,c.top));if(r.width<=2||r.height<=2)return}}
  const m=document.elementFromPoint(Math.min(vw-1,Math.max(0,r.left+r.width/2)),Math.min(vh-1,Math.max(0,r.top+r.height/2)));return r.bottom>0&&r.top<vh&&!!m&&(e.contains(m)||m.contains(e))?r:undefined}
 const say=(kind,e,more="")=>out.push(kind+" "+name(e)+" "+(e.textContent||"").trim().replace(/\s+/g," ").slice(0,14)+more)
 const buttons=[]
 for(const e of top.querySelectorAll("*")){
  if(e.closest("canvas,svg,select,option,#ownerBadge,#ownerDesk"))continue
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>0),tap=e.matches("button,a[href],[role=button],input,summary")
  if(!own&&!tap)continue
  const box=e.getBoundingClientRect();if(!box.width||box.bottom<0||box.top>vh)continue
  const r=seen(e);if(!r)continue
  const s=getComputedStyle(e)
  if(own){
   if(r.right>vw+1||r.left<-1){let q=e.parentElement,scroll=false;while(q&&q!==document.body){const o=getComputedStyle(q).overflowX;if((o==="auto"||o==="scroll")&&q.scrollWidth>q.clientWidth)scroll=true;q=q.parentElement}if(!scroll)say("화면 밖",e)}
   if(e.scrollWidth>e.clientWidth+2&&s.overflow!=="visible")say(s.textOverflow==="ellipsis"?"말줄임":"잘림",e)
   if(parseFloat(s.fontSize)<13)say("작은 글씨",e," "+parseFloat(s.fontSize).toFixed(0)+"px")
   // One or two letters left alone on the last line.
   const text=(e.textContent||"").trim();if(text.length>7&&r.height>parseFloat(s.fontSize)*1.9&&s.whiteSpace!=="nowrap"){
    const t=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).pop();if(t){const g=document.createRange();g.selectNodeContents(t);const lines=[...g.getClientRects()].filter(q=>q.width>0);const last=lines[lines.length-1];if(lines.length>1&&last&&last.top>lines[0].top+2&&last.width<parseFloat(s.fontSize)*1.7)say("외톨이 글자",e)}}
  }
  if(tap&&e.matches("button,a[href],[role=button],summary")){
   // The words of a button stay inside it: a squeezed button once let them hang out of its bottom.
   if(own||e.children.length){const g=document.createRange();g.selectNodeContents(e);const t=g.getBoundingClientRect(),q=e.getBoundingClientRect(),z=getComputedStyle(e);if(t.height&&z.borderStyle!=="none"&&z.overflow==="visible"&&(t.bottom>q.bottom+3||t.top<q.top-3))say("글이 버튼 밖",e)}
   const whole=e.getBoundingClientRect();if(whole.height<34||whole.width<34)say("작은 버튼",e," "+Math.round(whole.width)+"x"+Math.round(whole.height))
   if(!(e.textContent||"").trim()&&!e.getAttribute("aria-label")&&!e.querySelector("svg,img,canvas"))say("빈 버튼",e)
   // A button half under something else: its middle shows but an edge does not.
   const full=e.getBoundingClientRect(),hit=(x,y)=>{const m=document.elementFromPoint(x,y);return !m||e.contains(m)||m.contains(e)}
   if(full.height===r.height&&full.bottom<=vh&&(!hit(r.left+r.width/2,r.bottom-3)||!hit(r.left+r.width/2,r.top+3)))say("가려진 버튼",e)
   if(!e.closest("nav,.hud-top"))buttons.push([e,r])
  }
 }
 // Words under a button that stays put: a line sliced by the way on reads as a broken screen.
 for(const pin of document.querySelectorAll("button,nav")){if(!pin.offsetParent||getComputedStyle(pin).position!=="sticky"&&getComputedStyle(pin).position!=="fixed")continue;const box=pin.getBoundingClientRect(),room=pin.parentElement;if(!room||room.scrollTop>0)continue
  for(const e of room.children){if(e===pin||e.contains(pin)||!e.offsetParent||["sticky","fixed"].includes(getComputedStyle(e).position)||!(e.textContent||"").trim())continue;const r=e.getBoundingClientRect();if(r.height&&r.top<box.bottom-4&&r.bottom>box.top+4&&r.left<box.right&&r.right>box.left)say("버튼에 잘린 글",e," "+Math.round(r.bottom-box.top)+"px")}}
 for(let i=0;i<buttons.length;i++)for(let j=i+1;j<buttons.length;j++){const [a,x]=buttons[i],[c,y]=buttons[j];if(a.contains(c)||c.contains(a)||a.matches('.gearInfo')||c.matches('.gearInfo'))continue
  const w=Math.min(x.right,y.right)-Math.max(x.left,y.left),h=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);const small=Math.min(x.width*x.height,y.width*y.height),big=Math.max(x.width*x.height,y.width*y.height);if(w>4&&h>4&&w*h>.3*small&&small>.2*big||w>40&&h>7&&!a.closest("nav,dialog")&&!c.closest("nav,dialog")&&a.parentElement===c.parentElement)say("겹친 버튼",a," + "+name(c))}
 // A window opens in the middle of the screen, its wide buttons stand in the middle of the window, and nothing pushes it sideways.
 if(top!==document.body){const d=top.getBoundingClientRect(),off=(a,b)=>Math.round(a-b)
  if(d.height<vh-40&&Math.abs(off(d.top+d.height/2,vh/2))>6)out.push("가운데가 아닌 창 "+name(top)+" "+off(d.top+d.height/2,vh/2)+"px")
  if(Math.abs(off(d.left+d.width/2,vw/2))>3)out.push("옆으로 치우친 창 "+name(top)+" "+off(d.left+d.width/2,vw/2)+"px")
  if(top.scrollWidth>top.clientWidth+1)out.push("옆으로 넘치는 창 "+name(top)+" "+(top.scrollWidth-top.clientWidth)+"px")
  const z=getComputedStyle(top),mid=(d.left+parseFloat(z.paddingLeft)+d.right-parseFloat(z.paddingRight))/2;for(const e of top.querySelectorAll("button")){const r=e.getBoundingClientRect();if(r.width>d.width*.6&&Math.abs(off(r.left+r.width/2,mid))>3)say("버튼이 밀림",e," "+off(r.left+r.width/2,mid)+"px")}}
 if(top!==document.body&&!top.querySelector("form[method=dialog] button,button")&&!top.oncancel)out.push("닫을 수 없는 창 "+name(top))
 return [...new Set(out)]
})
let n=0,last=''
p.on('crash',()=>console.error('화면이 죽었다:',last))
async function look(state){
 await p.waitForTimeout(260);const list=await lint();for(const k of list)found.set(k,[...(found.get(k)??[]),state].slice(0,3))
 const f="/tmp/review/ui-"+String(n++).padStart(3,"0")+".jpg";await p.screenshot({path:f,type:"jpeg",quality:72});shots.push([f,state,list.length])
}
const home=()=>p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>{try{d.close()}catch{}});document.querySelectorAll("body>dialog:not([id])").forEach(d=>d.remove());if(typeof state!=="undefined"){state.paused=true;if(!document.body.classList.contains("lobby")&&typeof lobby==="function")try{lobby()}catch{}}})
await look("표지")
await p.evaluate(()=>{if(typeof owner!=="undefined")owner.asked=true;document.querySelector("#enter")?.click()});await p.addStyleTag({content:"#ownerBadge,#ownerDesk{display:none!important}"+(args.find(a=>a.startsWith("css="))?.slice(4)||"")});await p.waitForTimeout(700);await home()
const nav=t=>p.evaluate(t=>{[...document.querySelectorAll("nav button")].find(b=>b.textContent.trim().endsWith(t))?.click()},t)
const roots=[["로비",()=>home()],["스토리",()=>nav("스토리")],["전쟁",()=>nav("전쟁")],["일기토",()=>nav("일기토")],["장비",()=>nav("장비")],["상점",()=>nav("상점")]]
// Buttons that start a fight, spend, reset or leave the game are looked at but not pressed.
const skip=/시작|이어하기|사냥|상대 찾기|초기화|삭제|설치|구매|결제|원$|강화$|▶|표지|English|한국어|광고|로그아웃|복원/
// The lobby as it is with a fight to go back to: one more button appears there, and it once lay on top of the other.
if(!only||only==="로비"){await home();await p.evaluate(()=>{const b=document.querySelector("#campReturn");b.hidden=false;b.textContent="전쟁 6파 계속하기 ▶"});await p.waitForTimeout(150);await look("로비 · 돌아갈 전투 있음");await p.setViewportSize({width:360,height:640});await p.waitForTimeout(150);await look("로비 · 돌아갈 전투 있음 · 낮은 화면");await p.setViewportSize({width:W,height:740});await p.evaluate(()=>{document.querySelector("#campReturn").hidden=true})}
for(const [name,go] of roots){
 if(only&&name!==only)continue
 await home();await go();await look(name);console.error(name,shots.length,Math.round(performance.now()/1000)+"s")
 const tabs=await p.evaluate(()=>[...document.querySelectorAll("[data-tab]")].filter(e=>e.offsetParent).map(e=>e.dataset.tab))
 const stops=name==="상점"||name==="장비"?["",...tabs]:[""]
 for(const tab of stops){
  const enter=async()=>{await home();await go();if(tab)await p.evaluate(t=>document.querySelector("[data-tab="+t+"]")?.click(),tab);await p.waitForTimeout(120)}
  await enter();if(tab)await look(name+" > "+tab)
  const cls=await p.evaluate(()=>document.body.className)
  const marks=await p.evaluate(()=>{let i=0;const list=[];for(const e of document.querySelectorAll("button,summary,[role=button]")){const r=e.getBoundingClientRect();if(!e.offsetParent||!r.width||e.closest("nav,.hud-top")||e.dataset.tab)continue;const t=(e.textContent||e.getAttribute("aria-label")||"").trim().replace(/\s+/g," ").slice(0,16),key=(e.id||e.className||"")+"|"+t.replace(/[0-9,.]+/g,"#");list.push([i++,t,key])}return list})
  const pressed=new Set()
  for(const [i,t,key] of marks){
   if(skip.test(t)||pressed.has(key)||pressed.size>(tab?5:40))continue;pressed.add(key)
   last=name+(tab?' > '+tab:'')+' > '+t;if(verbose)console.error(' 누름',last,Math.round(performance.now()/1000)+'s')
   // Re-entering a screen is slow; it is done only when the last press left it.
   if(await p.evaluate(()=>{const open=document.querySelectorAll('dialog[open]');open.forEach(d=>{try{d.close()}catch{}});document.querySelectorAll('body>dialog:not([id])').forEach(d=>d.remove());return document.body.className})!==cls)await enter()
   // Found again by what it says, never by its place: the screen may have changed under it.
   const did=await p.evaluate(key=>{for(const e of document.querySelectorAll("button,summary,[role=button]")){const r=e.getBoundingClientRect();if(!e.offsetParent||!r.width||e.closest("nav,.hud-top")||e.dataset.tab)continue;const t=(e.textContent||e.getAttribute("aria-label")||"").trim().replace(/\s+/g," ").slice(0,16);if((e.id||e.className||"")+"|"+t.replace(/[0-9,.]+/g,"#")!==key)continue;const before=document.querySelectorAll("dialog[open]").length+document.body.className;e.scrollIntoView({block:"center"});e.click();return before}},key).catch(()=>undefined)
   if(did===undefined)continue
   await p.waitForTimeout(200)
   const now=await p.evaluate(()=>document.querySelectorAll("dialog[open]").length+document.body.className)
   if(now!==did||/〉|보기|목록|선택|정보|ⓘ/.test(t)||!t)await look(name+(tab?" > "+tab:"")+" > "+(t||"(이름 없는 버튼)"))
  }
 }
}
await home();await p.evaluate(()=>document.querySelector("#resetBtn")?.click());await look("설정")
await b.close()
// Contact sheets for the eye.
const {default:sharp}=await import("sharp"),per=24,cols=8,cw=180,ch=Math.round(cw*740/W)
for(let k=0;k<shots.length;k+=per){const part=shots.slice(k,k+per),rows=Math.ceil(part.length/cols)
 await sharp({create:{width:cols*(cw+4),height:rows*(ch+4),channels:3,background:"#fff"}}).composite(await Promise.all(part.map(async([f],i)=>({input:await sharp(f).resize(cw,ch).toBuffer(),left:i%cols*(cw+4),top:Math.floor(i/cols)*(ch+4)})))).jpeg({quality:82}).toFile("/tmp/review/ui-sheet-"+k/per+".jpg")}
const file="ui-audit.json",known=existsSync(file)?JSON.parse(readFileSync(file,"utf8")):{accepted:[]},keys=[...found.keys()].sort()
if(accept){writeFileSync(file,JSON.stringify({about:"Findings of ui-audit.mjs that were looked at and left as they are. Anything not listed here stops the build.",width:W,accepted:keys},null,1));console.log("accepted",keys.length)}
const fresh=keys.filter(k=>!known.accepted.includes(k)),gone=known.accepted.filter(k=>!found.has(k))
console.log("화면",shots.length,"· 찾은 것",keys.length,"· 새로 생긴 것",fresh.length,"· 없어진 것",gone.length,"· 오류",errors.length)
for(const k of fresh)console.log(" -",k,"  ←",found.get(k)[0]);for(const e of new Set(errors))console.log(" ! 오류",e)
if(!accept&&(fresh.length||errors.length))process.exit(1)
