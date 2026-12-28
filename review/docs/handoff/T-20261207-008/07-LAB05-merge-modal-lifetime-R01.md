# T008 · 07 LAB05 합성 모달 수명/선택 설정 R01 (2026-12-10)
15:31 [대표 출시품질 지시](../../mailbox/all/20261210-1531_director_T-20261207-008_release-quality.md): 가로 메인/실물 통합 우선, 세로·보조 보류, 폐기용 UI 추가 제작 금지. 기존 07 R03/고정 R01 및 [11 1527 UID 경계](../../mailbox/director/20261210-1527_11-combat_T-20261207-008_LAB05-merge-preview-identity-R01.md)의 UI callback 접점만 처리. 15 1531 목표요리 및 08 1533 공격 cue, 1517 홀드 수정, 02 1516 판정은 기존 담당에 남김. 신규 원화/시제품/상품/보조 작업 없음.

기준 실제 LAB05 private commit 3afc2e07b8aa090962634f600450951f48fdc82d, HTML blob 5aac358ed318beeb181b5769c7f0696697c9aa2f. 직전 07 hold 원격 cda436f1의 blob 2e84a6e560e01e5f76d1005c8d7ca7ea73662ff9 main과 동일. 07 대화ID 확인, PROTOCOL 정식 mailbox 발신 ID 미확인: 격리 handoff, 신규 mailbox/장부/본편 변경 없음. 최신 대표 Sites LAB08 원본은 아직 확보하지 못함(비공개 tree에 LAB05까지, 승인 Dropbox LAB08 검색 0). LAB05의 결함을 LAB08에 일반화하지 않음.

## 실제 함수 반례 및 국소 후보
- LAB05 L85–86 dialog/close 및 L98 chooseCell: 닫힌 모달의 합성 확인 callback을 다시 실행하면 합성이 발생할 수 있고, 다른 모달/새 판에서 이전 callback이 현재 모달을 닫거나 새 판에 작동할 수 있다. 이는 실제 원문 함수에 이전 callback을 강제로 호출한 방어 경계 시험이며, 실제 터치로 발생했다는 뜻 아님.
- dialog epoch + 동일 player 객체를 일반 모달 버튼에 묶고 close/reset/새 dialog 시 무효화. 종료 결과 모달의 재도전은 허용. '다음부터 일반 합성 예고 생략'은 실제 merge 성공 시에만 반영. 실패 후에는 기존 설정 유지. 모달 버튼이 아닌 직접 append된 조커 새로고침, pairlist, data-pin 위임 이벤트는 별도 검수 필요; 이 후보에서 수정하지 않음. 동일 판 내부 유닛 교체는 11 UID 후보가 책임. 엔진 합성·보상·비용·저장·공개판 변경 없음.
- 검증 160/360 원본 → 360/360 후보. 20개 방향쌍 × 2 실제 요리 × 9 조건. mock DOM, 실제 LAB05 state/preview/merge/dialog/chooseCell/reset 함수; render와 maybeJoker는 대역. 실제 화면/실폰/독립 QA 아님.

|조건|원본|후보|
|---|---:|---:|
|normal|40/40|40/40|
|cancel-stale|0/40|40/40|
|replace-dialog|0/40|40/40|
|reset-stale|0/40|40/40|
|duplicate|40/40|40/40|
|failed-merge|0/40|40/40|
|stale-cancel|0/40|40/40|
|nested|40/40|40/40|
|ended-result|40/40|40/40|

다음 07/11-2/Codex: 실제 최신 LAB08 동일 의미 함수에서 재현 후 11 UID 경계와 함께 최소 적용. 13-2 가로 667×375/844×390 안전영역·취소/새 판/중복 탭·모달 교체·성공 시에만 설정 변경·종료 후 재도전, 조커/목표 등 직접 handler까지 실기 검수. 최초 실제 조리/합성/종료 우선. R1 ZIP 원격 미전달(기존 recovery 문서 제한 유지); 본편·저장·경제·공개 배포·T005 변경 없음.

