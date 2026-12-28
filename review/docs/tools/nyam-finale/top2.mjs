import {b,p,ev,wait} from './nb.mjs'
const list=(process.argv[2]||Array.from({length:25},(_,i)=>76+i).join()).split(',').map(Number),T=(process.argv[3]||'.3,.6').split(',').map(Number),out=process.argv[4]||'/tmp/top'
await ev(()=>{const s=player;s.board.fill(null);s.board[5]=makeUnit(dish('caprese'),1,1);selected=-1;s.cooks=1;render();stdTurn.start()});await wait(1500);console.log(await ev(()=>{const s=player;const t=Object.keys(E).slice(0,3);for(let i=0;i<24;i++)spawn(s,t[0]);s.enemies.forEach((e,i)=>{e.d=e.d+8+i*3.1});return t.join()+' '+s.enemies.length}))
console.log(await ev(()=>[playing,paused,player.enemies.length,player.board.length,JSON.stringify(Object.keys(player.enemies[0]||{})).slice(0,400)].join(' ')))
for(const n of list){
 const r=await ev(async n=>{const s=player,id='r'+String(n).padStart(3,'0');s.board.fill(null);const key='caprese';s.linkedCards={...s.linkedCards,[key]:id};s.board[5]=makeUnit(dish(key),+(process.env.GRADE||5),1);render();
  s.life=s.lives=99;for(const e of s.enemies){e.hp=e.max=1e9;}
  return [art53.resolve(key),nyamSys.byId[id].name].join()},n)
 await ev(n=>globalThis.finale?.warm(n),n);await wait(900)
 let i=0;for(const t of T){const q=await ev(async t=>{const s=player;const alive=s.enemies.filter(e=>e.d>12);const e=alive[Math.floor(alive.length/2)]||s.enemies[0];if(!e)return 'no enemy';const host=document.querySelector('#enemies').getBoundingClientRect(),u=s.board[5];
   const spec=skillRange.describe(dish(u.id),u.grade);const cell=document.querySelectorAll('#grid>*')[5].getBoundingClientRect();window.__cast=1;
   const x=(cell.x+cell.width/2-host.x)/host.width*100,y=(cell.y+cell.height/2-host.y)/host.height*100;const pp=art53.paintPoint(e,50,50);
   const w=9,h=22;stdBattleFx.rangeCast(5,u,{...spec,x,y,w,h,cx:(pp?.[0]??50),cy:(pp?.[1]??50),d:e.d,uid:e.uid,angle:0},s.enemies.slice(0,8));await new Promise(r=>setTimeout(r,810*t));return spec.kind+' '+stdBattleFx.tier(u.id,u.grade)},t);if(!i)console.log(n,r,q);await p.screenshot({path:`${out}${n}_${i++}.png`,type:'png'});await wait(1100)}
}
await b.close()
