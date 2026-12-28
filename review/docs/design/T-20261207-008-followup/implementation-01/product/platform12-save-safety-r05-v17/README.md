# T008 / 플랫폼12 / R05-v17 · 동시 가져오기 및 복구 경쟁 (QA 0355/총괄 0431)

**사용자 2026-12-09 07:06 지시. v17 1796767442-1c71의 save.js 한 파일 전용 후보. 미게시. F2 NO-GO/지인 초대 차단은 13·director의 실제 최종 검수 전까지 유지.** v17 R04/11 stage2/카톡 안내 적용 및 브라우저 보고는 기존 게시자 ACK/README로 인수했으며 여기서 실제 브라우저를 다시 실행하지 않았다.

## 입력·출력
- handoff/web-claude/T-20261207-008-beta-v17/HASHES-v17-source-200.txt SHA256 4a4f97552a76a20f12f02c7931478024bbfbeb1d5fd628b4a7e6218575c6c150, published-201 장부 660411f10d39e3d93a101dc4a495d9d742c3fb42c6dfadf1fbd1fdca6406da58. 두 장부 save/game 일치. 정확 원본 src/c14/fruit/save.js → R03 patch → R04 patch 원문을 실제 재실행하여 input SHA256 b75a4cefd61a9ce6d137278ae31d1c7abf5aa3b5d9cfb8b0291ed56e56848847 / 29460B 대조. 실제 200/201 전체 파일 트리 확보·CLI 실행은 미실시.
- output save.js SHA256 27f43ae1b51816cb18ab892c465d60b1a8f3da5e7114a97450a514cebc17ac45 / 37247B, patch SHA256 9c2c6626e268f2b849e8974b686117c48c02e9725cb1b8a264b6f5de5afc160e. 기존 게임 7480fd0548e24cec0d809c448c05812e0c52b567a8b236a02796ee4063bffeb8, 정본 index c49c54d8d287a73db74faf610cdfaa1de3902e90ac92f4fea29f93cd9886f731, 후처리 index 8312ddcda99092871f391336fa119602eac7dd12110b9f5f88ca28f6e043be50, home/UI/카톡/선행팩/11 stage2 불변. 기존 SAVE_VER=1, NYAM1, fdfbqa2_ 및 기존 R04 claim/draft·R02 journal 키/형식 유지; 새 영구 키 없음. R04의 일반 저장/시계 역행 보호 유지.
- 출력 도구는 정확 input/output과 모든 테스트/패치 원문 SHA를 검증하여 별도 경로에 save.js 하나만 쓴다. 기존 출력 및 소스 내부 경로 거부. 입력 폴더 자체를 수정하지 않는다. Node 표준 라이브러리만. repo checkout에서 실행(출력 부모 폴더 미리 생성).
```
node apply.cjs /verified/v17-www/save.js /work/r05-overlay/save.js
```
이전 R03/R04를 다시 합치지 않는다. 최신 game/index는 기존 담당자의 정본을 유지. 실제 build manifest/정본 및 게시 장부는 단일 게시자가 실제 조립 후 재생성.

## 동작 (fallback)
1. 정상 단일 창 가져오기 및 기존 메모리/지원 Web Locks 진입은 유지한다. import가 실제 기존 R04 일반 저장과 같은 advisory claim을 사용. 기존 meta/header뿐 아니라 현재 run, pre/bk1/broken/previous 및 journal 원문 스냅샷을 claim 획득 직전/직후, 준비 journal 쓰기/각 공유 쓰기/확정/삭제 전후, draft confirmed 전후에 정확 대조한다.
2. 다른 창 또는 세대 충돌은 성공 빈 문자열 대신 명시 오류 및 원문 보관 안내. 상대 분기의 meta와 가져올 run 원문은 conflict draft로 남긴다. 저장/가져오기/복구가 자기 claim과 정확 journal을 확인한다. 외부 journal 또는 다른 값이 확인되면 무조건 롤백·삭제하지 않는다. 자동 경제/영수증/보유 합집합, 중복 지급/차감 없음.
3. 재접속 창은 다른 claim에 속하는 prepared/committed journal을 복구하지 않는다. 읽기/플레이만 가능하고 영구 쓰기는 제한; 진행 중 journal의 표시값은 확정된 최신 pair라는 뜻이 아니다. 오류로 journal+claim이 남거나 강제 종료된 경우 기존 '다른 창 닫고 다시 열기' 확인 경로에서 실제 모든 다른 창 종료를 사용자에게 확인, 정확 claim 및 보관본 존재 확인 후 claim만 해제. 다음 실행에서 자기 claim을 취득하고 journal 복구. 불명 시 원문 보존 및 중지. claim의 자동 만료/회수 없음.
4. 충돌 원문 복사 버튼은 비교용 evidence JSON이지 검증된 NYAM1 자동 가져오기 자료가 아니다. R04에서 이미 숨겨져 있던 과거 confirmed 분기를 전부 자동 conflict로 바꾸지 않음(정상 후속 import와 구별할 근거 없음). 보관본은 삭제/자동 prune하지 않고 같은 탭 정상 확인 슬롯 재사용. quota 부족 시 보관/가져오기 실패 가능; 휘발성 복사 안내. 사용자 실데이터에서 장애 주입/삭제 금지.

