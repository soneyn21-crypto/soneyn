import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await b.newPage();await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500)
console.log(await p.evaluate(()=>{const names=['기본','정예','희귀','영웅','전설'],out=[];for(let g=0;g<6;g++){const l=WEAPONS.filter(w=>g===5?legendary.has(w.id):w.grade===g).sort((a,b)=>a.atk-b.atk);if(!l.length)continue;out.push((names[g]??'명검')+' 공격 '+l[0].atk+'~'+l.at(-1).atk+' 평균 '+(l.reduce((n,w)=>n+w.atk,0)/l.length).toFixed(0)+' · 방어 '+Math.min(...l.map(w=>w.def))+'~'+Math.max(...l.map(w=>w.def)));out.push('   '+l.map(w=>w.id+' '+w.atk+'/'+w.def+'/'+w.recovery).join('  '))}
 const o=WEAPONS.filter(w=>w.grade<0&&!legendary.has(w.id));out.push('보관 '+o.map(w=>w.id+' '+w.atk).join(' '));out.push('갑옷 '+ARMORS.map(a=>a.name+' '+a.def+'/'+a.price).join(' · '));out.push('방패 '+SHIELDS.map(a=>a.name+' '+a.def+'/'+a.price).join(' · '));return out.join('\n')}))
await b.close()
