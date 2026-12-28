// Static inspection only. Reports opening, closing and optional story cuts independently of gameplay.
import fs from "node:fs"
import {createRequire} from "node:module"
const {build}=createRequire(process.cwd()+'/package.json')('esbuild')
const dest="codex_out/gongchaek_launch/polish1221/atlas/current/"
fs.mkdirSync(dest,{recursive:true})
const src=name=>fs.readFileSync('src/'+name+'.ts','utf8')
const block=(name,start,end)=>{const s=src(name);return s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)))}
const content=`
import {sayings} from "./sayings"
import {turningPoints} from "./turningPoints"
export {sayings,turningPoints}
import {battles,passage,ending} from "./story"
import {pageCuts,sequence,cutTitles} from "./pageCuts"
import {sceneCaptions} from "./sceneCaptions"
import {vignettes} from "./vignettes"
import {epilogues,closingArt,closingDetail,detailArt} from "./aftermath"
import {encounterMode} from "./fronts"
import {rescueAt} from "./encounters"
${block('plans','const script=','const campaignPlans')}
${block('missions','const routes=','export const task=')}
${block('album','const byPage=','const element=')}
${block('album','function storyboard','export function illustrate')}
export {battles,passage,ending,pageCuts,sequence,cutTitles,sceneCaptions,vignettes,epilogues,closingArt,closingDetail,detailArt,encounterMode,storyboard,farewell}
`
const code=(await build({stdin:{contents:content,resolveDir:process.cwd()+'/src',loader:'ts'},define:Object.fromEntries(['CAST_ART','FIELD_ART','FRONT_ART','MASTER_ART','STEEL_ART','STEEL_CLIPS','FIELD_CLIPS','CUT_CLIPS','CROWNS_ART','PARTS_ART','KINGDOM_SHEET','ARMOR_SHEET','OUTFITS','PORTRAITS'].map(k=>[k,'[]'])),platform:'node',bundle:true,format:'cjs',write:false})).outputFiles[0].text
const m={exports:{}}
globalThis.Image=class {};globalThis.location={search:"",hostname:"",protocol:""};globalThis.window={addEventListener(){}};globalThis.document={createElement(){return {getContext(){return {}}}},getElementById(){return {}}};new Function('module',code)(m)
const {sayings,turningPoints,battles,passage,ending,pageCuts,sequence,cutTitles,sceneCaptions,vignettes,epilogues,closingArt,closingDetail,detailArt,encounterMode,storyboard,farewell,missions,plans,quotation}=m.exports
const files=id=>id<0?(-id===41?'homecoming':-id<11?'story-ink':'folio-'+(18+Math.floor((-id-11)/6))):id<108?'folio-'+Math.floor(id/6):id<124?['wuchao','changban','river-pass','map-camp'][Math.floor((id-108)/4)]:id<370?'folio-'+(23+Math.floor((id-124)/6)):['changban-vows','changban-well','ink-resolve','ink-afterglow','ink-south'][id<376?0:id<380?1:id<384?2:id<388?3:4]
const caption=id=>id<0?vignettes.find(v=>v[2]===-1-id)?.slice(3).join(' '):sceneCaptions[id]??cutTitles[id]
const seen=new Set()
const routeCheck=new Function('quote','seenCuts','id','reserved','s','b','encounterMode','return '+src('main').match(/const cut=(!!quote.*)/)[1])
const artForSaying=new Function('page','b','pageCuts','const ch=b.entry.number;return '+src('album').match(/const id=(page===.*)/)[1])
const rows=battles.map((b,j)=>{
 const n=j+1,ch=b.entry.number,base=pageCuts[ch-1][b.number-1]
 const play=storyboard(n)
 const q=play.quote===undefined?null:vignettes[play.quote]
 const ids=[...q?[-1-q[2]]:[],...play.frames]
 const intro=plans.get(n)?.story??missions.get(n)?.story??passage(n)
 const dialogue=ids.map((id,i)=>!i?(q?quotation(n):intro):caption(id))
 const reserved=closingArt[ch]??pageCuts[ch-1].at(-1)
 const cut=routeCheck(!!q,seen,base,reserved,{stage:n},b,encounterMode)
 const flow=b.number===1?[ids[0]]:n===225?[376,377,378,379]:n===99?[382]:cut?[ids[0]]:[]
 if(n===232)flow.push(380,375,371,387)
 if(b.number===1){seen.clear();seen.add(ids[0])}
 else if(cut&&n!==225&&n!==99){seen.add(base);seen.add(ids[0])}
 const close=!b.final?[]:n===650?[[-41,vignettes.at(-1).slice(4).join(' ')],[315,epilogues[120]]]:farewell[ch]??[[reserved,epilogues[ch]],...detailArt[ch]?[[detailArt[ch],closingDetail[ch]]]:[]]
 return {n,ch,no:b.number,title:b.title,chapter:b.entry.title,officer:b.officer?.name,base,ids,dialogue,images:ids.map(caption),flow,spoken:n===99?'뚝. 화살대가 부러졌다. 하후돈은 고삐를 움켜쥔 채 조성에게 말을 몰았다.':n===225?'미부인  “장군, 이 아이를 부탁합니다.” 자룡이 내게 고삐를 맡겼다. 우물가로!':n===334?'위공 책봉에 반대한 순욱이 조조의 빈 찬합을 열었다. “이제 내 쓰임이 없구나.”':q?quotation(n):intro,close,closingImages:close.map(([id])=>caption(id))}
})
const all=rows.flatMap(r=>[...r.ids,...r.close.map(c=>c[0])])
const counts=Object.fromEntries([...new Set(all)].map(id=>[id,all.filter(i=>i===id).length]))
const tsv=(file,arr)=>fs.writeFileSync(dest+file+'.tsv','\ufeff'+arr.map(r=>r.map(x=>String(x??'').replace(/[\t\n\r]/g,' ')).join('\t')).join('\n')+'\n')
tsv('전권-650전',[['전투','장','장내 순서','장 제목','전투명','장수','페이지 원형','개별 진입 컷','원본 PNG','해당 원화 설명','개별 진입 대사','장별 연속 진행 시 노출 예상 (장비·설정·분기 제외)','연속 진행 대사 기준','종료 컷','종료 원본 PNG','종료 그림 설명','종료 대사','직전 전투 제목','다음 전투 제목','컷별 전체 참조 횟수','직접 검수'],...rows.map((r,i)=>[r.n,r.ch,r.no,r.chapter,r.title,r.officer,r.base,r.ids.join(' / '),r.ids.map(id=>files(id)+'.png').join(' / '),r.images.join(' / '),r.dialogue.join(' / '),r.flow.join(' / ')||'대사',r.spoken,r.close.map(a=>a[0]).join(' / '),r.close.map(a=>files(a[0])+'.png').join(' / '),r.closingImages.join(' / '),r.close.map(a=>a[1]).join(' / '),rows[i-1]?.title,rows[i+1]?.title,r.ids.map(x=>counts[x]).join(' / '),'정적 분석만'])])
tsv('원화-재사용',[['컷','원본','참조 수','장면 설명','개별 페이지','장 종료'],...Object.keys(counts).map(Number).sort((a,b)=>counts[b]-counts[a]||a-b).map(id=>[id,files(id)+'.png',counts[id],caption(id),rows.filter(r=>r.ids.includes(id)).map(r=>r.n).join(' '),rows.filter(r=>r.close.some(c=>c[0]===id)).map(r=>r.ch).join(' ')])])
console.log({battles:rows.length,count:all.length,unique:Object.keys(counts).length,repeated:Object.values(counts).filter(n=>n>1).length,missing:[...new Set(all)].filter(x=>!fs.existsSync(files(x)+'.png')),entries:rows.reduce((n,r)=>n+r.ids.length,0),ending:rows.reduce((n,r)=>n+r.close.length,0)})
tsv("후속-어록과-장기록",[['전투','장','전투명','진입 컷','승리 후 화자','어록 제목','어록','다시보기의 어록 컷','다시보기의 원본','그날의 기록'],...rows.map(r=>{const q=sayings.get(r.n);const id=q?artForSaying(r.n,battles[r.n-1],pageCuts):null;return [r.n,r.ch,r.title,r.ids.join(' / '),q?.speaker,q?.title,q?.line,id,id===null?"":files(id)+".png",r.close.length?turningPoints[r.ch-1][1]:'']})])
const occ=rows.flatMap(r=>[...r.ids.map(i=>[i,r.n,'진입',r.chapter,r.dialogue.join(' / '),r.flow.includes(i)]),...r.close.map(([i])=>[i,r.n,'종료',r.chapter,r.close.map(c=>c[1]).join(' / '),true])])
const prior=new Map(), near=[]
for(const entry of occ){
 const [k,n,typ,ch,line,vis]=entry
 const prev=prior.get(k)
 if(prev&&n-prev[1]<=10)near.push([k,...prev.slice(1,5),...entry.slice(1,5),n-prev[1],prev[5]&&vis?'예':'개별 진입 포함'])
 prior.set(k,entry)
}
tsv('근접-재사용',[['컷','이전 전투','유형','장','대사','다음 전투','유형','장','대사','거리','양쪽 모두 연속 노출 예상'],...near])
const baseline=dest+'../전권-650전.tsv'
const previous=fs.existsSync(baseline)?fs.readFileSync(baseline,'utf8').trim().split('\n').slice(1).map(x=>x.split('\t')):null
const recent=fs.readFileSync(dest+'전권-650전.tsv','utf8').trim().split('\n').slice(1).map(x=>x.split('\t'))
const changes=[]
if(previous)for(const [index,row] of recent.entries())for(const [key,i] of Object.entries({'전투명':4,'진입':7,'대사':10,'연속 진입':11,'종료':13,'종료 대사':16})){
 if(row[i]!==previous[index][i])changes.push([index+1,row[1],key,previous[index][i],row[i]])
}
if(previous)tsv('초판-대비-변경',[['전투','장','비교 항목','765a24b','현재 작업본'],...changes])
const summary={전투:rows.length,장종료:rows.filter(r=>r.close.length).length,진입:rows.reduce((n,r)=>n+r.ids.length,0),종료:rows.reduce((n,r)=>n+r.close.length,0),전체참조:all.length,고유ID:Object.keys(counts).length,재사용ID:Object.values(counts).filter(v=>v>1).length,바로연속:all.filter((i,j)=>j&&i===all[j-1]).length,근접:near.length,연속경로근접:near.filter(t=>t.at(-1)==='예').length,연속대사만:rows.filter(r=>r.flow.length===0).length,어록:sayings.size,초판대비변경전투:previous?new Set(changes.map(c=>c[0])).size:null,신규직접플레이:0,기준:'실행 시 작업 트리. 개별 진입과 장 종료 기준, 전투 조건부 컷 제외. 정적 분석만.'}
fs.writeFileSync(dest+'summary.json',JSON.stringify(summary,null,2)+'\n')
if(rows.length!==650||summary.장종료!==120||all.some(i=>!Number.isInteger(i)||!fs.existsSync(files(i)+'.png')))throw Error('Invalid table')
console.log(summary)
