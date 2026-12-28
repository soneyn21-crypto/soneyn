# T008 / 12 플랫폼·서비스 / 저장 충돌 안전 R04-v15
2026-12-09 KST. v15 1796751391-0822, 정확 save.js 371e7af3… 대상. 사용자 직접 지정 QA-SAVE-05(P1) 및 총괄의 같은 F2 선점에 포함된 SAVE-06(시계 역행/구 코드 가져오기) 보완. **미게시, F2/지인 초대 차단은 실제 브라우저·13 독립 QA 뒤에만 해제.** 기존 web-claude 단일 게시/13 독립 검수. 새 게임 정책/재화 지급·차감/자동 합집합/실 사용자 저장 변경 없음.

## 1. 정확한 입력과 적용
- v15 정본 200 장부 handoff/web-claude/T-20261207-008-beta-v15/HASHES-v15-source-200.txt SHA256 5368257352a17cdf5e2880760adc2641ca0a88d150ae5905e6e06cf95e129d67. 실제 src/c14/fruit/save.js + 이전 R03-v13 patch.cjs 재구성, SHA256 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1 / 20127B, v15 장부 일치.
- 출력 save.js b75a4cefd61a9ce6d137278ae31d1c7abf5aa3b5d9cfb8b0291ed56e56848847 / 29460B. patch.cjs SHA256 8cce9accfe743b63e3bfb30da05874a07de6c051e1297588fa28e78282f9279f. test SHA256 e5396afed1ca85d19afe84232bbe06e778224838b72a0b2433671fb56fe5e52f.
- **변경 runtime 1파일 save.js만.** v15 game 4434d671dca9a79aa90fc4e617cc0ecfaed0c09b57b283e826244b8678e7d5e9, 정본 index 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d, home/data/VIS/확률/카톡/선행팩 후처리 등 전부 건드리지 않음. 200 장부 읽음, 실제 200개 전체 바이트 대조는 아님.
- 저장 형식 SAVE_VER=1, NYAM1, 기존 meta/run/header/backup/journal 키와 형식 보존. 같은 기존 meta prefix 뒤 `__r04claim`과 `__r04draft_<탭ID>_<순번>`만 보조 추가. 별도 세대 필드로 기존 메타 스키마를 변경하지 않고 기존 sts/header와 원문 pair로 비교. 자동 병합 금지.
- 적용: repo checkout에서 해당 폴더의 도구 사용. 출력 부모 디렉터리는 따로 준비하고 save.js는 없어야 함.
```
node apply.cjs /verified/v15-www/save.js /work/r04-overlay/save.js
```
도구는 정확 입력·patch·test·기존 R03 원문/테스트 SHA 확인, R03 재구성, 기존 73 + 신규 28 실행, 구문·출력 해시·원본 불변을 대조 후 save.js 하나만 작성. 기존 R03 후보를 또 적용하지 않음. 전체 CLI filesystem 실행은 이 세션 미검증. 현재 통합자가 적용 성공 receipt를 확인하고 실제 조립본의 build manifest/전체 SHA 장부만 재생성.

## 2. QA-SAVE-05 정책과 근거
- Web Locks 없음/거부/시간초과: 기존 부팅·정상 단일 창 지속저장 허용. 저장 차단 브라우저의 __PK_MEMSTORE 그대로; 휘발성 메모리에서는 draft/claim을 추가하지 않음. 실제 다른 writer의 live lease(기존 6초) 또는 claim/관측한 raw/header 세대 변화가 확인되면 쓰기만 거절하고 플레이 진입은 유지. 폴백 모드를 이유로 게임 차단하지 않음.
- ordinary fallback write: 쓰기 전 raw meta+header 정확 pair 비교 → 별도 검증 가능한 탭별 draft에 기존 pair/관측 run/쓰려는 meta 보관 → 짧은 동기 advisory claim을 읽고 기록·다시 확인 → 원본/헤더/백업 각 쓰기 전후 pair/claim/저널/lease 대조 → 확인된 경우만 true. 충돌/무음 쓰기 실패에서 불확실한 원본을 다시 덮는 자동 retry 제거. 저장 불가능·충돌 경고, 실패 시 false. 다른 탭 storage 이벤트에서도 실제 현재 pair가 바뀐 경우에만 RO 및 후보 보관. 이벤트 지연/누락에도 pre/post 검사를 수행. 살아 있는 기존 lease의 timeout/reject/late callback fallback 우회도 쓰기 단계에서 보호.
- QA 0122 원문 그대로인 hook(공유 Map, A 첫 meta setItem 직전 B 전체 writeMetaSafe, 둘 다 같은 초기 Date/revision, B pearl250/u59/r2, A pearl101)을 재현. R03: A true/B true, C 101/u59·r2 없음. R04 둘 다 새 코드: A true/B false, C active 101, B의 충돌 draft에 250/u59/r2 원문 보존 및 경고. B는 확정 저장 성공이 아니라 **보류된 분기**임. 임의 합집합/자동 재지급 금지. 혼합 버전(B는 R03): B true/A false, header/최신 bk1 유지, C가 B 250/u59/r2 복구. claim 직전 B가 완료하는 순서도 B true/A false, B 활성 보존.
- 보관 기록 복사 버튼은 **원문 evidence JSON**을 제공(관측 run과 후보 meta가 동일 분기라고 보증하지 않으므로 NYAM1 자동 가져오기용이 아님). 보관본 비교 및 사용자 승인/QA 복구 판단을 먼저 한다. 실제 game.js 복구 UI는 변경하지 않음. 재로드 시 미확정 draft 탐색·안내 및 남은 claim 발견 시 읽기/플레이 가능·쓰기 제한. 중단 claim은 자동 만료 인수 금지; 다른 창을 모두 닫았음을 사용자가 직접 확인하는 버튼으로 정확 claim과 보관본 존재를 확인한 뒤 claim만 해제. 원본/보관본 삭제하지 않음. 자동 prune 없음: 같은 탭의 정상 연속 저장은 이전 확인 pair가 그대로일 때 한 슬롯 재사용, 다른 세션/충돌 보관본은 남겨 저장 공간 증가 가능. quota 부족 시 쓰기 시작하지 않음; 별도 보관도 실패할 경우 영구 보존 불가, 현재 문서에서 원문 복사/기존 저장 코드 백업 안내. archive는 자동 경제/소유 합병하지 않는다.

