import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
const folder=process.env.TEMP+'/gong-impact-film/',out='./codex_out/gongchaek_launch/'
fs.mkdirSync(folder,{recursive:true})
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1.6})
 await p.clock.install({time:new Date("2026-12-20T05:00:00Z")})
 await p.clock.pauseAt(new Date("2026-12-20T05:00:01Z"))
 await p.addInitScript(()=>{let seed=8241;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)})
 await p.goto(pathToFileURL('notebook_game.html').href)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(1250)
 await p.tap('#enter')
 await p.clock.runFor(750)
 await p.evaluate(()=>{
   state.difficulty=0;state.master=true;state.rough=false;state.stage=state.unlocked=10;state.mode='solo'
   state.ownedWeapons.add('leaf');state.equippedWeapon="leaf";state.ownedArmor.add('paper');state.equippedArmor="paper"
   deployNext();if(device.open)device.close()
 })
 let down=false,first=0,wait=0,i=0
 const events=[]
 for(;i<325;i++){
   const data=await p.evaluate(()=>{
    const u=state.player,f=rush.foes.filter(f=>f.hp>0).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0]
    return [u.x,u.y,f?.x,f?.y,duelAI.tell,duelAI.angle,u.hp,state.hitstop,!!afterKO,duelAI.recover,u.shot]
   })
   const [x,y,tx,ty,tell,a,hp,stop,done]=data
   if(done&&i>20)break
   if(i>=wait&&tx!=null){
    if(!down){await p.mouse.move(195,427);await p.mouse.down();down=true;first=i}
    let angle=Math.atan2(ty-y,tx-x),dodge=tell>.56&&tell<.86
    if(dodge){angle=a+Math.PI/2;if((190-x)*Math.cos(angle)+(290-y)*Math.sin(angle)<0)angle+=Math.PI}
    await p.mouse.move(195-139*Math.cos(angle),427-139*Math.sin(angle))
    if((dodge||i-first>=24)&&stop<=0){await p.mouse.up();down=false;wait=i+8}
   }
   events.push(data)
   await p.clock.runFor(40)
   await p.screenshot({type:"jpeg",quality:93,path:folder+String(i).padStart(4,"0")+".jpg"})
 }
 fs.writeFileSync(out+"hits.json",JSON.stringify(events))
 const ff=process.env.FFMPEG||process.env.TEMP+'/gong-video/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
 execFileSync(ff,['-loglevel','error','-y','-framerate','25','-i',folder+'%04d.jpg','-frames:v',String(i),'-vf','scale=624:1350','-pix_fmt','yuv420p','-vcodec','libx264','-preset','veryfast','-movflags','+faststart',out+'impact-play.mp4'])
 console.log(i,events.at(-1))
}finally{await b.close()}
