# R64 · s41 방어형과 보스 상대 합성 비교

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/) · [main → gh-pages 4e9c53b](https://github.com/soneyn21-crypto/nyamnyam/commit/4e9c53b)

일반 솔로 전투에서 살아 있는 방어형이나 보스가 있을 때 합성 비교창에 일반·방어형·보스 각각의 전장 전체 기본 단일 대상 초당 피해 증감률을 표시한다. 히든 결과, 튜토리얼, AI, 레시피 실험실은 기존 화면을 유지한다. 빠른 합성, 추천 순서, 자동 동작, 피해 판정, 재화와 확률, 저장 구조를 변경하지 않았다.

play/index.html의 mergeTargetDelta는 전투의 attackPower, unitInterval, unitStrikeDamage를 사용해 합성으로 바뀌는 두 유닛의 초당 기본 피해를 결과 유닛과 비교하고 기존 전장 전체 대비 백분율로 표시한다. 기본 방어, 방어 무시, 보스 특효, 속사, 강화 계승을 반영한다. 광역 추가 타격, 스킬, 사거리 가동률, 영웅·팀 버프와 일시적 방어·상태 변화는 제외한다. 따라서 실제 승률이나 실측 DPS를 뜻하지 않는다.

## 검수와 복구

tools/test_merge_targets.py를 tools/verify_play.py에 추가했다. 568×320, 844×390, 1280×720에서 신수 4종과 3개 후보의 수식을 별도로 비교하고 취소 및 흑룡 합성을 확인했다. 예전 src/c14/diag/play_test.py의 M 및 #pl_cp 복사 UI는 이 게임에 없어 원본 검사 통과를 주장하지 않는다. [현재 저장 분리 검사](qa/isolation.py)는 이전 저장 키 4개를 넣은 격리 컨텍스트에서 고정·재추첨·새로고침 후 손패, 코인, 시드 보존과 조리 후 전투 진입, 서비스 워커 미등록을 확인한다. [화면 검사](qa/scan.log)와 전체 회귀 통과. 문제 시 main에서 해당 커밋을 revert하고 재검증 후 main:gh-pages로 일반 푸시한다.

게임 루트에서 재현한다.

```bash
d=../nyam-ops/handoff/T-20261207-008/r64
url=https://soneyn21-crypto.github.io/nyamnyam/play/
python tools/qa_reap.py python tools/verify_play.py
python tools/qa_reap.py bash "$d/check_public.sh" . "$(mktemp -d)"
python tools/qa_reap.py python -B "$d/qa/target_policy.py" "$url" /tmp/target.json
python tools/qa_reap.py python -B "$d/qa/upgrade_policy.py" "$url" /tmp/upgrade.json
```

## 공개판과 전략 비교

[43개 파일 해시](qa/assets.json), [브라우저 48건](qa/check64.log), [왼손 4종 × 38화면](qa/screens64.log), [버전 확인](qa/update.log), [저장 보호](qa/isolation.log) 통과. [568](qa/targets-568.png) · [844](qa/targets-844.png) · [1280](qa/targets-1280.png) · [표시값](qa/targets.log). 실제 휴대폰 발열·FPS·사람의 선호도는 측정하지 않았다.

[전략별 5,000판](qa/public64.json)은 로컬과 공개판 결과가 동일하다. [소환·강화 분리 4,000판](qa/upgrade64.json) 중 2,000판은 첫 실험과 동일한 조건으로 대조했고 집계가 일치했다. R63과 다른 시드 500개를 조건마다 재사용했다. 일반 솔로, 처치 수급, 로키, 선호 덱 없음, 1.6초마다 행동, 추천 교환 사용, 첫 조커 선택. 우선 조건이 없으면 기존 추천 1순위를 따른다. 후보 전체를 비교한 전략 모델이므로 화면에 동시에 보이는 3개만 고르는 실제 사용자와 다를 수 있다.

| 우선 합성 기준 | 1-4 승리 / 신수 등장 판수 | 1-5 승리 / 신수 등장 판수 |
|---|---:|---:|
| 기존 추천 | 302 / 70 | 251 / 60 |
| G3 신수 소환 | 299 / 285 | 254 / 269 |
| G4 이상 신수 강화 | 294 / 70 | 242 / 60 |
| 소환과 강화 모두 | 266 / 285 | 233 / 269 |
| 방어형 화력이 줄지 않는 G3 소환 | 302 / 116 | 252 / 104 |
| 보스가 있으면 보스, 없으면 방어형 화력이 줄지 않는 G3 소환 | 302 / 147 | 253 / 132 |

이전 R63에서 관찰한 감소는 G3 소환만 우선할 때는 재현되지 않았다. G4 이상 강화까지 우선하면 감소가 재현됐다. 해당 선택에 따른 이후의 조합 기회, 빈칸, 소비 유닛이 달라진다. 신수 자체의 약세로 단정하지 않는다. 현재 추천과 경제는 유지했다. 다음은 G4 이상 강화 시 소모 유닛과 잃는 역할별로 첫 분기부터 추적하고 G3 선택 실험을 다른 영웅과 시드에서 재검증한다. R40 원본 6종은 보존했다. 신수 3종 FX 56프레임의 실제 스킬 매핑은 계속 보류한다.
