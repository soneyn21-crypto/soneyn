// node goods.mjs : checks src/goods.json and rewrites every list made from it (the store's article table).
// Adding an article: put its drawing in place, add one line to src/goods.json, run sh ship.sh. Nothing else is edited by hand.
import {readFileSync,writeFileSync,existsSync} from "node:fs"
import {products,steps,skuFor,stepFor,skuOf} from "./src/tariff.js"
const goods=JSON.parse(readFileSync("src/goods.json","utf8")),bad=[]
const need={weapons:"id name price say role like grip body balance handling spin sound form sheet box mote",looks:"id name price say volume mote",cuts:"id name price say fx"}
for(const [kind,keys] of Object.entries(need))for(const g of goods[kind])for(const k of keys.split(" "))if(g[k]===undefined||g[k]==="")bad.push(kind+" "+(g.id??"?")+": "+k+" 없음")
const ids=[...goods.weapons,...goods.looks].map(g=>g.id);for(const id of ids)if(ids.indexOf(id)!==ids.lastIndexOf(id))bad.push(id+": 같은 id 두 번")
const page=readFileSync("src/arcSheets.ts","utf8"),cuts=/coatCuts[^=]*=(\{.*\})/.exec(page)[1]
for(const g of goods.looks)if(!page.includes(g.id+':"data:image')||!cuts.includes('"'+g.id+'"'))bad.push(g.id+": 외형 그림 없음 (coat2/cut.py "+g.id+")")
for(const g of goods.cuts)if(!existsSync("cut-"+g.id+".webp"))bad.push(g.id+": 베기 그림 없음 (cut6/cut.py "+g.id+")")
for(const g of goods.weapons)if(!existsSync(g.sheet+".png"))bad.push(g.id+": 무기 그림 없음 ("+g.sheet+".png)")
for(const g of [...goods.looks,...goods.cuts])if(!steps.includes(g.price))bad.push(g.id+": 가격 "+g.price+"원은 원스토어 가격 단계에 없음")
for(const g of goods.looks)if(skuOf("set|look:"+g.id)!==skuFor(g.price))bad.push(g.id+": 결제 상품이 가격과 다름")
for(const g of goods.weapons)if(skuOf("item|"+g.id)!==g.id)bad.push(g.id+": 결제 상품 없음")
if(bad.length){console.error("상품 등록 오류\n"+bad.join("\n"));process.exit(1)}
const comma=n=>n.toLocaleString("ko-KR"),rows=products.filter(p=>!["draw","ink","blue","double"].includes(p.id)).map(p=>`| ${p.id} | ${p.name} | ${comma(p.price)} | ${p.id==="pass"||p.group==="재화"?"쓸 때마다 다시 구매":"계속 보유"} |`)
const list=v=>v.map(g=>g.name+" "+comma(g.price)).join(", ")
const doc=readFileSync("store/onestore.md","utf8"),a=doc.indexOf("| 상품 ID"),b=doc.indexOf("## 켜는 순서")
writeFileSync("store/onestore.md",doc.slice(0,a)+"| 상품 ID | 이름 | 가격 | 처리 |\n|---|---|---|---|\n"+rows.join("\n")+`\n| won_${steps[0]} ~ won_${steps.at(-1)} | 꾸미기 묶음 (${steps.length}단계) | 이름의 숫자와 같음 | 쓸 때마다 다시 구매 |\n\n${steps.length}단계: ${steps.join(", ")}\n\n낱개 값(위 단계 상품으로 결제): ${list(goods.looks)}. ${list(goods.cuts)}. 그 밖의 외형 4,900, 베기 2,900.\n\n이 표는 node goods.mjs 가 src/goods.json, src/products.json, src/tariff.js 에서 만든다. 손으로 고치지 않는다.\n\n`+doc.slice(b))
console.log("goods ok",goods.weapons.length,"weapons",goods.looks.length,"looks",goods.cuts.length,"cuts",rows.length,"store rows")
