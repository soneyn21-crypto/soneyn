# 냠냠디펜스 공개판 카드, 성급과 족보 연출

2026-12-20 기준 nyamnyam main과 gh-pages에 6e3d09497a0ccab18d2691975092fca96499c428을 올렸다. 이전 커밋은 0ac4dd4다. 공개 주소는 https://soneyn21-crypto.github.io/nyamnyam/play/ 이며 빌드 표시는 20261220.0005다. 이후에는 항상 원격 최신 main을 기준으로 한다. 설치 앱과 테스트판은 별도다. 사용자가 Dropbox 업로드를 중단했다. 다시 시도하지 않는다.

[그림과 모의 추첨 비교](nyam-cards28.html)는 내려받아 브라우저로 열 수 있다. 이미지 18개가 내장되어 있다. compare.py는 이전 커밋의 play/imperial.js와 crown.js를 각각 imperial.link, crown.link로 QA 폴더에 준비한 경우에만 사용한다. 공격 비교는 저사양으로 설정한 동일한 코드 경로의 2.04초 장면을 별도 캔버스에 그렸다. 그 아래에는 공개 주소에서 게스트로 연출을 실행한 화면이 있다.

## 코드와 주의점

- play/index.html의 첫 cards28 레이어가 카드 뷰에만 정사각 원화 칸을 쓴다. showcase23.js에서 상세 탐색을 오른쪽 설명 아래로 옮겼다. 여러 장의 하이라이트에는 위에 결과 보기가 따로 남는다. 1장에서는 버튼을 하나만 표시한다.
- collectionCore 상시 팩의 성급 묶음은 1~3, 4, 5, 6, 7이다. 기본 팩은 88 / 9 / 2.5 / 0.44 / 0.06%, 고급은 78 / 16 / 5 / 0.85 / 0.15%를 적용한다. 원래의 재료 가중치는 묶음 내부에서 쓴다. 활성 한정 이벤트는 없었다. 이벤트 슬롯의 일반 확률은 기존 등급군을 따른다. 재활성화 전 이벤트별 표기와 보장을 다시 대조한다.
- 고급 팩끼리 보장 횟수를 공유한다. 80번째까지 6성 이상을 보장하고 확정 시 6성과 7성을 85 대 15로 추첨한다. 보너스도 횟수에 포함한다. 새 저장에는 pityCycle을 추가했다. 이전 기록에 미당첨 1~9회가 있으면 남은 10회 보장 주기를 먼저 끝낸다. 복구 시 이전의 9회 상한 코드로 단순 롤백하면 새 기록을 거절할 수 있다. 저장 호환 처리를 보존한다. 지급한 카드와 사용자 재화를 회수하지 않는다.
- 별도 모험 뽑기는 play/data/sys-balance.js의 6성, 7성 기본값 0.55%, 0.08%에 레벨당 0.02, 0.004%p를 더한다. 50회와 300회 보장, 201회 이후 보정, 테두리 확률과 묶음 보너스는 유지했다. 시뮬레이션은 계정별 실제 결과를 보장하지 않는다.
- rankfx.js의 족보와 ui-std.js의 컷인, summon.js의 일반 소환에서 원화 경로를 구분한다. v53.js의 focusArt는 001~011의 원본 첫 컷을 읽고, 로딩이 실패하면 기존 그림을 유지한다. meta.cpp와 inputs로 play/art/yorimon의 첫 컷 알파 영역과 발 기준선을 재계산할 수 있다. 이 결과는 boxes 및 v53.js의 nativeBoxes다.
- sovereign.js, imperial.js, crown.js는 071~090의 큰 소환에 한해 play/stage28/번호.webp를 읽는다. 한 프레임 384px, 파일당 16컷으로 9컷 대기와 7컷 공격을 묶었다. 기존 피벗과 마스크로 다시 계산해 자세와 팔의 이동량이 일부 달라진다. 전투의 공격 판정과 스킬 타이밍은 바꾸지 않았다. 093, 095, 097, 099는 절전에서도 기존 384px 소환 시트를 읽는다. 로드 중에는 큰 원화를 유지한다. 094, 096, 098은 기존 576px을 쓴다. 초회 네트워크가 느리면 공격 자세가 일부 생략될 수 있다. 012~070의 일반 소환 공격 원본에는 기존 파일 해상도 한계가 남아 있다.
- 새 아틀라스 20개는 총 약 12.7MB다. 배포 당시 저장소 전체 트리 파일 합계는 1068665606바이트였다. 추가 에셋을 올리기 전 용량을 점검한다. 큰 파일을 일괄 예열하지 않는다.

## 검수 재현

nyam-ops와 nyamnyam을 나란히 체크아웃한다. 이 폴더에서 아래 명령을 실행한다. Python Playwright, Chromium 및 Node를 사용한다. CHROMIUM 환경변수로 브라우저 파일을 지정할 수 있다. 테스트는 새 브라우저 프로필에서만 실행한다.

```bash
GAME=../../../nyamnyam
python run_qa.py "$GAME" --suite audit --widths 915
python run_qa.py "$GAME" --suite sizes --widths 640 1280 390
python run_qa.py "$GAME" --suite simulate --widths 915
python run_qa.py "$GAME" --suite ranklive --widths 915
python run_qa.py "$GAME" --suite cards --widths 1280
python run_qa.py "$GAME" --suite smoke --widths 915 640
node "$GAME/play/qa/test_sys_core.cjs"
```

빌드를 다시 만들 때는 복사한 임시 게임 루트를 이용한다. libwebp.so.7 기준이다. 소스 파일을 수정한 뒤 새 결과를 확인하고 원하는 대상만 교체한다.

```bash
H="$PWD"
cd "$GAME"
sha256sum -c "$H/changed.sha256"
g++ -O3 -std=c++17 "$H/skin.cpp" -l:libwebp.so.7 -o /tmp/skin28
mkdir -p play/stage28
/tmp/skin28 < "$H/spec"
g++ -O3 "$H/meta.cpp" -l:libwebp.so.7 -o /tmp/meta28
/tmp/meta28 < "$H/inputs" | cmp - "$H/boxes"
```

## 검수 기록

- allcheck.log와 915-report.json에 로컬 절전 모드에서 족보 100종 × 3단계의 소스 디코드와 표시 크기, 71~100의 다섯 시점 렌더링 검사 결과가 있다. 기존 저장 여섯 경우와 30+3 보너스도 확인했다. 전 장면을 실기기에서 육안 판정한 결과는 아니다.
- dims.log에 세 화면의 카드 100종 경계 검사가 있다. pre.json과 final.json은 각 경로별 독립 2,000회 × 115장의 추첨 결과다. core.log와 fxcheck.log는 시스템 검사 및 play/qa/rank-fx/check.py의 적 300마리 회귀 결과다.
- check.log는 공개 파일과 Git blob 대조 결과다. real.log는 공개판 절전 연출, livecards.log와 livesmoke.log는 게스트 UI 검수다. 화면 검사 숫자는 도형 경계 후보 수다. 도감에서는 배경 프레임이 이름과 겹치는 구조이며 그림 자체는 이름을 침범하지 않았다. 보상 금액 애니메이션과 스크롤 밖 요소 등도 탐지한다.
- 확인 범위는 일반 데스크톱 Chromium의 터치 화면 에뮬레이션이다. 실기기 GPU, 계정 간 동기화, 전체 과거 회귀 세트는 이번에 검증하지 않았다. 예전 10장 뽑기 전제의 QA 대신 현행 1/30/100 구성을 확인한다.
