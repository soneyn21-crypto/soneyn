# T-20261207-008 / 12 플랫폼·서비스 / 저장 안전 R03 — 카카오톡 호환 + 합성 A 재기준

**사용자 최신 지시(2026-12-09 00:22 KST): R02의 잠금 미지원 진입 차단 철회. 이 R03이 R02를 대체하며 R02를 먼저 합치지 말 것. 실제 게시/통합 없음.**

## 1. 정확 입력
- codex 원작성자 delivery/common/game.js SHA256 32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda; 원작성자 v10-hero-auto/apply_hero.py의 game() 변환을 그대로 재현한 v11 SHA256 e76130dfc79a80a5a11dc1186eab2fb3eba8a437fa488e58f9e755e0d74920d7; first-merge-A/apply_first.py의 mergeAt(d.i,ti) → mergeAt(d.i,ti,'drag') 3곳 적용 후 합성 A SHA256 265b4ca5a2dc8738b9d104477b939b4f3b23b7cc7387ab101fb296c3f3a23ab7. 실제 원문을 가져와 UTF-8 바이트 SHA를 각각 대조.
- 입력 장부: `../gameplay-feedback-20261208/first-merge-A/LearnA.SHA256SUMS`, blob 44a8cead3c9df434a49540275c764d47f82d2ab3, SHA256 70bec998b70674fb9545559eb161bda41e42626400e4c7bd3c7386ec547fcd95. 정확 200파일, 효과 복구형 A만. v11 alone, LearnH, 이전 v10, 분할 후 p5 포함 201, 임의 합입본은 거부. 200 전체 실제 디렉터리는 여기 미확보; 변경 대상 세 파일 실제 재구성 바이트만 대조.
- 정본 index SHA256 c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133; save.js SHA256 2e4e4d1042ce3238f5c57660cbf1a8ba5dd40e1cc0e0c9dc3cfce8d6483b2ba7. 게시 후처리 index에는 직접 적용하지 않는다.
- v11→A 장부 차이 6개: adaptive-combat.js, adaptive-controls.js, beta-build-manifest.json, first-journey-beta.js, game.js, home.js. 이 R03은 그중 game.js만 함수/저장 접점에 한정해서 변경하고 나머지 A 파일은 건드리지 않는다.

## 2. 진입/저장 정책 (최신 사용자 지시)
| 모드 | 진입 | 저장 |
|---|---|---|
| Web Locks 사용 가능, 잠금 획득 | 정상 | 기존 배타 보호 및 lease 확인 |
| 미지원/권한 거부/응답 지연(1.5초 대기 상한) | 정상 | 기존 지속 저장을 그대로 사용, 배타 탭 보호 없음; 이미 확인된 최신 revision 충돌 보호와 원본 손상/저널 복구는 유지 |
| 기존 로더 `__PK_MEMSTORE` | 정상 | 기존 메모리 저장. 영구 저장 보장 없음, 로더의 기존 한국어 경고와 fallback은 바이트 그대로 유지 |
| 다른 탭/legacy 활성 lease | 정상, 자동 일시정지 없음 | 두번째 탭은 읽기/플레이 가능, 쓰기만 제한하고 기존 기록 보호 안내 |
| 실제 손상 또는 불완전한 저널 복구 실패 | 기존 복구 UI | 원본 보존, 위험한 저장 쓰기 차단 |

Web Locks 요청이 늦게 성공해도 이미 시작한 fallback을 재시작하거나 뒤늦게 잠금을 보유하지 않는다. 모드 플래그는 실행 메모리에만 존재한다. `fdfbqa2_` 접두사, 기존 저장 형식/키/경제/캐릭터 ID 변경 없음. R02의 __r02txn 및 __r02previous 보조 suffix/복구 로직 유지. lockless는 동시 실행에 대한 원자적 보장을 제공하지 않는다. 여러 창 사용을 피하도록 기존 담당자 QA에서 안내 필요. 메모리 환경의 휘발성은 기존 정책과 동일. 지원 여부 자체로 게임 진입을 막지 않는다.

## 3. 산출물 및 비교
| 파일 | 새 SHA-256 | bytes |
|---|---|---:|
| save.js | 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1 | 20127 |
| game.js | 75cbb14932c42d6c257d936e3cac5cab81aafffed815f589b34782da1cd43073 | 251251 |
| index.html | 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d | 93783 |

