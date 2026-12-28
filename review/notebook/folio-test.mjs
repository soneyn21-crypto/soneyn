import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:360,height:740},reducedMotion:"reduce"})
 p.on("pageerror",e=>console.log(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href+(process.env.THUMBS?"?thumbs":""))
 await p.click("#enter")
 const result=await p.evaluate(async()=>{
   await Promise.all([...steelSheets,...heroSheets,...sheets,...art,...volumes].map(img=>img.decode()))
   const grid=document.createElement("canvas");grid.width=920;grid.height=540
   const c=grid.getContext("2d")
   c.fillStyle="#faf7eb";c.fillRect(0,0,920,540)
   const canvas=document.querySelector("#hero"),ctx=canvas.getContext("2d")
   let total=0
   for(let k=0;k<3;k++){
     state.master=k===2;state.rough=k===0;state.activeTab="skins";renderShop()
     const icons=[...document.querySelectorAll("#shopItems .item-card")]
     for(const [j,name] of ["붓글씨","까마귀","구름 선사","귀면 검귀"].entries()){
       const item=icons.find(it=>it.textContent.includes(name))
       const img=item.querySelector("canvas")
       c.drawImage(img,j*230,k*180,230,230*img.height/img.width)
     }
     if(location.search==="?thumbs")continue
     for(let n=1;n<=battles.length;n++){
       total++
       const {frames,quote}=storyboard(n)
       if(!frames.length&&quote===undefined)throw Error("empty "+n)
       for(const i of frames)if(!Number.isInteger(i)||i>=sceneCaptions.length||i===-41)throw Error("frame "+n)
       illustrate(n)
       if(quote===undefined){
         await new Promise(resolve=>queueMicrotask(resolve))
         if(!ctx.getImageData(130,60,280,140).data.some((x,i)=>i%4===3&&x>64))throw Error("blank "+n)
       }
       if(quote!==undefined)continue
       document.querySelector("#storyStrip button").click()
       if(!ctx.getImageData(0,0,620,300).data.some((x,i)=>i%4===3&&x>64))throw Error("blank panorama "+n)

     }
   }
   return {total,image:grid.toDataURL()}
 })
 console.log(result.total)
 writeFileSync("test-special.png",Buffer.from(result.image.split(",")[1],"base64"))
}finally{await browser.close()}
