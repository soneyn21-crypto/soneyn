# T-20261207-008 · 07 #23 배속 표시/행동 상태 계약 R01 (격리 의견)
2026-12-09 23:38 KST · [23:10 기존 재배정](../../decisions/20261209-v64-fix-consensus.md) #23(03/07/11/12) 및 기존 [07-14](../../research/07-detail-R02.md) 후속. [23:23~25 야간 운영](../../decisions/야간운영_지시_20261209_2323.md)에 따라 보조 그림은 기존 Arena/디자인 회람, 중요 그림은 기존 디자인팀; 이번은 상태 계약만. 21:22 web-claude 단일 컨트롤타워 유지. 새 배속 버튼·해금 정책·아트·발주 없음.

## 실제 최신 동기 사본의 표시 단절
- [v65 공개 동기 25bc920c](https://github.com/soneyn21-crypto/nyamnyam/commit/25bc920caf7dcc0159e7d68bfeac1714ff70d518) 22:18 KST. game.js blob 357da766d835f6453ecd55e4321222c1c30d806d L327–328,336–338; data.js 97660a814086a6bb8d05225a3fa63acafef674cf L448; adaptive-controls.js dce0f77d6414d38de3ccde82ca5fb7a9cd272e83 L198–199; quickcraft.js 739cdaf656f2304ecd66ba108947b28b319e4f76 L25–37. 기존 #5 [회귀 기록](upgrade-cost-v65-regression.md) blob fd151c3ed115f1b46f819759492002de027e71ec 일치, 공용 src/live v36 유지. 실제 Claude artifact/폰과 동일성 미확인.
- v64에서 중복 배속 표시 제거한 뒤 quickcraft의 #spdpips에는 display:none!important, .on의 display:flex는 일반 우선순위. 해당 CSS 내 기존 단계 표시/조건 클릭은 숨겨져 있다. adaptive-controls의 기존 단일 버튼은 현재 n× 및 '배속', 접근성 이름은 현재 값과 '누르면 배속 변경'뿐. index.html v65 로딩 TIP은 여전히 '배속 버튼 아래 칸으로 몇 배속까지 열렸는지 볼 수 있어요'라고 안내. 실제 전체 cascade/기기에서 표시 여부는 별도 검증.
- 실제 cycleSpeed: 1→2(잠김이면 1 유지+조건 토스트), 2→3(잠김이면 1로 복귀+토스트), 3→1. 2 허용은 현재 spdOK가 판단, 일반계정의 best>=10 또는 기존 권한; 3은 기존 x3 권한(가족/권한 강제 OFF 예외 포함). 3배속 판매·가격·권한 정책은 D03 합의 전 결정하지 않음. '상점 상품으로 열릴 예정' 원천 문구는 현재 코드 사실이지 확정 상품 약속 아님.

## 기존 노드에 연결할 상태 (제안, 실제 UI 수정 아님)
- 기존 speed chip 하나만 사용. 현재 값은 기존 title, 짧은 다음 동작은 sub, 실제 읽는 이름은 aria-label. 2/3 잠김 이유는 기존 toast/설정 도움말에 연결(2는 SPEED_CFG.x2.label 실제 값; 3은 '이용 조건 미확정' 제안, 합의 전 구매 약속 없음). 로딩 TIP은 '전투 배속 버튼에서 현재 배속과 다음 동작을 확인할 수 있어요'로 교체 제안. 별도 #spdpips 부활/새 조작 핸들러 없음.
- 렌더는 같은 상태 스냅샷에서 spdOK(1..3), speed, 실제 actionable()를 읽기만 한다. 중단/모달/회전·제스처 가드는 11 기존 소유, stale 권한은 이전 프로필의 해금 표시 금지. UNCONFIRMED는 기존 권한/현재 상태 재조회 요청, 자체 speed/권한 초기화 금지. 버튼 클릭/배속/시간/해금/저장 그대로. READONLY는 기존 인터랙션 비활성 상태를 반영. DOM 이름과 실제 action 동일 여부를 13에서 검수.
- 844×390 / 667×375 / 390×844, 좌우 그립, safe-area, 200% 글자, pause/모달/회전/프로필 전환에서 기존 chip 하나, 현재/다음 구분, hit rect 겹침0·접근성 이름 동기화. 기존 48dp 목표와 승인 HUD/파츠 보존. 실제 폭/디자인 적용 전 합동 검수. 화면/그림을 도형으로 대체하지 않음.

## 격리 상태 모델
```js
function speedView(s){
  if(!s||!s.play||!s.visible)return {state:"HIDDEN"};
  if(!s.valid||![1,2,3].includes(s.speed)||!Array.isArray(s.allowed)||s.allowed.length!==3||s.allowed.some(v=>typeof v!=="boolean")||!s.allowed[0]||!s.allowed[s.speed-1])return {state:"UNCONFIRMED"};
  const target=s.speed===1?2:s.speed===2?3:1, locked=!s.allowed[target-1], next=locked?1:target;
  const state=s.actionable?"READY":"READONLY";
  return {state,current:s.speed,next,locked:locked?target:null,allowed:s.allowed.slice(),sub:state==="READONLY"?"배속 · 조작 대기":locked?(target===2?"2× 잠김":"다음 1× · 3× 잠김"):"다음 "+next+"×",label:"현재 "+s.speed+"배속"+(state==="READONLY"?", 조작 대기":locked?(target===2?", 2배속 잠김, 누르면 해금 조건 안내":", 다음 1배속, 3배속 잠김"):", 다음 "+next+"배속")};
}
```
실행: 위 정확 game.js L327–328,336–338 원함수 세 개를 V8에 그대로 추출; data.js의 관련 필드를 대역 객체로 공급, toast만 기록. 실제 원함수 결과와 모델의 예고값/잠김 여부 비교, 원천 쓰기 없음. 7 권한 조건×3 현재 값 = 21/21 (정상 15개, 비정상 활성 권한 상태 6개는 UNCONFIRMED). 추가 7/7 (홈·숨김·정지·미확인·값4·누락·프로필 전환 대역). 합계 28/28. 비정상 상태는 경계 시험이며 실제 프로필 전환에서 발생한다는 증거 아님.
| 대역 | 허용 1/2/3 | 실제 1/2/3 누른 뒤 |
|---|---|---|
|신규|O/X/X|1(안내)/1(안내)/1|
|9라운드|O/X/X|1(안내)/1(안내)/1|
|10라운드|O/O/X|2/1(안내)/1|
|x2 권한|O/O/X|2/1(안내)/1|
|x3 권한|O/O/O|2/3/1|
|가족 마스터|O/O/O|2/3/1|
|권한 강제 OFF|O/O/O|2/3/1|

기존 11의 CORE60 R02와 13 독립 재검수의 정지/같은 tick 처리에는 손대지 않음. 다음 담당: web-claude 기존 #23 회람→03/12 D03 해금 문구 합의, 11 기존 chip 상태 바인딩, 디자인팀 기존 승인 HUD, 13 실제 기기·독립 검수. 07 발신 등록 권한 최신 재확인 불가: 기존 격리 감사 경로에만 기록, mailbox/공용 장부/본편/저장/경제/T005/공개판 변경 없음. 실제 수신·구현·독립검수·게시 미확인.
