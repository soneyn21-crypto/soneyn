# T008 · 08 몽젤 pat 소형 표본 및 418px 파생 텍스처 실험 R01

2026-12-09 KST · 기존 0051 director 인계와 0120 gpt-asset1 원화 검사 후속. 신규 작업 ID·원화 주문·게임 패치 없음. **원본 PNG의 Chromium 직접 렌더를 유지하고 418px 파생본은 성능 비교 후보로만 보류.** 사용자 승인 신수·판정·저장·기존 ID 유지.

## 입력·소유권 대조
- PROTOCOL ee62256e…, DECISIONS c6f1019b…, STATUS 938cc6ba…, catalog cec0c0c9…, 통합 계약 7848d1bb… 및 01 queue 25b73d04… 확인. 05→08 실제 메일 `mailbox/08-ta/20261209-0120_gpt-asset1_T-20261207-008_mongjel-smallsize-review-R01.md` blob 9d26e4b25a3120a93972befa4d6bd36a2d1b1de5. 08 발신 경로는 사용자 직접 승인 R05 및 위 메일 경로 재확인.
- 최신 게시 보고 v14 1796744664-77cd. source200 blob 658329ae2a73c8110b9d5d11debaad5ebd068d4c, v13 장부 f369b51c…와 전체 경로 동일; 변경4(index/game/save/manifest), motion/34 변경0. game fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f, index 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d. 기존 R05 v13 apply_v13.py blob 01624379… 보존; v14에 가드 우회 적용 금지. 00:50/00:54 UI 우선→후속 통합 경로 유지; F2 저장 문제·VIS 수정은 기존 담당. 본 실험은 어느 쪽도 차단하지 않는다.
- 실제 기존 pat 렌더 모듈 blob db3140212dd14dfd6a84de1d3ab5e1260640467a, pose-map blob 90091e340902b9bcee8c153b5df5fee49450a463. 포즈0,1,2,3,5의 승인 후보 원문·앵커·배치 수식을 읽었으며 4/6/7 및 기존 스킬/코디는 미변경.
- R04 기존 보존 ZIP의 대기0/승리5 원본 PNG 실바이트를 꺼내 pose-map의 개별 SHA256 및 alpha16 bbox와 대조. 05 원화 검사 R01 validation blob a10e2dd2… 및 전투 ZIP blob e85a73a6… 확인. GitHub connector로 전투 ZIP base64 응답은 받았으나 로컬 Chromium 실행 환경으로 바이너리 전달 경로 미확보. 따라서 이번에 **실물 브라우저 비교를 한 원본은 0/5 두 장뿐**, 1/2/3을 실제 그렸다고 표시하지 않는다. T015 결재 대기 원화 중복 제작 없음.

## 실제 산출물과 실측
`prefilter.py` SHA256 3afcec3174bcc32a0367a804bbf782c3cdee8a471e78fe09a7b3b5e7373516f7 / blob ff4090988dbe28368525c9a4eb71c94d8dd84e8d / commit 06bb15652a489e3f4bc5c1b42ac3539f6bf738de.
`review_browser.py` SHA256 cc7e528a50bf40b674281b5b57c46f61dd2d80ba88ceea79b6b8d485b9c1745b / blob 9ba833ad1f6b65447889c09e9b9120eaa3823713 / commit 1df2cc66a4d8b20ed51931173aae717242a765aa.
두 Git blob은 로컬 실행본과 바이트 일치. 원본 변경 없이 BOX premultiplied-alpha 축소; PNG lossless reload 확인. 기존 fit envelope와 anchor를 정확히 1/3로 환산하면 모든 5포즈에서 원래 destination rect가 같음(4 크기×5=20/20, 오차 1e-10 미만), 승리의 공중 간격 유지. 잘못된 입력 SHA 거부 확인. 파생본 alpha16 실측과 기존 좌표 환산은 구별한다.

| 실제 검증 포즈 | 원본 bytes / sha256 | 418px PNG bytes / sha256 | 실제 파생 A≥16 bbox |
|---|---|---|---|
| 0 | 1034845 / d3820f996a491dbe81861c990d32582cc3a0c96fc7a89bb11df180bd2be5443b | 142538 / 50021e3324b93750d3a9cde1a183e6c09fae886145086a471ec0041dcc8e4591 | 43,45,366,362 |
| 5 | 1001570 / 2f21dae82cb23695fb5ea914b8092dd59faed05a739f77342f7a8676855426b5 | 135737 / 30f86efc7fb44db71ee05c252708a54c98c388e28a89f306e136f3e6fcea6354 | 53,42,367,351 |

