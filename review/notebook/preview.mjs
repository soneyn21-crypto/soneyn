import {chromium} from 'playwright-core'
import {writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 await page.addInitScript(()=>{
   const connect=AudioNode.prototype.connect
   AudioNode.prototype.connect=function(target,...rest){
     if(target instanceof AudioDestinationNode){
       window.recordAudio=this.context.createMediaStreamDestination()
       connect.call(this,window.recordAudio)
     }
     return connect.call(this,target,...rest)
   }
 })
 await page.goto(pathToFileURL('notebook_game.html').href)
 await page.click('#overlayBtn')
 const data=await page.evaluate(async()=>{
   const video=document.querySelector('#gameCanvas').captureStream(60)
   video.addTrack(window.recordAudio.stream.getAudioTracks()[0])
   const recorder=new MediaRecorder(video,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:5500000})
   const parts=[]
   recorder.ondataavailable=e=>parts.push(e.data)
   const result=new Promise(resolve=>recorder.onstop=async()=>{
     const file=new Blob(parts,{type:'video/webm'})
     const reader=new FileReader()
     reader.onload=()=>resolve(reader.result)
     reader.readAsDataURL(file)
   })
   const wait=ms=>new Promise(r=>setTimeout(r,ms))
   const seen=[]
   recorder.start()
   for(const [id,type] of [['cutter','clash'],['axe','back'],['dragon','clash'],['dragon','back']]){
     state.equippedWeapon=id
     state.equippedSkin=id==='dragon'?'awakened':'doodle'
     start()
     const a=state.player,b=state.enemy
     const duel=type==='clash'
     Object.assign(a,{x:duel?103:102,y:duel?377:360})
     Object.assign(b,{x:duel?277:225,y:duel?203:235,aiCd:6})
     b.y-=0
     await wait(390)
     AudioFX.dash()
     launch(a,b.x-a.x,b.y-a.y)
     if(duel)launch(b,a.x-b.x,a.y-b.y)
     else {b.aiCd=.398;aim=-.9}
     await wait(640)
     seen.push(hit?.kind)
     await wait(630)
   }
   recorder.stop()
   return {src:await result,seen}
 })
 console.log(data.seen)
 await writeFile('combat.webm',Buffer.from(data.src.split(',')[1],'base64'))
 const check=await page.evaluate(async src=>{
   const v=document.createElement('video')
   v.src=src
   await v.play()
   await new Promise(r=>setTimeout(r,1000))
   return [v.videoWidth,v.videoHeight,v.webkitAudioDecodedByteCount,v.webkitVideoDecodedByteCount]
 },data.src)
 console.log(check)
}finally{await browser.close()}

