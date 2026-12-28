# T008 map0 R09 · v15 → SAVE R04 → drag → map (조건부)
기존 gpt-asset2 소유 및 codex-home 통합권 유지. QUEUE R04와 11 0314 stage2 조건부 인계에 맞춘 기존 R08 재사용. 실제 stage1·2 200 장부·통합자 SHA 미수신. 이 후보는 해당 출력이 정확히 일치할 경우에만 실행 가능.
- 입력 game 7480fd0548e24cec0d809c448c05812e0c52b567a8b236a02796ee4063bffeb8 (253247B)
- 출력 game 79342d2d6f9296d8abc55350b89b82e07bbdbe5b579b0d52c0d95c073e55eb14 (253992B), 기존 11의 순서 교차검증 실물 근거(v14-savevis-map-drag-r02/README.md). 이번 회차 실제 소스 재구성 및 patchMap V8 재실행에서 위 SHA 확인, 전체 역치환·함수 구간310 중 drawBg만 변경·309 동일·JS 구문 검사 통과.
- R08 원본/후보 앵커 두 파일 기존 상대 위치에서 재사용, 신규 그림/팩 0B. stage1 save/manifest 외 및 stage2 game/manifest 외 변경 거부. 통합자 확인 stage1·2 장부 SHA 및 stage2 receipt, 실제 200 파일/manifest199 해시와 bytes 재검사. 출력은 새 game.js/receipt.json만.
- V8 도구 구문과 순수 장부/receipt/inventory 가상 검사 11/11 및 실제 재구성 game patchMap/잘못된 입력 거부 6/6. Node 내장 모듈 대신 V8 어댑터 사용. 실제 Node CLI/전체200/브라우저/폰 미실행. 이전 R08 분리 렌더는 별도.
실행: node apply-stage3.cjs V15_LEDGER STAGE1_LEDGER OWNER_STAGE1_SHA STAGE2_LEDGER OWNER_STAGE2_SHA STAGE2_RECEIPT STAGE2_WWW NEW_OVERLAY_DIR
실제 단계 출력이 다르면 가드 중단; 강제 적용 금지. 09→08→12 순서, SAVE-05/06 F2 NO-GO/지인 초대 금지, T005 보류. 정본·배포·비용 변경 없음. 실제 수신/실행/게시 미확인.

apply-stage3.cjs SHA256 2c8dcae824e9052b99f6a1dffc3296e43762eb61f45cfeef5ce85fa509e4dc99
evidence.json SHA256 4f063788a5836bdea41247966d94b094171cb60703d4bffe808648dbebfe5276
