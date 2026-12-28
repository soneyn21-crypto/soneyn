# beta v18 (1796767950-b82f) = v17 + 07 R04 both
- apply.cjs --variant both 를 v15 정본에서 실행 → EXPECTED 3파일 일치(home ae3b2997, ui-polish.css 84a47df8, adaptive-controls e1c866ff). 이 3파일은 v15=v17 바이트 동일이라 v17 위에 그대로 덮음
- 조합창: 닫기(#ok) 상단 고정, 본문만 스크롤(총 2481px/보이는 194px, 이전 6410px), 3해상도 맨 아래 스크롤 후 닫기 정상
- b2 3해상도·후처리판 오류 0
