# T008 / 06 맵 환경 R06 — v11 / LearnA 정확 입력용
사용자 직접 요청에 따른 기존 R05 재기준. 새 아트/게임 룰 없이 원래 R05 drawBg 원본·후보 바이트 그대로 재사용. v10 적용기는 이 입력에 사용하지 않는다.

## 적용 순서
권장: 게시 전 v11 정본 200파일 → Codex first-merge-A/apply_first.py → LearnA.SHA256SUMS 정확 일치 → 이 R06 도구 → 브라우저/독립 검수 → 기존 split_first_pack 후처리 → 기존 web-claude 단일 게시.
A 적용 전 빠른 시각 확인을 위해 v11 정확 정본도 지원하지만, **v11+R06 위에 기존 A 적용기를 강제 실행하지 않는다.** A 적용기는 원래 v11 해시만 허용하므로 원본 v11에서 A를 먼저 조립하고 R06을 적용한다.
현재 게시본 201파일/선행팩 분할본, LearnH 강화보류형, 다른 패치 섞인 입력, 이미 적용본은 거부. 추후 버전 변경 시 새 장부와 함수 대조 필요. T005 보류 유지.

같은 폴더의 apply.py, profiles.json, HASHES-v11-source-200.txt, LearnA.SHA256SUMS, drawBg-original.js, drawBg-candidate.js 6개가 실행 입력.
```sh
python apply.py --base /verified/LearnA-www --out /new/LearnA-map-R06 --profile first-A
# 또는 검수 전용:
python apply.py --base /verified/v11-www --out /new/v11-map-R06 --profile v11
# 새 출력에서:
sha256sum -c ../LearnA-map-R06.SHA256SUMS
```
--profile auto도 정확히 하나의 200파일 장부 일치 시만 선택. 출력은 격리된 200파일, 외부 SHA256SUMS. 파일 수/해시·내부 장부·유일 drawBg 원문·결과 해시 확인. 원본 및 나머지198파일 보존. game.js 1개 함수 + beta-build-manifest.json의 game 항목/검수 상태·overlay 기록만 갱신. 실제 출력 manifest 해시와 전체 장부는 실행 시 산출한다. 신규 이미지·팩 데이터0B, game.js +745B. 본편·배포·원본 변경 없음.

|입력|game.js 원본|R06 game.js 결과|adaptive-combat.js 유지|
|---|---|---|---|
|v11|e76130dfc79a80a5a11dc1186eab2fb3eba8a437fa488e58f9e755e0d74920d7|b3ad57a7988b258f8a283df4001494d31d14440b0a01323fcf987a7bd18ffbfa|832b54c88af7f2e899e80b30d510179ca521084da98d4e97e0574c31d76c559c|
|LearnA|265b4ca5a2dc8738b9d104477b939b4f3b23b7cc7387ab101fb296c3f3a23ab7|14a7c57cd856950a928a11ed5705f114b5e97ce1a546eaa5e5551ef401c5fb78|25b9efa93163bbbd46f7e14bc99803eb7f76a33f1d6aecded26c640b2dc3eb77|

## 실제 근거와 검수 범위
function-audit.json: director common/game.js 32bb7c90...와 원 작성자의 apply_hero.py/first-merge-A/apply_first.py에서 game/adapter 변환을 실제 수행해 네 입력의 완전한 SHA256이 양쪽 원장과 일치. 원본/결과 JS 구문 파싱, drawBg 전체 바이트 역치환 및 전후 접두/접미 동일. 307개 최상위 함수 시작 기준 구간 중 오직 drawBg 변경(306 동일; audit의 protected_segments에 drawBg는 대상 비교 목적으로 포함되어 equal=false가 정상). heroTick, drawHero, pilotActive/State/X/Stop/Step/Point/Bar, mergeAt, drawReadyTop, drawUnits, draw, ppos, cellAt 동일. 함수 구간 밖까지 역치환 전체 일치로 확인. A의 mergeAt(d.i,ti,'drag') 3개 보존 및 adapter paintPair() 보존; 어댑터 전체 바이트 변경0. home.js/adaptive-controls.js/first-journey-beta.js는 수정 대상 아님(장부상 입력 일치 강제). 런타임 전체200파일 실물은 이 세션에 없어 수신 측 적용기 실행 필요.

apply.py SHA256 63c80323b53d1b1019960db66d3b8ee8dd66a5352612c01d02e521142690a87c — 실제 Python 구문 검사와 200파일 모의 트리 14조건 통과. GitHub에 저장한 도구 바이트의 SHA256을 로컬 검사본과 일치 확인. 모의 테스트와 실제 게임 전체 검사를 합산하지 않는다. [검증](tool-tests.json).

## 시각 확인
R05와 교체 함수가 동일하고 adaptive-layout.js 해시도 양 원장에서 동일(4ffc1a56be8226ce2cac9edf371283f97014c6b5208b00d2598e22475c3dad45). 기존 R05 [가로 도식](../06-map0-v10-r05/compare-landscape.svg) / [세로 도식](../06-map0-v10-r05/compare-portrait.svg) 및 [좌표 검사](../06-map0-v10-r05/geometry-validation.json)는 배경 목표판 참고로 재사용. v11/A의 실제 영웅 이동 띠 및 합성 강조는 이 이전 도식에 표시되어 있지 않으므로 최신 실게임 증거로 사용 금지.
web-claude 실제 브라우저에서 812×375,375×812 동일 장면을 비교: 영웅 자동/수동 및 하단 이동띠·회전, A의 짝 강조/직접 합성 및 가상 연습, 적 이동/배치/도형 가독성, 다른 맵, 정지/재개, 저품질, 초기 선행팩 전후 크기·해시·로딩 확인. 이 회차 실제 브라우저·폰·성능·게시 검수 미실행. 문제가 있으면 별도 출력 폐기하고 기존 입력에서 다시 조립. 사용자 추가 행동 없음.
