# R63 · s40 밀집 전투의 공격 모션

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/) · [통합 커밋 87ceaa2](https://github.com/soneyn21-crypto/nyamnyam/commit/87ceaa2)

- 아군이 9명 이상이면 체력만 바로 바뀌고 본체 동작은 다음 HUD 갱신까지 지연되던 문제를 수정했다. play/index.html에서 전투 틱 사이에 등록 모션을 별도 처리한다. play/motion-bank.js에서 동일한 공격 이벤트의 재생을 차단하고, 준비 자세를 타격 자세로 전환할 때 동일한 요소를 유지한다. 일반 피격 연출은 여전히 밀집 시 일괄 처리한다. 같은 화면 갱신에 적 하나가 여러 번 맞으면 마지막 섬광만 생성한다. 전투 판정, 피해량 및 저장 구조는 건드리지 않았다.
- tools/test_dense_clock.py 및 tools/verify_play.py로 고정한 회귀 검사. 844×390 Chromium, 적 80명, 아군 9명과 20명, 8개 등록 캐릭터 반복 편성, 초당 60번 가상 화면 갱신, 게임 시간 6초, 1·2·3배속. [s39](qa/before63.json) 대비 [s40](qa/after63.json)에서 실제 공격 이벤트 729회 중 해당 시점 타격 프레임 불일치 690→0. 각 배속에서 피해량·시드·공격 수 일치. 한 번의 화면 갱신에서 여러 틱이 지나거나 프레임이 유실되는 상황은 이 수치에 포함되지 않는다.
- tools/test_motion_bank.py [별도 시험용 ex46](qa/fixture.log)에서 타격 시 투사체 제거 및 연속 갱신 시 타격·지속 효과 1개씩 확인. 납품 후보를 승인하거나 실제 스킬로 등록한 실험이 아니다.
- [중간 실험](qa/paced63.json)에서 3배속 평균 비용이 증가해 크기 측정을 전체 갱신에 모았다. [최종 실험](qa/cache63.json)은 requestAnimationFrame 사이에 실제 그리기 기회를 준 조건에서 JS와 강제 레이아웃 시간 측정. s39→s40 두 번씩 교차 실행한 평균 38.9→27.1ms, 각 실행 95백분위의 평균 232.7→98.9ms. [일괄 실행 비교](qa/final63.json)도 참고. 실제 단말 FPS·만족도 측정은 아니다.

## 배포와 복구

검사 중 원격에 adbfad7 통합 지침이 도착해 첫 푸시 전 중단. 최신 main으로 rebase 뒤 87ceaa2의 play 전체는 검증한 로컬 후보 6feb2bd와 동일하며 tools 전체는 85cbfb2와 동일하다. 두 트리의 전체 회귀와 [로컬 화면](qa/scan.log) 검사 통과. main 푸시 후 main:gh-pages로 정상 배포했다. 이후 gh-pages 별도 커밋 금지. 문제 발생 시 main에서 87ceaa2만 revert 후 재검증하고 같은 방향으로 배포한다.

게임 저장소에서 실행한다. 로컬 밀집 비교는 8872에서 해당 게임을 제공한 상태에서 실행한다.

```bash
d=../nyam-ops/handoff/T-20261207-008/r63
python tools/qa_reap.py python tools/verify_play.py
python tools/qa_reap.py python "$d/qa/paced.py" 'http://127.0.0.1:8872/play/?ingredientDeck=1' 87ceaa2
python tools/qa_reap.py bash "$d/check_public.sh" . "$(mktemp -d)"
python tools/qa_reap.py python -B "$d/qa/orchard.py" https://soneyn21-crypto.github.io/nyamnyam/play/ /tmp/orchard63.json
```

## 공개판 결과

- [43개 파일](qa/assets.json), [브라우저 검사 46건](qa/check63.log), [왼손 설정 가로 4종 × 38개 화면](qa/screens63.log), [이전 버전 감지](qa/update.log) 통과. 단일 공격자 438타와 밀집 전투 729타는 로컬과 전체 결과 일치. 원본 ZIP 6개 보존. 전복·포도·딸기 신수 56프레임은 연결 ID와 타이밍 미확정으로 계속 보류한다.
- [공개 코드 2,700판](qa/orchard63.json) 및 [요인별 분리 4,800판](qa/isolate63.json). 격리된 Chromium에서 같은 시드 300개, 일반 솔로 처치 수급, 로키, 선호 덱 없음, 첫 조커 선택, 1.6초 간격 자동 행동, 0.1초 단위 전투. 기존 r34_timeout.TRIALS 재사용. 1,200판은 두 실험에서 동일한 대조 조건이고 결과가 일치했다. 실제 이용자 통계가 아니다.

| 조건별 승리 / 300판 | 1-3 | 1-4 | 1-5 |
|---|---:|---:|---:|
| 일반 합성·교환 사용 | 199 | 171 | 139 |
| 일반 합성·교환 미사용 | 149 | 114 | 97 |
| 신수 우선 조리·합성·보존과 교환 | 164 | 139 | 119 |
| 신수 합성만 우선하고 교환 | 미측정 | 141 | 119 |

1-4에서 일반 합성보다 신수 합성만 우선하면 신수 소환 판수는 40→177로 증가하고 승리는 171→141로 감소했다. 1-5에서는 41→158, 139→119였다. 조리 우선만 적용한 승리는 169·138판으로 기준과 가깝다. 이 차이는 합성 순서를 고정한 정책의 결과로 신수 자체의 성능을 분리한 수치가 아니다. 기준 1-5의 패배 161판 중 141판에 장갑 적이 남았고 보스만 남은 경우는 20판이었다. 다음 검증은 장갑 대응 역할 보존과 신수 합성 후 잃는 기여도를 고려한 선택, 별도 시드 교차 검증이다. 수치·확률 변경은 보류한다. 실기기 성능 및 실제 사용자 반응 미측정.

```bash
python tools/qa_reap.py python -B "$d/qa/isolate.py" https://soneyn21-crypto.github.io/nyamnyam/play/ /tmp/isolate63.json
```
