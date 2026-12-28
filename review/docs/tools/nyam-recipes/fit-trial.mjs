import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await (await b.newContext({viewport:{width:915,height:412},serviceWorkers:'block'})).newPage()
await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'domcontentloaded'});await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForTimeout(1500)
const out=await p.evaluate(()=>{const AL={빵:'밀가루',면:'라면 면',소시지:'돼지고기',고추:'고추장'};
 const mons=NYAM_SYS_DATA.units.filter(u=>u.kind==='recipe'),recs=[...rosterById.values()];
 const rn=r=>r.need.map(i=>M[i][0]),un=u=>u.need.map(n=>AL[n]||n);
 const home=new Map(),used=new Set();for(const u of mons)if(u.art&&rosterById.has(u.art)){home.set(u.art,u);used.add(u.id)}
 const pairs=[];for(const r of recs){if(home.has(r.id))continue;const a=rn(r);for(const u of mons){if(used.has(u.id))continue;const c=un(u),common=c.filter(n=>a.includes(n)).length;if(!common)continue;
  const all=new Set([...a,...c]).size;pairs.push([common/all+(a.includes(c[0])?.15:0)+(r.name===u.foodName?2:0)-Math.abs((r.highGrade?6:0)-(u.star>=6?6:0))*.02,r,u])}}
 pairs.sort((x,y)=>y[0]-x[0]);for(const [s,r,u] of pairs){if(home.has(r.id)||used.has(u.id))continue;home.set(r.id,u);used.add(u.id);r._s=s}
 return {rows:recs.map(r=>{const u=home.get(r.id);return r.name+'['+rn(r).join('+')+'] ⇒ '+(u?u.name+'('+u.foodName+':'+u.need.join('+')+')★'+u.star+' '+(r._s?.toFixed(2)??'고정'):'— 없음')}),left:mons.filter(u=>!used.has(u.id)).map(u=>u.name+'('+u.foodName+':'+u.need.join('+')+')★'+u.star)}});
console.log(out.rows.join('\n'));console.log('남은 요리몬',out.left.length,out.left.join(' / '));await b.close()
