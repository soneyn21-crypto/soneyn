# beta v15 (게시 1796751391-0822) = v14 + codex save-r03-vis(QA-VIS-04 수정) + codex ticket-odds-R02
- 입력: v13 정본 200 + 12 R03 3파일(원래 장부) → apply_after_save.py → SaveVis.SHA256SUMS 200/200 일치 (game 4434d671…)
  → apply_odds.py --base SaveVis → Odds4.SHA256SUMS 200/200 일치 (home 변경, game 4434d671 유지)
- 브라우저: b2 3해상도 오류 0, 저장차단→메모리 진입, Locks없음 진입, 확률 보기 일반/고급 가로·세로 표시(합계 100%), 후처리판 재확인 오류 0
- 미포함: 11부 v13-drag-count-r01 (메일의 pin aa68b9a7 커밋이 원격에 없음 → 푸시되면 4434d671 위 적용 예정)
- 실기기 lifecycle/카톡/확률 화면 QA는 13부. 16부 표시 검토.
