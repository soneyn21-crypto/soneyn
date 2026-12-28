# R40 · Gemini 시트와 목표 요리 편성

[식재료 덱 실험](https://soneyn21-crypto.github.io/nyamnyam/play/?ingredientDeck=1) · [검수실 HTML](review.html) · [아이콘 전체](all-cells.webp) · [효과 재생](fx/review.gif) · [장부](icon-manifest.json)

## 인수와 선별

- [입고](intake/README.md) · ZIP 6개와 원본 장부를 nyam-ops abdf0eb에 보존했다. 소제목의 재료 12장은 실제 행과 달라 경로 기준 14장으로 정정해 집계했다. PNG 35개는 모두 불투명하다. 29개 정적 시트의 인쇄선과 하단 문구를 제외하고 232칸을 분리했다. 4×2로 단순 등분하지 않았다. 접시·쌀의 흰색 보존을 위해 외부와 이어진 바탕을 제거하고 내부를 채웠다.
- 실험판에서 식재료 54개, 음식 10개, 도구·소품 7개를 사용한다. 002는 작은 크기에서 버터 형태와 소금 단지 윤곽이 뚜렷한 v2를 사용한다. 기존 ID 및 나머지 버전은 보존한다. 조미료는 룰렛 구성 설명에만 표시한다. 요리는 메뉴·도감에서 사용한다. 음식 그림을 새 전투 동작으로 등록하지 않았다. 도구와 소품은 덱 제목·추천·확률 안내 등에 사용한다.
- [요리 대조](dishes/review.json) · 개별 명칭이 없는 1~32번은 수동 확인 전 보류한다. 마르게리타 피자 등 명칭 일치 4개와 소불고기 철판 등 대응 6개를 선택했다. 59번 김치찌개는 돼지고기 여부가 불명확해 제외했다. 161칸 보류에는 중복 버전, 등록 전 후보와 남는 소품도 포함된다.
- [FX](fx/README.md) · 6개 시트 56프레임은 게임에 없는 gAbalone, gGrape, gStrawberry가 대상이다. 동명 식재료에 연결하지 않는다. 전복은 투사체 유무, 딸기는 독립 타격·스킬 유무, 공통으로 실제 신수 ID·기술 ID·발사와 접촉 시점·지속 방식·기준 좌표가 필요하다. 기존 신수 4종과 원재료 4종은 유지한다.
- 검수실은 review.html을 내려받아 브라우저에서 연다. 통신 없이 원본 시트명·칸 번호·사용 키를 검색하고 연결과 보류를 구분한다. 검수용 효과는 초당 10프레임이다. 실제 전투 타이밍은 미확정이다.

## 구현·회귀

- R38의 10월드 × 8전략 × 191개 조리법을 검사한다. 목표 요리를 지정하면 필요한 재료를 먼저 넣고 여유 칸에 현재 선택을 유지한다. 적용 전까지 실제 덱에 쓰지 않는다. 일반·선택·지역·희귀 공급량은 그대로다.
- 15,280가지 중 15,240가지에 적합한 활성 덱과 손패를 구성했다. 7월드에서 캐비어와 트러플을 함께 요구하는 ex38, ex45~48의 8전략 40건은 지역 희귀 재료 구성상 불가능하다. 해당 덱을 거부하고 가능한 월드를 안내한다. 월드와 추첨 확률은 자동 변경하지 않는다.
- play/index.html, pantry-bridge.js, pantry-ui.js, pantry-icons.js 및 pantry-icons.webp가 대상이다. 원본 검수 해시 목록은 tools/pantry-icon-review.json이다. 게임 저장소에서 Pillow, NumPy, SciPy가 있는 환경으로 아래 명령을 실행한다. 재생성한 489,330바이트 WebP와 매니페스트가 일치했다. 다른 입고본은 원본 변경 여부를 먼저 검토한다.

```sh
python tools/pantry_icons.py ../nyam-ops/handoff/T-20261207-008/r40/intake /tmp/new-review
python tools/verify_play.py
python tools/verify_play.py --root ../nyam-pages
python tools/test_pantry_icons.py 'https://soneyn21-crypto.github.io/nyamnyam/play/'
```

- 복구 기준은 s16 main 02cba1c, gh-pages f54768d이다. 필요하면 R40 게임 커밋만 각 브랜치에서 revert하고 버전을 올려 검증한다. 데이터 스키마나 기존 저장 ID는 변경하지 않았다.

## 배포 기록

- s17 main 0035f4f · gh-pages 165d3ff. [목표 요리](qa/target.png) · [레시피북](qa/strawberryCake.png) · [자료와 기술 과제](OPEN.md)
- 로컬 main 및 gh-pages 전체 회귀와 추가 모바일 검사가 통과했다. 공개판에서 아틀라스 해시, 10개 요리 검색과 실제 표시, 이미지 실패 시 대체 표시, 15,280개 조건 분기, 목표 요리 적용 전후를 확인했다. 자동 브라우저를 사용했다. 물리 기기 발열·프레임률, 장기 이용 만족도 및 전투 밸런스 확정은 별개다.
- 공개 브라우저 29개 검사 항목은 재검 포함 통과했다. [초기 실행](qa/check40.log)에서 22개 통과 후 병렬로 실행한 [11단계 복구 비교](qa/guide-reload.err)가 코인 40→41로 실패했다. [왼손 가이드](qa/guide-left.log)와 [전투 재현](qa/parity.log)은 통과했다. 첫 검사에서 실제 획득 시점은 기록되지 않았다. 11단계부터 실시간 전투여서 측정 사이에 시계가 움직일 수 있다. main a2fc558에서 테스트만 수정해 두 시점 사이 시계를 일시정지하고 코인, 난수, 시간, 처치 수와 일시정지 상태까지 대조했다. [공개판 11단계 재검](qa/retry-web.log), 로컬 양쪽 및 남은 4항목이 [통과](qa/retry40)했다. 공개 전투 코드는 동일하다.
- [버전 확인](qa/update40) · [가로 4종 각 38화면](qa/screens40.log) · [덱 화면](qa/deck-844.png) · [원재료 슬롯과 전투](qa/raw-844.png) · [효과 검사](qa/bank-deck.log) · [편성 검사](qa/atlas.log)