## 3. SAVE-06(총괄 동일 후보 범위)
정상 저장 백업의 envelope timestamp는 벽시계 대신 단조 증가 저장 리비전을 사용. 손상된 원본 복구에서 기존 검증 header의 h 및 길이와 정확히 일치하는 검증된 백업 우선. header가 없으면 한 종류의 유효 본문만 복구; 순서 불명·헤더 불일치와 복수 후보이면 원본 보존 및 쓰기 차단/복구 안내. 가장 큰 sts/ts만 고르는 방식 금지. 명시적인 구 코드 가져오기는 헤더/백업 순서를 존중. 가져오기 기존 R03 journal 보존, fallback에서는 추가 evidence 기록 및 known revision 비교. QA 0130 일반 저장/0226 구 코드 가져오기 시계 정상/역행/순방향 × fallback/exclusive: 신규 12/12, 활성 250/u59/r2 또는 의도적 import25/r0 및 판 r9 보존, 이전 백업/raw 보존. 실제 사용자의 저장 손실 사례가 아님.

## 4. 검증 범위와 제한
- 기존 R03 test.cjs 실제 73/73(원래 4개 반례 확인) 재실행. 신규 qa-save05-06.cjs 반례/정상 대조 11/11, R04 28/28. 합계 후보 101/101, 기존 원본 반례 4건과 신규 대조 11건은 합산하지 않음. 구문 1/1, 입력 가드 단위 5/5. results.json, source-evidence.json. 가상 Date, 공유 Map, 독립 Function, hook 교차 실행 및 모의 storage 이벤트/lease. 실제 브라우저, 물리 종료·disk flush, 실폰/카톡 미실행.
- **localStorage는 원자적 compare-and-swap이나 멀티 키 트랜잭션이 아니다.** claim 자체도 개별 read/write 사이 경쟁 가능. 최종 비교 직후 후발 writer, 구버전 코드의 무협조 쓰기, 타 origin/파티션, 저장소 삭제/전원 장애/용량 부족, 충돌 중 양쪽 import 또는 run 직접 쓰기의 전체 원자성은 보장하지 않음. 확인된 충돌에서 추가 overwrite/거짓 성공을 막고, 성공적으로 작성·검증된 draft/백업을 보존하는 방어. 특정 interleave에서 이미 원본 하나를 쓴 뒤 감지할 수도 있음(혼합 버전 사례); rollback을 무조건 실행하지 않음. 기존 Web Locks 지원 환경과 R03 보호 유지. 진짜 원자적 영구 저장이 필요하면 별도 승인된 async 저장 설계와 game 호출 접점 변경 필요.
- 13 독립 QA와 web-claude 실제 브라우저에서 동일 두 탭의 barrier/지연·동시 claim/late writer, no Locks/reject/timeout+live lease, storage event 누락, old R03+R04 혼합, 종료/재로드 및 claim 해제, quota/저장 막힘/메모리, 73 회귀, SAVE06 복구, 기존 meta/run/영수증·보유·재화, 실제 자연 정산 정확히 1회 및 둘째 판까지 확인. 안전하지 않은 구버전 즉시 롤백 금지(미해결 저널/claim), 실 사용자 계정 주입/삭제 금지. 이 후보만으로 F2 합격/지인 초대/Play 등록 주장 금지. 수신 ACK 별도.
