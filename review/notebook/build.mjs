import fs from "node:fs"
import sharp from "sharp"
import subsetFont from "subset-font"
import {readdir} from "node:fs/promises"

import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'

const root="node_modules/@fontsource/gaegu/"
const license=await readFile(root+"LICENSE","utf8")
const letters=(await readFile('template.html','utf8'))+(await Promise.all((await readdir('src')).filter(x=>/\.(ts|json|js)$/.test(x)).map(x=>readFile('src/'+x,'utf8')))).join('')
const faces=await Promise.all(["korean","latin"].map(async subset=>{
  const data=await subsetFont(await readFile(root+"files/gaegu-"+subset+"-700-normal.woff2"),letters,{targetFormat:"woff2"})
  return "@font-face{font-family:Gaegu;font-weight:700 900;src:url(data:font/woff2;base64,"+data.toString("base64")+")}"
}))
const template=(await readFile('template.html','utf8')).replace("</style>",(await readFile("launch-style.css","utf8"))+"</style>").replace("</style>",faces.join("")+"/*"+license+"*/</style>")
const texture=async name=>(await sharp(name+".png").resize({width:name==="dashes"?1450:1030}).avif({quality:49,effort:4}).toBuffer()).toString("base64")
const kingdoms=await texture("kingdoms")
const armor=await texture("pen-armor")
const outfits=(await sharp("characters.png").avif({quality:51,effort:5}).toBuffer()).toString("base64")
const portraits=(await sharp("zhao.png").resize({width:630}).avif({quality:51,effort:5}).toBuffer()).toString("base64")
const clips={}
for(const [,id] of (await readFile("audio/sources.txt","utf8")).matchAll(/sounds\/(\d+)\//g)){
  clips[id]=(await readFile("audio/"+id+".mp3")).toString("base64")
}
const folios=(start,count)=>Array.from({length:count},(_,i)=>"folio-"+(i+start))
const compress=async names=>{
 const out=[]
 for(const name of names)out.push((await sharp(name+".png").avif({quality:72,effort:3}).toBuffer()).toString("base64"))
 return out
}
const plates=await compress(["story-ink",...folios(18,5),"homecoming"])
const chapters=await compress([...folios(0,18),"wuchao","changban","river-pass","map-camp",...folios(23,41)])
const fieldClips={}
for(const [,id] of (await readFile("audio/field-sources.txt","utf8")).matchAll(/sounds\/(\d+)\//g)){
  if(!["329027","679720","326868","440069"].includes(id))throw Error("Unapproved battlefield audio "+id)
  fieldClips[id]=(await readFile("audio/"+id+".mp3")).toString("base64")
}
const bundle = await build({
  define:{ONESTORE_SDK:JSON.stringify(process.env.ONESTORE_SDK||""),TILL_URL:JSON.stringify(process.env.TILL_URL||""),REWARD_PLACE:JSON.stringify(process.env.REWARD_PLACE||""),CONTACT_MAIL:JSON.stringify(process.env.CONTACT_MAIL||""),DUEL_HOST:JSON.stringify(process.env.DUEL_HOST||""), DUEL_CLIENT:JSON.stringify(process.env.DUEL_CLIENT||""),FIELD_ART:JSON.stringify(await Promise.all(['pen-field','pen-traps'].map(async n=>(await sharp(n+'.png').resize(950).webp({quality:84}).toBuffer()).toString('base64')))),STEEL_ART:JSON.stringify(await Promise.all(["steel-jian","steel-ji","steel-mace","steel-special","steel-legend","steel-myth"].map(async name=>(await sharp(name+".png").avif({quality:68,effort:4}).toBuffer()).toString("base64")))),CAST_ART:JSON.stringify(await Promise.all(["pen-cast","pen-commanders"].map(async name=>(await sharp(name+".png").resize(1152).avif({quality:55,effort:4}).toBuffer()).toString("base64")))),FRONT_ART:JSON.stringify(await Promise.all(["cover-three","dian-last"].map(async name=>
    (await sharp(name+".png").resize({width:780}).avif({quality:55,effort:4}).toBuffer()).toString("base64")))),
    CHAPTER_ART:JSON.stringify(chapters),MASTER_ART:JSON.stringify(await Promise.all(["master-ink","master-lords","ink-horses","special-ink","armory","gallop","crests"].map(async n=>(await sharp(n+".png").resize(n==="ink-horses"?1254:n==="crests"?738:n==="gallop"?950:n==="armory"?960:n==="special-ink"?740:900).avif({quality:n==="ink-horses"?82:55,effort:4}).toBuffer()).toString("base64")))),CROWNS_ART:JSON.stringify(await texture("crowns")),PARTS_ART:JSON.stringify(await texture("parts")),CUT_CLIPS:JSON.stringify(Object.fromEntries(fs.readdirSync('audio/cuts').filter(f=>f.endsWith('.mp3')).map(f=>[f.slice(0,-4),fs.readFileSync('audio/cuts/'+f).toString('base64')]))),FIELD_CLIPS:JSON.stringify(fieldClips),STORY_ART:JSON.stringify(plates),VOW_ART:JSON.stringify(await Promise.all(["changban-vows","changban-well","ink-resolve","ink-afterglow","ink-south"].map(async f=>(await sharp(f+".png").avif({quality:76,effort:4}).toBuffer()).toString("base64")))),KINGDOM_SHEET:JSON.stringify(kingdoms),ARMOR_SHEET:JSON.stringify(armor),OUTFITS:JSON.stringify(outfits),PORTRAITS:JSON.stringify(portraits),STEEL_CLIPS:JSON.stringify(clips)},
  entryPoints: ['src/main.ts'],
  bundle: true,
  minifyWhitespace: true,
  format: 'esm',
  charset: 'utf8',
  write: false
})
const script = bundle.outputFiles[0].text.replace(/^\/\/ src\/.*$/gm, '')
await writeFile('notebook_game.html', template.replace('<!-- BUNDLE -->', () => script))
