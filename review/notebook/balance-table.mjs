import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME})
const p=await b.newPage({viewport:{width:360,height:760}});p.on('dialog',d=>d.accept());p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1200)
const newCaps=process.argv[2]?JSON.parse(process.argv[2]):null
console.log(await p.evaluate(nc=>{
 if(nc)Object.assign(caps,nc)
 const rows=[],KN=[[],[],[],[]];let coins=45,xp=0,tk=0
 const price={0:0,1:130,2:350,3:720,4:1250}
 const G=[.85,1,1.4,1.9]
 for(let D=0;D<4;D++)for(let n=1;n<=650;n++){
  state.mode='solo';state.difficulty=D
  const pg=page(n)
  if([1,30,60,100,200,350,500,650].includes(n)){
   const f=.75,lv=progress(xp).level;let c=coins*f,arm='none';for(const a of ['paper','plate','rune']){const x=ARMORS.find(z=>z.id===a);if(c*.6>=x.price)arm=a}
   c-=ARMORS.find(z=>z.id===arm).price;let sh='bare';for(const z of SHIELDS)if(z.price<=c*.5&&z.def>SHIELDS.find(y=>y.id===sh).def)sh=z.id
   c-=SHIELDS.find(y=>y.id===sh).price;let gr=0;for(const k of [1,2,3,4])if(c>=price[k])gr=k
   const wid=['han','saber','cross','silver','yitian'][gr];c-=price[gr];let r1=0,r2=0;while(true){const w=Math.min(r1,r2),k=plusCost(w);if(k>c||w>=maxPlus)break;c-=k;r1<=r2?r1++:r2++}
   let t=tk*f,r=0;while(true){const cost=r<5?1:r<15?2:r<30?3:4,odd=Math.max(40,100-r*10)/100,e=cost/Math.min(1,odd+.12);if(t<e)break;t-=e;r++}
   state.points={};const pts=pointsAt(lv)*.85;const P={might:Math.min(caps.might,Math.floor(pts*.35)),guard:Math.min(caps.guard,Math.floor(pts*.22)),life:Math.min(caps.life,Math.floor(pts*.25))}
   const kit={helm:n>100||D?3:1,gloves:n>100||D?3:1,boots:3,gem:3}
   Object.assign(state,{xp,showSkin:false,mount:false,equippedSkin:'changshan',points:P,kit,ownedShields:new Set([sh]),equippedShield:sh,equippedArmor:arm,equippedWeapon:wid,upgrades:{[wid]:r,'@armor':r1,'@shield':r2}})
   const s=getStats(),w=s.weapon,mix=.65*strike({...w,atk:s.atk},pg.def,.95,false,false)+.35*strike({...w,atk:s.atk},pg.def,.95,true,false),got=strike({atk:pg.atk,def:0,knockback:1,reach:1},s.def,.95,false,false)
   const tr=[.7,1,1.5,2.05][D]*(54+Math.floor(Math.min(120,n)*1.46+Math.max(0,n-120)*.18)),tm=strike({...w,atk:s.atk},0,.95,false,false)
   KN[D].push([n,Math.round(mix),s.def,s.hp,Math.round(tm),Math.round(s.power)]);rows.push(`${'이노하헬'[D]} ${String(n).padStart(3)} 레벨${lv} 점수${Math.round(pts)} +${r} 공${s.atk} 방${s.def} 체${s.hp} | 적 체${pg.hp} 공${pg.atk} | 죽이는데 ${(pg.hp/mix).toFixed(1)}대 버티기 ${(s.hp/got).toFixed(1)}대 | 졸병 ${(tr/tm).toFixed(1)}대`)
  }
  coins+=G[D]*(18+(pg.boss?24:0));xp+=pg.boss?35:15;if(pg.officer)tk+=1+Math.floor(Math.log2(1+n/80))
 }
 window.KN=KN;rows.push('총 경험치 '+xp);return rows.join('\n')
},newCaps));console.log('KN',JSON.stringify(await p.evaluate(()=>KN)));await b.close()
