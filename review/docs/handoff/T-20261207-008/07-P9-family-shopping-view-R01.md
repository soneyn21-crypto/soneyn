# T-20261207-008 · 07 P9 화면 위계 + §M 가족 장보기 표시 계약 R01 (2026-12-10)
격리 인계 후보. 1249 P9/P4, 1320 신규 장보기, 1332 레이드 러시 요청에 대응. 기존 R03 합성/조커, 15부 1331 용어 사전, 16부 확률 검토 재사용. 07 정식 발신 ID 미확인: mailbox/공용 장부/원본 변경 없음. 01/11-2/Codex/13-2/15 기존 담당 참조. 기존 원본 R1/R2 반출 차단 우회하지 않음. 오늘 베타 범위 확대 없음.

## P9 전체 화면별 우선순위 (1=즉시 행동/생존, 2=판단 근거, 3=상세)
|화면|1|2|3|기존 재사용·오늘 범위|
|---|---|---|---|---|
|첫 진입/첫 재료|재료 받기→요리 2버튼|5칸+추천 한 줄|조작 다시 보기|R2 기존; 포커 용어 불필요|
|솔로 전장|적 누적/한계·격자·요리|다음 적·실제 패/보너스|상세 조합표|06/11-2 엔진·R03 보조선택; 오늘|
|AI 전장|내 전장·누적/한계|상대 실제 상태·선택|상대 상세|오늘; 대전 가짜 유저/판정 금지|
|홀드/다시 받기|선택 슬롯·실제 비용|남김/교체 대상|공급 상세|R2 기존; 해금 전 숨김|
|확정 교환|대상/받을 재료·확정/취소|목표 전후·비용|가능 풀|R2 기존; 판 rev 갱신 시 폐기|
|요리 예고/배치|실제 결과와 사용 재료|남김/공간/보너스|상세 역할|R2/R03; 위치 성능 차등 없음|
|자유 합성|두 유닛→결과·확정|소비/등급/공간|상세·일반 확인 생략|R03/P3 그대로, 숨은 결과 보호|
|조커 획득|만능/황금 1택·확정|실제 효과/사용 시점|조건·도움말|R03/P4 그대로; 새 3택 아님|
|조커 사용|대상 또는 현재 보너스|사용 전후·잔여|도움말|R03, 실제 사용 후 소모|
|보스/위험|적 한계·실제 보스 예고|역할/대응|상세|오늘 적4+보스1, 보스존 확장은 후속|
|정산/재도전|실제 승패·재시작|실제 정산/적 한계|기록·도움|11/12/15, UI가 보상 지급하지 않음|
|레시피북/목표|현재 책·목표|필요/부족/보유 재료|편집/발견|R2 기존; 새 책/풀은 02/11 결정|
|홈/모드|플레이·솔로/AI|캐릭터/성장|트로피·기타 메뉴|기존 홈, 신규 마스코트 UI 금지|
|캐릭터 장비/능력치|현재 슬롯·장착|비교/승급·비용|세트/정리|기존 P0 6탭; 승인 코디 보호|
|펫/탈것/날개/직업|현재 동행/장착/직업|보유·조건·코디 미리보기|상세|기존 P0 6탭, 미리보기와 장착 분리|
|도감/덱/꾸미기|보유·현재 선택|조건·역할/프리뷰|상세 필터|기존 승인 원본; 랜덤 덱/직접 조종 가설|
|장보기 선택/확률|실제 일반·고급/비용/확률 열기|취향 우대·방문 기간|천장/중복/무료 경로|§M 후속; 비활성 기본|
|장보기 출발/복귀/개봉|결과 확정 여부·생략|실제 지급 카드|상황극/연출 설정|후속; P10 기존 연출 gate|
|상점/패스/선물/우편/퀘스트/VIP|실제 수령/상품·가격|조건/기간·복원|상세|기존 v65 소유 보호; 신규 결제 금지|
|설정/저장 경고|현재 설정·실제 저장 실패/재시도|그립/감소모션/사운드|도움말|P0 저장 보류 유지, 12/13-2|
    
3뷰포트 기준: 기존 R2 844×390, 667×375, 390×844 실제 과거 DOM 측정 기록은 [07-recipe-R2-recovery.md](07-recipe-R2-recovery.md) 재사용. R03 실제 산술 칸폭 26.64/24.42/53.58px; 가로 보조 48px 선택, 세로 직접 선택+시트, 200% scroll fallback. 새 P9 DOM/실폰 재측정은 이번 실행 미완료; R2 원본 HTML은 실제 회수 SHA 일치, 로컬 브라우저 file:// 관리자 차단. 오늘 구현에는 이 표의 즉시 행동 위계만 반영, 장보기는 후속 별도. 04/06 기존 P6/맵 원화 사용, P7/P8 새 에셋 담당 별도. 12:26 6화풍 비교 중단 존중.

