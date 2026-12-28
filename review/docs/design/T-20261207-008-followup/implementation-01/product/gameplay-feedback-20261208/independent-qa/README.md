# 초반 플레이 피드백 · 독립 검수

T-20261207-008. 구현 담당 root/r3_product_review 및 원작성자 codex-home과 분리해 기존197파일, 초기 A/B, 최종 통합 A/B를 검사했다. 원본과 라이브는 수정하지 않았다. [설계 검토](DESIGN-REVIEW.md)에 최초 입력 동작, 무입력 관측, 조합/합성/배치의 관계와 비교 조건을 기록했다.

## 최종 A/B 동결 검수

**최종 공통 game.js는 codex-home의 배치 보존/드래그 보호 R1·R2 위에 root의 강화 효과 복구가 결합된 `32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda`다.** B는 손 선택과 양손/한손 조작 배치가 추가됐고 controls의 최종 해시는 `131f6a5f83644caab4702480af71696822a0d843522449ed3f61e3942da456d3`이다. 초기 입력의 통과를 최종 입력 검수로 바꿔 표시하지 않고 아래 검사를 최종 파일에서 다시 실행했다.

| 최종 실행 근거 | 결과 | 실제 확인한 것 |
|---|---:|---|
| `results/final-repair/upgrade-effect.json` |8/8| 실제 구매·계산 피해×1.1·pagehide·새 VM 이어하기 |
| `results/final-choices/choice-functional.json` |15/15| 동일 자연 저장의 A/B 버튼 차이, 기존 유닛·위치 보존, 별도 합성/강화, 모달·정지·제스처 차단, 원래 자동 모드, 저장 재개 |
| `results/final-choices/hand-preference.json` |11/11| 실제 설정 버튼으로 좌/우 전환, 중앙 전장·같은 판·코인/유닛 보존, 회전, 새 VM 선호 복원, 설정 쓰기 실패/메모리 전용 저장의 정직한 안내 |
| `results/final-choices/natural-drag-guards.json` |9/9| 실제 자동 합성으로 잡고 있던 원유닛이 소비되는 경우의 늦은 release 차단, visibility pause·blur·resize·pointercancel·lostcapture와 정상 드래그 |
| `results/final-choices/natural-pause.json` |3/3| 자연 생성 주인공 투사체가 실제 일시정지 중 이동/피해를 멈추고 Continue 뒤 재개 |
| `results/final-choices/dispatch-fixture.json` |10/10| **별도 추출 함수/합성 입력**으로 만석·거대점유·무쌍·비활성 설정의 분기 확인 |
| `results/final-inputs.json` |A/B 각각4/4 및 고정 해시 일치| 각197파일의196개 내용 장부, bytes/SHA, A43/B44개 SC 순서, 게시·브라우저/폰·재미 미검증 표시 |

최종 A/B는 정상 신규 프로필에서 실제 소환4회로 얻은 짝과 자연 보급/처치 코인을 저장한 **1R·58코인·gs105591290**의 같은 체크포인트를 각 새 VM에 그대로 복원해 비교했다. 저장 문자열을 고치거나 재료·재화를 주지 않았다. A의 기존 결합 버튼은 합성과 소환을 실행했고, B의 소환 버튼은 기존 유닛·위치·합성수를 유지하며 소환만 실행했다.

원작성자 R1에 의해 **최종 A의 결합 버튼도 합성과 무관한 유닛의 배치를 보존한다.** 최초 `combined-before.json`의 자동 재배치는 원본 `ed37fe51…`에서 관측한 이력이며 최종 공통 코드의 현상으로 오독하지 않는다. B의 명시적 합성·정리는 기존 `mergeAll()`의 배치 정리 동작을 유지한다.

최종 A는 최초197파일 중 game/장부2개 변경·195개 불변, B는 game/index/layout/controls/adapter/장부6개 변경·191개 불변이다. 파일 추가/제거는 없다. 아래 초기 A의 순수 함수14개 검사는 이전 `31f8578d…` 입력에서 실행했으며, 최종 공통 코드의 `grpOf/upgMul` 추출 본문과 같은 것을 대조했다. 이를 최종 전체소스14개 실행으로 바꾸지 않는다.

**이 검수는 실제 휴대폰의 엄지 도달·손가림·쥐는 편의나 재미를 통과시킨 결과가 아니다.** 새 기능이 올바른 기존 동작을 부르고 상태를 보존하는지 확인했다. 실제 CSS·브라우저 capture/터치·디스크·오디오·실기기·라이브 게시는 미검증이다. 테스트 수를 더해 플레이 횟수나 완성률로 표시하지 않는다.

