import {createRequire} from "node:module";import fs from "node:fs";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await (await b.newContext({viewport:{width:915,height:412},serviceWorkers:'block'})).newPage()
await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'domcontentloaded'});await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForTimeout(1500)
const out=await p.evaluate(()=>({st:ingredientStage.map((s,i)=>M[i][0]+s).join(' '),tut:tutorialPool.map(r=>r.id).join(' '),
 recs:[...rosterById.values()].map(r=>({id:r.id,name:r.name,need:r.need,role:r.role,skill:r.skill||'',power:r.power,g:nyamUnits.byId[r.id]?.grade,hi:r.highGrade||0,open:r.need.length>1?opensAt(r):0,face:art53.resolve(r.id,false),fixed:!!series53.cards.get(r.id),pantry:!!r.pantry||!RECIPE_POOL.includes(r)})),
 mons:NYAM_SYS_DATA.units.filter(u=>u.kind==='recipe').map(u=>({id:u.id,name:u.name,food:u.foodName,need:u.need,star:u.star,role:u.role,skill:u.skill,range:u.range,art:u.art||''})),
 pools:[1,2,3,5,8,12,20,30,60,90].map(n=>n+':'+RECIPE_POOL.filter(r=>opensAt(r)<=n).length).join(' ')}));
fs.writeFileSync('/tmp/d5.json',JSON.stringify(out));console.log(out.st);console.log(out.tut);console.log(out.pools);await b.close()
