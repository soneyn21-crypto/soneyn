# R62 · s39 타격 시점과 체력 표시

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/) · main b7dd088 → 8a1064b · gh-pages 3f285b2 → 477f2fc. 각 브랜치의 play/index.html을 별도로 수정했고 main에 tools/test_motion_clock.py를 추가해 tools/verify_play.py에 연결했다. 복구 시 각 브랜치에서 해당 범위의 커밋 3개를 역순으로 revert 후 재검증한다.

## 확인한 차이

- 전투는 게임 시간 100ms씩 진행하지만 전체 화면 갱신은 실제 시간 기준이라 배속에서 공격 자세가 다음 갱신까지 밀렸다. 이제 그 사이에 전투가 진행되면 새 적과 체력이 바뀐 적을 갱신한다. 아군 8명 이하는 타격 연출도 즉시 갱신한다. 초과 시 기존 연출 일괄 처리를 유지한다. 따라서 대규모 전투에서는 준비 자세 일부가 여전히 생략될 수 있다.
- [변경 전](qa/before62.json)과 [변경 후](qa/after62.json) Chromium에서 초당 30·60번의 가상 화면 갱신, 1·2·3배속, 고정 적 1명과 속사 아군 1명, 게임 시간 6초. gJelly, gCloud, gTiger, gDragon, raw1, raw3, raw22, raw30. 공격 438회에서 피해 발생 직후 타격 표시 지연 347→0, 체력 표시 지연 347→0, 준비 자세 누락 89→0. 피해량·공격 수·코인·시드 일치. 실제 디스플레이 표시 시간 측정은 아니다.
- [첫 수정](qa/dense62.json)에서 아군 20명·적 80명의 3배속 프레임 평균 처리 비용이 약 38ms로 증가하여 배포 보류 후 변경. [최종 재비교](qa/densefinal62.json)에서 s38과 s39는 각각 16.7ms와 16.8ms였다. 두 번씩 역순 교차 실행한 로컬 스크립트와 강제 레이아웃 시간으로 기기 FPS나 동등성 보장에 사용할 수 없다.
- [로컬 화면 검사](qa/scan.log) 통과. 첫 검사 중 field-7.webp 빈 응답 및 별도 저장 검사에서 HTTP 서버 스레드 부족 확인. 남은 자동화용 브라우저 정리 및 검증 동시성 제한 후 양쪽 전체 검사 통과.

## 재현

nyamnyam 폴더에서 실행한다. 밀집 비교는 별도로 gh-pages를 8872에서 제공한 상태에서 실행한다.

```bash
d=../nyam-ops/handoff/T-20261207-008/r62
python tools/qa_reap.py python tools/verify_play.py
python tools/qa_reap.py python tools/verify_play.py --root ../nyam-pages
python tools/qa_reap.py python "$d/qa/dense_clock.py" 'http://127.0.0.1:8872/play/?ingredientDeck=1' 477f2fc
python tools/qa_reap.py bash "$d/check_public.sh" ../nyam-pages "$(mktemp -d)"
```

## 공개판 확인

- [배포 파일 해시](qa/assets.json)와 [공개 브라우저 검사 45건](qa/check62.log) 통과. [공격 기록](qa/clock.log)은 48조건 전체가 로컬 결과와 바이트 단위로 동일했다. [밀집 전투](qa/dense-live.json)에서 세 배속 모두 체력 표시 지연 0건, 피해량 동일.
- [가로 화면](qa/screens62.log) 4종 38개씩 왼손 모드 자동 검사와 [업데이트](qa/update.log) 확인. 이전 s38에서만 실제 최신판 안내가 나타났다. s40 응답은 시험용이다.
- 다음 과제는 아군 9명 이상에서도 준비 자세와 타격 연출 지연을 줄이는 작업, 실기기 발열·프레임 측정, 1-4·1-5 대응 전략 검증이다. [기존 인수](../r40/intake) 파일은 보존했다. 전복·포도·딸기 신수 FX 56프레임은 [R61](../r61)과 동일하게 실제 신수·스킬 ID와 발동 구간 확인 전까지 연결 보류다. 10개 자세 제작과 실제 이용자 만족도 평가는 완료되지 않았다.
