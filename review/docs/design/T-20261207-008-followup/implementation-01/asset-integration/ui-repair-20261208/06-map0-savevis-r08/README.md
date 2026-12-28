# T008 map0 R08 — SaveVis 이후 정확 game.js 전용

2026-12-09 KST. 기존 06 R07의 같은 drawBg 두 파일을 바이트 그대로 재사용. 01 0045 순서, 13 0122 국소 VIS04 검수와 0126 인수 기준에 맞춘 재기준이다. 실제 v14 게시 source는 fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f; 이 적용기는 VIS04-R5 SaveVis 적용 후 4434d671dca9a79aa90fc4e617cc0ecfaed0c09b57b283e826244b8678e7d5e9만 허용한다. v14 단독은 기존 R07 이력; 새 순서에서 R07 먼저 실행하지 않는다.

실행: `python apply.py /verified/SaveVis/game.js /new/game.js`
출력 SHA256: da364087caece28d0d4958059b2c36fd329df6a6a4dee36921d7ca10c6b98839
253207 → 253952 bytes. 310 함수 시작 구간 중 drawBg만 다르고 309 구간 동일; 앞뒤 전체 바이트/역치환/JS 구문 일치. SaveVis 시계와 paused 접근자·링·atlas 수정 전부 보존. R03 저장/round-probe/합성/영웅도 보존. drawBg의 G.r, p.t 읽기는 기존과 동일, 직접 시계·paused 참조 없음. 신규 이미지/팩 0B. Python CLI/전체200/실제 렌더·폰 미실시. 기존 R07의 이미지와 가독성 검수 범위를 확대 승인하지 않는다.

통합: SaveVis 정확 원본에서 실행, 새 game만 기존 owner가 인수하고 장부 재생성. 이후 exact200 확률보기 R02 및 11 drag/gold 등은 이 출력 때문에 해시 재기준 필요. 기존 도구의 guard 우회/전체 game 덮어쓰기 금지. 총괄 0054 CSS 두 파일 독립 반영은 방해하지 않는다. QA-SAVE-05 F2 차단은 별개, 저장/배포/초대 승인 없음. T005 보류. 기존 gpt-asset2 소유/단일 통합자 유지. 실제 수신·게시 미확인.
