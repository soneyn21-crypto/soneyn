import {chromium} from 'playwright-core'
import {execFileSync} from 'node:child_process'
import sharp from 'sharp'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const frames=[]
 for(const old of [true,false]){
  const p=await browser.newPage({viewport:{width:360,height:780},deviceScaleFactor:3,isMobile:true,hasTouch:true})
  if(old)await p.route('https://gongchaek-duel.vercel.app/',r=>r.fulfill({contentType:'text/html',body:execFileSync('git',['show','ff798ed:notebook_game.html'],{maxBuffer:120000000})}))
  await p.goto('https://gongchaek-duel.vercel.app/')
  await p.tap('#enter')
  await p.evaluate(async()=>{
   await new Promise(r=>setTimeout(r,750))
   Object.assign(state,{mode:'solo',stage:568,unlocked:568,master:true,rough:false,mount:true,horse:1,showSkin:true,equippedSkin:"guise7",equippedWeapon:"skyji"})
   state.ownedHorses.add('1');state.ownedWeapons.add('skyji');state.ownedSkins.add('guise7')
   menu('solo');start();device.close();state.paused=true;state.time=2;resizeCanvas()
   Object.assign(state.player,{x:170,y:389,dashTime:0,facing:1,vx:0,vy:0});render()
  })
  await p.waitForTimeout(600)
  await p.evaluate(()=>{resizeCanvas();render()});const box=await p.locator('#gameCanvas').boundingBox()
  console.log(box);await p.screenshot({path:"test-mount-"+old+".png"});const buf=await p.screenshot({clip:{x:box.x+box.width*.447-76,y:box.y+box.height*.67-82,width:165,height:155}})
  frames.push({input:buf,top:0,left:old?0:499})
  await p.close()
 }
 await sharp({create:{width:994,height:465,channels:3,background:'#194897'}}).composite(frames).png().toFile('test-mount-comparison.png')
}finally{await browser.close()}