## §M 신규 화면 후보 — 3+1 슬롯, 원장 기반 정보
- 상시 내 장바구니(일반), 가족 2자리(고급), 방문 1자리(고급, 존재 시만). 구체 인물/음식/카레 드래곤은 예시, 미확정 원화/레시피 제작 금지. 카드 상단 종류→정확 비용/확률 보기→취향/기간. 일반/고급 모두 동일한 투명성, 비용·실제 최종 풀(히든 포함)·천장·중복·무료 경로·방문 종료 기준 없으면 실행 비활성. 표시용 ppm 테스트 단위는 실제 승인 확률 아님.
- 화면 순서: 선택 → 공개 조건 확인 → 명시 요청(처리 중 재요청 금지) → 실제 지급 영수증 확인 → 출발/복귀/개봉 상황극 또는 생략 → 지급 레시피. 결과 미확정/실패/오래된 응답은 지급·희귀도 축하 0. 상황극은 승인된 결과에만; 생략은 이미 확정된 지급을 즉시 보여줄 뿐 별도 지급 없음. 방문 종료 이전 접수·이후 영수증은 owner 확정 여부에 따름, 화면에서 인위적 폐기/추가 지급 금지. 종료 후 기존 보유는 12 담당 보호 검증.
- 가로 2×2 선택 카드+외부 정보 패널 또는 세로 1열 스크롤; 44px 이상 행동 영역 목표, 손 배치 반전은 주요 버튼만, 카드 순서/확률/선택 ID 불변. 상단 닫기/하단 확정 위치는 안전 영역 반영. 조리 전장과 혼합 금지. 원화/실제 렌더 미검수. 03/12/16 가격/풀/조건, 15 실제 용어, 04/05 원화, 08~10 사건 연출, 13-2 실제 검수.
- 기존 1331 P13 문자열과 R03 scope/token 규칙 사용. 아래는 신규 장보기 표시 경계의 독립 시험이며 실제 엔진/결제/지급/저장 없음. 유료 구매 OFF, 현재 설계만. 실제 원장 수명별 seen 집합과 pending 종료는 owner가 관리, 아래 코드는 그 계약을 전제로 함.

