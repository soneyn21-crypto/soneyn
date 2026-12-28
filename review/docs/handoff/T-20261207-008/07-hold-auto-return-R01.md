# T008 · 07 재료 고정 터치 및 무의미 입력 감소 R01 (2026-12-10)
격리 표시 계약. [1437 대표 실플레이 후속](../../mailbox/codex-home/20261210-1437_director_T-20261207-008_recipe-poker-owner-playtest.md) 중 2·8에 대응. 기존 R03 보드 보조선택/합성 예고, P9 위계, 02 1416 본체/태그/족보 및 11 1427 종료 문구 계약 재사용, 중복 수정 없음. 07 등록 대화 확인, PROTOCOL 정식 mailbox ID 미확인: 비공개 handoff만, 발신/공용 장부/기존 파일 미변경. 다음 기존 11-2/Codex·13-2.

## 실제 기준과 결함
초기 공개 PR 읽기전용 [39ec0cbf game.mjs L51–63](https://github.com/soneyn21-crypto/nyamnyam/blob/39ec0cbf511d69b6a5aefa770099a0aa57e5555f/play/game.mjs#L51-L63) blob 8ece4768501a140d02191c3b44b9956e6c1377f8. 원 click handler를 그대로 추출해 V8에서 wave2/ready, 0코인, 5슬롯에 순차 실행: {"held":5,"coins":0,"renders":5}. 즉 초기 PR에서는 5개 고정 및 무비용 토글 가능. 이는 초기 PR의 실제 함수 재현이며 대표 LAB04 원본/실폰 터치 결함 재현 아님. 1437 인계의 4개 상한/비용은 실제 owner 결정과 quote에 연결. UI는 비용 부과 시점/금액을 정하지 않음. 초기 PR [style L113–125](https://github.com/soneyn21-crypto/nyamnyam/blob/39ec0cbf511d69b6a5aefa770099a0aa57e5555f/play/style.css#L113-L125)에서 슬롯 버튼 자체는 min-height63px 이상이나 disabled opacity 1, 고정/황금/shine CSS 경쟁 가능. 실제 LAB04 최신 터치 hit-test 원인 미확정.

## UI 최소 변경
- 하단 5재료의 기존 네이티브 button 전체가 고정 터치 영역. 자식은 pointer-events:none, button touch-action:manipulation 후보, click 단일 처리(키보드 포함), pointerdown에서 토글 금지. 다른 슬롯과 영역 중첩 금지, 최소 44px 목표, 공간 부족 시 기존 R03 접근성 시트. 양손 전환은 조작 위치만; 슬롯 순서 불변. 고정은 색+자물쇠/텍스트/aria-pressed, 현재 고정 n/4, 가능한 실제 비용, 부족/상한/처리중 안내. 네 번째 고정 뒤 빈 슬롯 비활성, 고정된 슬롯의 해제 가능성은 owner quote에 따름. 해제 비용도 임의 가정 금지. 상태 최신 원장만 반영; 애니메이션 중/종료/요청 중 차단, 동시 입력 직렬화. 현재 JS는 상태/이벤트 모델, DOM/CSS는 통합자가 실제 화면에서 적용할 제안.
- 반복 입력: 단순 지급 완료 연출 뒤 닫기 1탭 제거 후보(자동 복귀 설정 켠 경우); 포커 패/합성/조커 선택/비용 확인/정산 내용은 자동 확정 또는 숨김 금지. 초기 PR 적 처치 재화는 기존 엔진에 직접 지급 여부 확인 후 유지; UI가 수령 버튼/재화 지급을 새로 만들지 않음. 자동 복귀는 presentation만, 엔진 명령 0. 감소모션은 동일 완료 사건 사용. 화면 숨김/정지/선택 중/포커스가 상세 내에 있으면 자동 닫기 금지, 수동 닫기 유지. 실제 탭 절감은 수동 닫기 1→0이라는 설계 산술, 사용자 실측 아님. 선택을 수반하는 조리/재화 소비/합성/조커는 원래 명시 입력 유지.
- 같은 실제 LAB04 후속에서 13-2가 667×375/844×390/390×844, 양 그립/노치/200% 글자, 슬롯 중심·모서리·경계·빠른 연타·스크롤·키보드, 4고정→5번째 거절→해제→재고정, 잔액 부족/회전/다른 판/종료·지연 receipt, 연출 생략/중복/다른 선택 열린 상태를 검수. 실제 클릭 수와 의사결정 횟수를 분리 계측. 20시 QA/23:59 비공개 목표 우선. 실제 엔진/저장/경제/광고/공개판 변경 없음.

## 실행 가능한 표시 계약
아래 JS 블록을 hold-auto-return.cjs로 저장, Node 18+ 실행. 실제 V8 자체 실행 결과 1965 checks passed. 대역 quote의 3코인 등은 제품 수치가 아님. 입력 불변 및 단일 지급 표시, 자동복귀의 non-decision 경계만 확인. scope는 동일 실행 객체/실제 권한 nonce에 매핑. UI는 보안/경제 원장 아님. receipt 검증 이후 실제 owner snapshot을 다시 읽으며 최신 판과 다른 응답은 무효.

```js
// Node 18+. Display-only candidate; authoritative engine issues quote and receipt.
const integer=x=>Number.isSafeInteger(x)&&x>=0;
function holdView(s,i,q){
  if(!s||!Number.isInteger(i)||i<0||i>=5||!Array.isArray(s.held)||s.held.length!==5||s.held.some(x=>typeof x!=="boolean"))return {enabled:false,reason:"refresh"};
  const held=s.held[i],count=s.held.filter(Boolean).length;
  const out=(reason,extra={})=>({held,count,enabled:reason==="ready",reason,...extra});
  if(s.phase!=="ready"||s.ended||s.pending||s.unlocked!==true)return out("wait");
  if(!held&&count>=4)return out("limit4");
  if(!q||q.scope!==s.scope||q.rev!==s.rev||q.slot!==i||q.desired!==!held||!q.token||q.allowed!==true||!integer(q.cost)||!integer(s.coins))return out("refresh");
  if(q.cost>s.coins)return out("insufficient",{cost:q.cost});
  return out("ready",{cost:q.cost,command:{scope:s.scope,rev:s.rev,slot:i,desired:!held,token:q.token}});
}
// One native button click, never pointerdown + click. Caller must synchronously set pending
// before sending a command; no optimistic toggle, no automatic retry or cost debit.
function holdReceipt(s,r,seen){
  const p=s.pending;
  if(!p||!r||s.ended||p.scope!==s.scope||r.scope!==s.scope||r.token!==p.token||r.slot!==p.slot||r.baseRev!==p.rev||r.ok!==true||r.committed!==true||!integer(r.rev)||r.rev<=p.rev||typeof r.eventId!=="string"||!r.eventId||seen.has(r.eventId)||!Array.isArray(r.held)||r.held.length!==5||r.held.some(x=>typeof x!=="boolean")||r.held.filter(Boolean).length>4||r.held[p.slot]!==p.desired||!integer(r.coins))return null;
  seen.add(r.eventId);return {refresh:true,held:r.held.slice(),coins:r.coins};
}
// Auto-return only dismisses a noninteractive presentation; it never issues a game command.
function autoReturn(v,e){
  if(!v||!e||v.scope!==e.scope||v.presentationId!==e.presentationId||v.rev!==e.rev||v.ended||v.pending||v.choiceOpen||v.kind!=="receipt-only"||v.committed!==true||v.autoReturn!==true||v.focusInside||v.paused||v.hidden||!["animation-complete","reduced-motion-complete"].includes(e.kind))return null;
  return {action:"close-presentation",presentationId:v.presentationId,scope:v.scope};
}
function tests(){
 let n=0;const check=(x,l)=>{if(!x)throw Error(l);n++};
 const scope={}, token={}; const base={scope,rev:2,phase:"ready",unlocked:true,ended:false,pending:null,coins:10};
 const q=(i,held)=>({scope,rev:2,slot:i,desired:!held[i],allowed:true,token,cost:3});
 for(let mask=0;mask<32;mask++){
  const held=Array.from({length:5},(_,i)=>!!(mask&(1<<i))),count=held.filter(Boolean).length;
  for(let i=0;i<5;i++)for(const coins of [0,3,10])for(const phase of ["ready","rolling"])for(const pending of [null,{}]){
   const s={...base,held,coins,phase,pending},before=JSON.stringify(s),r=holdView(s,i,q(i,held));
   const want=phase==="ready"&&!pending&&(held[i]||count<4)&&coins>=3;
   check(r.enabled===want&&JSON.stringify(s)===before,"mask guard");
  }
 }
 const held=[false,true,true,true,true],s={...base,held};
 check(holdView(s,0,q(0,held)).reason==="limit4","fifth hold");check(holdView(s,1,q(1,held)).enabled,"unlock at cap");
 const h=[false,false,false,false,false],b={...base,held:h},good=q(0,h);
 for(const d of [{scope:{}},{rev:1},{slot:1},{desired:false},{token:null},{allowed:false},{cost:NaN},{cost:-1},{cost:.5}])check(!holdView(b,0,{...good,...d}).enabled,"bad quote");
 check(!holdView({...b,ended:true},0,good).enabled,"ended");check(!holdView({...b,unlocked:false},0,good).enabled,"locked");
 const p=holdView(b,0,good).command,active={...b,pending:p},receipt={scope,token,slot:0,baseRev:2,rev:3,ok:true,committed:true,eventId:"h1",held:[true,false,false,false,false],coins:7},seen=new Set();
 for(const d of [{scope:{}},{token:{}},{slot:1},{baseRev:1},{rev:2},{ok:false},{committed:false},{eventId:""},{held:h},{held:[true,true,true,true,true]},{coins:-1}])check(!holdReceipt(active,{...receipt,...d},seen),"bad receipt");
 check(seen.size===0,"no false events");check(!holdReceipt(b,receipt,seen),"no pending");check(!holdReceipt({...active,ended:true},receipt,seen),"ended receipt");check(holdReceipt(active,receipt,seen).coins===7,"actual");check(!holdReceipt(active,receipt,seen),"duplicate");
 const v={scope,rev:3,presentationId:"p",kind:"receipt-only",committed:true,autoReturn:true},e={scope,rev:3,presentationId:"p",kind:"animation-complete"};
 check(autoReturn(v,e).action==="close-presentation","return");check(!!autoReturn(v,{...e,kind:"reduced-motion-complete"}),"reduced");
 for(const d of [{ended:true},{pending:{}},{choiceOpen:true},{kind:"joker"},{kind:"merge-preview"},{committed:false},{autoReturn:false},{focusInside:true},{paused:true},{hidden:true}])check(!autoReturn({...v,...d},e),"preserve action");
 for(const d of [{scope:{}},{rev:2},{presentationId:"old"},{kind:"click"}])check(!autoReturn(v,{...e,...d}),"stale");
 return n;
}
console.log(tests()+" checks passed");
```

## 재사용·차단
직전 9c8d96f7 이후 32커밋 관측, P9 blob d30e9b60ebaaf5cc5278ca32bf17468e8174f5ea·R03 blob 7b460aa61256b4934387488b54aafb7373fe6539 대조. R1/R2 ZIP 내부 13+37=50/50 SHA256 일치, 기존 07-recipe-R2-recovery.md의 반출 차단 유지(원 HTML/ZIP 미전달, 우회 없음). 현재 PROTOCOL ee62256e, DECISIONS e7e4f57f, TASKS f2f96dfd, STATUS 317bda55, catalog 7168b41f, QUEUE 1c7b5372 확인. MCT3→4 인수 및 1437 실제 요청 확인, 12:26 기존 화풍 유지·6안 중단, P0 6탭 보존, T005 보류. 이 계약 자체만 신규 원격 실물; 실제 담당 ACK/브라우저/독립 QA/통합/배포 없음.