## 재현/검증
- 독립 13 원문: mailbox/web-claude/20261209-0355_13-QA_T-20261207-008_r04-independent-import-race.md (blob 8ed4f7d05e60c8790364c745303b2afd54749c4f). 그 JS 블록을 qa-import-race.cjs에 원문 그대로 삽입, 동일 R04 harness에서 r04 변수에 R05 후보 주입. 기존 기대 실패 재현 별도. 실제 R04: A/B 모두 성공, A 101/R9 활성, B 250/R19 confirmed 보관만·경고 없음. R05: A 성공, B 비어 있지 않은 오류, A 101/R9 활성, B 250/보석19/권12·5/u59/receipt b/R19 원문 conflict 보관, 즉시 및 재접속 안내. B는 성공 확정 저장이 아님.
- 총괄 mailbox/13-QA/20261209-0431_director_T-20261207-008_r04-mixed-import-boot-race.md: 기존 ordinary/journal 양쪽 성공 및 boot/run 혼합을 별도 재현. 동일 ordinary/boot × journal/primary/header/run/journalRemove/draftConfirm 12조건 새 후보 통과: ordinary B 거절+보관, boot B의 Map 변경 없음+RO/안내, A 정확 meta/run. claim 전 B 성공 두 조건, 혼합 R04/비협조 R03, run-only 변화, quota, foreign journal/claim, 정상 연속 import도 확인.
- 이전 101 조건 유지: R03 73/73, R04 28/28. 단, R03의 fallback 강제종료 복구 1조건은 현재 claim이 살아 있는 writer인지 구별 불가하므로 기존 자동복구 기대를 더 안전한 **읽기전용+원문 불변 → 실제 기존 사용자 확인 버튼 콜백 호출(대역 confirm true) → 재접속 복구**로 보강. 원래 복원 pair 비교·journal 제거 assertion 유지. regression-r03.cjs는 이 1조건 및 콜백 capture harness만 변경. 변경 전 R03 73원문은 R04에서 재실행 성공. R04 28원문 테스트 변경 없음. 현재 73+28+신규31=132 후보 검사 통과, 신규 반례 재현 3/3(기존 반례 대조 제외), 구문1/1, 입력 guard 단위6/6. regression-results.json, import-results.json, source-evidence.json. 실제 공유 Map, 동기 hook, 가상 Date·Web Locks·confirm 대역. 실제 브라우저/실기기/물리 종료와 FS CLI 전체 실행 미실시.

## 보장 범위 및 다음 검수
**localStorage는 CAS/다중 키 원자적 트랜잭션이 아니다.** claim 또한 read/write 사이 경쟁 가능. 협조하는 현재 코드의 확인된 충돌에서 성공 표시/추가 덮어쓰기 방지 및 성공적으로 기록된 evidence를 남기는 방어. 개별 쓰기 직전 확인과 실제 쓰기 사이에 다른 writer가 끼어들 수 있어 일시적 partial pair 또는 journal 충돌을 완전히 없애지 못하며, 감지 시 해당 journal/claim을 남길 수 있다. claim 해제 확인에서 사용자 사실 확인 오류나 구버전 비협조, 다른 origin/partition/기기, OS 전원 장애, 저장소 삭제/용량 부족에서 완전 무손실 보장 없음. 기존 게임의 run 직접 쓰기와 모든 멀티키 정산을 하나의 원자 트랜잭션으로 바꾸는 수정이 아님. 기존 R04 일반 쓰기 및 exclusive/memory 보호는 기존 수준.
- web-claude 실제 v17 exact save 입력 CLI 성공 및 game/index 불변 대조. 3해상도 정상 단일 창·메모리·Locks 없음/거부/timeout·카톡, 실제 두 탭 barrier와 import/import·ordinary/import·boot/import 6지점, 오래된 R04/R03 창, claim 해제/저널 중단 복구/재접속, quota 및 storage event 누락, SAVE06 역행, 기존 데이터/보유/영수증/정산 정확히 1회/둘째판 확인. 13 독립 검수 뒤 기존 단일 게시자가 같은 링크 적용. 실제 사용자 저장 테스트 금지. 미해결 journal/claim 상태에서 다운그레이드 금지. 새로운 save 해시로 후속 단계의 실제 장부 갱신 필요(가드 완화 금지), 현재 v17 game 7480fd05…는 그대로. F2 최종 판정 별도, 실제 수신 ACK 대기.