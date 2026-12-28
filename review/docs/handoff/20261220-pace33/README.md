# 2026-12-20 공개판 b4af4ed · 9e235ea · 저사양 전투 표시 개선

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/?v=9e235ea) · [변경 코드](https://github.com/soneyn21-crypto/nyamnyam/commit/b4af4ede87fb1bd12db9c5394fb0f631cfcd43f4) · [저사양 모드 3배속 전투 녹화](qa/finalShot.mp4)

기준 719fa0f. main에서 커밋하고 gh-pages로 fast-forward했다. 공개 웹 play/ 5개 파일만 변경했다. 루트, app, test, beta, 서비스 워커, 설치 파일은 유지했다. 공유하는 play/ 페이지를 여는 앱에는 웹 변경이 보일 수 있다. Dropbox 업로드 금지. 원본 차이는 source/game.diff.gz에 보관했다.

## 긴 프레임 원인과 처리

- 연속 타격 때 관절 발사점을 찾으려고 매번 레이아웃 값을 읽었다. 이전 버전의 긴 프레임 중 한 번에 강제 스타일 및 레이아웃 작업이 약 202ms 걸렸다. hybrid.js에서 저사양 전투의 상대 위치를 캐시하고 ResizeObserver로 크기 변경을 감지한다. 칸, 웨이브, 호스트, 뷰포트 변경 시 재측정한다. 관절 자체는 계속 움직인다.
- hitfeel.js에서 저사양 다중 처치 시 전장 전체를 흔들던 효과를 적 레이어에 적용했다. 120ms와 이동량을 유지했다. 필드와 유닛은 함께 흔들리지 않는다.
- 3배속에서 소수 적이 빠르게 출현하고 처치될 때 DOM을 반복 생성했다. enemy-sprites.js에서 저사양 3배속 일반 적 무리도 기존 군중 캔버스에 그린다. 작은 무리에 간격 보정을 넣었다. 보스와 소규모 무리 중 상태 표시가 필요한 적은 개별 표시 경로를 쓴다.
- dishes.js에서 저사양 기본 피해 글꼴의 숫자 조각은 준비 시간에 나누어 그리고, 최대 96개 조합을 캐시한다. 하나의 캔버스에서 반동, 치명타와 사라짐을 재생한다. 첫 화면에 그려지기 전에 죽은 적은 피격 좌표로 겹침을 검사한다. 스킨, 조커, 모션 줄이기는 기존 표시 경로를 유지한다. 대규모 전투의 기존 숫자 묶음 정책은 그대로다.
- 공격 판정, 스킬 재사용 시간, 적 수와 보상, 배속 및 저장 방식은 그대로다.

## 측정 방법

Playwright Chromium, 915×412 터치, 새 게스트, 저장값을 넣어 5-29 첫 웨이브 진입, 정원 스킨, 저사양 모드, 3배속. 전투 루프와 애니메이션 시간을 그대로 사용한다. 화면의 프레임 간격은 requestAnimationFrame 기준이며 실기기 성능 보장은 어렵다. 녹화와 성능 측정은 별도 실행했다. 숫자 반올림 전 100ms 초과 간격을 센다.

| 조건 | 기존 | 변경 |
|---|---|---|
| 첫 0.7초 후 9.6초 측정 | 31.2fps, p95 100ms, 최장 267ms, 13회 | 47.2fps, p95 50ms, 최장 117ms, 2회 |
| 시작 직후 10초 측정 | 27.5fps, 최장 400ms, 21회 | 43.9fps, 최장 183ms, 7회 |
| 체력 높인 적 125마리 고정 7.2초, 2회 | 54.6 및 53.8fps | 53.2 및 54.0fps |

일반 전투 측정은 prevLow와 finalLow 양쪽 232킬. 시작 직후 측정은 oldA와 finalProf 양쪽 198킬, skillSequence 22번, rangeCast 2번, contactOnly 4번. 125마리 밀집 조건은 거의 변화가 없었고 양쪽 모두 p95 약 33ms. 100ms 초과 프레임은 남아 있다. 휴대폰의 발열, GPU 및 메모리 제한, 장기전 확인이 필요하다.

Chromium의 CDP CPU 2배 지연을 배치 직후부터 적용한 별도 9.6초 측정은 11.8 → 36.2fps, 최장 650 → 267ms, 100ms 초과 30 → 11회였다. 프레임 지연이 길면 시뮬레이션 시각도 느려져 측정 종료 시 게임 내 시각이 각각 27.4초와 31.2초였고 처치 수도 198과 213으로 달랐다. 이 수치를 전투력 비교에 쓰지 않는다.

## 재현

해당 커밋 루트에서 python3 -m http.server 8894 --bind 127.0.0.1 로 로컬 서버 실행. 별도 터미널에서 이 인계 폴더의 qa로 이동한 뒤 아래 명령을 실행한다. play/ 경로에 서비스하는 서버가 필요하다. Python Playwright, Chromium, 녹화 시 ffmpeg가 필요하다. 다른 성능 측정을 동시에 실행하지 않는다. 이전 버전은 719fa0f를 8893에 띄운 뒤 URL=http://127.0.0.1:8893/play/ 로 덮어쓴다. QA는 게스트 저장소만 사용하는 새 브라우저에서 실행하며 실계정 데이터는 사용하지 않는다.

    export Q="$PWD" URL=http://127.0.0.1:8894/play/
    bash run regular low 915
    bash run opening prof 915
    bash run slowed throttle 915
    bash run packed dense 915
    LOW=1 bash run effects probe 915
    LOW=1 bash run resize verify 915
    for first in 71 81 91; do
      LOW=1 FIRST=$first END=$((first+10)) TEAM="[[$first,3,0]]" bash run "cast-$first" rotation 915
    done
    bash clip take

로그에서 FATAL, ERROR, FAIL 및 cast의 0회 항목을 확인한다. 3배속 전투에 한 종류씩 넣는 rotation은 실제로 그려진 연출 프레임을 검출하며 밸런스 측정용이 아니다. 웨이브 종료 창에서 막히면 그 번호로 FIRST와 TEAM을 바꿔 재실행한다. 이전 버전으로 되돌릴 때는 이후 변경을 확인하고 git revert 9e235ea b4af4ed로 되돌리는 새 커밋을 만든다. 강제 푸시는 금지한다.

## 추가 검증과 후속 수정

[9e235ea](https://github.com/soneyn21-crypto/nyamnyam/commit/9e235ea1ff57ed4f637b9ba480f1718d77207b94)에서 전원이 빙결되거나 보스만 남아 군중 레이어가 비었을 때 직전 프레임이 남는 문제를 수정했다. qa/statusOld.log와 qa/statusNew.log에서 빙결 시 총 5마리, 캔버스 0마리, 개별 표시 5마리일 때 hidden 값이 False에서 True로 바뀐다. 해동, 배속 전환, 전원 퇴장까지 확인했다. 앞의 벤치마크와 녹화는 이 보완 직전 결과다.

- qa/cast71.log, cast81.log, cast91.log는 #071~100 전체의 개별 전투 전용 연출 프레임을 확인했다. 각 10종씩 3회 진행했다. rotateFinal.log는 915 → 640 → 1280 → 915 가로 폭 변경이다.
- qa/liveHits.log는 첫 배포 공개판 게스트 165킬까지 확인한 기록이다. qa/liveLow.log는 다른 브라우저 및 카탈로그 시뮬레이션을 동시에 돌린 상태여서 약 19.5fps까지 떨어졌다. 단독 측정과 분리했다.
- 기존 test_crowd_gpu.py는 OffscreenCanvas로 넘긴 HTML 요소를 직접 리사이즈해 실패한다. qa/offscreen_gpu.py로 실제 드로잉 대상의 크기를 변경해 세 해상도, 각 300마리와 WebGL 컨텍스트 유실 후 복구를 확인했다.
- 기존 test_wave_effects.py는 처치용 캔버스가 DOM에서 제거되어야 통과한다. 기존 hitfeel.js는 전투 내내 재사용한다. qa/reuse_wave.py에서 처치 후 레이어 픽셀이 전부 투명해졌는지 검사한다. 두 검수 스크립트 변경은 비공개 QA 폴더에서만 사용했다.

## 최종 공개판

- 최종 URL에서 qa/public34.log로 확인했다. 공개판 단독 게스트 5-29 첫 웨이브에서 3배속 저사양 모드로 232킬, 평균 49.0fps, p95 33.5ms, 최장 116.7ms, 100ms 초과 1회였다. 스킬 및 피격 연출 호출을 기록했다. 이후 다섯 마리 동시 빙결, 해동, 1배속, 3배속, 전원 제거 시 레이어 수와 가시성을 확인했다. 재현 명령은 아래와 같다.

    URL='https://soneyn21-crypto.github.io/nyamnyam/play/?v=9e235ea' python -u patient.py live-confirm online34 915

- check.log와 check34.log는 각 공개 배포 후 변경 파일 및 주요 보존 경로를 Git blob과 대조한 결과다. 각 목록에 play/index.html이 두 번 들어간다.
- 전투 목록, 밸런스 엔진, 스프라이트 처리와 일괄 처리 단위 검사를 통과했다. 스프라이트 검사에는 저장소의 app/assets/vfx-r2/kill_coin_pop_full.webp 원본이 필요하다. 카탈로그는 80초 설정에서 시간 초과 후 500초 한도로 재실행하여 130초에 완료했다. wave.log와 gpu.log는 위의 현행 구조에 맞춘 검사 결과다. 전체 회귀 모음은 실행하지 않았다.