두 장 PNG 실제 합 2,036,415→278,275 bytes(-86.335%). 5장 RGBA 이론 31,450,320→3,494,480 bytes(-88.889%); 브라우저 실제 GPU/메모리 피크 절감 측정 아님. 원화 1254² 원문 보존, 418²는 파생본일 뿐. 파생 PNG 실제 파일은 로컬 생성·재디코딩, Git 바이너리 미전송(재현 도구 등록).

### Chromium 144.0.7559.96 실제 독립 Canvas
2포즈×2크기(70×79,140×158)×3배경×4렌더 조건=48 렌더, PNG decode 성공. 정확한 분수 배치 수식 및 premultiplied 면적 가중 정적 참조와 RGB MAE 비교. high/low 동일 수치는 이 환경·두 포즈 관측일 뿐 일반 보장 아님.

| 포즈/논리폭 | 원본 직접 Canvas MAE | 418px 파생 Canvas MAE |
|---|---:|---:|
| 0 /70 | 1.7824 | 2.4634 |
| 0 /140 | 1.2466 | 1.6319 |
| 5 /70 | 1.6847 | 2.3071 |
| 5 /140 | 1.2155 | 1.5206 |
| 전체 평균 | 1.4823 | 1.9808 |

실제 비교 시트는 원본 직접 렌더의 형태와 눈·크림이 유지됨을 확인했으며, 418px 추가 필터는 부드럽지만 더 높은 면적 참조 오차. 네이티브 거친 점상 외곽을 원화 문제로 단정하지 않음. 원본 direct 경로 유지, 최적화는 선택 후보로 두고 1/2/3의 전투 자세 가독성·시간 연결까지 검사한 뒤 판단. MAE는 시각 선호나 실제 FPS의 대체 지표 아님. 실제 브라우저 원본 2장 decode 결과는 05 native 디코더 한계와 분리.
- 로컬 결과 browser-results.json SHA256 b9add9a73315ac7918eb40fe7dfccb4bfccbfda23326ede4b0ce5de5abc011d7 (11415B).
- 로컬 비교 시트 browser-comparison.png SHA256 c29675ee16b23fb0b849c125a1ae18692141c03c15f453d5f5f5bbe022a7c429 (135351B).
- 위 두 원본/파생 포즈 실측 내역 tested-poses.json SHA256 78bcfa6f264c4e082be417d7218efbc01dd4c2443ab8f049b55480fe5aabca09.

## 재현/다음 담당
기존 `mascot-combat-poses-r01/Mongjel_Pat_Combat_Poses_R01.zip` 및 기존 공유 R02 ZIP을 실제 로컬에 내려받은 후 `python prefilter.py --combat COMBAT_ZIP --r02 R02_ZIP --out NEW_DIR`. 모든 ZIP SHA·멤버별 원문 SHA·alpha16 및 PNG 재로드 확인 후에만 5장 및 파생 manifest 생성. 재현자에게 원본을 중복 배포할 필요 없음. 원본 비교는 기존 pose-map의 동일 멤버를 NEW_DIR/original-0.png 등으로 추출(원본 해시 먼저 대조); `OPENBLAS_NUM_THREADS=1 python review_browser.py NEW_DIR`. Python/Pillow/numpy/playwright 및 Chromium(/usr/bin/chromium) 필요. 본 회차에는 원본 2장만 확보했으므로 convert()와 리뷰 실행, 전체 ZIP CLI는 미실행.
11/codex-home가 기존 원본 몸 호출·타이밍 그대로 유지하고 전투 1/2/3 동일 방식 검사 가능. 05 원형 및 13 실제 화면/폰 독립 판정 뒤에만 파생본 채택·팩 반영 검토. 도구는 기존 game.js/index.html/저장/신수/원본을 쓰지 않는다. 08 R05 인사는 UI 우선 후 최신 exact source에 기존 단일 게시자 경로로만 인수. 라이브 적용, 수신 ACK, 실제 전투, 연속모션/실폰, 전체 5포즈 최적화 통과, 자동 실행 없음. F2 저장 관문 미통과 유지. 사용자 추가 행동 불필요.

## 2026-12-09 04:44 후속 — 전투 1/2/3 원본 회수·접지 실측 R02 (신규 런타임 아님)

04:31 총괄 F2/QUEUE 14e80037…를 수신. v15 1796751391-0822 source200 372e51d2… 유지, 실제 stage1 미발행 및 R04 b75a4cef… 최종 통합 금지. 기존 stage5 적용기/loose 권고·07 순서 그대로. PROTOCOL ee62256e…, DECISIONS af83bb61…, TASKS b30adc98…, STATUS 72e3ab26…, 08 stage5 README cca4a1a6…, 기존 05→08 9d26e4b2…, 계약 ff1286a6…, 08 원본 renderer db314021… 및 pose-map 90091e34… 재확인. T007 승인모션 lock 58bb95c8… 유지, T015 백호 R1 기존 d9419974…/원화 결재 대기 범위 중복 제작 없음.

