# T008 · 07 R03 게임판 입력 보조 / 합성 예고 / 조커 선택 표시 계약
2026-12-10 KST · 격리 후보, 기존 07 R2 회수 문서의 증분. 11-2/Codex가 실제 규칙/통합 단일 담당, 06 지도, 04/디자인팀 기존 승인 그림체, 13-2 독립 QA, 01 수거. 정식 07 mailbox 발신·공용 장부 변경 아님. 대표가 허용한 private handoff 내 새 표시 계약만 등록. 기존 R1/R2 파일을 우회 반출하는 자료가 아님.

## 입력 기준 및 변경 범위
- 기획종합 최신 blob 7d134f47402b422b306c31de63e9c740935a29a2, 최신 대표 J commit 041eee724c4f2228a691a521fc9bfb8db9989aa9. G: 승인 기존 화풍 유지, 6화풍 생산 중단. H: 같은 등급 이종 합성/지정 이종등급 히든·다칸 후보, I: 획득 후 조커 선택, J: 신규 별도 캐릭터/마스코트 기능 보류. 11:50 위치별 성능/인접 시너지 철회 유지. 30초 첫 조리 최신 목표. 정확한 합성/등급·점유·조커 시간 규칙은 owner 명세 전 미확정.
- 1218 총괄 인계 blob 71732469, 1209 아트 병목 34e72101, 1130 게임판 65343c779, 기존 R2 회수 ee2a5e17. 현재 PROTOCOL ee62256e, DECISIONS 18e6b23b, TASKS f2f96dfd, STATUS 317bda55, catalog 읽음. 이전 원격 계약과 로컬 R1 ZIP SHA256 191094af16d5631298026bcc65fa52339b9ac6ad2faa03a41a7cf35f3255687f 및 R1 HTML 08be04aabf53813b1a3eaca0f752d6d35581767f851fff3f646281219ba524f0, R2 HTML 76d6cdd828b1e31d9da4b88fc587a0b6857c210fbd2c39e6ed528e0b4ad7ee4c 재일치. R2 ZIP SHA256 dda83d70678b65e97e59fa11163722986576af08c61f4de8df84b8d50fc82b5d 내부 장부 37/37 재대조. 기존 반출 차단 상태 유지; 원 HTML/ZIP 공용 수신 미확인. 새로 동일 시제품 만들지 않음.
- 6탭 기존 v65 P0 후보 및 원본 보존, 신규 코어로 이식하지 않음. 신규 홈은 추후 시작/모드/레시피북/요리몬 수집 중심 후보, 오늘 조리→전투 우선.

## 1. 26px 가로판 해소: 지도와 선택 영역 분리
기존 400×400 지도, board 폭296, 5×4는 검증용 참고값(확정 규칙 아님). 07 R2 실측 전장 영역 828×192,651×177,374×641에서 각각 6px 내부 여백, 지도와 보조 영역 8px 간격 제안. 지도는 전부 보이게 정사각 비율 고정. 기존 원화·카메라·외곽 루프·중앙 격자 그대로. 선택 영역은 원화 대체물이 아니라 엔진 UI 버튼/텍스트. 지도 좌표를 변경하지 않음.
- 가로: 4개의 행 선택 버튼(1~4행, 48px), 선택한 행의 5칸 버튼(열 1~5, 48px), 아래 44px 선택 정보/취소. 버튼 간격4px. 총 최소 256×148 CSS px(텍스트 확대 제외). 해당 행/칸의 실제 유닛 이름·등급 및 선택 여부를 엔진 글씨로 표시; 선택된 행과 칸은 지도에서도 상태 강조. 색만 의존하지 않고 읽을 수 있는 이름/등급/선택 상태. 빈칸은 합성 대상으로 비활성. 다칸 유닛은 점유셀→같은 anchor ID로 매핑하고 자기 자신 합성 금지. 첫 유닛 선택→다른 유닛 선택→실제 owner preview. 드래그 필수 아님. 주손에 따라 보조패널만 좌우 이동, 지도 행/열과 의미는 반전 금지. 방향키/키보드·스크린리더 이름도 같은 순서.
- 세로: 충분한 크기이면 지도 직접 선택, 보조 선택은 접근성 옵션. 안전영역/확대/작은 가로에서 공간 부족하면 44/48px 버튼의 스크롤 시트로 전환; 보드 상태/실제 선택과 연결, 게임 정지나 시간 보상은 UI에서 결정하지 않음. 해금 전 합성 입력/조커/보조 패널은 노출하지 않는다. 격자 작은 터치 영역을 겹쳐 부풀려 잘못된 셀을 선택시키지 않는다.
- 동시 레이아웃: 1순위 적 누적/한계, 시간·웨이브 및 중앙판/길, 조리 가능/불가능, 선택/확정·취소. 2순위 하단 5재료, 실제 추천, 홀드·돌리기·요리/비용·조커(해금/획득 뒤). 3순위 레시피북/상세·보스존/설정(해금 뒤, 별도 상세). 첫 진입 돌리기·요리만(요리 비활성→실제 패 이후 활성), 설명 한 줄, 마스코트 의존 없음. 2순위 재료/조리 버튼은 전장 선택창에서도 가려진 상태로 계속 조작 가능하다고 표시하지 않음. 상용 비교는 새 시각 비교가 아닌 내부 요구: 랜덤다이스의 짧은 합성 흐름, 클래시로얄의 지도와 하단 조작 분리, Balatro의 선택 결과 가독성이라는 기존 총괄 참고 목표. 실제 비교 게임 영상/유저 시험 이번 미실시, 점수/성능 주장 없음.

