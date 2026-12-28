import fs from 'node:fs'
const base=fs.readFileSync('play-campaign.mjs','utf8').replace('let g=target()', 'let g=typeof target===\x22function\x22?target():target2()').replaceAll('\r','')
const out='./codex_out/gongchaek_launch/'
const src=base.replace("process.argv[3]||","").replace("Number(process.argv[4]??1)","0").replace("let seed=8241","let seed=window.qaSeed").replace('await p.evaluate(tier=>','await p.evaluate(seed=>window.qaSeed=seed,seedValue);await p.evaluate(tier=>')
.replace("state.stage=n;",`state.stage=n
state.xp=window.qaXp||0
let points=Math.floor(state.xp/100)*2
state.points={might:Math.ceil(points*.42),life:Math.floor(points*.32),guard:Math.floor(points*.26)}
state.equippedWeapon=n<8?'han':'leaf'
window.qaXp=state.xp+(page(n).boss?35:15)
`).replace('   render()','').replace('pull,0)','pull,.65)').replace('g?13:20','g?38:52')
.replace('process.argv[2]||\'campaign-run.json\'','out+"bot-"+seedValue+".json"')
const work=new Function('chromium','writeFileSync','pathToFileURL','out','seedValue','return (async()=>{'+src.slice(src.indexOf('const browser='))+'})()')
const {chromium}=await import('playwright-core')
for(let seed of [8241,9187,12121,27301,57219])await work(chromium,fs.writeFileSync,(await import('node:url')).pathToFileURL,out,seed)

