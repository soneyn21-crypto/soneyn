# T008 · 11 직접 합성 통계 R03 / v15 안정 main 인계
2026-12-09 KST. 01의 0238 push 요청(12953e1e7af647125bc96a189fbc392104e07042), QUEUE R04 기존 2번 선점의 후속. 기존 R01 pin에서 읽히는 savevis 두 anchor를 새 안정 main 경로로 전달한다. 과거 분기 강제 병합/복구 없음. codex-home 단일 game 작성, web-claude 단일 게시, claude-code/13 독립 QA 유지.

**이 파일은 v15 단독 참조 시험 도구다. 1번 SAVE-05/06 정확 출력이 아직 없으므로 통합 승인/실제 stage 2 출력이 아니다.** 실제 순서 12 SAVE-05/06 → 11 drag → 06 drawBg R08 → 09 assetlink → 08 pose → 12 카톡. 1번의 game SHA가 동일한 경우에만 해당 입력과 출력 장부 전수 확인 후 이 도구를 통합자가 재사용한다. 변경되면 codex-home이 두 anchor 및 3 drag 사이트/저장 접점을 확인해 새 고정 input/output SHA 발행; 기존 가드 완화 금지. R02 map-first는 사용 금지.

## 정확한 재현
- v15 게시자 보고 1796751391-0822. source200 장부 SHA256 5368257352a17cdf5e2880760adc2641ca0a88d150ae5905e6e06cf95e129d67 (blob 372e51d25ec6f44742d6a5e1575a85a8d2b18f0a); published201 장부 SHA256 ab2ee849777f0b5e1d5c6e0124fa092a3151397ce6b4dd8464570119a857cbd3. 두 장부 실제 읽기/200·201 경로 및 index.html, pk/index.json, pk/p5.wasm만 차이 확인. 전체 200 실파일 전수 바이트/라이브 조회 아님.
- 실제 private delivery/common/game.js와 hero-auto, first-A, supply-R06, platform12 R03 patchGame, SaveVis apply_after_save 변환을 V8에서 재현. SHA 32bb7c90 → e76130df → 265b4ca5 → 73f7c5cb → fba506d8 → 4434d671 → 7480fd05 7/7 기존 기대값 일치.
- input 4434d671dca9a79aa90fc4e617cc0ecfaed0c09b57b283e826244b8678e7d5e9 (253207B); output 7480fd0548e24cec0d809c448c05812e0c52b567a8b236a02796ee4063bffeb8 (253247B). 변경 두 anchor만, 역변환 원본과 완전 동일. 3개 drag pointerup 표식 유지. 원본/출력 전체 game JS 구문 컴파일 2/2, 새 CLI 구문 컴파일 통과. 이번 CLI 파일 실행/실제 기기 테스트 아님.
- 이전 R02 발췌 8/8과 R01 18/18 검사는 역사 근거로만 보존(이번 검사에 합산하지 않음). 성공/확률 실패에서 실제 소비 때만 +1, 카드 부족 및 비drag 0, 기존 별승급/일괄/학습/보유/재화/확률/난수/승인 외형과 스킬 변경 없음.

## 명령 (참조, 실행은 단일 통합자)
`node apply.cjs EXACT_V15/game.js NEW/game.js`
출력 새 파일만. 통합 전 단계 전체 source 장부와 파일 SHA 대조, 저장 이후 입력 달라지면 중단. 출력 장부 재생성 후 06에 정확 해시 전달. 동일 최종본에서 실제 drag 성공/확률실패 1, 카드부족·이동·잠금 0, 별승급/일괄 기존 집계, q3/정산/이어하기 및 저장 1회, 양손·회전 독립 검수 필요. gold14 별도; SaveVis/odds 재적용 금지. F2 차단/지인 초대 보류, T005 인증/공개배포/비용/본편 변경 없음.

이전 pin aa68b9a75d1c3d8097b45dbbd775304a15371b34는 이번에도 실제 읽기 성공. 기존 공개 게시자 환경에서 해당 pin fetch 실패 보고를 안정 main 새 파일로 해결 시도하며 게시자 환경 직접 fetch/ACK는 확인 불가. 