## 2. 합성 표시/이벤트 (엔진 규칙 아님)
- 첫/두번째 선택은 유닛 ID, 실제 판 scope identity/rev와 연결. preview 요청 시 두 ID 순서/현재 점유·목표 위치를 owner가 판정. 07은 등급 같음/다름만으로 허용을 추정하지 않는다. 실제 preview의 normal/hidden/allowed/fit/결과 표시 필드를 수신해야 한다. 취소는 UI 선택만 해제; 소비0, 성공 이벤트0. 범위/등급·만석·점유 불가 시 실제 원인 한 줄, 조리/다른 행동 대안. 비어 있지 않아도 두 재료 제거 후 가능한 경우 owner가 fit 판정, 단순 만석 차단 금지.
- 확정형 공개 결과: 현재 두 유닛·예정 결과/등급·필요 공간·실제 소비를 보여줌. 확률형: 승인된 공개 결과/정확 확률 없으면 확정 비활성, 임의 확률/보장 금지. 미발견 히든: '미발견 조합' 수준으로 owner 허용 공개 단서만, 비밀 결과명/조건·내부 DTO 금지. 실제 획득 이후 공개. '다시 보지 않기'는 일반 확정형, 공개 결과, 위험 없음에 한해 확인 한 단계만 생략하는 제안; 확률/히든/비정상 위험/공간 실패 및 비용 미확정은 생략 불가. 설정값의 실제 저장은 금지; 기존 담당 승인 전 판/세션 한정 후보.
- commit은 실제 owner preview token+scope+rev와 한 번의 명령. 처리 중 버튼 잠금. 판 교체/회전 입력 취소/상태 rev 변경/종료/실패 시 예고 무효, 다시 조회. 회전 자체는 판 변경/소비 아님. 권위 receipt 성공 이후만 실제 새 유닛/등급/효과를 표시; 모션은 기존 08/09 gate. 실패/오래된 응답/다른 판·원장/재생은 성공 연출 0. 원장 수명별 opaque identity 유지, nonce 문자열만 비교 금지. receipt 중복 키는 원장 범위별로 관리.

## 3. 조커 획득 후 선택
- 실제 owner 획득 이벤트가 offer를 열 때만 비교 카드 2개(오늘 최소 제안). 만능: '재료 1칸을 원하는 재료로 변경' / 황금: '실제 조합 보너스 2배'. 대상·사용 횟수·기간·실제 수치·소비는 owner 제공값만. 황금은 전체 공격력/상대 공격 횟수 2배로 표시 금지. 실제 effect가 아직 미결정이면 차액/지급/사용 연출 0.
- 선택만으로 효과 지급하지 않음. 한 번의 실제 확정 receipt 이후 지급 상태/사용 가능을 구분. 만능 대상 재료 선택은 별도 사용 preview/commit, 황금 조합 계산은 실제 보너스만 반영. 이후 실제 소모 receipt에서 카드 소모. 취소/보류/시간 흐름·AI 동일 조건은 02/11 정책 확정 전 미정; UI가 무기한 pause하거나 기본 효과를 자동 선택하지 않는다. 선택 미완료 시 원장 상태로 재조회, 이탈/재진입 시 새 지급 없음. 유료 새로 뽑기/추가 선택 없음.
- 13-2 검수: 실제 3뷰포트 양손 및 안전영역/200% 확대/실폰, 행·칸 인덱스 동일, 다칸 자기합성 거절, 실제 결과 예고 일치·소비1회, 확률/히든 보호, 만석, 토큰 재생, 양쪽 AI 동시 종료, 조커 지급/선택/소모 분리 및 실제 첫 조리 30초 사람 관찰. 본 문서 시험은 대역 표시 경계/산술만, 실제 규칙·DOM·전투·실기·독립 검수 아님.

