# T008 · 11 직접합성 통계 R02 — exact SaveVis + map R08 이후
2026-12-09 KST. 기존 2b 선점·codex-home 단일 game 작성권 유지. 신규 과제/규칙 아님. v14 게시 game fba506d8…(R03) → codex SaveVis 4434d671… → 06 R08 map-only da364087… 이후에만 이 적용기를 사용. 저장 F2 실패·지인 초대 보류 유지. 12의 다음 실제 game 변경이 선행하면 이 해시 가드에서 중단하고 재기준; 구 전체 파일 강제 적용 금지.
 
`node apply.cjs EXACT_R08/game.js NEW/game.js` (새 출력 파일만; 별도 최종 빌드 장부는 통합자가 다시 산출).
- input 253952B / SHA256 da364087caece28d0d4958059b2c36fd329df6a6a4dee36921d7ca10c6b98839
- output 253992B / SHA256 79342d2d6f9296d8abc55350b89b82e07bbdbe5b579b0d52c0d95c073e55eb14
- 적용기 고정 커밋 6338b0720bca37ddb41e135eec8c831e7515d699, blob 86b4151e2f5ba440fac9e2ae8b6988b1417412a1.
- 3개 pointerup drag 표식은 유지. 실제 mergeAt 재료 소비 직후 drag만 +1. 카드 부족/비drag 0; 성공과 확률 실패 모두 실제 소비1. 새 가격/확률/난수/셀 결과/저장/판정/승인 외형·기술 변경 없음. 별승급·일괄 집계 코드는 그대로.
 
## 이번 직접 검증
고정 main 472d9e65fb0a6ed318562391aa3f85fac6d28262의 delivery/common/game.js 및 기존 hero-auto, first-A, supply-R06, 12 patchGame, SaveVis 실제 변환을 V8에서 재현. 단계별 SHA256 32bb7c90 → e76130df → 265b4ca5 → 73f7c5cb → fba506d8 → 4434d671 모두 정확 일치. R08 old/new drawBg 원문 SHA 176611c2/978e58e1 및 출력 da364087 완전 일치. 거기서 2 anchor 변경해 위 신규 출력 계산. 역변환 원문과 완전일치, 3개 pointerup 표식 그대로. 이전 SaveVis+drag 출력 7480fd05… 위에 R08 drawBg만 적용한 바이트와도 완전 동일(독립 순서 교차검증). 전체 input/output JS 구문 컴파일 2/2 및 새 적용기 구문 컴파일 통과.
실제 원문 mergeAt 발췌 대역 실행 8/8: 일반 성공·실패, g2 결과카드 차단·성공·실패, 비drag, 전설 카드차단, 기타 source. 전후 셀/재화/난수 호출/표시 호출 동일, 필요한 4조건만 +1. 이전 18/18/12/12와 중복 합산하지 않음. 이번 CLI 파일 실행 및 전체 www, 실브라우저/실폰, 실제 터치/정산/저장·퀘스트/독립 QA는 미실행. 적용/수신 아님.
 
## 기존 전달 경로 보존
이전 R01 고정 커밋 aa68b9a75d1c3d8097b45dbbd775304a15371b34에서 README/적용기 실물 확인. main 비교는 diverged(이전 커밋 기준 뒤 5, 앞 98; 472d9e65 조회 시), main에서 R01 README는 404이나 기존 0038 mailbox 존재. 공용 main을 과거 커밋으로 복구/강제 병합하지 않고 이번 새 정확 R02 파일만 등록한다. R01 고정 링크는 역사 보존; 동일 변경 중복 적용 금지.
 
통합 순서는 총괄/01의 최신 queue 및 F2 우선 적용. 이 exact R08 입력일 때만 R02를 사용하고 다른 저장 수정이 앞서면 원작성자 재기준. gold 14 timer 별도, 08 원본 표시 유지/1·2·3 실제 렌더 미검수, 05 Hero20 HOLD 그대로. 독립 13과 web-claude 단일 게시자 및 T005 보류 유지.
