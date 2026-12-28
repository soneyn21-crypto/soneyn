import {pictures} from "./src/pictures.mjs"
// Usage: node android-pack.mjs <native shell directory> <isolated Gradle copy>
import {readFileSync,writeFileSync,readdirSync,copyFileSync} from "node:fs"
import {resolve} from "node:path"
const [source,dest]=process.argv.slice(2)
if(!source||!dest||resolve(source)===resolve(dest))throw Error("Specify separate shell and Android staging folders")
const target=resolve(dest,"android/app/src/main/assets/public")
const section="<strong>게임 설정</strong>"
const policies=readFileSync(resolve(source,"stage/template.html"),"utf8").match(/<strong>게임 설정<\/strong><nav.*?<\/button>/)?.[0]
const html=readFileSync("notebook_game.html","utf8")
if(!policies?.includes("data-privacy")||!html.includes(section)||!html.includes("<head>"))throw Error("Unexpected settings markup")
// RC builds must never offer real native checkout, including the existing ad-free SKU.
const shell=readFileSync(resolve(source,"www/studio.js"),"utf8")
 .replace('if(state.price&&!state.owned)await native.buy()','return false')
 .replace('add("",()=>provider.buyAdFree()).dataset.studioBuy="1"','')
 .replace('document.querySelectorAll("[data-extra]")','document.querySelectorAll("body:not(.testStore) [data-extra]")')
if(shell.includes("native.buy(")||shell.includes("provider.buyAdFree()"))throw Error("Native purchase bridge still active")
writeFileSync(resolve(target,"studio.js"),shell)
writeFileSync(resolve(target,"index.html"),html.replace(section,()=>policies).replace("<head>",'<head><script src="studio.js"></script>').replace("</head>","<style>[data-install]{display:none!important}</style></head>"))
for(const n of pictures)copyFileSync(n+".webp",resolve(target,n+".webp"))
for(const f of readdirSync("."))if(/^lang-\w+\.json$/.test(f))copyFileSync(f,resolve(target,f))
for(const f of readdirSync("audio/music"))if(f.endsWith(".mp3"))copyFileSync("audio/music/"+f,resolve(target,"music-"+f))
