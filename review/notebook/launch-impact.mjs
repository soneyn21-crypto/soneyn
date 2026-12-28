import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const out='./codex_out/gongchaek_launch/'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
 await p.addInitScript(()=>{window.pulses=[];navigator.vibrate=v=>window.pulses.push(v)})
 await p.goto(pathToFileURL('notebook_game.html').href)
 await p.tap('#enter')
 const shots=[],err=[]
 p.on('pageerror',e=>err.push(e.message))
 await p.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await p.waitForTimeout(160)
 for(const n of [5,10]){
 for(const key of ['tell','counter']){
 const r=await p.evaluate(([n,key])=>{
   state.difficulty=0;state.mode="solo";state.stage=n;state.unlocked=n;afterKO=undefined;deployNext()
   if(device.open)device.close()
   interlude.hidden=true;breathe=0;reel=[]
   const f=state.enemy,u=state.player
   let aim=null,frames=0
   for(let i=0;i<1500;i++){
    state.time+=1/120;update(1/120)
    if(duelAI.tell>0){
     if(aim===null)aim=duelAI.angle
     if(aim!==duelAI.angle)throw Error('aim changed')
     frames++
     if(key==='counter'&&duelAI.tell>.61&&duelAI.tell<.625&&u.dashTime<=0)fireBlade(u.x>190?-125:125,0,0)
    }else aim=null
    if(key==='tell'&&(n===5?duelAI.warning:duelAI.tell)>.6||key==='counter'&&duelAI.recover>.05&&f.dashTime<=0)break
   }
   render()
   return {n,key,frames,warning:duelAI.warning,tell:duelAI.tell,recover:duelAI.recover,hp:u.hp,clean:duelAI.untouched}
 },[n,key])
 shots.push(r)
 await p.screenshot({path:out+'shots/'+n+'-'+key+'.png'})
 }}
 const hit=await p.evaluate(()=>{
   const list=[]
   state.haptic=true;state.crowd=0;state.mode="solo";state.stage=5
   for(const [name,damage,charge] of [['tap',12,0],['charged',60,1],['finisher',98,1]]){
    state.texts=[];state.hitstop=0;state.time+=1;state.player.charge=charge;state.player.shot++
    effects({x:190,y:298,angle:-1.28,by:0,damage,other:0,kind:'hit',detail:name==='finisher'?'간파':undefined},false,name==='finisher')
    list.push([name,state.hitstop,window.pulses.at(-1)])
   }
   render()
   return list
 })
 await p.screenshot({path:out+'shots/impact.png'})
 console.log(shots,hit,err)
 assert.ok(hit[0][1]<hit[1][1]&&hit[1][1]<=hit[2][1])
 assert.deepEqual(err,[])
 fs.writeFileSync(out+'impact.json',JSON.stringify({shots,hit,err},null,2))
}finally{await b.close()}
