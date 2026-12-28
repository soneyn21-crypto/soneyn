# 냠냠디펜스 배포 전 검사
nyamnyam 저장소를 8827에 띄운 뒤 아래 한 줄을 돌린다. `모두 통과`가 나와야 main과 gh-pages에 올린다.

    CHROME=<크롬> PW=<playwright-core가 있는 폴더> node check.mjs http://127.0.0.1:8827/play/

보는 것: 소환 예고와 결과, 조합된 요리몬의 자리, 전투 시작 때 배치, 요리몬 100종 그림, 움직임 시트, 족보 연출 15가지, 빠진 파일, 오류.

## 관계도와 변경 기록
- `node map.mjs log <부분이나 파일>` : 고치기 전에 지난 기록과 커밋을 본다.
- `node map.mjs changed` : 공개판과 견줘 바뀐 곳, 따라 확인할 곳, 볼 화면을 알려 준다.
- `node check.mjs <주소> "무엇을 왜 바꿨는지"` : 통과하면 `CHANGES.md`에 쌓인다.
- `MAP.md`는 코드에서 만들어진다. 새 js나 css는 `map.json`의 한 부분에 넣는다. 안 넣으면 검사가 멈춘다.
