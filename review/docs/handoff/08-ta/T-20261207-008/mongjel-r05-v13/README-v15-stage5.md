# T008 · R05 v15 이후 조립 5단계 (2026-12-09 KST)
기존 R04 인사 포즈/JS 그대로, 01 0238 명시 지시를 수신해 1~4 실제 통합 뒤 적용하는 도구를 제작했다. 신규 작업 ID/본편 변경/게시 없음. 08 전투 pat 1/2/3 원본 렌더는 별개 미완료이며 기존 원본 직접 표시 유지, T015 백호 R1 결재 대기·T007 승인 신수 모션 보존.

## 읽은 근거 및 변경
PROTOCOL ee62256e…, DECISIONS c6f1019b…, STATUS 59b99fba…, catalog f613ff52…; DEPARTMENT-INTEGRATION 7848d1bb…, mascot-play ff1286a6…, 기존 08 pat README 465856d5…, 05 0120 메일 9d26e4b2…, 01 0238 메일 57beb478…, QUEUE f4ef139a…, 기존 0238 지시와 실제 v15 장부 372e51d2…. 이전 v14 source200 658329ae…와 v15 경로200 동일, 변경3(game/home/manifest), motion/34 변경0. 최신 게시보고 v15 1796751391-0822, game 4434d671…, index 9d3612c8…, save 371e7af3…. SaveVis·odds 재적용 금지.
1) 12 SAVE-05/06 → 2) 11 drag-count → 3) 06 map R08 → 4) 09 assetlink → 5) 본 후보 → 6) 12 카톡 index. 기존 01 순서, F2/지인 초대 NO-GO 유지. v13 exact 도구 및 옛 205장부 유지하되 v15에 사용 금지.

## 실제 v15 index 바이트 재구성
기존 Git release-blockers-20261208/delivery/overlay/index.html blob 99bb6d79… (92427B, SHA256 60c7c8fc4a80252ca125dbee490f4648b950e85434b0d6b2151abc1013476bfa) → 원작성 UI loader/head 적용 → v13 index c2208e77…(92493B) → 12 원작성 patch.cjs blob c78cafd5…의 실제 patchIndex() 실행 → v15 93783B, SHA256 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d. v15 실제 장부 일치. 이 원문에 기존 R04 loader 항목 하나만 이식한 참조 결과 93816B, SHA256 74144c4c590f6c6f627b4890b26a506dff5019337948c93207f0245e7d85c4c2. +33B, 역치환 바이트 일치, 기존 save gate 전체 보존. 표준 abc SHA256 검사 통과. **이 값은 v15 단독 참조이며 1~4 실제 최종 index 해시가 아니다.** 앞 단계가 index를 바꾸면 그대로 최신 원문에서 계산한다. 구 전체 index는 배포하지 않음.

