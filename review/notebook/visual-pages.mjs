import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync,readFileSync} from "node:fs"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:780},reducedMotion:'reduce'})
await p.goto(pathToFileURL('notebook_game.html').href)
await p.click('#enter')
await p.evaluate(async()=>{
window.requestAnimationFrame=f=>f.name==='frame'?setTimeout(()=>f(performance.now()),0):0;await Promise.all(vignettes.map(v=>quoteArt(v[2]).decode()))
await Promise.all([...art,...volumes,...vows,...steelSheets,...heroSheets,...sheets].map(i=>i.decode()))
menu("solo");Object.assign(state,{unlocked:650,mode:"solo",master:true})
})
const data=JSON.parse(readFileSync('campaign-run.json'))
for(let k=0;k<26;k++){
const img=await p.evaluate(async rows=>{
let grid=document.createElement("canvas"),w=284,h=320;grid.width=5*w;grid.height=5*h
let c=grid.getContext("2d");c.fillStyle="#fffdf4";c.fillRect(0,0,grid.width,grid.height)
for(const [j,r] of rows.entries()){
 const n=r.n,b=battles[n-1]
 state.stage=n;deployNext();device.close();render()
 c.save();c.translate(j%5*w,Math.floor(j/5)*h);c.strokeStyle="#bba";c.strokeRect(0,0,w,h)
 c.drawImage(document.querySelector('#gameCanvas'),211,1,72,114)
 const pics=[],texts=[]
 const take=()=>{let el=document.querySelector('#hero'),id=+el.dataset.art;if(!pics.some(x=>x.id===id)){let temp=document.createElement('canvas');temp.width=210;temp.height=120;if(id<0){const {sheet,x,y,sw,sh}=region(-1-id,null,quoteArt(-1-id));temp.getContext('2d').drawImage(sheet,x,y,sw,sh,0,0,210,120);texts.push(vignettes.find(v=>v[2]===-1-id)?.slice(4).join(' ')||'')}else temp.getContext('2d').drawImage(el,0,0,210,120);pics.push({id,temp})}texts.push(document.querySelector('#story').textContent)}
 for(let finish of b.final?[false,true]:[false]){
 illustrate(n,n===650&&finish,finish);await new Promise(r=>setTimeout(r,8));take()
 let count=+document.querySelector('#storyStrip small')?.textContent.split('/').at(-1)||1
 for(let a=1;a<count;a++){document.querySelectorAll('#storyStrip button')[1].click();await new Promise(r=>setTimeout(r,5));take()}
 }
 const width=210/pics.length
 pics.forEach(({id,temp},i)=>{let height=Math.min(86,width*.65);c.drawImage(temp,i*width,18,width,height);c.font='10px Arial';c.fillStyle='#000';c.fillText(id,i*width+1,105)})
 c.fillStyle='#102051';c.font='bold 12px Malgun Gothic';c.fillText(n+' '+b.entry.title+'·'+b.title,3,14,207)
 c.fillStyle='#9b1929';c.font='11px Malgun Gothic';c.fillText([r.leader&&'적 '+r.leader,r.actor&&'우 '+r.actor,r.place,r.order,r.site,r.units.join('').replaceAll('병','')].filter(Boolean).join(' '),23,115,255)
 let y=128
 for(let line of [...new Set([r.story,...texts,sayings.get(n)?.line].filter(Boolean))]){
 c.fillStyle=line===r.story?'#111':'#143c84';let l=line.replaceAll('\n',' ')
 while(l){let a=Math.min(28,l.length);while(a>1&&c.measureText(l.slice(0,a)).width>w-5)a--;c.fillText(l.slice(0,a),2,y);l=l.slice(a);y+=11}
 }
 c.restore()
}
return grid.toDataURL()
},data.slice(k*25,k*25+25))
writeFileSync('test-eye-'+k+'.png',Buffer.from(img.split(',')[1],'base64'));console.log(k)
}
}finally{await browser.close()}
