import {writeFileSync} from 'node:fs'
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.click('#enter')
 await p.click('#store')
 const sets=await p.evaluate(()=>{
   state.coins=10000
   return ['skins','trails'].map(tab=>{
     document.querySelector('[data-tab='+tab+']').click()
     const ids=[...document.querySelectorAll('.item-card')].map(c=>c.dataset.item)
     for(const id of ids){document.querySelector('[data-item='+id+']').click();document.querySelector('#confirmBuy')?.click();document.querySelector('#wearNow')?.click();document.querySelector('#checkout')?.remove()}
     return ids
   })
 })
 await p.click('[data-tab=skins]');await p.click('[data-item=oni]');await p.click('[data-tab=trails]')
 await p.click('[data-item=shadow]')
 await p.reload()
 await p.click('#enter')
 assert.deepEqual(await p.evaluate(()=>[state.equippedSkin,state.equippedTrail]),['oni','shadow'])
 const result=await p.evaluate(([skins,trails])=>{
   state.showSkin=true;state.stage=1;menu("solo");start()
   const f=state.player,c=document.querySelector('#gameCanvas').getContext('2d')
   const hashes=new Set()
   let count=0
   function sample(){
     render()
     return c.getImageData(100,730,258,200).data
   }
   for(const d of [22,160])for(const skin of skins){
     state.equippedSkin=skin
     const effects=new Set()
     for(const trail of trails){
       state.equippedTrail=trail
       f.hitFlash=d===22?.16:0
       launch(f,d,0,560,getStats().weapon)
       f.dashTime=.26
       const a=sample()
       f.dashTime=0
       const o=sample()
       let n=0,h=0
       for(let i=0;i<a.length;i++)if(a[i]!==o[i]){n++;h=(h*31+a[i]+i)|0}
       if(n<100)throw Error([skin,trail,d,n].join(' '))
       effects.add(h)
       if(trail==='shadow'&&d===160)hashes.add(h)
       count++
     }
     if(effects.size!==6)throw Error(skin)
   }
   state.equippedSkin='oni';state.equippedTrail='shadow'
   launch(f,160,0,560,getStats().weapon)
   state.paused=true;render()
   return [count,hashes.size,c.canvas.toDataURL()]
 },sets)
 writeFileSync('view-dash.png',Buffer.from(result.pop().split(',')[1],'base64'))
 console.log(result)
 assert.deepEqual(result,[372,31])

}finally{await b.close()}