## 제작 실물 및 재현
- apply_after_v15.py (SHA256 f4e5af9f798161208e322c8f3fb71ce8d01ad52d713f0ca2da17666bcab21b50, blob a7fca865e77b9de94436b12646d9f4347693199f, commit 18e06afc231d794317568dd1bf9b1d6ff9b6b3ad)
- review_browser_v15.py (SHA256 f0eb4d94aaddb206813e1f98d279d0158c8c058dc27b06e79958888f01c0aecd, blob f63e59cd021e09eafe9a51e39d84057f6076bed1, commit 706f00b3a1d0d37453b5aba3df19ba7f908787fa)
- browser-results-v15.json (SHA256 7e7cfc28c9b04e6e49a1030e17acfc52973851fc4e19e491187e314121d875af, blob 87eb2975928e311d7ff3e5c2d3bc402fe7ed5836, commit ae27f2ba29a729bd0da65243a3be1bb31b932f3f)
세 파일 main 다시 읽기, 로컬 실행/결과 blob 정확 일치. 실제 R04 ZIP SHA256 8a2c0fd8d0e7a32f06ee0283022980c675cb447ef908e300f28bcc4ec5e79c7a, CRC 및 실물 JS/WebP4 5/5 기존 SHA·bytes 일치. 추가 원화 생성 없음. 기존 공용 R02 ZIP으로 재생성하는 --art 경로는 이전 apply_v13.py payload 재사용 및 SHA 고정, 본 회차 재실행하지 않음.
```sh
python handoff/08-ta/T-20261207-008/mongjel-r05-v13/apply_after_v15.py --source OWNER_POST4_SOURCE_200 --v15-ledger handoff/web-claude/T-20261207-008-beta-v15/HASHES-v15-source-200.txt --post4-ledger OWNER_POST4_SHA256SUMS --post4-sha256 OWNER_VERIFIED_LEDGER_SHA256 --art /local/NyamNyam_Art_Batch_20261208_R02.zip --out NEW_STAGE5_OVERLAY > stage5-receipt.json
```
R04 원본 ZIP 보유자는 --art 대신 --r04 R04_ZIP. v15 ledger SHA256 5368257352a17cdf5e2880760adc2641ca0a88d150ae5905e6e06cf95e129d67 고정. **OWNER_VERIFIED_LEDGER_SHA256은 통합자가 기존 1~4 완료 증거에 따라 확인한 정확 값만**; 셀프 승인/가드 우회 금지. 경로200 유지 및 save/game/assetlink/manifest 변경 필수, index 선택 변경 외 전부 원래 v15와 동일 요구. 변경/경로가 다른 정상 upstream이면 기존 owner가 정확 근거로 재기준. 실제 post4 tree 전수와 내부 manifest files 일치, 5파일 해시 및 단일 SC loader 삽입/역치환 확인. 기존 index 및 내부 manifest 2개만 수정, 신규5, 기존198 유지, 예상 merged205. 새 격리 overlay7파일+stdout receipt(실제 index/manifest SHA, 최종205장부) 출력, 원본 불변. game/save/pk/approval motion/ID 변경 없음. 6번 카톡은 stage5 실제 index/manifest SHA 기준으로 재기준 후 단일 게시자 후처리. 새 gfx4/JS는 기존 팩/loose 경로의 실제 소비 확인. split201 원문을 이 도구로 직접 수정 금지.

## 검증 범위
- 실제 원본5 SHA/bytes 및 R04 ZIP; SC 역치환; 합성 200-file fixture(실제 5파일 payload, 모의 v15 pin) 200→205 및 198 보존, 보호 motion34; 잘못된 pin, 미완료 stage, 중복/누락 anchor, 보호모션 변경 및 tree 불일치 거부: 총 11/11. 실제 post4 전체200은 아직 수신되지 않아 실행하지 않음.
- Chromium 144.0.7559.96 실제 이미지 디코드·표시, 812×375 / 375×812 / 320×568 각각 7개 시나리오=21/21 통과: 정상 1120ms 모션 완료/시작 버튼 click, 중도 닫기, reduced motion 최초·중도 토글, 누락/불량 WebP fallback, 숨김 이벤트 모의, 재열기 중복 재생 없음. #big bounding box 변동 1px 이하 및 canvas pointer-events:none, 시작/도움말 표시, JS pageerror 0. 원본 idle PNG와 4 WebP 실물, brand-guide CSS/DOM 일부를 재현한 **격리 fixture**; WebP는 __PK data URI로 공급, 실패는 invalid data URI, 숨김은 simulated document.hidden. 실제 v15 전체 모달/HTTP 후속팩/노치/폰/발열/저장·전투 검수 아님.
- 실제 1~4 통합 출력 해시, 전체205 조립, 6번 카톡·팩 조립, web-claude 수신 ACK, 독립 QA/게시 미확인. 11/09/12 기존 통합권 보존. 사용자 추가 행동 불필요.

