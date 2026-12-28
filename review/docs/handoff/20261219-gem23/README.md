# 세 번째 그릇 · 2026.12.19 공개 웹판

[공개 웹판](https://soneyn21-crypto.github.io/nyamnyam/play/?v=gem23b) · [검수](QA.md)

게임 저장소 nyamnyam의 3599b89 → 59615cf → 35072a618a93fe297c822dd64acfa3882f70ed94. main, gh-pages 순서로 반영했다. 공개 play/만 37개 파일이 달라졌다. 설치 앱, 테스트판, 루트, 서비스 워커는 기존 버전이다. 추후 동기화 시 스코프와 저장 키를 섞지 않는다. published-files에 경로가 있다. 수정 전 main과 gh-pages 최신 상태부터 확인한다.

## 플레이

- world.js의 전투 도입과 library.js의 극장 및 서재는 구분한다. 사용자가 찾는 예고편은 trailer-player.js와 trailer-ko.mp4다. 장면 단위 조작은 4.5초 간격이며 총 14컷이다. cinema.js에서 본편 삽화, 음악 전환, 분할 자막, 일시정지, 앞뒤 이동을 맡는다. 기본 스토리 40장 중 1장을 새로 썼고, 41~44장은 월드 40에 들어가면 함께 열린다. 전투 지역 수를 늘리지 않았다.
- novel.txt가 극장과 서재의 공통 원문이다. 장 안에서 문단을 더하거나 뺄 때 cinema.js의 문단별 삽화 인덱스와 library.js의 저장 위치 복원을 확인한다. 다음 장은 2장의 동그라미 점을 찍는 여덟 살 이안과 44장의 편지를 잇는다. 이안의 기억이 완전히 돌아오지 않은 상태를 유지한다. 빵의 손가락 자국, 설탕과 소금, 바삭한 가장자리, 그릇 수처럼 나중에 쓸 단서만 남긴다.
- 도입부의 생계와 가족, 안전한 일상의 붕괴, 재료가 사건을 푸는 요리라는 세 축을 참고했다. [나 혼자만 레벨업](https://sololeveling-anime.net/1st/story/?id=01) / [진격의 거인](https://shingeki.tv/season1/story/episode_01.php) / [토리코](https://www.toei-anim.co.jp/tv/toriko/episode/summary/2/). 원작의 인물이나 특정 장면을 가져오지 않았다.
- showcase23.js 및 css에서 실제 교환 후보별 요리, 재료, 족보 막대를 그린다. 결과 카드는 인벤토리 영수증에서 읽는다. 원화 3단계, 실제 성급, 히든 여부, 장식 희귀도는 별개다. 히든, 6성 이상, SSR 이상 중 중복 유닛을 건너뛰고 최대 3건을 보여 준다. 임의로 히든을 생성하거나 확률을 변경하지 않았다. 단독 팩과 모험 뽑기의 장식 표기는 원래 매핑이 다르다. sys-ui.js, index.html과 gacha-fx.js도 확인한다.
- ads.js, shop.js의 특가와 장비, 데미지 미리보기와 enemy-sprites.js의 실제 숫자 연출을 같이 검수한다. dishes.js, battlefx.js, combat-audio.js에서 밀집 공격 시 중심타와 피격 반응을 우선한다. 추가 최적화 시 저사양에서 긴 첫 프레임을 먼저 프로파일링한다.

## 원본과 재현

게임 저장소 루트에서 이 폴더의 art 스크립트를 실행한다. bash atlas.sh, burst.sh, oven.sh, winter.sh 순으로 사용하며 각 스크립트 첫 인수로 동봉한 원본 PNG 경로를 명시한다. 파일명은 각 스크립트의 src 기본값 끝과 같다. ImageMagick convert가 필요하다. film23.py는 FFmpeg 및 libass와 한글 폰트를 사용한다. 이전 소스 영상은 별도 작업 폴더에서 git show 3599b89:play/trailer-ko.mp4로 추출해 게임 루트의 상위 ../play/trailer-ko.mp4 경로에 둔다. 현재 원본을 덮어쓰지 않는다. 출력 film23.mp4, film.ass, film.json을 재생 검수한다. reader.py는 별도 오프라인 독서본 출력 경로를 바꿔 사용한다.

Dropbox는 직전 보관소 용량 부족 이력이 있다. 시간별 백업이 양쪽 SHA에 도달했는지 별도로 확인한다. 이전 백업은 보존한다.
