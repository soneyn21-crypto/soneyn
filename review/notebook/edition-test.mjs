import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage()
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter");await p.click("#store")
 for(const type of ["looks","steel","actors"]){
 const data=await p.evaluate(async type=>{
 await Promise.all([...steelSheets,...heroSheets,...sheets,costumes,...kitImages].map(img=>img.decode()))
 const looks=type!=="steel",list=looks?SKINS:WEAPONS,cols=looks?6:8,w=looks?166:136,h=looks?130:106
 const pad=document.createElement("canvas");pad.width=cols*w;pad.height=h*Math.ceil(list.length/cols)
 const ctx=pad.getContext("2d")
 ctx.fillStyle="#faf7eb";ctx.fillRect(0,0,pad.width,pad.height)
 const hashes=new Set(),bad=[]
 for(const [i,item] of list.entries()){
   const k=document.createElement("canvas");k.width=600;k.height=468
   const c=k.getContext("2d",{willReadFrequently:true})
   for(const mode of ["rough","detail","master"]){
     state.rough=mode==="rough";state.master=mode==="master"
     c.clearRect(0,0,600,468)
     if(type==="actors"){c.save();c.translate(205,290);c.scale(5,5);person(c,i,0,"han",0);c.restore()}else if(looks)fitSkin(c,i,"han");else drawItem(c,item.id)
     const a=c.getImageData(0,0,600,468).data
     let hash=0,count=0,border=0
     for(let j=3;j<a.length;j+=4)if(a[j]>60){
       hash=(Math.imul(hash,31)+j+a[j])|0;count++
       if(j<2400||j>=a.length-2400||j%2400===3||j%2400===2399)border++
     }
     if(count<500||type!=="actors"&&hashes.has(i+":"+hash)||mode==="master"&&border)bad.push([item.id,mode,count,border])
     hashes.add(i+":"+hash)
   }
   ctx.drawImage(k,i%cols*w,Math.floor(i/cols)*h,w,h)
 }
 return {png:pad.toDataURL().split(",")[1],n:list.length,bad}
 },type)
 writeFileSync("test-"+type+".png",Buffer.from(data.png,"base64"))
 console.log(type,data.n,data.bad);assert.deepEqual(data.bad,[])
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}
