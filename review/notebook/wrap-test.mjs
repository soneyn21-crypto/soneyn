import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({isMobile:true,hasTouch:true})
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter");await p.tap("#store")
await p.waitForTimeout(450)
await p.evaluate(()=>document.fonts.ready)
await p.addStyleTag({content:".item-card,.gradeSeal{transform:none!important}"})
const issues=new Set()
for(const style of ["detail","rough","master"]){await p.evaluate(style=>{state.master=style==="master";state.rough=style==="rough";document.body.classList.toggle("rough",state.rough)},style)
for(const tab of ["skins","weapons","armor","parts","shields","horses","trails"]){
 await p.evaluate(tab=>{state.activeTab=tab;renderShop()},tab)
 for(const width of [320,360,375,390,430]){
 await p.setViewportSize({width,height:780})
 const result=await p.evaluate(()=>{
 const bad=[]
 for(const el of document.querySelectorAll(".item-name,.item-meta,.item-price,.handling,.signature,.hunt")){
  if(!el.offsetWidth)continue
  if(el.scrollWidth>el.clientWidth+1)bad.push("overflow "+el.textContent)
  const lines=new Map(),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=new Range()
  while(walker.nextNode()){
   const n=walker.currentNode
   if(n.parentElement.closest(".gradeSeal")||n.parentElement.closest(".hunt")&&el.className!=="hunt")continue
   for(let i=0;i<n.length;i++){
    range.setStart(n,i);range.setEnd(n,i+1)
    const box=range.getBoundingClientRect()
    if(!box.width)continue
    const key=Math.round(box.top)
    lines.set(key,(lines.get(key)||"")+n.data[i])
   }
  }
  const rows=[...lines.values()].map(x=>x.trim()).filter(Boolean)
  if(rows.length>1&&rows.some(x=>x.length<=2||x.startsWith("·")))bad.push(rows.join("|"))
  if(el.matches(".item-meta,.item-name")&&rows.length>1)bad.push("short "+rows.join("|"))
 }
 return [...new Set(bad)]
 })
 result.forEach(x=>issues.add(x))
 if(tab==="skins"&&width===360&&style==="detail")await p.locator('[data-item=whiteDragon]').screenshot({path:'test-whiteDragon.png'})
 }
}
}
console.log("issues",issues.size,[...issues].slice(0,40))
assert.equal(issues.size,0)
}finally{await b.close()}
