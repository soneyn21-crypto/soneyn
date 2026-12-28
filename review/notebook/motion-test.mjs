import {chromium} from "playwright-core"
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 const data=await p.evaluate(async()=>{
   await Promise.all([...sheets,...heroSheets].map(im=>im.decode()))
   state.stage=1;state.mode="solo";menu("solo");start()
   state.master=true;state.rough=false;state.showSkin=true;state.equippedSkin="oni"
   const out=document.createElement('canvas');out.width=1050;out.height=1500
   const g=out.getContext('2d'),c=document.getElementById('gameCanvas').getContext('2d')
   g.fillStyle="#faf7eb";g.fillRect(0,0,1050,1500)
   const f=state.player
   for(const [i,id] of ["han","moon","skyji","serpent","silver","qing"].entries()){
    state.equippedTrail=["plain","tide","scarlet","sumi","storm","shadow"][i]
    state.equippedWeapon=id
    for(let k=0;k<2;k++){
      state.mount=!!k;state.horse=[0,1,3,4,6,7][i];state.ownedHorses.add(String(state.horse))
      launch(f,160,0,560,getStats().weapon)
      for(let j=0;j<=10;j++){
        state.time=j/60;Object.assign(f,{x:105+j*9,y:230,vx:540,vy:0,facing:1,squash:1,dashTime:.42-j/60})
        c.save();c.resetTransform();c.clearRect(0,0,c.canvas.width,c.canvas.height);c.scale(2,2)
        if(j||!k)drawFighter(f,true,true)
        drawFighter(f,true);c.restore()
        if(j===10)g.drawImage(c.canvas,144,330,525,250,k*525,i*250,525,250)
      }
    }
   }
   return out.toDataURL()
 })
 writeFileSync('test-strides.png',Buffer.from(data.split(',')[1],'base64'))
}finally{await browser.close()}
