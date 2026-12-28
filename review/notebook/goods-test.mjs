// node goods-test.mjs <page url> <picture> : every sold article on its card, on foot, in the saddle of every kind of mount and on both papers.
// Fails when anything is missing, blank, or priced differently from the ledger. The picture is for the eye.
import {readFileSync,writeFileSync} from "node:fs"
import {chromium} from "playwright-core"
const goods=JSON.parse(readFileSync("src/goods.json","utf8")),url=process.argv[2]||"http://127.0.0.1:9047/index.html",out=process.argv[3]||"/tmp/goods.png"
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:900,height:900}})).newPage(),errors=[]
p.on("pageerror",e=>errors.push(e.message));await p.goto(url);await p.waitForTimeout(1500)
await p.evaluate(()=>{if(typeof owner!=="undefined")owner.asked=true;document.querySelector("#enter")?.click()});await p.waitForTimeout(600)
// Every shelf of weapons stands wholly above the one below it, in attack and in guard.
const steps=await p.evaluate(()=>{const of=g=>WEAPONS.filter(w=>g===5?legendary.has(w.id):w.grade===g&&!legendary.has(w.id)),out=[];for(let g=1;g<6;g++)for(const k of ["atk","def"]){const low=Math.max(...of(g-1).map(w=>w[k])),high=Math.min(...of(g).map(w=>w[k]));if(high<=low)out.push(g+" "+k+" "+low+">="+high)}return out})
if(steps.length)errors.push("무기 등급이 겹침: "+steps.join(", "))
const r=await p.evaluate(async goods=>{
 const bad=[],mounts=[1,14,15,18,24],W=170,H=132,rows=[...goods.weapons.map(g=>["w",g]),...goods.looks.map(g=>["l",g]),...goods.cuts.map(g=>["c",g])]
 const cv=document.createElement("canvas");cv.width=W*8;cv.height=H*rows.length;const c=cv.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,cv.width,cv.height)
 Object.assign(state,{master:true,rough:false,showSkin:true})
 await warmRiders()?.catch?.(()=>{});for(const g of goods.looks)await warmCoat(g.id);for(const g of goods.cuts)warmFury(g.id);for(const g of goods.weapons)warmMyth(g.id);for(const m of mounts)await foldedArt(m).catch(()=>{})
 for(let i=0;i<10;i++)rideSeat(document.createElement("canvas").getContext("2d"),i);await new Promise(q=>setTimeout(q,2600))
 const ink=(x,y,w=W,h=H)=>{const d=c.getImageData(x,y,w,h).data;let n=0;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-250)+Math.abs(d[i+1]-247)+Math.abs(d[i+2]-235)>60)n++;return n}
 const cell=(row,col,fn,what,least=300)=>{const x=col*W,y=row*H;c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x+W*.42,y+H*.58);try{fn()}catch(e){bad.push(what+": "+e.message)}c.restore();const n=ink(x,y);if(n<least)bad.push(what+": 그림이 비었음 ("+n+")");return n}
 const stand={angle:-.2,length:1,width:1,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false}
 const man=(mount)=>{state.mount=mount!==undefined;if(state.mount)state.horse=mount;const st=getStats();c.scale(1.3,1.3);runAt(.13,()=>person(c,st.skin.look,st.armor.tier,st.weapon.id,.2,0,stand,st.armor.id,st.shield.id,"",undefined,false,0,0))}
 rows.forEach(([kind,g],i)=>{
  const id=g.id;state.equippedSkin=kind==="l"?id:"dragonLord";state.equippedWeapon=kind==="w"?id:"saber";state.equippedSlash=kind==="c"?id:"pen"
  if(kind==="w"){
   if(!WEAPONS.some(w=>w.id===id))bad.push(id+": 무기 표에 없음")
   if(!tips[id])bad.push(id+": 칼 길이 없음 (node calibrate.mjs)")
   else{const w=WEAPONS.find(w=>w.id===id),gap=tips[id][2]/w.reach;if(gap<.72||gap>1.2)bad.push(id+": 그림 길이와 닿는 거리가 다름 "+gap.toFixed(2))}
   if(family(id)==="기타"||!schoolOf.get(id))bad.push(id+": 무기 종류 없음");if(!artOf(id)?.owner)bad.push(id+": 스킬 없음")
   cell(i,0,()=>{c.translate(-W*.42,-H*.5);c.scale(.35,.35);const q=document.createElement("canvas");q.width=480;q.height=260;paintFamous(q.getContext("2d"),id,1.1);c.drawImage(q,0,0)},id+" 상점 카드")
  }else if(kind==="l"){
   if(!coatReady(id))bad.push(id+": 외형 그림이 안 열림");if(pieceWon("look",id)!==g.price)bad.push(id+": 가격이 다름")
   cell(i,0,()=>{c.translate(-W*.42,-H*.5);c.scale(.35,.35);const q=document.createElement("canvas");q.width=480;q.height=260;paint(q,id,.3);c.drawImage(q,0,0)},id+" 상점 카드",0)
  }else{
   if(!slashReady(id))bad.push(id+": 베기가 상점에 안 나옴");if(pieceWon("cut",id)!==g.price)bad.push(id+": 가격이 다름")
   cell(i,0,()=>paintForm(c,id,"moon",44,1,.3,0,2),id+" 베기")
  }
  if(kind==="c")["han","leaf","hammer","twins","whip","fan"].forEach((w,k)=>cell(i,k+1,()=>paintForm(c,id,w,44,1,w==="leaf"?.12:.26,0,2),id+" "+w,120))
  else{const foot=cell(i,1,()=>man(),id+" 걷기",900);mounts.forEach((m,k)=>{const n=cell(i,k+2,()=>man(m),id+" 탈것 "+m,900);if(n<foot*.8)bad.push(id+" 탈것 "+m+": 사람이나 말이 빠짐")})}
  // the black paper of the second volume
  const x=7*W,y=i*H;underlay.black=true;c.fillStyle="#13131a";c.fillRect(x,y,W,H);c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x+W*.42,y+H*.58);if(kind==="c")paintForm(c,id,"moon",44,1,.3,0,2);else man();c.restore();underlay.black=false
  c.fillStyle="#b02334";c.font="12px sans-serif";c.fillText(g.name+" "+g.price.toLocaleString(),4,i*H+13)
 })
 // Every outfit, sold or earned: the figure on its card and the one in the saddle (lobby, equipment page, battle) must be the same man.
 const sheet=document.createElement("canvas");sheet.width=420*5;sheet.height=170*Math.ceil(SKINS.length/5);const z=sheet.getContext("2d",{willReadFrequently:true});z.fillStyle="#faf7eb";z.fillRect(0,0,sheet.width,sheet.height)
 for(const g of SKINS){const q=coatOf(g.look);if(q)await warmCoat(q)}Object.assign(state,{master:true,rough:false,showSkin:true,equippedWeapon:"moon",horse:19})
 const dye=(x,y)=>{const d=z.getImageData(x,y,205,112).data;let r=0,b=0,n=0;for(let i=0;i<d.length;i+=4){if(Math.abs(d[i]-250)+Math.abs(d[i+1]-247)+Math.abs(d[i+2]-235)<60)continue;n++;if(d[i]>d[i+2]+60)r++;if(d[i+2]>d[i]+45)b++}return [r/n,b/n]}
 SKINS.forEach((g,i)=>{const x=i%5*420,y=Math.floor(i/5)*170,card=document.createElement("canvas"),ride=document.createElement("canvas");card.width=600;card.height=470;ride.width=420;ride.height=320
  state.mount=false;fitSkin(card.getContext("2d"),g.look,"saber");Object.assign(state,{equippedSkin:g.id,mount:true});heroPortrait(ride);z.drawImage(card,x,y+10,205,160);z.drawImage(ride,x+210,y+10,205,156)
  const a=dye(x,y+10),b=dye(x+210,y+10);if(a[0]>.14&&a[0]>a[1]*2&&b[1]>b[0]*1.6||a[1]>.14&&a[1]>a[0]*2&&b[0]>b[1]*1.6)bad.push(g.name+": 상점 그림과 탈것 탄 그림의 색이 다름");z.fillStyle="#b02334";z.font="13px sans-serif";z.fillText(g.name,x+4,y+12)})
 return {bad,looks:sheet.toDataURL(),url:cv.toDataURL()}
},goods).catch(e=>({bad:["검사 중단: "+e.message]}))
if(r.looks)writeFileSync(out.replace(".png","-looks.png"),Buffer.from(r.looks.split(",")[1],"base64"));if(r.url)writeFileSync(out,Buffer.from(r.url.split(",")[1],"base64"));await b.close()
const bad=[...r.bad,...errors];if(bad.length){console.error("상품 대조 실패\n"+bad.join("\n"));process.exit(1)}
console.log("goods-test ok",out)
