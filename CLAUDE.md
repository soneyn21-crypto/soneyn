# soneyn 저장소 = 앱 여러 개가 함께 쓰는 GitHub Pages 사이트

주소: https://soneyn21-crypto.github.io/soneyn/  (같은 주소 아래 = 같은 저장 공간을 나눠 씀)

## 폴더 주인 (남의 폴더는 절대 수정·삭제하지 말 것)
- 맨 위(index.html, m/, sw.js, manifest.webmanifest, icon-*.png, apple-touch-icon.png, .nojekyll, src/) = 솔이랑 놀자(유아 게임). 만드는 곳: /home/claude 작업 폴더 → site.py가 여기로 복사.
- office/ = 뚝딱 오피스(사무 도구).
- fruit/ = 냠냠디펜스 이사 안내만 남김(새 주소로 이동 + 예전 서비스 워커 삭제). 실제 게임은 별도 저장소 soneyn21-crypto/nyamnyam (https://soneyn21-crypto.github.io/nyamnyam/) — 솔이 게임 앱 범위와 겹쳐 설치·소리가 섞여서 분리함.
- wage/ = 시설 인건비 시세 조사기. 원본: /home/claude/wage/index.html (Claude 아티팩트와 같은 파일) → wage/index.html로 복사.
- 새 앱은 반드시 새 폴더(예: /새이름/)에 만들고 아래 '앱 목록'에 한 줄 추가.

## 겹치지 않게 지킬 것
- localStorage 키 앞글자: 게임 pl-* 등(기존), 오피스 tt_*, 시세 조사기 wg_*, 디펜스 fd_*, 새 앱은 자기만의 앞글자.
- 서비스 워커는 자기 폴더 scope로만 등록하고, 캐시 이름도 자기 앞글자(게임 nolite-*, 오피스 ttukttak-*, 시세 조사기 wagecheck-*, 디펜스 fruitdef-*). 남의 캐시를 지우지 말 것(caches.keys()로 지울 때 앞글자로 거르기).
- localStorage.clear()나 caches 전체 삭제 금지.
- 게임 sw.js는 맨 위 파일과 m/만 가로채고 다른 폴더 요청은 건드리지 않음.

## 올리는 법 (두 브랜치 모두)
1) git fetch origin && git rebase origin/main   ← 다른 대화창이 올린 것 먼저 받기
2) git push origin main && git push origin main:gh-pages   (-f 금지)

## 앱 목록
- / : 솔이랑 놀자 (승아·세아 유아 놀이 게임)
- /office/ : 뚝딱 오피스
- /wage/ : 시설 인건비 시세 조사기
- /fruit/ : 냠냠디펜스 이사 안내 (게임은 nyamnyam 저장소)
- /review/ : 무영공방 게임 자료 공개본(검토용, 정적 파일만). 만드는 도구는 비공개 저장소 nyam-ops 의 tools/review/mkrev.py. 개인정보와 열쇠를 거르므로 손으로 파일을 더 넣지 말 것.
- /games/ : 무영공방 게임 해 보기(무명전·냠냠 공개판 링크와 홈 화면에 넣는 방법, SNS 프로필에 거는 안내 페이지). 개인 주소는 넣지 않는다.