## 4. 실행 가능한 독립 계약 테스트 (새로 작성, 이전 ZIP 소스 아님)
아래 JS 블록을 독립 파일로 복사해 Node에서 실행. 원화/실제 입력 파일 필요 없음. 테스트용 DTO 이름/수치는 owner API가 아니라 합의용 인터페이스. 실제 저장/경제/전투 실행 없음.
```js
// Node >=18, no game logic, no storage/network. 07 proposed view boundary only.
function plan(w,h,grip,zoom=1){
 const pad=6,gap=8,sideW=5*48+4*4,sideH=48*2+44+8;
 const innerW=w-2*pad,innerH=h-2*pad, map=Math.min(innerW,innerH);
 const cell=map*296/400/5;
 const space=innerW-map-gap;
 const mode=zoom>1?'sheet-scroll':cell>=44?'board+optional-sheet':space>=sideW&&innerH>=sideH?'side-selector':'sheet-scroll';
 return {map,cell,space,mode,sideW,sideH,side:grip==='left'?'left':'right'};
}
// Caller holds authoritative scope as object identity; not nonce string alone.
function requestFor(ctx,preview,skip=false){
 if(!ctx||!preview||ctx.phase!=='active'||ctx.pending||ctx.scope!==preview.scope||ctx.rev!==preview.rev||!preview.token||preview.ok!==true)return null;
 if(preview.kind==='merge'){
   if(!Array.isArray(preview.ids)||preview.ids.length!==2||!preview.ids[0]||!preview.ids[1]||preview.ids[0]===preview.ids[1]||preview.fit!==true)return null;
   if(preview.hidden===true&&preview.discovered!==true&&preview.resultLabel!==undefined)return null;
   if(preview.random===true&&preview.oddsShown!==true)return null;
   // Opt-out suppresses only ordinary deterministic confirmation, not exceptional risks.
   if(skip&&!(preview.random===false&&preview.hidden===false&&preview.disclosed===true&&preview.normal===true&&preview.requiresConfirm===false))return null;
 }else if(preview.kind==='joker'){
   if(!preview.offerId||!['wild','gold'].includes(preview.effect)||preview.available!==true||skip)return null;
 }else return null;
 return {scope:ctx.scope,rev:ctx.rev,token:preview.token,kind:preview.kind,offerId:preview.offerId,effect:preview.effect};
}
function showReceipt(ctx,receipt,seen){
 const p=ctx.pending;
 if(!p||ctx.scope!==p.scope||ctx.scope!==receipt.scope||ctx.phase==='ended'||receipt.ok!==true||!receipt.eventId||p.token!==receipt.token||p.kind!==receipt.kind||p.rev!==receipt.baseRev||!(receipt.rev>p.rev)||seen.has(receipt.eventId))return false;
 if(p.kind==='joker'&&(p.offerId!==receipt.offerId||p.effect!==receipt.effect))return false;
 seen.add(receipt.eventId);return true;
}
const rows=[[828,192],[651,177],[374,641]];
let checks=0;function test(b,label){if(!b)throw Error(label);checks++}
for(const [i,[w,h]] of rows.entries())for(const grip of ['left','right']){
 const p=plan(w,h,grip);test(p.mode===(i===2?'board+optional-sheet':'side-selector'),'mode');test(p.side===grip,'grip');test(p.map<=Math.min(w-12,h-12),'map bounds');test(i===2?p.cell>=44:p.space>=p.sideW&&h-12>=p.sideH,'44/48 path');test(plan(w,h,grip,2).mode==='sheet-scroll','zoom');
}
test(plan(220,100,'right').mode==='sheet-scroll','narrow fallback');
const scope={},other={},token={},ctx={scope,rev:4,phase:'active',pending:null};
const merge={scope,rev:4,token,kind:'merge',ok:true,ids:['a','b'],fit:true,random:false,hidden:false,disclosed:true,normal:true,requiresConfirm:false};
const joker={scope,rev:4,token,kind:'joker',ok:true,offerId:'o1',effect:'wild',available:true};
test(!!requestFor(ctx,merge),'valid merge');
test(!!requestFor(ctx,merge,true),'ordinary skip');
for(const d of [{scope:other},{rev:3},{fit:false},{ids:['a','a']},{ok:false},{random:true,oddsShown:false},{hidden:true,discovered:false,resultLabel:'secret'}])test(requestFor(ctx,{...merge,...d})===null,'merge rejection '+JSON.stringify(d));
test(requestFor(ctx,{...merge,random:true,oddsShown:true},true)===null,'random confirmation');
test(requestFor(ctx,{...merge,hidden:true,disclosed:false},true)===null,'hidden confirmation');
test(requestFor(ctx,{...merge,normal:false},true)===null,'special confirmation');
test(requestFor(ctx,{...merge,requiresConfirm:true},true)===null,'risk confirmation');
test(!!requestFor(ctx,joker),'wild');
test(!!requestFor(ctx,{...joker,effect:'gold'}),'gold');
test(requestFor(ctx,{...joker,effect:'unknown'})===null,'unapproved effect');
test(requestFor(ctx,{...joker,available:false})===null,'unavailable');
test(requestFor(ctx,joker,true)===null,'joker confirm');
test(requestFor({...ctx,pending:{}},joker)===null,'pending lock');
test(requestFor({...ctx,phase:'ended'},merge)===null,'ended');
const pending=requestFor(ctx,joker),active={...ctx,pending},r={scope,token,kind:'joker',offerId:'o1',effect:'wild',ok:true,baseRev:4,rev:5,eventId:'e1'};
const seen=new Set();
for(const d of [{scope:other},{token:{}},{effect:'gold'},{offerId:'o2'},{baseRev:3},{rev:4},{ok:false},{eventId:''},{kind:'merge'}])test(!showReceipt(active,{...r,...d},seen),'receipt rejection');
test(!showReceipt({...active,scope:other},r,seen),'old callback');
test(!showReceipt({...active,phase:'ended'},r,seen),'after end');
test(!showReceipt(ctx,r,seen),'no pending');
test(showReceipt(active,r,seen),'commit event');
test(!showReceipt(active,r,seen),'duplicate');
test(seen.size===1,'only actual event');
console.log(JSON.stringify({checks,rows:rows.map(([w,h])=>plan(w,h,'right'))},null,2));
```

