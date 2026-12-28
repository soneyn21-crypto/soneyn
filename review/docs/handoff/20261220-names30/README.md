# 공개판 이름과 편성 화면

공개 Git 480cd59a21e78d9bb891e54989239cedec6bc10a. main과 gh-pages 반영 후 실제 응답 비교는 check.log, 격리한 게스트 검수는 live.log 참조. 테스트판, 앱, 원화 파일, 재료, 저장 키, 전투 배율 변경 없음.

- play/v53-series.js에서 요리몬 데이터의 id로 이름을 적용하고 foodName에는 기존 음식명을 둔다. 자동 생성된 data/sys-balance.js는 그대로 둔다. 실제 연계 요리는 편성에 따라 달라지므로 foodName으로 소환 레시피를 판정하지 않는다. play/index.html의 레시피 검색, sys-ui.js의 도감 검색, 카드 선택·편성, sovereign.js 연출도 대조한다.
- [현행 91~100](ten.jpg)과 [잘못된 검수표와 대조](actual.jpg). 3단계 이미지는 window.yori53[key].static[2]로 고른다. 091,092,100은 각각 627,627,896이다. 001~011은 YORIMON_ART의 pt 3번째 행을 쓴다. 파일명 정렬, glob 첫 파일, 512 고정은 금지한다.
- [편성 피드백](review.html)에 수치, 한계, 제안 및 변경 전후 사진이 있다. 스테이지와 추천이 다를 수 있는 기존 계정에 적용 범위를 알렸다. 추천 알고리즘, 유저별 해금과 첫 패 규칙을 바꾸지 않았다. 다음에는 목표 지정과 교환을 연결하는 실험, 고성급 우선 추천과 보스 대응 배율을 실제 승률로 검증한다.

## 재현

Python Playwright 및 Chromium에서 이 폴더로 이동하여 각 명령을 별도 실행한다. 실제 계정이나 구매는 필요 없다.

    export Q="$PWD/out"
    export URL="https://soneyn21-crypto.github.io/nyamnyam/play/?v=names30"
    python sweep.py smoke qa 915
    python sweep.py choices profiles 915
    python sweep.py swap alternative 915
    python sweep.py draw compare 915

qa는 ART OK로 끝나야 하며 ERROR, FATAL 또는 치수 초과 배열이 없어야 한다. compare는 audit.py를 읽고 작업 폴더에 결과 파일을 만들므로 임시 사본 사용. compare.json은 변경 전 같은 난수 1,000쌍과 고정된 2-5 준비 상태에서 drawBasket을 비교한 기록이다. profiles.json은 이벤트 포함 여부별 추천, alternative.json은 대응 카드 한 장을 넣을 때의 수식 비교다. 질적 평가와 게스트 실험이므로 실사용자 지표로 해석하지 않는다.
