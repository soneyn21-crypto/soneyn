// 비상 냄비: 지기 직전에 묻는 창을 확인한다. node pot.mjs [저장 앞글자]
import {b,p,ev,wait} from '../nyam-finale/nb.mjs'
const out=process.argv[2]||'/tmp/pot'
await ev(()=>{stdInv.add('revive',2);const s=player;s.board.fill(null);s.board[5]=makeUnit(dish('caprese'),1,1);selected=-1;s.cooks=1;render();stdTurn.start()});await wait(1500)
console.log(await ev(async()=>{const s=player,t=Object.keys(E)[0];let rounds=0;
 for(;rounds<4&&!document.querySelector('dialog.stdPotAsk');rounds++){let n=0;while(!overflow(s.enemies.length)&&n<600){spawn(s,t);n++}s.enemies.forEach(e=>{e.hp=e.max=1e9});for(let i=0;i<12&&!document.querySelector('dialog.stdPotAsk');i++)await new Promise(r=>setTimeout(r,300))}
 return {rounds,ask:!!document.querySelector('dialog.stdPotAsk')?.open,paused,status:s.status,inv:stdInv.get('revive')}}))
await p.screenshot({path:out+'-ask.jpg',type:'jpeg',quality:85})
console.log(await ev(async()=>{const s=player,n0=s.enemies.length;document.querySelector('dialog.stdPotAsk .stdItemGo').click();await new Promise(r=>setTimeout(r,500));
 return {before:n0,after:s.enemies.length,inv:stdInv.get('revive'),paused,status:s.status,banner:!!document.querySelector('.stdRevive')}}))
await p.screenshot({path:out+'-used.jpg',type:'jpeg',quality:85})
await b.close()
