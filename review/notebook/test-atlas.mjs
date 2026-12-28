import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:780},reducedMotion:'reduce'})
await p.goto(pathToFileURL('notebook_game.html').href)
await p.click('#enter')
await p.evaluate(async()=>{await Promise.all([...art,...volumes,...vows,...vignettes.map(v=>quoteArt(v[2]))].map(i=>i.decode()))})
for(let k of [-1,0,1,2,3]){
const img=await p.evaluate(k=>{
let grid=document.createElement("canvas"),w=128,h=86;grid.width=10*w;grid.height=(k<0?5:10)*h
let c=grid.getContext("2d");c.fillStyle="#fffdf4";c.fillRect(0,0,grid.width,grid.height)
for(let j=0;j<100;j++){
 let id=k<0?-1-j:k*100+j;if(id>=388||id<0&&!vignettes.some(v=>v[2]===j))continue
 const {sheet,x,y,sw,sh}=id<0?region(j,null,quoteArt(j)):cell(id)
 c.save();c.translate(j%10*w,Math.floor(j/10)*h)
 c.drawImage(sheet,x,y,sw,sh,0,0,128,76)
 c.fillStyle='#b00';c.font='bold 11px Arial';c.fillText(id,1,85)
 c.restore()
}
return grid.toDataURL()
},k)
writeFileSync('test-atlas'+k+'.png',Buffer.from(img.split(',')[1],'base64'))
}
}finally{await browser.close()}