## 03:51 이후 독립 후속 — 분할팩 이미지 대기 경계 (실제 R04 5파일, 코드 후보 변경 없음)
03:25 총괄 e2a0e883… 및 03:40 06 stage3 R09 7e5b140e… 인수. 07은 기존 6단계 뒤 재기준, 1~4 실제 장부는 아직 미발행. PROTOCOL ee62256e… / TASKS 873325a8… / STATUS a9a8a0a4… / catalog 9698c621… / 기존 QUEUE f4ef139a… / 기존 stage5 적용기 a7fca865… / v15 장부 372e51d2… 유지 확인. v15 기존 적용기·모션 원본·신수·저장·game·index·팩 파일은 변경하지 않았다.
- 실제 보관 게시 색인 `handoff/web-claude/T-20261207-008-beta-v10/split/pk-index.json` blob d42f50448c8c5bc74a12d79c6fd21529b66fc926, 09의 0325 직접 SHA 대조 76807a1e… 인수. v15 게시201 장부의 index SHA 일치 기록. 신규 TA WebP 4키는 기존 f 및 c.f에 모두 없음(0/4), v15 source200에도 없음. unsplit pk/index의 SHA 87e98d4b…와 구분. 원본 splitter `tools/split_first_pack.py` blob d13430c166eb7c3fd5c8497b5f3d1b95a4251b9a 실제 읽음: split은 copytree로 loose 자산 유지, KN에 존재하나 PK 미도착인 이미지 src를 pend에서 대기시키며 loose URL 요청을 하지 않음.
- 기존 R04 실제 ZIP SHA 8a2c0fd8… CRC 및 5/5 SHA·bytes 재확인. WebP4 합 278768B, JS5091B. 신규 원화/코드 패치 없음.
- `review_split_delivery.py` (6252B SHA256 8ad6a40fe8a03bb6676a9256ecc7fe1dea2c1c4b3f6d67ec8e960a8e71c1162c, blob 8927cd8821cd3aaf881d089d1297bd45cd5ff924, commit 50d85590bda25e0fff57a75be6b203a907db2653), `split-delivery-results.json` (3171B SHA256 fe07342a437423b20f569b3abb46274daf13da339e849820772b7171ccf9ccfa, blob 0f037ee5c19d7b0952dece92171aefd8c9318e94, commit 2fad906395c734d9561544942f2f58946b0de0e4): main readback 로컬 실물 blob 일치. 재현: `python review_split_delivery.py --r04 R04_ZIP`.
- Chromium144 실제 PNG/WebP 디코딩+R04 모션, 원본 R1 key/map/pend/WAIT sweep 해당 부분 및 로컬 data URI 전송 대역. 가로812×375·세로375×812 ×6=12/12 **예상 동작 검사**: loose 전용 4회 경로 요청/1회 재생, core 0회/1회, 지연 1키→수신 뒤 재생, **패킹 등록된 1키 미도착이면 같은 loose 파일을 제공해도 요청0·대기1·재생0**, loose 자체 누락은 fallback, 닫은 뒤 수신 시 재생0. 각 해당 화면 원본 정적 이미지 유지, 시작 클릭 10/10, pageerror0. 영구 실패를 실제 시간까지 관측한 것이 아니라 해당 모의 미도착 상태 검사. HTTP/파일 탐색은 환경 정책상 차단되어 사용하지 않았으며 data URI 대역은 HTTP 성공·실제 팩 바이트·전체 로더·폰을 증명하지 않는다.
- **통합 권고(게시자 결정):** 이번 기존 stage5의 4개 정확 loose 경로를 그대로 제공하고 기존 pk/index에 이 키를 추가하지 않는 경로가 최소 변경이며, 선행팩 의무 전송량 증분0B. JS도 SC의 기존 loose script 경로 유지. 이후 패킹이 필요하면 4개가 모두 실제 선행 c.f에 들어있는지 최종 팩/원본 해시를 검사해야 한다. 후속팩에만 등록하고 loose 복사본만 두는 방식은 미도착 시 자동 loose fallback이 되지 않음. 선행으로 옮길 경우 이미지 페이로드만 278768B 증가(팩 헤더·색인 제외), 별도 성능 판단. 실제 stage4/5/6 이후 최종 해시 및 동일 빌드 독립 검수 필요. 기존 01/총괄 순서·F2 NO-GO 유지, 새 task/재발주/원본 변경/게시 없음. 기존 0242 mailbox의 후속 증거로만 연결하며 web-claude 중복 자동 호출을 요청하지 않음.

