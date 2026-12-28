// node tour-test.mjs : the walk round the lobby (src/tour.ts) on a short and a tall phone and on the black notebook.
// Every stop must ring something on the page, keep its note on the page and off the thing it names, and read in whole lines.
import {chromium} from "playwright-core"
const b=await chromium.launch({executablePath:process.env.CHROME}),bad=[]
for(const [w,h,v] of [[360,640,1],[360,800,1],[412,915,2]]){
 const p=await(await b.newContext({viewport:{width:w,height:h},hasTouch:true})).newPage(),tag=w+"x"+h+" "+v+"권: "
 p.on("pageerror",e=>bad.push(tag+"오류 "+e.message.slice(0,90)))
 await p.goto("http://127.0.0.1:9047/index.html");await p.waitForTimeout(1300)
 await p.evaluate(v=>{if(typeof owner!=="undefined")owner.asked=true;document.querySelector("#enter")?.click();document.querySelectorAll("dialog[open]").forEach(d=>d.close());openVolume(v);lobby()},v);await p.addStyleTag({content:"#ownerBadge,#ownerDesk{display:none!important}"});await p.waitForTimeout(700)
 // An old save is left alone; one that began on the opening pages gets the walk the first time the lobby is whole.
 if(await p.$("#tour"))bad.push(tag+"기존 저장에 저절로 떴다")
 await p.evaluate(()=>{localStorage.setItem(Object.keys(localStorage).find(k=>k.endsWith(".volume"))?.replace(/\.volume$/,".tour")??"notebook.owner.v1.tour","due");lobby()});await p.waitForTimeout(900)
 if(!await p.$("#tour")){bad.push(tag+"첫 로비에서 안 떴다");await p.close();continue}
 const seen=[];for(let n=0;n<30&&await p.$("#tour");n++){await p.waitForTimeout(480)
  const s=await p.evaluate(()=>{const t=document.querySelector("#tour"),pen=t.querySelector(".tourPen").getBoundingClientRect(),note=t.querySelector(".tourNote"),nr=note.getBoundingClientRect(),name=note.querySelector("strong").textContent,para=note.querySelector("p"),hole=t.querySelector(".tourShade").getAttribute("d").split("M")[2].match(/-?[\d.]+/g).map(Number)
   const rg=document.createRange();rg.selectNodeContents(para);const rows=[...rg.getClientRects()],lines=[...new Set(rows.map(r=>Math.round(r.top)))].length,last=rows.filter(r=>Math.round(r.top)===Math.round(rows.at(-1).top)).reduce((a,r)=>a+r.width,0)
   const hx=hole[0],hy=hole[1],hh=hole[2],hw=hole[3],mid=document.elementsFromPoint(hx+hw/2,hy+hh/2).find(e=>!e.closest("#tour"))
   return {name,pen:[pen.left,pen.top,pen.right,pen.bottom].map(Math.round),note:[nr.left,nr.top,nr.right,nr.bottom].map(Math.round),over:nr.top<hy+hh&&nr.bottom>hy,lines,last:Math.round(last),under:(mid?.id||mid?.textContent||"").trim().slice(0,14),skip:t.querySelector(".tourSkip").getBoundingClientRect().height}})
  seen.push(s.name)
  if(s.pen[0]<-2||s.pen[1]<-2||s.pen[2]>w+2||s.pen[3]>h+2)bad.push(tag+s.name+" 동그라미가 화면 밖 "+s.pen)
  if(s.note[0]<0||s.note[1]<0||s.note[2]>w||s.note[3]>h)bad.push(tag+s.name+" 쪽지가 화면 밖 "+s.note)
  if(s.over)bad.push(tag+s.name+" 쪽지가 가리킨 것을 덮음")
  if(s.lines>2||s.lines===2&&s.last<34)bad.push(tag+s.name+" 줄바꿈 "+s.lines+"줄, 끝줄 "+s.last+"px")
  if(s.skip<34)bad.push(tag+"건너뛰기 버튼이 작다")
  if(n===1)await p.screenshot({path:"/tmp/tour-"+w+"-"+v+".png"})
  await p.touchscreen.tap(w/2,h/2)}
 if(seen.length<10)bad.push(tag+"들른 곳이 "+seen.length+"곳뿐: "+seen.join(","))
 if(new Set(seen).size!==seen.length)bad.push(tag+"같은 곳을 두 번")
 if(await p.evaluate(()=>Object.keys(localStorage).some(k=>k.endsWith(".tour")&&localStorage.getItem(k)==="done"))!==true)bad.push(tag+"끝났다는 표시가 없다")
 await p.evaluate(()=>lobby());await p.waitForTimeout(700);if(await p.$("#tour"))bad.push(tag+"한 번 보고도 다시 떴다")
 // Asked for again from the settings, and left with the skip button.
 await p.evaluate(()=>{document.querySelector("#resetBtn").click();document.querySelector("#tourAgain").click()});await p.waitForTimeout(500)
 if(!await p.$("#tour"))bad.push(tag+"설정에서 다시 보기가 안 열린다");else{await p.tap(".tourSkip");if(await p.$("#tour"))bad.push(tag+"건너뛰기가 안 닫는다")}
 console.log(tag+seen.length+"곳 "+seen.join(" · "));await p.close()}
await b.close()
if(bad.length){console.log(bad.join("\n"));process.exit(1)}
console.log("둘러보기 통과")
