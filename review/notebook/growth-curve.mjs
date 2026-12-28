import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME})
const p=await b.newPage({viewport:{width:360,height:760}})
await p.goto(process.argv[2])
for(const D of [0,1]){
const out=await p.evaluate(D=>{
 const rows=[];let coins=45,xp=0,tk=0
 const marks=[5,10,20,30,40,60,80,100,130,160,200,250,300,350,400,450,500,550,600,650]
 const price={0:0,1:130,2:350,3:720,4:1250}
 for(let n=1;n<=650;n++){
  state.mode='solo';state.difficulty=D
  const pg=page(n)
  if(marks.includes(n)){
   const lv=progress(xp).level
   const build=(f)=>{
    let c=coins*f,arm='none';for(const a of ['paper','plate','rune']){const x=ARMORS.find(z=>z.id===a);if(c*.6>=x.price)arm=a}
    c-=ARMORS.find(z=>z.id===arm).price
    let sh='bare';for(const z of SHIELDS)if(z.price<=c*.5&&z.def>SHIELDS.find(y=>y.id===sh).def)sh=z.id
    c-=SHIELDS.find(y=>y.id===sh).price
    let gr=0;for(const k of [1,2,3,4])if(c>=price[k])gr=k
    const wid=['han','saber','cross','silver','yitian'][gr];c-=price[gr]
    let r1=0,r2=0;while(true){const w=r1<=r2?r1:r2,k=plusCost(w);if(k>c||w>=maxPlus)break;c-=k;r1<=r2?r1++:r2++}
    let t=tk*f,r=0;while(true){const cost=r<5?1:r<15?2:r<30?3:4,odd=Math.max(40,100-r*10)/100,e=cost/Math.min(1,odd+.12);if(t<e)break;t-=e;r++}
    const pts=Math.floor(free(lv)*f)
    Object.assign(state,{xp,points:f?{might:Math.min(120,Math.floor(pts*.4)),guard:Math.min(95,Math.floor(pts*.3)),life:Math.min(135,Math.floor(pts*.3))}:{},ownedShields:new Set([sh]),equippedShield:sh,equippedArmor:arm,equippedWeapon:wid,upgrades:{[wid]:r,'@armor':arm==='none'?0:r1,'@shield':sh==='bare'?0:r2},kit:{},mount:false,cape:false})
    const s=getStats(),e=page(n),w=s.weapon
    const mix=.65*strike({...w,atk:s.atk},e.def,.95,false,false)+.35*strike({...w,atk:s.atk},e.def,.95,true,false)
    const got=strike({atk:e.atk,def:0,knockback:1,reach:1},s.def,.95,false,false)
    return `${wid}+${r} 갑${r1} 방${s.def} 체${s.hp} 전투력${s.power} 잡${(e.hp/mix).toFixed(0)} 버${(s.hp/got).toFixed(1)}`}
   const save={...state};rows.push(`${n}${pg.boss?'*':''} hp${pg.hp} atk${pg.atk} | 맨몸 ${build(0)} | 절반 ${build(.5)} | 맞춤 ${build(1)}`)
   Object.assign(state,save)
  }
  coins+=[.85,1][D]*(18+(pg.boss?24:0));xp+=pg.boss?35:15;if(pg.officer)tk+=1+Math.floor(Math.log2(1+n/80))
 }
 return rows
},D)
console.log('== 난이도',D);console.log(out.join('\n'))}
await b.close()
