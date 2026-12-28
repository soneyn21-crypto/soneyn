// Node 26. Rebuild the story-cell inventory and quote totals without loading the game.
import {fileURLToPath} from 'node:url'
// Keep the manually reviewed character/equipment section and Arena briefs intact.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {pageCuts,sequence} from './src/pageCuts.ts'
import {episodes} from './src/episodes.ts'
import {sceneCaptions} from './src/sceneCaptions.ts'
import {vignettes} from './src/vignettes.ts'
import {detailArt,closingArt} from './src/aftermath.ts'
import {romance} from './src/romance.ts'

const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8').replaceAll('\r\n','\n')
const album=read('src/album.ts')
const listing=read('missing-styles.md')
const orders=read('art_orders.md')
const farewell=album.match(/const farewell[^=]+=(\{[^]*?\n\})/)[1]
const endings=new Map([...farewell.matchAll(/^\s*(\d+):\[(.+)\],?$/gm)]
 .map(([,ch,pairs])=>[Number(ch),[...pairs.matchAll(/\[(-?\d+),/g)].map(m=>Number(m[1]))]))
assert.equal(endings.size, (farewell.match(/\d+:\s*\[/g)??[]).length)
const covers=JSON.parse(album.match(/const id=\((\{[^}]+\}) as/)[1].replace(/(\d+):/g,'"$1":'))
const sayings=[...romance,...JSON.parse(read('src/sayings.ts').match(/const lines=(\[[^]*?\n\]) as/)[1])]
const sheets=new Map(),cells=new Map(),chapters=[],demo=new Set(),roles={}
function register(id,file,pos,label){
 assert(label,'Missing caption '+id)
 assert(!cells.has(id),'Duplicate cell '+id)
 cells.set(id,{id,file,pos:pos+1,label,uses:[]})
 sheets.set(file,null)
}
// The in-game atlas geometry is defined by volumeFor, cell and region in album.ts.
assert.equal(sceneCaptions.length,392)
for(let id=0;id<sceneCaptions.length;id++){
 let file,pos
 if(id<108||id>=124&&id<370){
  const j=id<108?id:id-124
  file='folio-'+((id<108?0:23)+Math.floor(j/6))
  pos=j%6
 }else if(id<124){
  file=['wuchao','changban','river-pass','map-camp'][Math.floor((id-108)/4)]
  pos=id%4
 }else{
  file=id<376?'changban-vows':['changban-well','ink-resolve','ink-afterglow','ink-south'][Math.floor((id-376)/4)]
  pos=id<376?id-370:id%4
 }
 register(id,file,pos,sceneCaptions[id])
}
for(const [, ,plate,title] of vignettes){
 const file=plate<3?'story-ink':plate===40?'homecoming':'folio-'+(18+Math.floor((plate-10)/6))
 register(-1-plate,file,plate<3?plate:(plate-10)%6,title)
}
assert.equal(cells.size,426)
assert.equal(sheets.size,75)
for(const name of sheets.keys()){
 const {info}=await sharp(fileURLToPath(new URL(name+'.png',import.meta.url))).raw().toBuffer({resolveWithObject:true})
 sheets.set(name,info.width+'×'+info.height)
}
function put(id,role,pg,trial=false){
 const c=cells.get(id)
 assert(c,'Unknown scene '+id)
 c.uses.push([role,pg])
 roles[role]=(roles[role]??0)+1
 if(trial)demo.add(id)
}
// Stop on changes to the special case branches instead of silently quoting the wrong art.
for(const rule of ['n!==522&&n!==490','n===225||n===99','n===225?376:382','n===640?undefined:won||n<battles.length',
 'won?[315]','page===640?88:page===650?315','const id=pageCuts[2][0]']){
 assert(album.includes(rule),'Check the changed album.ts rule for '+rule)
}
const main=read('src/main.ts')
const reels=[...main.matchAll(/playReel\((\[\[.*?\]\])\)/g)].map(m=>JSON.parse(m[1]).map(([id])=>id))
assert.deepEqual(reels,[[377,378],[382],[380,375,371,387]])
assert.deepEqual([...read('src/encounters.ts').matchAll(/panel:(\d+)/g)].map(m=>Number(m[1])),[376,378,379])
let n=0
for(let i=0;i<pageCuts.length;i++){
 const ch=i+1,start=n+1,items=[]
 for(let j=0;j<pageCuts[i].length;j++){
  n++
  const q=vignettes.find(row=>row[0]===ch&&row[1]===j+1)
  const quote=q&&![99,225,490,522,640,650].includes(n)?[-1-q[2]]:[]
  const frames=n===225?[376]:n===99?[382]:[pageCuts[i][j],...sequence[n]??[]]
  const ids=[...new Set([...quote,...frames])]
  ids.forEach((id,k)=>put(id,k?'추가':'첫',n,n<=10))
  items.push(ids.join('/'))
  if(q)put(-1-q[2],'인용회상',n)
  if(sayings.some(r=>r[0]===ch&&r[1]===j+1))put(n===640?88:n===650?315:pageCuts[i][j],'명구회상',n)
 }
 const entry=vignettes.find(row=>row[0]===ch)
 const cover=covers[ch]??(entry?-1-entry[2]:pageCuts[i][0])
 put(cover,'대표',ch)
 const close=endings.get(ch)??[closingArt[ch]??pageCuts[i].at(-1),...(detailArt[ch]?[detailArt[ch]]:[])]
 assert(close.length>0)
 close.forEach(id=>put(id,'종료회상',n))
 const finish=ch===120?[-41,315]:close
 finish.forEach(id=>put(id,'종료',n,ch<=2))
 chapters.push([ch,episodes[i][0],start+'~'+n,items.join(' · '),finish.join('/'),cover])
}
for(const [pg,ids] of [[99,[382]],[225,[376,377,378,379]],[232,[380,375,371,387]]]){
 ids.forEach(id=>put(id,'중간',pg))
}
put(pageCuts[2][0],'예고',3,true)
assert.equal(n,650)
assert.equal(chapters.length,120)
assert.equal(roles.인용회상,vignettes.length)
assert.equal(roles.명구회상,sayings.length)
assert.deepEqual(demo,new Set([-11,90,92,130,184,185,280,154,221,135,125,0,340]),'Update the demo brief')
const used=[...cells.values()].filter(c=>c.uses.length)
const idle=[...cells.values()].filter(c=>!c.uses.length)
const extra=used.filter(c=>!c.uses.some(([r])=>['첫','추가','종료'].includes(r))).map(c=>c.id)
const total=used.length,full=total-demo.size,count=roles.첫+roles.추가+roles.종료
const row=(label,k)=>[label,k,k,k,2*k]
const md=[],p=s=>md.push(s,''),table=(headers,rows)=>p([headers,headers.map(()=>'---'),...rows].map(r=>'|'+r.join('|')+'|').join('\n'))
const groups=[...new Set(used.flatMap(c=>c.uses.map(([r])=>r)))]
const usage=c=>groups.map(r=>[r,c.uses.filter(([kind])=>kind===r).map(([,num])=>num)]).filter(([,ns])=>ns.length).map(([r,ns])=>r+' '+ns.join(',')).join(' · ')
p('# 삼국지 무명전 전권 화풍별 누락 목록')
p('대상은 저장소에 있는 삼국지 1권 120장이다. 다른 권의 제작 여부는 확인할 수 없다. 원본 PNG 디코딩과 소스의 셀 연결을 대조했다. 아래의 사용은 소스에서 참조한다는 뜻이다. 연속 전투에서는 중복 컷을 건너뛰며 선택·재생 경로에 따라 실제 노출이 달라진다. 직접 플레이나 그림과 대사의 육안 일치 판정은 포함하지 않았다.')
p('## 원화 수량')
p('공통 시트 75개를 모두 디코딩했다. 일반·보충 63개, 인용 7개, 추가 5개에 담긴 유효 셀 426개 중 '+total+'개가 참조된다. 참조 셀 '+total+'개 모두 세밀화 원본이 있으며 전용 낙서와 명화 원화는 각각 0개다. 두 화풍 모두 같은 원본을 변환해 표시한다. 화면 전체가 비어 있다는 뜻은 아니다.')
table(['구분','고유 셀','낙서 별도 원화 없음','명화 별도 원화 없음','두 화풍 합계'],[
 row('체험판과 본편 공통',demo.size),row('본편에만 참조',full),row('참조 합계',total),row('미참조 · 견적 제외',idle.length)
])
p('첫 '+roles.첫+'컷, 추가 '+roles.추가+'컷, 종료 '+roles.종료+'컷의 합은 '+count+'컷이다. 여기서 중복을 빼면 '+(total-extra.length)+'셀이다. 이 밖에 중간 삽화, 장 대표, 인용과 종료 회상, 전투 뒤 명구 회상을 대조해 추가된 '+extra.length+'셀은 '+extra.join(', ')+'이다. 미리보기와 회상에 같은 그림이 나오면 재발주하지 않는다.')
p('Node 26에서 `node sync-style-audit.mjs`로 스토리 누락 목록과 주문서 합계를 갱신한다. `node sync-style-audit.mjs --check`는 파일을 쓰지 않고 차이만 검사한다. 인물·장비·배경과 주문 문안은 수동 검토 영역이다.')
p('배치 근거는 build.mjs와 src/album.ts의 volumeFor, quoteArt, cell, region, storyboard, farewell, chapterPicture, memories다. src/pageCuts.ts, vignettes.ts, aftermath.ts, encounters.ts, sayings.ts, romance.ts 및 main.ts의 전용 장면과 대조했다. 99전과 225전의 첫 장면 대체, 490·522·640전 인용 예외, 650전 승리 시 귀향 인용과 마지막 그림을 반영했다. 미참조는 이 경로에 한정한다.')
p('## 120장 배치 대조')
p('전투는 왼쪽부터 순서대로 한 칸씩 읽는다. 가운데점은 다음 전투, 빗금은 같은 전투의 추가 컷이다. 음수는 인용 셀이다. 별도 중간 삽화는 99전 382, 225전 376/377/378/379, 232전 380/375/371/387이다.')
table(['장','장 제목','전투 범위','첫 컷 / 추가 컷','종료','대표'],chapters)
p('## 전용 낙서·명화 원화 누락 셀')
p('모든 행에서 두 화풍의 별도 그림이 없다. 칸은 왼쪽 위부터 행 우선으로 1부터 센다. 원본 크기는 시트 전체의 픽셀 치수다. 실제 경계는 album.ts의 분할 좌표를 따른다. 설명은 sceneCaptions.ts와 vignettes.ts의 문구이며 그림 검수 결론은 아니다. 대표·예고 뒤 숫자는 장 번호, 그 외는 전투 번호다.')
for(const [title,arr] of [['체험판과 본편 공통',used.filter(c=>demo.has(c.id))],['본편 전용',used.filter(c=>!demo.has(c.id))],['미참조 보류',idle]]){
 p('### '+title+' · '+arr.length+'개')
 table(['ID','원본 PNG','칸','원본 크기','장면 설명','참조'],arr.map(c=>[c.id,c.file+'.png',c.pos,sheets.get(c.file),c.label,usage(c)||'보류']))
}
function change(text,pattern,replacement){
 assert(pattern.test(text),'Missing document section '+pattern)
 return text.replace(pattern,replacement)
}
const manual=listing.indexOf('## 인물·장비·배경')
assert(manual>0)
const updatedListing=md.join('\n')+'\n'+change(listing.slice(manual),/스토리 \d+점/,'스토리 '+2*total+'점')
let updatedOrders=change(orders,/426개 셀 가운데 \d+개를/,'426개 셀 가운데 '+total+'개를')
for(const [label,num] of [['체험판에 없는 본편 장면',full],['총계',total]]){
 updatedOrders=change(updatedOrders,new RegExp('^\\|'+label+'\\|[0-9|]+$','m'),'|'+row(label,num).join('|')+'|')
}
updatedOrders=change(updatedOrders,/확인되지 않은 \d+셀/,'확인되지 않은 '+idle.length+'셀')
updatedOrders=change(updatedOrders,/체험판 26점 포함 최대 \d+점/,'체험판 26점 포함 최대 '+2*total+'점')
for(const [name,oldDoc,newDoc] of [['missing-styles.md',listing,updatedListing],['art_orders.md',orders,updatedOrders]]){
 if(oldDoc===newDoc)continue
 if(process.argv.includes('--check')){
  console.error('Out of date: '+name)
  process.exitCode=1
 }else{
  fs.writeFileSync(new URL(name,import.meta.url),newDoc)
  console.log('Updated '+name)
 }
}
console.log({count,roles,total,idle:idle.length,full,variants:2*total})