## 2026-12-09 05시대 후속 — 실제 분할 결과의 읽기 전용 전달 검사기
F2 NO-GO와 1→2→3→4→5→6 기존 통합 순서를 유지한다. 04:31 총괄/QUEUE 14e80037…의 stage1 실제 장부 미발행, v15 source200 372e51d2…, published201 2af45b4e…, 기존 stage5 적용기 a7fca865… 및 split 도구 d13430c1…를 대조했다. 현재 v15의 보관 분할 색인 d42f50448…에는 TA08 키가 f/c.f 양쪽 0개(전체 f636, core169); 새 후보의 최종 색인은 아직 없다. 기존 05→08 승인 경로 9d26e4b2… 및 기존 08 인계를 사용. 최신 T015 결재 대기 및 T007 승인 모션 유지. 기존 원본/게임/팩/저장/게시 설정 수정 없음.

- [verify_stage5_delivery.py](verify_stage5_delivery.py): 7739B, SHA256 7b04c48a26be1a334dd872dc7b315171e743863bea8f992ccb115925c3e04304, blob 0f7caffeb1dd61c08c3e1dc795f13028a6586507, commit 74893687ee77170d5b7f51372c75c8c939209065.
- [delivery-preflight-selftest.json](delivery-preflight-selftest.json): 2709B, SHA256 74246e570e66e03e59d4052174d6b4af50765beff0c3da3011721d145eb0205f, blob 919ee90b6bb6139c3cb3a2ea987f6e3d1a9ea6e8, commit 21fb9db032da444077f8bbccfa2370f6ebc04d0a. 두 blob 로컬 실행본 및 실제 결과와 일치.
- 기존 loose 전용 권고를 채택하는 경우에만 쓰는 최종 분할 전송 정적 검사. 정확 v15 source 장부 및 통합자 확인 runtime 장부 SHA를 입력으로 요구하며 최종 디렉터리의 TA08 파일5, index/pack index, v15 보호 motion/34(총41 파일) 해시 검사. JS SC 진입 1개, f/c.f 양쪽 TA08 키 0개, 원본 loose 실파일 5개 283859B 확인. 다른 패킹 방식을 게시자가 선택한 경우 이 검사기의 통과를 요구하지 말고 기존 담당이 실제 방식과 근거를 확인. 실제 pack payload bytes/전체 트리/HTTP 검증·stage 승인 대체 아님.
- 로컬 실제 R04 ZIP SHA8a2c0fd8…와 CRC/실물5개, **모의** SC/pack 색인/장부/보호모션1개로 정상 1/1 및 결함 거부 11/11: 후속/선행 색인 등록, 별칭, 누락/변조, SC 누락/중복, 미분할, 중복 JSON 키, 오래된 장부, 보호모션 변조. py_compile 통과. 실제 v15 이후 통합본/보호모션34 실파일의 최종 검사 성공은 아님.
- 실제 localhost HTTP 브라우저 확인 시도는 ERR_BLOCKED_BY_ADMINISTRATOR로 중단했다. 우회·실제 전송 합격 주장 없음. web-claude가 기존 단일 조립·split 후 실제 HTTP/느린 네트워크/실폰 및 독립13 검수를 진행할 때 이 검사기를 기존 stage5 인계의 후속 근거로 재사용한다. 실제 수신·조립·게시/자동 실행 미확인.

```sh
python verify_stage5_delivery.py --selftest R04_ZIP
python verify_stage5_delivery.py --root FINAL_SPLIT_COPY --v15-ledger HASHES-v15-source-200.txt --runtime-ledger OWNER_FINAL_RUNTIME_SHA256SUMS --runtime-ledger-sha256 OWNER_CONFIRMED_FINAL_LEDGER_SHA256
```

새 승인/새 task/중복 우편함 발송 없음.


