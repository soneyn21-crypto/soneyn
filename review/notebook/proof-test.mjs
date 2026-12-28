import {chromium} from 'playwright-core'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({reducedMotion:"reduce"})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 await p.evaluate(async()=>{await Promise.all([...sheets,...volumes,...art].map(x=>x.decode()))})
 for(const type of ["book","items","study","doodle"]){
 const data=await p.evaluate(type=>{
 const a=document.createElement("canvas")
 const book=type==="book",w=book?128:86,h=book?64:70
 a.width=book?w*10:w*12;a.height=book?h*15:h*14
 const c=a.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,a.width,a.height)
 if(book){
 const ids=[...Array.from({length:116},(_,i)=>i),...vignettes.map(v=>-1-v[2])]
 for(const [j,id] of ids.entries()){
 const r=id>=0?cell(id):region(-1-id,null,quoteArt(-1-id))
 c.save();c.translate(j%10*w,Math.floor(j/10)*h);frameArt(c,r,w,h,id);c.restore()
 }
 }else{
 state.master=type==="items";state.rough=type==="doodle"
 let j=0
 for(const tab of ["skins","weapons","armor","shields","horses","trails","parts"]){
 state.activeTab=tab;renderShop()
 for(const canvas of document.querySelectorAll("#shopItems .item-card canvas:not(.demo)")){
 const k=Math.min((w-4)/canvas.width,(h-4)/canvas.height)
 c.drawImage(canvas,j%12*w,Math.floor(j/12)*h,canvas.width*k,canvas.height*k);j++
 }
 }
 }
 return a.toDataURL()
 },type)
 writeFileSync("test-"+type+"-proof.png",Buffer.from(data.split(",")[1],"base64"))
 }
}finally{await b.close()}