patch.cjs SHA256 b44e3431e8d48c3a635cf711928940b8909ac960f40975c552d8299639e4db13. game.js는 store.set/del, 초기 복사, saveBoot, bench 복원 소유권 접점만 수정. R03 변경만 역변환하여 정확 A 원문과 byte-for-byte 일치 검증; A의 직접 합성 호출 3개와 영웅 이동 LANE 전체 보존. index 역시 gate 추가/SC run 진입 조건만 역제거하면 정본 c2208e77...과 동일. 원래 `__PK_MEMSTORE` 초기화/메시지, SC 배열, 팩 처리, UI 수정은 유지. tools/split_first_pack.py blob d13430c166eb7c3fd5c8497b5f3d1b95a4251b9a의 fetch→start 교체 구간 앞에서 gate를 삽입해 원본 후처리 구간을 건드리지 않음. 실제 후처리 실행 및 최종 브라우저 화면은 미검증.

## 4. 검증
- 원본 실패 4/4 재현, 후보 73/73 격리 통과(기존 R02 저장 검사 56개 + R03 신규 17개). 18개 중단 스냅샷 검사는 이 안에 포함. 신규: fallback 및 memory의 정상 저장/가져오기/중단 복구/손상 원본 보존, known newer revision, busy read-only, gate 미지원/권한거부/지연/late lock/legacy 읽기. 실제 브라우저나 물리 종료가 아닌 실제 save.js 전체 실행 + 메모리 Storage/모의 Lock/타이머.
- save.js, game.js, index 인라인 구문 검사 3/3. source-evidence.json에 실제 SHA·역변환 비교. guard-unit-results.json은 실제 장부 비교 및 합성 인벤토리 10/10(장부 digest는 위 검증값을 주입한 단위 대역). 실제 200 파일 CLI 전체 실행과 카카오톡/Android WebView 기기 테스트 미실시.
- 이 문서의 모드 동작은 설계와 격리 시험 근거이며, 모든 실제 인앱 브라우저 호환 통과가 아님.

## 5. 적용 (web-claude, 단일 통합자)
```
node apply.cjs /verified/first-merge-A-www /work/r03-overlay /repo/design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/first-merge-A/LearnA.SHA256SUMS
```
정확 200 전체 SHA, index/game/save 고정 SHA, input/delivery 경로 겹침·symlink·기존 출력, patch/3출력 해시·회귀를 확인하고 세 파일만 생성. 새 overlay를 별도 A 사본에 반영해 나머지 197파일 동일 대조. 현재 선행팩 복구 R1 및 다른 부서 후속을 이 도구로 덮어쓰지 않는다. 최신 lifecycle/u65/아트 등 다른 수정이 먼저 합쳐지면 자동 도구가 거부하므로 원작성자와 함수 단위 재기준. 최종 build-manifest/전체 장부는 실제 단일 통합자가 새로 생성. 그 다음 기존 web-claude 후처리(선행팩 split+실패복구)를 적용, 실제 브라우저 테스트 뒤 기존 링크 게시. Android는 unsplit. R02를 병합한 뒤 이 도구를 사용하지 않는다.

## 6. 실제 검수/게시 관문
카카오톡 실제 인앱 Android/iOS 및 일반 Chrome에서 메모리 fallback(기존 경고/정상 첫판), 영구 저장 가능하나 Web Locks 없는 환경(재접속 기록), 지원 환경 동시 탭(플레이는 둘 다, 기록은 소유자만), API 거부/timeout, 기존 v11 저장→합성 A+R03 재개/정산/성장 보존, 실제 합성 성공/연습의 지급 0, 영웅 자동·수동, 기존 선행팩 장애 복구를 같은 최종 게시 후보에서 확인. 실제 중간 종료/손상/복구/재시작과 전체 바이트 대조는 독립 QA에서 이어서 수행. 구버전 창 혼합·다른 origin·전원 장애·메모리 저장 영속성 보장 없음. 미해결 journal이 있으면 이전 버전으로 즉시 롤백 금지. 실 사용자 저장으로 장애 주입하지 않는다.

이 후보는 사용자 직접 변경 요청 범위의 기존 T008 후속이다. 정본, 다른 담당자 파일, 실제 게시/업로드 변경 없음. 추가 비용/계정 없음. 수신 ACK 대기.
