// node home-test.mjs : the last page of volume two. The reader's own name is written (asked for when the cover is blank),
// the closing film plays to its end, and the list of names then offers the film again. Pictures: /tmp/home-*.png
import {chromium} from "playwright-core"
const b=await chromium.launch({executablePath:process.env.CHROME});let bad=0
const ok=(n,v,more="")=>{console.log((v?"ok ":"틀림 ")+n+(more?"  "+more:""));if(!v)bad++}
for(const named of [true,false]){
 const p=await(await b.newContext({viewport:{width:390,height:800},hasTouch:true,serviceWorkers:"block"})).newPage(),errors=[];p.on("pageerror",e=>errors.push(e.message.slice(0,160)))
 await p.addInitScript(n=>{for(const k of ["duel","owner"])localStorage.setItem("notebook."+k+".v1.cover",JSON.stringify(n?{home:"***",name:"***",asked:true}:{asked:true}))},named)
 await p.goto("http://127.0.0.1:9047/index.html");await p.waitForTimeout(2500)
 const tag=named?"이름 있음":"표지 빈칸"
 await p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());openMine(goHome)});await p.waitForTimeout(600)
 // one tap finishes the handwriting
 await p.mouse.click(195,300);await p.waitForTimeout(900)
 if(!named){ok(tag+": 이름을 묻는다",await p.evaluate(()=>{const i=document.querySelector(".nightAsk");return !!i&&!i.hidden}));await p.screenshot({path:"/tmp/home-ask.png"})
  await p.click("#nightPartWith .nightGo");await p.waitForTimeout(300);ok(tag+": 빈 이름으로는 못 넘어간다",await p.evaluate(()=>!!document.querySelector(".nightAsk")))
  await p.fill(".nightAsk","솔이");await p.click("#nightPartWith .nightGo");await p.waitForTimeout(500);ok(tag+": 표지에도 적힌다",await p.evaluate(()=>["duel","owner"].some(k=>JSON.parse(localStorage.getItem("notebook."+k+".v1.cover")).name==="솔이")&&document.querySelector("#bookName").textContent==="솔이"))}
 await p.screenshot({path:"/tmp/home-write0-"+(named?1:0)+".png"})
 const box=await p.locator("#nightPartWith canvas").boundingBox();for(let i=0;i<(named?3:2);i++){await p.mouse.click(box.x+box.width/2,box.y+box.height/2);await p.waitForTimeout(700)}
 ok(tag+": 이름을 다 쓰면 되찾았다고 한다",await p.evaluate(()=>/되찾았다|다음으로/.test(document.querySelector("#nightPartWith small")?.textContent??"")&&document.querySelector("#nightPartWith canvas").classList.contains("lit")));await p.screenshot({path:"/tmp/home-write1-"+(named?1:0)+".png"});await p.waitForTimeout(900)
 await p.mouse.click(195,120);await p.waitForTimeout(1500)
 ok(tag+": 마지막 영상이 뜬다",await p.evaluate(()=>!!document.querySelector("#ending canvas")&&!document.querySelector("#nightPartWith")));await p.waitForTimeout(2500);await p.screenshot({path:"/tmp/home-film-"+(named?1:0)+".png"})
 ok(tag+": 영상에 그림이 있다",await p.evaluate(()=>{const c=document.querySelector("#ending canvas"),d=c.getContext("2d").getImageData(0,300,720,500).data;let n=0;for(let i=0;i<d.length;i+=40)if(d[i]>90)n++;return n>300}))
 await p.click("#ending button:has-text('건너뛰기')");await p.waitForTimeout(900)
 ok(tag+": 끝나면 적은 이름 목록",await p.evaluate(()=>!!document.querySelector("#nightNames")&&!document.querySelector("#ending")))
 ok(tag+": 오류 없음",!errors.length,errors.join(" / "));await p.close()
}
// Once volume two is finished the list of names offers the film again.
{const p=await(await b.newContext({viewport:{width:390,height:800},hasTouch:true,serviceWorkers:"block"})).newPage()
 await p.addInitScript(()=>{for(const k of ["duel","owner"]){localStorage.setItem("notebook."+k+".v1.v2",JSON.stringify({page:651,names:[1,2,3],stroke:0,tier:0,pages:[651,1,1,1]}));localStorage.setItem("notebook."+k+".v1.cover",JSON.stringify({name:"***",asked:true}))}})
 await p.goto("http://127.0.0.1:9047/index.html");await p.waitForTimeout(2500)
 await p.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());openNames(nightGo,()=>{},goHome)});await p.waitForTimeout(500);await p.screenshot({path:"/tmp/home-names.png"})
 ok("끝낸 뒤: 다시 보기 버튼",await p.evaluate(()=>[...document.querySelectorAll("#nightNames button")].some(b=>/마지막 장 다시 보기/.test(b.textContent))))
 await p.click("#nightNames button:has-text('마지막 장 다시 보기')");await p.waitForTimeout(1200);ok("끝낸 뒤: 다시 보기가 영상을 연다",await p.evaluate(()=>!!document.querySelector("#ending canvas")));await p.close()}
await b.close();console.log(bad?"2권 마지막 장 "+bad+"곳 틀림":"2권 마지막 장 통과");process.exit(bad?1:0)