## 2026-12-09 07:00 후속 — v16 원본 index 정확 회수 및 카톡/인사 삽입 순서 대조
06:08 stage1 보류 db4297f7…, 06:29 총괄 원본 회수 배정 89b8cda7…, STATUS 3f1849dc…, TASKS cda6d8e6…, PROTOCOL ee62256e…, DECISIONS af83bb61…, 기존 stage5 README eff4b996… 대조. 현재 게시 v16 1796766994-e330, **source200** 장부 2dc39ddefc3c550ad3a18e15885a622e78187367 vs v15 372e51d2…: 정확 같은 경로200, index/내부 manifest만 변경, game/save/motion34 불변(장부 비교). published201의 index 8312ddcd…와 혼용 금지. F2 NO-GO, 01/secretary 원본 회수 및 12 R05 단일 수정과 13 독립 QA, 기존 stage1→2→3→4→5→6 승인 순서 유지. 다만 v16에는 기존 카톡 R01이 이미 포함되었으므로 최종 기준 선택·중복 방지는 통합자가 판단한다.

- [audit_v16_index.cjs](audit_v16_index.cjs) 5295B SHA256 94b4a9113c867d3392b22cedf11b6c79d8627f62f0dc3c89151069779513990a / blob 5935d4ad01fa110edb19c002c3624a99a94bbdd3 / commit d0597f0752531be734eb452a9616017bdb30925f. 기존 원본 파일과 4개 실제 패치 원문, v15/v16 장부 7개를 고정 blob으로 읽기만 한다. 새 게임 사본/index/배포 파일을 쓰지 않음.
- GitHub connector에서 실제 7개 UTF-8 원문으로 audit 함수 실행, SHA256 abc 벡터 확인, 아래 4개 실바이트 해시 일치. CLI wrapper는 Node fs/crypto로 읽을 때 Git blob SHA도 확인하며 해당 CLI 전체 실행은 미검증. **01이 기존 원본 회수에서 index.html 1파일에 사용할 수 있는 확정 조립 경로**: 기존 release-blockers delivery/overlay/index.html blob 99bb6d79… → 기존 v10 UI 삽입 원문 fb32cc51… → 기존 R03 gate 원문 c78cafd5… → 카톡 R01 원문 3e8d0e2b…. 실제 source index 바이트만 독립 재구성; 다른 199파일 회수/장부 발행은 01·게시자 책임 유지.
| 정본 | bytes | 실제 SHA256 |
|---|---:|---|
| R1 | 92427 | 60c7c8fc4a80252ca125dbee490f4648b950e85434b0d6b2151abc1013476bfa |
| v10 | 92493 | c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133 |
| v15 | 93783 | 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d |
| v16 | 97381 | c49c54d8d287a73db74faf610cdfaa1de3902e90ac92f4fea29f93cd9886f731 |

- 원문 R01 3598B body 삽입과 기존 TA08 stage5 a7fca865…의 SC 33B 삽입을 실제 v15 index에서 두 순서로 적용: **동일한 97414B / c7f21124253ede36b33631e8c71e1926e940f32d6e2dad0964c5ba92c1592b67**. 각각 역치환 정확, SC 기존 순서 보존, 카톡 재삽입/TA 재삽입/TA anchor 누락/중복 4/4 거부. 이는 두 표시용 삽입만의 검토 해시이며 실제 stage4 이후 index는 별도 해시. v16에서 이미 있는 카톡 R01을 재삽입하지 않는 조건을 기존 단일 게시자에 연결. stage1이 v15로 복구되면 기존 순서대로, v16로 기준 전환되면 01/총괄 승인과 실제 stage 장부에 맞춰 11~08 가드 재기준; 이번 작업에서 기존 v15 가드 완화/교체 금지.
- 재현: `node handoff/08-ta/T-20261207-008/mongjel-r05-v13/audit_v16_index.cjs NYAM_OPS_CHECKOUT` (기존 정확 7파일 입력, JSON stdout만 출력). 06:29 01의 6개 실물 회수 결과와 중복되지 않는 index 원본 경로 확인. 원본 전체200/실제 stage4/5/6·분할201·전체 게임·HTTP·카톡/폰·독립 QA 및 상대 ACK는 미검증. R04 5파일/승인 신수/저장/판정/기존 게시·T005 불변. 사용자 추가 행동 없음.
