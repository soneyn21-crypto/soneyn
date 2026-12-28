# beta v14 = v13 + 12부 저장 안전 R03-v13 (게시 1796744664-77cd)
- 입력: v13 정본 200 (HASHES-v13-source-200.txt) → node apply.cjs (platform12-save-safety-r03-v13) → 3파일 출력 해시 README와 일치
  save.js 371e7af3… / game.js fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f / index.html(unsplit) 9d3612c8…
- beta-build-manifest.json: 3파일 해시·candidate·changes 1줄만 갱신
- 브라우저: b2 전체 흐름 812×375·667×375·375×812 오류 0, 저장 차단(localStorage 예외)→__PK_MEMSTORE로 정상 진입, Web Locks 없음→정상 진입, 후처리판 812×375 재확인 오류 0
- 후처리: split_first_pack.py (p5 169장 5,461,004B), 분할 index 6a1f4cd4…
- 다음 game 기준 = fba506d8. codex VIS04-R5(2dd326ca, 기준 73f7c5cb)는 이 위로 재적층 필요. 06 R06도 이 기준으로 재요청함.
- 실기기/카톡 인앱 QA는 13부 별도.