## 실행 가능한 표시 계약 (V8 실제 자체 시험 48/48)
Node 18+에서 아래 블록 복사 실행. 임의 비용/확률/ID는 대역값; 실제 데이터 변경 아님.
```js
function shopView(ctx,q){
 if(!q||q.profile!==ctx.profile||q.rev!==ctx.rev||q.scope!==ctx.scope)return {status:"refresh",enabled:false};
 const valid=Array.isArray(q.pool)&&q.pool.length>0&&new Set(q.pool.map(x=>x.id)).size===q.pool.length&&q.pool.every(x=>typeof x.id==="string"&&x.id.length&&Number.isInteger(x.ppm)&&x.ppm>=0&&x.ppm<=1000000)&&q.pool.reduce((s,x)=>s+x.ppm,0)===1000000;
 const enabled=ctx.phase==="idle"&&q.approved===true&&q.freeOrApproved===true&&q.kind==="offboard"&&q.token&&q.slot&&q.available===true&&valid&&Number.isSafeInteger(q.cost)&&q.cost>=0&&typeof q.currency==="string"&&q.currency.length>0&&q.disclosureComplete===true&&q.pityDisclosed===true&&q.duplicateDisclosed===true&&q.freePathDisclosed===true&&q.expiryDisclosed===true&&q.canAfford===true&&(!q.visiting||(Number.isFinite(q.endsAt)&&ctx.now<q.endsAt))&&q.paid===false;
 return {status:enabled?"ready":"unavailable",enabled:!!enabled,showOdds:valid,cost:Number.isSafeInteger(q.cost)&&q.cost>=0?q.cost:null};
}

function showGrant(ctx,r,seen){
 const p=ctx.pending;
 if(!p||!r||ctx.scope!==p.scope||ctx.scope!==r.scope||ctx.profile!==r.profile||p.token!==r.token||p.slot!==r.slot||r.ok!==true||r.committed!==true||r.baseRev!==p.rev||!Number.isSafeInteger(r.rev)||r.rev<=p.rev||typeof r.eventId!=="string"||!r.eventId||seen.has(r.eventId)||!Array.isArray(r.grants)||!r.grants.length||!r.grants.every(g=>typeof g.id==="string"&&g.id&&Number.isSafeInteger(g.count)&&g.count>0))return null;
 seen.add(r.eventId);
 return {grants:r.grants.map(g=>({id:g.id,count:g.count})),scene:ctx.reduceMotion?"result":r.sceneApproved===true&&typeof r.sceneId==="string"?"scene":"result"};
}

function tests(){
 let n=0;const check=(v,l)=>{if(!v)throw Error(l);n++}; const scope={},profile={},token={},ctx={scope,profile,rev:4,now:100,phase:"idle",reduceMotion:false};
 const q={scope,profile,rev:4,token,slot:"visit",kind:"offboard",approved:true,freeOrApproved:true,available:true,paid:false,pool:[{id:"a",ppm:900000},{id:"b",ppm:100000}],cost:20,currency:"test",disclosureComplete:true,pityDisclosed:true,duplicateDisclosed:true,freePathDisclosed:true,expiryDisclosed:true,canAfford:true,visiting:true,endsAt:101};
 check(shopView(ctx,q).enabled,"valid mock");
 for(const d of [{scope:{}},{profile:{}},{rev:3},{token:null},{slot:null},{approved:false},{freeOrApproved:false},{available:false},{paid:true},{kind:"inbattle"},{cost:-1},{cost:0.1},{currency:""},{disclosureComplete:false},{pityDisclosed:false},{duplicateDisclosed:false},{freePathDisclosed:false},{expiryDisclosed:false},{canAfford:false},{endsAt:100},{endsAt:NaN},{pool:[]},{pool:[{id:"a",ppm:999999}]},{pool:[{id:"a",ppm:500000},{id:"a",ppm:500000}]},{pool:[{id:"a",ppm:-1},{id:"b",ppm:1000001}]},{pool:[{id:"a",ppm:0.5},{id:"b",ppm:999999.5}]}])check(!shopView(ctx,{...q,...d}).enabled,"invalid quote");
 check(!shopView({...ctx,phase:"pending"},q).enabled,"duplicate request");check(shopView(ctx,{...q,visiting:false,endsAt:0}).enabled,"permanent");
 const pending={scope,token,slot:q.slot,rev:4},c={...ctx,pending};const r={scope,profile,token,slot:q.slot,ok:true,committed:true,baseRev:4,rev:5,eventId:"g1",grants:[{id:"a",count:1}],sceneApproved:true,sceneId:"approved_example"};
 let seen=new Set();for(const d of [{scope:{}},{profile:{}},{token:{}},{slot:"wrong"},{ok:false},{committed:false},{baseRev:3},{rev:4},{eventId:""},{grants:[]},{grants:[{id:"a",count:0}]},{grants:[{id:"",count:1}]}])check(!showGrant(c,{...r,...d},seen),"invalid receipt");
 check(!showGrant(ctx,r,seen),"no pending");check(seen.size===0,"no false receipt");
 check(showGrant(c,r,seen).scene==="scene","actual receipt");check(!showGrant(c,r,seen),"duplicate");check(showGrant({...c,reduceMotion:true},{...r,eventId:"g2"},seen).scene==="result","skip");check(showGrant(c,{...r,eventId:"g3",sceneApproved:false},seen).scene==="result","unapproved scene");check(showGrant({...c,now:1000}, {...r,eventId:"g4"},seen).grants.length===1,"accepted grant after visit expiry");return n;
}
console.log(tests()+' checks passed');
```

## 1332 레이드 러시 비교 (2026-12-10)
[공식 Google Play](https://play.google.com/store/apps/details?gl=US&hl=en&id=com.wireless.defenseland) 2026-12-09 갱신 스토어 설명에서 레벨업 후 덱 내 무작위 카드 3택·경로 배치·병합·부스터 확인. 공개 설명과 [덱 화면 공개 영상 설명](https://www.youtube.com/watch?v=I2BfpIbk2PE)에서 덱/업그레이드 분리의 참고점 확인. 직접 앱 플레이/영상 프레임/전투 가림 픽셀/판수/기기/버전 측정은 미실시. 07 제안: 현재 전투 가시성 우선, 조커 효과 선택은 이번 2택만, 선택 중 시간 정책 owner 결정; 미리보기는 다음 적·보유/재료와 실제 효과를 한 줄로 보여주되 확률 가중치/경로 전략/3택 확장은 오늘 제외. 상용 UI 시각 비교는 직접 캡처 확보 후 보완, 타사 IP 복제 금지.

## 증거/한계
R03 이전 commit 100652fc의 blob 7b460aa61256b4934387488b54aafb7373fe6539와 main 동일. R1 ZIP 13/13, R2 ZIP 37/37 내부 SHA 검증, R1 HTML 08be04aabf53813b1a3eaca0f752d6d35581767f851fff3f646281219ba524f0, R2 HTML 76d6cdd828b1e31d9da4b88fc587a0b6857c210fbd2c39e6ed528e0b4ad7ee4c. R1/R2 실제 원격 파일은 기존 반출 차단으로 미전달. 이 신규 계약만 remote 등록, 기존 원본 전송 대체 아님. 기존 P3/P4/P5/P0 및 T005 보류, 실제 게임 적용·독립 QA·발신 ACK·공개 배포 없음.