## 초기 A 강화 효과 재현 이력

**기존에는 실제로 코인만 소비되던 오류를 재현했고, A에서는 구매한 공격 배율과 저장 후 적용이 회복됐다.** 정상 신규 프로필의 실제 시작·소환·더 보기·강화·구매·이어하기 버튼을 사용했다.

| 근거 | 결과 | 범위 |
|---|---|---|
| `results/upgrade-before.json` | 효과2항목 실패 / 나머지6통과 | 원본의 실제 구매, 계산 피해, pagehide, 새 VM 재개 |
| `results/upgrade-after-a.json` | 8/8 통과 | A의 동일 행동 경로; 정상 코인 소비·선택 그룹×1.1·저장된 단계 적용 |
| `results/upgrade-boundaries-a.json` | 14/14 통과 | **별도 합성 입력의 추출 함수 검사**. 3그룹·누적 효과·누락/잘못된 단계 |
| `results/upgrade-projectile-a.json` | 3항목 확인 / 명중1항목 미관측 | 자연 발사탄에 복구된 피해값 전달. 선택한 첫 탄의 대상이 다른 공격에 먼저 죽어 독립 HP 명중은 확인하지 못함. 제품 결함이나 검사의 거짓 통과로 분류하지 않음 |
| `results/repair-input-diff.json` |197파일 중195개 동일| game.js와 빌드 장부만 변경. 파일 추가/제거 없음 |

A game.js SHA256: `31f8578dda193dc5d017618482fe8ccd4b325e0caa97e9d2d15ace697a595c15`.

자연 명중 관측은 추가 반복하지 않았다. 정상 계산 피해와 새 투사체의 피해 전달을 확인한 범위까지만 보고한다. 강화가 효과를 내도록 복구한 결과가 재미·적 생존시간·난도의 적절성을 보장하지 않는다.

## 기존 입력의 독립 관측

- `results/combined-before.json`: 정상 소환으로 생긴 짝이 있을 때 `뽑기·합성`1회가 합성1회와 유료 소환1회를 함께 실행하고, 남은 유닛3개의 위치도 바꾼 사례. 자동뽑기는 꺼져 있었다.4/4 동작 확인.
- `results/no-input-before.json`: 시작 후90초 동안 전투 입력0·유닛0·소환0·합성0으로7R/57처치/615코인까지 진행. 최종 위험84/100. 라운드 도달은 이전 적 전멸과 다르며, 이 한 사례를 전체 밸런스나 재미로 확대하지 않는다.5/5 관측 확인.
- `approval-check.json`: 최신 DECISIONS/PROTOCOL과 조합 DIRECTION/adaptive R2 README 원문 및 blob SHA. 강화 제거 승인 없음은 이 좁은 확인 범위의 결론이다.

## 실행과 한계

QA 호스트는 기존 release-blockers 독립 검수의 `runtime-harness.cjs`다. 새 게임 함수를 대역으로 바꾸지 않고 실제 SC 소스, DOM 핸들러, 저장·복원 함수와 native Canvas를 실행한다. 시계는 가상이고 localStorage는 격리 메모리다. 자연 플레이 시나리오에는 재화/소유/유닛/적/피해/강화 단계/난수를 주입하지 않는다. 경계용 합성 G 객체는 별도 순수 함수 검사에서만 사용한다.

브라우저 CSS·터치 좌표 판정·실기기·오디오·디스크 저장·라이브 게시 결과가 아니다. 테스트 수를 합산해 플레이 횟수나 완성률로 표시하지 않는다.

실행 위치가 바뀌면 `NYAM_QA_HARNESS`에 기존 호스트의 실제 절대 경로를 지정한다. 각 스크립트는 검증할 www와 JSON 출력 경로를 인수로 받는다.

```bash
node audit-upgrade-effect.cjs /verified/repair-www /new-results/upgrade-after-a.json
node verify-upgrade-boundaries.cjs /verified/repair-www /new-results/upgrade-boundaries-a.json
node audit-upgrade-projectile.cjs /verified/repair-www /new-results/upgrade-projectile-a.json
node audit-no-input.cjs /verified/original-www /new-results/no-input-before.json
node audit-combined-action.cjs /verified/original-www /new-results/combined-before.json
```

재현은 원본 상태/자연 난수 때문에 유닛과 정량값이 달라질 수 있다. 해당 실행이 실제 관측한 값과 소스 해시가 결과 JSON에 남는다. 최종 B의 위 기능 검수는 완료했으며 실제 브라우저·폰·엄지 편의·게시를 완료했다고 표시하지 않는다.