## 인계 상태
01/11-2/Codex/06/04/13-2: 이 원격 문서는 열 수 있으나 기존 R1/R2 HTML/ZIP 실물 수신은 미확인. 기존 1022/1105/1218 소유·작업 유지. 새 합성 규칙과 조커 정책은 02/03·11-2 확정 후 표시 인터페이스 이름 매핑. P0 기존 v65 독립 후보·본편 app/·저장·경제·공개 게시·T005·추가비용·기존 6탭 원본 변경 0. 이 문서 자체의 등록은 실제 ACK/통합·12:22 R2 합의·23:59 완료가 아님.

## 5. 실제 자체 검증 결과 (Node 실행 및 원격 코드 재대조)
- 위 코드 블록을 마지막 LF 포함 독립 JS 파일로 추출한 SHA256 d25830a1afb10bd772fe91958e6aeec519f445b9167baa300af9af6c1cadbbed. 실제 Node 실행 66/66 assertion 통과. 원격 블록과 실행본 해시 일치. 30건은 3크기×2그립에서 mode/side/지도 상한/터치 경로/확대 분기, 1건 좁은 공간 fallback, 나머지 35건은 mock preview/receipt 경계.
|뷰포트|지도변(내부 여백 후)|지도 칸폭|보조영역 가용폭|보조버튼|경로|
|---|---:|---:|---:|---:|---|
|844×390|180|26.64|628|48|가로 보조선택|
|667×375|165|24.42|466|48|가로 보조선택|
|390×844|362|53.58|해당없음|48(선택형)|직접선택+선택형 시트|
- 지도 자체의 가독성 문제를 해결했다는 뜻은 아니다. 좁은 화면에서는 실제 map cell 24.42px로 유지되므로 04/06 원화 및 실제 유닛 실루엣 검수는 계속 필요하다. 48px 조작은 보조경로의 산술 목표이며 실제 DOM/글자 줄바꿈/노치/성인 터치 실측 미완료. 확정/취소 상세 UI는 owner의 실제 상태 및 시트 공간과 대조해야 한다. 코드 예시는 신뢰된 owner DTO를 가정한 표시 계약 시험으로, 실제 엔진 권한/소비/확률 검증 또는 13-2 PASS를 대체하지 않는다. 07 정식 발신/ACK 미확인.
