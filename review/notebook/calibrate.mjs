import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync,readFileSync} from "node:fs"
const b=await chromium.launch({executablePath:process.env.CHROME,channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage()
 await p.goto(pathToFileURL("notebook_game.html").href)
 const dims=await p.evaluate(async()=>{
 await Promise.all(steelSheets.map(img=>img.decode()))
 const el=document.createElement('canvas');el.width=480;el.height=288
 const c=el.getContext('2d',{willReadFrequently:true})
 return Object.fromEntries(WEAPONS.map(({id,reach})=>[id,[0,1,2].map(i=>{
 state.master=i===2;state.rough=i===0
 c.reset();c.translate(80,144);c.scale(4,4)
 if(i===0)cartoonWeapon(c,id,true)
 else if(grips[id]==="쌍수")forge(c,id,true)
 else weapon(c,id)
 const pixels=c.getImageData(0,0,480,288).data
 for(let x=479;x>80;x--)for(let y=0;y<288;y++)if(pixels[(480*y+x)*4+3]>68)return (x-79)/4
 throw Error("empty "+id)
 })]))
 })
 console.log(dims)
 // Weapons measured before keep their numbers, so an established feel never moves; node calibrate.mjs all measures everything afresh.
 if(process.argv[2]!=="all"){const old=JSON.parse(readFileSync("src/bladeDimensions.ts","utf8").split("]>=")[1]);for(const id in old)if(dims[id])dims[id]=old[id]}
 writeFileSync("src/bladeDimensions.ts","// Visible grip-to-tip distances, in hand space. Run node calibrate.mjs after art changes.\nexport const tips:Record<string,number[]>="+JSON.stringify(dims,null,0)+"\n")
}finally{await b.close()}