이번 회차에는 GitHub connector에서 실제 전투 ZIP 3,672,653B를 base64로 회수하고 ZIP member DEFLATE·CRC, PNG IDAT DEFLATE·필터 복원 및 각 PNG chunk CRC·개별 SHA256 검증으로 frame1/2/3 원본을 실제 RGBA로 열었다. ZIP blob e85a73a61bf4bdbd996e8894f6d903b2def81266, SHA256 8c5ef8c98306bd6d3f0e582ea3aae94d4781255db2512936205226d5dd7be180. SHA256 abc 표준 벡터 일치. 세 원본 1254² RGBA, 개별 SHA·bytes·alpha16 bbox 3/3 pose-map 일치. 축소 실제 RGBA 비교에서 꼬리 오른쪽/두 뒷발/공격 자세 유지 확인. 0/5는 기존 R04 ZIP 실제 원문으로 로컬 Pillow 재실측. **5개 원본의 A≥16 범위와 A≥128 하단 2/8/16/32/64px 띠가 모두 실측됨**. 이는 1/2/3의 원본 픽셀 접근 차단을 connector 내부에서 해소한 것이지 로컬 원본 ZIP 다운로드·Chromium/폰 렌더 완료가 아니다.

| frame | 기존 70×79 배치 scale (idle 대비) | alpha16 표시 높이 | 접지선 공극 |
|---|---:|---:|---:|
| 0 대기 | 100.00% | 62.84px | 0 |
| 1 기본공격 | 93.91% | 64.16px | 0 |
| 2 자동기술 | 83.31% | 59.39px | 0 |
| 3 기력기술 | 91.06% | 66.36px | 0 |
| 5 승리 | 99.22% | 60.52px | 2.29px |

위 값은 기존 placement 원문 수식(개별 포즈 fit)의 nominal box 계산, 실제 게임의 외부 transform·bob·gearRig·카메라·기술 확대를 합친 값이 아니다. 예전 owner game 공통 원문 a55ad802…에서 heroCell 및 drawHero의 기술 확대/idle bob 접점을 대조했으나 최신 v15 전체 game 원바이트를 재구성한 것은 아님. 자동기술 프레임은 원본 좌우 확장 때문에 idle보다 원본 픽셀 배율 16.69% 작고, 실루엣 높이는 5.49% 작다. 프레임2 하단 8px 띠는 오른쪽 [820,939)만, 16px 띠는 왼쪽 [248,316)도 보임. 양 발 높이가 조금 다르다는 05 원문을 확인; 기존 단일 alpha 하단 접지선을 억지로 양발에 맞추거나 가슴 이동을 제거하지 않음. 프레임5 공중 간격도 보존. 공통 fit 최소 scale 0.0549918로 5개 모두 기존 fit 경계 안이지만 idle까지 16.69% 축소하므로 자동 채택하지 않는다. 실제 애니메이션 소유자 11의 원본 선택·기존 원화·판정·6/7·frame4·ID·저장을 그대로 유지하고 자연 전환을 비교한 다음 보정 필요성 판단.

재현 도구 [contact_audit.py](contact_audit.py) (3868B SHA256 cfdbac3d48f739a20956bfe3174efb723390f7c78a751e9b36e521cc4f3dc7b6, blob 427f4c4dcbfb8278cb364c86ae98faa3d87085c2) 및 [contact-results-R02.json](contact-results-R02.json) (9130B SHA256 da8cae9418743a131e73d870533935978a59a95217f793f402b497873778b640, blob e0b5d6419a0debc6c164154eefd88ebffeed28f6) 등록. 도구는 Python Pillow로 원본 ZIP/pose-map Git blob, 개별 bytes/SHA/bbox를 확인하고 같은 하단 띠/fit 계산을 재현한다. 로컬 0/5 audit 함수 실제 실행·py_compile 통과, connector 내부 독립 원본3 검사는 별도 실행. 전체 로컬 CLI/브라우저는 ZIP 직접 로컬 전달이 없어 미실행. 재현: `python contact_audit.py --r04 R04_ZIP --combat Mongjel_Pat_Combat_Poses_R01.zip --pose-map ORIGINAL_POSE_MAP_JSON`. 기존 source200/game/index/manifest/원화/모션 수정·게시 없음. 11이 실제 최종 소스에서 0→1/2/3→0의 같은 위치 연속 동작과 기존 투사체/명중 동기·pause/new G 등을 확인할 때 이 결과를 재사용한다. stage1 차단 해제 전 본편 통합하지 않는다. 수신·독립 QA 미확인. 새 발주 없음.
