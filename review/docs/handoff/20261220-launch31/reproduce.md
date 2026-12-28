# 재현

게임 저장소를 2094137에 체크아웃한 별도 디렉터리에서 git archive HEAD play app으로 www 아래에 추출한다. 디렉터리를 현재 위치로 두고 인계 폴더의 검사 파일을 복사한다. www/play는 운영 파일과 같아야 한다. QA는 별도 브라우저 프로필에서만 실행한다. 운영 계정·결제·실제 로그인은 금지한다.

- python -m http.server 8871 --bind 127.0.0.1 -d www
- node verify31.cjs 와 node www/play/qa/test_sys_core.cjs
- Playwright와 Chromium으로 python regression.py, python isolation.py http://127.0.0.1:8871/play/ 및 python www/play/qa/test_recovery.py http://localhost:8871/play/ 실행. isolation.py는 기존 adDeal 선택자를 현재 special23의 data-deal로 바꾼 검사다.
- Q를 현재 디렉터리 절대경로로, URL을 http://127.0.0.1:8871/play/ 로 내보낸다. python sweep.py sample low 915 실행. low 대신 focus, wallet, qa를 별도 폴더명으로 실행할 수 있다. 종료 코드 이외에 오류 문자열과 화면을 확인한다. qa는 마지막 ART OK까지 확인한다.
- pgserver와 psycopg가 설치된 격리 환경에서 python www/play/league/test_season_browser.py http://localhost:8871/play/ 실행. delete_test는 해당 일회용 DB만 사용한다. 운영 접속 설정과 함께 돌리지 않는다.
- node -e 'global.window={};require("./tools/test-world-save.cjs")' 를 게임 저장소 루트에서 실행한다. 부모 버전부터 Node 단독 실행은 window 정의 누락으로 실패한다.
- python host-package.py 게임저장소 새출력경로. 현재 주소 유지용 정적 후보이며 호스트 변경 전에는 league/cloud.js 인증 리디렉션과 .github.io 분기, Supabase 허용 주소, 서명 도메인, 기존 로컬 기록 이전을 검증한다. 파일을 그대로 다른 도메인에 올리면 로그인 경로가 깨진다.
