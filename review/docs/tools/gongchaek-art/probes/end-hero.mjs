import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:412,height:801}})).newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const r=await p.evaluate(async()=>{const cv=document.createElement('canvas');cv.width=1600;cv.height=1800;const g=cv.getContext('2d');g.fillStyle='#faf7eb';g.fillRect(0,0,1600,1800);let n=0
for(const [id,h] of [['gumiho',22],['gumiho',20],['diaochan',21],['shangxiang',23],['zhurong',24],['gumiho',27]]){Object.assign(state,{mount:true,horse:h,equippedSkin:id,showSkin:true,master:true,rough:false});state.ownedHorses.add(String(h));await warmCoat(id);await foldedArt(h).catch(()=>{});const k=await endingKit();g.drawImage(k.hero,n%2*800,Math.floor(n/2)*600,780,600*780/667);n++}return cv.toDataURL('image/jpeg',.9)})
fs.writeFileSync('/tmp/ui/eh.jpg',Buffer.from(r.split(',')[1],'base64'));await b.close()
