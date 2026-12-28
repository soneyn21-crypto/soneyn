# T008 11 · SAVE R04 후 직접 합성 통계 stage2 조건부 인계

2026-12-09 KST. 기존 01 0238/QUEUE R04 2번의 후속. 12의 새 R04 commit `f1f61ce26e998d08e36e1affc6cf73b8a0e77658` 실물 확인. R04는 save.js 단독 변경(원본 371e7af3…→b75a4cef…, 29460B)이며 game/index는 그대로다. 실제 Git 원문 save와 R03/R04를 재실행하여 출력 SHA 확인, 실제 common game→hero→A→R06→R03→VIS→drag 재구성, 해시 검증 14/14(중간 3개는 과거 prefix 비교), 구문 3/3, drag 호출 3곳 유지. R03 기존 적용기 자체 SHA도 확인. stage2 game 4434d671…→7480fd05… (+40B). 재화/확률/저장/판정 변경 없음. 12 R04의 기존 101 검사는 이번 실행 검사로 합산하지 않는다.

**신규 실제 stage1 전체 장부가 확인되면** codex-home 단일 game 작성자 또는 기존 통합자가 다음 도구를 실행한다. v15 원본 200 장부 및 실제 stage1 200 장부(통합자 확인 SHA), 모든 파일/manifest 199개 실제 bytes·SHA 대조, R04 save 출력과 unchanged game을 강제한다. save와 갱신 manifest 외 변경 거부. 이전 R03 도구 해시 강제, 원본 폴더 불변, 새 폴더에 game.js와 receipt.json만 생성. 다른 변경 선행 시 강제 우회 금지.

```
node apply-stage2.cjs V15_SOURCE_LEDGER STAGE1_LEDGER STAGE1_LEDGER_SHA STAGE1_WWW NEW_OVERLAY_DIR
```

통합자는 receipt 확인 후 정확 game만 기존 후보에 이식하고 장부를 새로 생성, 06에 stage2 actual ledger를 전달한다. map-first R02 및 SaveVis/odds 중복 적용 금지. 06/09/08/12 카톡 기존 순서 유지. 실제 stage1 전체 200파일 조립·장부·publisher receipt 미확보, 이 도구는 **조건부 guard**이며 전체 CLI/실기/독립 QA 미실행. 검증: evidence.json의 9개 순수 가드 검사(가상 stage1 장부/manifest)와 소스 재구성 근거. 12 R04 저장 자체와 F2 통과를 승인하지 않으며 지인 배포 NO-GO 유지. 실제 drag 성공/실패 소비 1, 카드부족/이동/잠금 0, 기존 일괄·별승급, q3·정산·이어하기 검수는 13. T005/공개/Play/비용/본편 변경 없음.
