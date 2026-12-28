import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href+(process.env.ROUGH?'#rough':''))
 await p.click('#enter')
 const sheet=await p.evaluate(async()=>{
  await document.fonts.ready
  state.rough=location.hash==="#rough"
  const priority="하후돈 관우 장비 여포 전위 허저 황충 마초 맹획 올돌골 제갈량 유비 방덕 태사자 주창 문앙".split(" ")
  const list=[...officers].sort((a,b)=>priority.indexOf(a.name)-priority.indexOf(b.name))
  list.sort((a,b)=>Number(priority.includes(b.name))-Number(priority.includes(a.name)))
  const canvas=document.createElement("canvas")
  canvas.width=1600;canvas.height=90+Math.ceil(list.length/4)*330
  const c=canvas.getContext("2d")
  c.fillStyle="#faf7eb";c.fillRect(0,0,1600,canvas.height)
  c.strokeStyle="#19489730";c.lineWidth=1
  for(let y=8;y<canvas.height;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(1600,y);c.stroke()}
  c.fillStyle="#194897";c.font="bold 56px Gaegu";c.fillText("삼국지 · 무명전   /   장수 스케치     "+list.length+"인",45,65)
  c.strokeStyle="#bb2334";c.lineWidth=2;c.strokeRect(25,82,1550,2)
  const seen=new Set()
  for(const [i,o] of list.entries()){
    if(!WEAPONS.some(w=>w.id===o.weapon)||!ARMORS.some(w=>w.id===o.armor))throw Error(o.name)
    const signature=[o.hat,o.prop,o.armor,o.weapon,o.mount,o.color].join("/")
    if(seen.has(signature))throw Error("duplicate "+o.name+" "+signature)
    seen.add(signature)
    c.save();c.translate(i%4*400,90+Math.floor(i/4)*330)
    c.strokeStyle="#19489755";c.lineWidth=1.4;c.strokeRect(6,5,390,318)
    c.save();c.translate(245,161);c.scale(-2.99,2.99)
    person(c,0,3,o.weapon,.26,.25,undefined,o.armor,"bare","",o)
    c.restore()
    c.fillStyle="#1c1c24";c.font="bold 38px Gaegu";c.fillText(o.name,25,300)
    c.fillStyle="#194897";c.font="bold 29px Gaegu";c.fillText(o.mark,168,300)
    c.restore()
  }
  for(const b of battles)if(b.officer){
    state.stage=battles.indexOf(b)+1
    preview()
    if((state.crowd&&!rush.foes.some(f=>f.officer?.name===b.officer.name))||page(state.stage).officer.name!==b.officer.name)throw Error(b.title)
    render()
    if(b.entry.number===59&&!page(state.stage).officer.bare)throw Error("armor")
    if(b.entry.number===66&&page(state.stage).officer.mount)throw Error("mount")
  }
  state.stage=battles.findIndex(b=>b.officer?.name==="하후돈")+1
  state.unlocked=state.stage
  menu("solo")
  return canvas.toDataURL().split(",")[1]
 })
 assert.deepEqual(errors,[])
 await writeFile(process.env.ROUGH?"test-officers-rough.png":"test-officers-pen.png",Buffer.from(sheet,"base64"))
 await p.screenshot({path:"test-officer-stage.png"})
 await p.click('#overlayBtn')
 await p.waitForTimeout(260)
 await p.screenshot({path:"test-officer-fight.png"})
 console.log("all officers rendered")
}finally{await browser.close()}

