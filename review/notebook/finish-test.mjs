import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFile} from "node:fs/promises"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage()
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.click("#enter")
 await p.waitForTimeout(700)
 await p.evaluate(()=>{
   state.master=true;state.rough=false
   const canvas=document.createElement("canvas");canvas.width=420;canvas.height=285
   const c=canvas.getContext("2d")
   function check(name){
     const px=c.getImageData(0,0,420,285).data
     let count=0
     for(let i=3;i<px.length;i+=4){
       if(px[i]<55)continue
       const x=(i>>2)%420,y=Math.floor(i/1680)
       if(x<1||x>418||y<1||y>283)throw Error(name+" edge "+x+","+y)
       count++
     }
     if(count<250)throw Error(name+" missing")
     c.clearRect(0,0,420,285)
   }
   for(let i=0;i<14;i++){
     c.save();c.translate(210,111);c.scale(4.82,4.82);steed(c,.28,i);c.restore();check("horse "+i)
   }
   for(const kind of ["도","검","창","언월도"])for(const scarlet of [false,true]){
     c.save();c.translate(135,142);c.scale(4,4);future(c,kind,scarlet,1);c.restore();check(kind)
   }
 })
 for(const name of ["weapons","horses","duo"]){
 const data=await p.evaluate(name=>{
  state.master=true;state.rough=false
  const a=document.createElement("canvas"), c=a.getContext("2d")
  a.width=1000;a.height=name==="weapons"?1050:name==="horses"?820:300
  c.fillStyle="#faf7eb";c.fillRect(0,0,1000,a.height)
  c.fillStyle="#1948972a";for(let y=10;y<a.height;y+=29)c.fillRect(0,y,1000,1)
  if(name==="weapons"){
    for(let i=0;i<40;i++){
      const element=bookWeapons[i],kind=["검","도","창","언월도"][i%4]
      c.save();c.translate(i%4*250+83,Math.floor(i/4)*105+57);c.fillStyle="#194897";c.font="bold 15px Gaegu";c.fillText(element?.name??kind,-70,-35)
      c.scale(2.53,2.53)
      if(element)weapon(c,element.id);else future(c,kind,i>=36,0)
      c.restore()
    }
  }else if(name==="horses"){
   for(let i=0;i<14;i++){c.save();c.translate(i%4*250+120,Math.floor(i/4)*205+71);c.scale(3.48,3.48);steed(c,0,i);c.restore()}
  }else{
   for(let i=0;i<4;i++){c.save();c.translate(i*250+91,157);c.scale(2.73,2.73)
    if(i===1)person(c,0,0,"axe",0,0,undefined,"","bare","도끼병")
    else if(i===2)person(c,0,3,"skyji",0,0,undefined,"lu","bare","",officers.find(o=>o.name==="여포"))
    else person(c,i===0?30:29,0,i===0?"moon":"leaf")
    c.restore()}
  }
  return a.toDataURL().split(",")[1]
 },name)
 await writeFile("test-finish-"+name+".png",Buffer.from(data,"base64"))
 }
}finally{await browser.close()}