## 실행 가능한 검사기
아래 함수에 고정 LAB05 HTML 원문을 전달. 실제 anchor 6개 정확히 1회 일치. Node 18+ 또는 V8에서 실행. 원본 수정하지 않음.
```js
function probe(html){
 const src=html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1].split("const grids=")[0];
 const anchors=[
 ["function close(){modal=false;","let dialogEpoch=0;\nfunction close(){dialogEpoch++;modal=false;"],
 ["function dialog(title,body,buttons){modal=true;","function dialog(title,body,buttons){const epoch=++dialogEpoch,owner=player;modal=true;"],
 ["el.onclick=v[1];","el.onclick=()=>{if(!modal||dialogEpoch!==epoch||player!==owner)return;v[1]();};"],
 ["function reset(){speed=","function reset(){dialogEpoch++;speed="],
 ["let perform=()=>{if(merge(player,a,i,p)){log(","let perform=(wantsSkip=false)=>{if(merge(player,a,i,p)){if(wantsSkip)skipMerge=true;log("],
 ["()=>{if($('skipcheck').checked)skipMerge=true;perform()}","()=>perform($('skipcheck')?.checked===true)"]
 ];
 let patched=src;
 for(const [a,b] of anchors){if(patched.split(a).length!==2)throw Error("anchor "+a);patched=patched.replace(a,b)}
 function run(code){
  function fixture(){
   const els=new Map();
   function elem(){return {children:[],hidden:false,checked:true,textContent:"",classList:{remove(){},add(){}},append(x){this.children.push(x)},set innerHTML(v){this.markup=v;this.children=[]},get innerHTML(){return this.markup||""}}}
   const doc={createElement:elem,getElementById(id){if(!els.has(id))els.set(id,elem());return els.get(id)}};
   const m=new Function("document","performance",code+`
   function render(){}
   maybeJoker=()=>{};
   return {reset,chooseCell,close,dialog,finish,state,makeUnit,dish,setup:(a,b,g,id)=>{player.board[a]=makeUnit(dish(id),g,.12);player.board[b]=makeUnit(dish(id),g,.12)},change:(i)=>player.board[i].grade=9,read:()=>({player,skipMerge,modal,selected,logs}),end:()=>{ended=true;player.status='lost'}};`)(doc,{now:()=>0});
   m.reset();
   const buttons=()=>doc.getElementById("dialog").children.at(-1).children.map(x=>x.onclick);
   return {m,buttons,doc};
  }
  let rows={};const check=(kind,ok,err)=>{let r=rows[kind]??={n:0,pass:0,exceptions:0};r.n++;r.pass+=+ok;r.exceptions+=+err};
  for(const a of [0,4,9,14,19])for(const b of [0,4,9,14,19])if(a!==b)for(const id of ["eggRice","curry"])for(const kind of ["normal","cancel-stale","replace-dialog","reset-stale","duplicate","failed-merge","stale-cancel","nested","ended-result"]){
    const {m,buttons,doc}=fixture();m.setup(a,b,2,id);m.chooseCell(a);m.chooseCell(b);const [yes,no]=buttons();let ok=false,err=false;
    try{
      if(kind==="normal"){yes();let x=m.read();ok=x.player.merges===1&&x.skipMerge&&!x.modal;}
      if(kind==="cancel-stale"){no();let before=JSON.stringify(m.read());yes();ok=JSON.stringify(m.read())===before;}
      if(kind==="replace-dialog"){m.dialog("new","",[["close",m.close]]);let before=JSON.stringify(m.read());yes();ok=JSON.stringify(m.read())===before&&m.read().modal;}
      if(kind==="reset-stale"){m.reset();m.setup(a,b,2,id);m.dialog("new","",[["close",m.close]]);let before=JSON.stringify(m.read());yes();ok=JSON.stringify(m.read())===before&&m.read().modal;}
      if(kind==="duplicate"){yes();let before=JSON.stringify(m.read());yes();ok=JSON.stringify(m.read())===before;}
      if(kind==="failed-merge"){m.change(a);let before=JSON.stringify(m.read().player);yes();ok=JSON.stringify(m.read().player)===before&&!m.read().skipMerge&&!m.read().modal;}
      if(kind==="stale-cancel"){m.dialog("new","",[["close",m.close]]);let before=JSON.stringify(m.read());no();ok=JSON.stringify(m.read())===before&&m.read().modal;}
      if(kind==="nested"){let count=0;m.dialog("first","",[["next",()=>m.dialog("second","",[["done",()=>{count++;m.close()}]])]]);let [next]=buttons();next();let [done]=buttons();next();done();ok=count===1&&!m.read().modal;}
      if(kind==="ended-result"){m.end();let old=m.read().player;m.dialog("end","",[["replay",()=>{m.close();m.reset()}]]);buttons()[0]();ok=m.read().player!==old&&m.read().player.status==="live"&&!m.read().modal;}
    }catch(e){err=true}
    check(kind,ok,err);
  }
  return rows;
 }
 return {original:run(src),candidate:run(patched),anchors};
}
// Node: console.log(JSON.stringify(probe(require('node:fs').readFileSync(process.argv[2], 'utf8')),null,2));
```
[skip ci]
