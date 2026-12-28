# T-20261207-008 · 07 D02 소환 결과 표시 계약 R01 (격리 회람 의견)
2026-12-10 01:38 KST. [D02 최신 총괄 합의표](../../decisions/D02-T008-consensus.md) blob 09ca3e3a6f54e1ce89eda831fc91737d12d296d7 및 [대표 22:45 의견](../../decisions/대표의견_20261209_2245_소환과다_시너지덱.md) blob 8abd23c9c1f556d4b007dd6e59ca721fc9e39fd9. 총괄 fe3c24b2/9bec16e1의 02 모델 반례 수정은 02 담당, 11 전투 담당의 선점 유지. 07은 기존 07-12 첫 성공 표시만 후속. 다른 의견 열람 후 작성(맹검 아님). 직전 world-codex-R01.md blob ac9fa6285341d5982ea66919753b80890c25e1b9, speed-state-v65-R01.md 4099679c1ab474d79a27eed0213a7412df8ef31e, upgrade-cost-v65-regression.md fd151c3ed115f1b46f819759492002de027e71ec 현재 일치.
## 07 의견
조건부 찬성: 네 덱의 핵심/지원/조건/약점/기회비용을 기존 카드 설명으로 판별 가능하게 하되, 실제 일반전 덱 적용 전 효과·확률·8장 고정·조커/임시 소환은 실험이라고 표시한다. B안 및 승인 2D 유지, 3D 참고만. 반대: 카드 보유/소환 클릭/코인 차감/누적 소환 횟수만으로 전장 배치·첫 성공을 표시, 대기 지급을 실패로 간주해 환불/재지급, 임시 아군을 영구 보유/합성 가능으로 표시. 기존 덱·유닛 소유·비용 변경 없음. 02/11의 신규 효과 및 12 원장 보존 검증 전 신규 표시 연결 OFF.
## 실제 소스 대조
[고정 공개 v65](https://github.com/soneyn21-crypto/nyamnyam/commit/25bc920caf7dcc0159e7d68bfeac1714ff70d518), game.js blob 357da766d835f6453ecd55e4321222c1c30d806d; 공용 src/live v36과 최신 artifact/실기 동일성 미확인. game.js L500–510: summon은 부족/만석이면 반환; 차감·nsum·st.summons 증가 후 putUnit 반환 무시하고 SFX/고등급 문구·FX 실행. putUnit은 실제 span 위치로 i를 바꾸거나 waitPush 후 -1 반환. 따라서 최초 i 및 소환 카운터는 실제 배치 증거가 아님. L283–286: 대기 G.wait의 기존 안내와 waitTick 배치; L1250 대기 수 표시; L1538/1548 저장·복원. 기존 대기 표시/효과/정산/저장 수정 금지. 코드 경로상 가능성이고 실제 플레이 발생률·현재 폰 결함 미측정.
## 읽기 전용 계약
11이 기존 행동과 판의 실제 증거를 묶은 현 판/프로필 세대 토큰(owner), 액션 id, 차감 확정 여부, 실제 queue 삽입 확인 또는 실제 cell index/유닛 일치 확인을 제공할 때만 적용. 이 값은 제안 인터페이스이지 현행 API라고 주장하지 않음. 클릭·SFX·시간·카운터로 증거 합성 금지. 대기 후 배치는 별도 실제 placement 사건으로 전달하되 최초 행동과 연결이 확실한 경우만 1회 성공 표시; 기존 wait에 ID가 없으므로 임의 매칭/저장키 추가 금지. 불명확하면 기존 일반 대기 표시만 유지. 이미 보여준 id는 표시 소유자에서 현 판 한정 중복 차단(새 저장 없음). reducedMotion/정지에서는 텍스트만; 유효 사건 재생으로 경제/전투를 호출하지 않음. 기존 HUD 보조 문구/알림 큐 재사용, 새 버튼·새 팝업·새 에셋 없음.
```js
function summonView(s){if(!s||!s.owner||s.owner!==s.currentOwner||!s.visible)return {state:"HIDDEN"};if(!s.event||s.event.owner!==s.owner||!s.event.id||s.event.id!==s.currentAction)return {state:"UNCONFIRMED",label:"소환 결과 확인 중",celebrate:false};const e=s.event; if(e.kind==="blocked"&&e.costCommitted===false&&e.placement==="none")return {state:"BLOCKED",label:e.reason==="coins"?"코인이 부족해요":e.reason==="space"?"자리가 부족해요":"소환할 수 없어요",celebrate:false};if(e.costCommitted===true&&e.placement==="queued"&&e.queueConfirmed===true)return {state:"QUEUED",label:"소환 대기 · 자리가 나면 배치돼요",celebrate:false};if(e.costCommitted===true&&e.placement==="board"&&Number.isSafeInteger(e.cell)&&e.cell>=0&&e.cellConfirmed===true)return {state:"PLACED",label:"친구 배치 완료",celebrate:!s.paused&&!s.reducedMotion&&!s.alreadyShown,cell:e.cell};return {state:"UNCONFIRMED",label:"소환 결과 확인 중",celebrate:false}}
```
## 이번 실행 확인
V8 순수 모델 18개 + 정확 원문 문자열 계약 5개 = 23/23. 테스트 결과:
1. PASS 원본 소환 차감 후 putUnit 반환 미사용
2. PASS 원본 대기열 이동 및 -1
3. PASS 원본 위치 변경 가능
4. PASS 원본 대기 복귀
5. PASS 원본 대기 저장
6. PASS 실제 배치 위치
7. PASS 대기 성공 연출 금지
8. PASS 대기 근거 없음
9. PASS 코인 부족
10. PASS 만석
11. PASS 차감 상태 충돌
12. PASS 셀 음수
13. PASS 셀 근거 없음
14. PASS 이전 판
15. PASS 이전 이벤트
16. PASS 이전 액션
17. PASS 정지
18. PASS 축소 모션
19. PASS 중복 표시
20. PASS 화면 종료
21. PASS 차감만
22. PASS 클릭만
23. PASS 읽기 전용
이는 DOM/실기/실제 소환 실행/독립 QA가 아니다. 모델 값은 fixture. 실제 844×390/667×375/390×844, 좌우 그립, safe area, 200% 글자, 코인 부족·만석·다칸 대기·실제 위치 변경·자동 정리·대기 복귀·재접속·연타·정지·회전, 실제 코인/유닛/기존 FX와 일치, 첫 성공 1회 및 가짜 연출 0을 13이 독립 확인해야 함. 신규 비용/수치/덱 효과 검증은 기존 02/03/11/12/13/14 범위 유지.
다음: web-claude 기존 D02 회람에 의견 인수, 11 현행 이벤트 접점 확인, 12 저장/대기 식별 검토, 13 독립 검수, 14 사용자 이해. 07 발신 권한 미확인(07-ux mailbox 경로 404는 해당 경로만); 기존 격리 감사 경로에 보존. 공용 장부/메일 수정 없음. 전원 합의/실제 수신/적용/실기/게시 미완료. T005 및 공개판·비용·저장·경제·전투 변경 없음.
