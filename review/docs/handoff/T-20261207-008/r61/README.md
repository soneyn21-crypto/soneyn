# R61 · 모션 납품 및 런타임 오류 격리

- main e437653, gh-pages 3f285b2. play/motion-bank.js와 play/index.html. s38은 개별 캐릭터의 기본 공격 또는 스킬 단위로 모션을 검증한다. 잘못된 필수 구성품, 중복, 타이밍 혼합이 있으면 해당 동작을 격리한다. 네트워크 요청 실패나 서버 5xx는 한 번만 재시도하고, 404 및 손상된 파일은 반복 요청하지 않는다. 그룹 일부가 디코딩에 실패하면 그 그룹의 임시 이미지 URL을 해제한다. 매니페스트 자체가 읽히지 않으면 기존 기본 표시를 사용한다. 공격 계산은 변경하지 않았다.
- tools/gemini_register.py와 tools/release_assets.py가 검사하는 브랜치의 데이터로 캐릭터와 스킬 ID를 확인한다. 배포 시점에는 잘못된 동작 하나도 통과시키지 않는다. 각 WebP의 실제 크기와 형식, SHA-256, 필수 레이어, 프레임·발사·타격 순서를 검사하고 공개판의 해시 쿼리 URL과 바이트를 대조한다. tools/test_release_assets.py 및 tools/test_motion_faults.py 회귀 검사 추가.
- [인수 대조](qa/fx-status.json) · [R40 원본](../r40/intake)과 장부, 검수 WebP 6개 56프레임 일치. 전복·포도·딸기 신수 ID는 현재 266개 등록 후보에 없다. 원재료로 대체하지 않았다. [R52 검수실](../r52/fx.html)에서 받은 선택적 검수 JSON을 fx_intake.py에 전달하면 원본·스트립 해시를 검증하고 1부터 시작하는 프레임 번호를 0 기준으로, 픽셀 중심을 정규화 좌표로 바꾼다. 납품 판정은 계속 보류다. 실제 신수와 공격·스킬 정의, 원본 투명도, 비행·폭발 구간, 발사와 타격 시간·좌표 및 승인 확인 후 정식 장부로 검증한다.
- 복구 기준 main 04042cf, Pages 5ad7a13. 문제가 있으면 해당 브랜치 변경만 revert하고 재검증한다. 원본, 모션 파일과 저장 구조는 유지했다.

## 재현

운영 저장소의 이 폴더에서 다음을 실행한다. 두 저장소는 같은 상위 경로에 둔다.

```bash
python -B test_intake.py
python -B fx_intake.py
```

게임 저장소에서 브라우저 검사를 직렬로 실행한다.

```bash
python -m unittest tools.test_release_assets tools.test_gemini_register
python tools/qa_reap.py python tools/verify_play.py
python tools/qa_reap.py python tools/verify_play.py --root ../nyam-pages
python tools/qa_reap.py bash ../nyam-ops/handoff/T-20261207-008/r61/check_public.sh ../nyam-pages "$(mktemp -d)"
```

## 결과

- 등록·배포 단위 검사 19건, 장부 대조 3건, 두 트리 verify_play.py 통과. [일반](qa/bank.log) 및 [덱](qa/bank-deck.log) 1·2·3배속 판정 확인. ex46 시험용 6종 레이어는 로컬 임시 자료로만 검사했다.
- [공개 파일 43개](qa/assets.json), [첫 실행](qa/check61.log) 31건 성공 후 Playwright Route.fetch IPv6 ENETUNREACH와 하이라이트 진입 ERR_CERT_VERIFIER_CHANGED가 발생했다. b7dd088은 검사에서 Chromium의 정상 연결을 사용해 원본을 먼저 확인하도록 변경했다. 인증서 검증은 유지했다. 같은 배포본 해시를 확인하고 [후속 12건](qa/last61.log) 통과, 합계 43건. [오류 주입](qa/faults-retry.log)은 테스트 탭 요청만 가로채며 실제 배포 파일을 변경하지 않는다. [4개 해상도 152화면](qa/screens61.log)과 [업데이트 검사](qa/update.log)도 통과했다. 실제 기기 성능은 별도 검증이 필요하다.
- 다음은 현재 연결된 2~4프레임 동작의 고속 공격 누락과 재생 구간 점검, 1-4/5 대응 전략 검증이다. 검수 후보 56프레임은 신규 신수 등록 및 발동 정보 확보 전까지 정식 적용하지 않는다.
