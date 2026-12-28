# AUDIT02 → c14 인수 및 표시 예외 경계 검토

**비공개 인계 전용.** 고정 자료의 실제 문맥과 새 표시 예외 후보를 확인했다. 본편 적용·원본 QA 재실행·전체 통합·시각 승인·4K 통과를 뜻하지 않는다.

## 1. 실제 수신과 정합성

고정 nyam-ops `816c8e60b6fb4204e5f0749d7c363472cb2d6824`의 T-20261207-012 diff는 123,729B다. c14 기존 텍스트와 17개 hunk가 정확히 맞고, 별도 사본으로 재구성한 game/hall/ult_registry/index의 4개 해시가 제작자 목표와 모두 일치한다. game의 AUDIT 원래 from 문맥은 11/14, 새 to 문맥은 14/14다. 불일치 3곳은 제작자가 설명한 기존 P01 표시 hook 부재에 대응한다. `diff_evidence_PRIVATE.json`은 이 **정적 대조만** 기록한 먼저 작성된 근거이며, 아래 새 VM 검사는 별도 결과다.

원본 AUDIT motion payload는 **23 WebP + 10 WAV = 33개**다. 제작자 보고의 39개와 집계 기준이 조정되지 않았다. 기존 파일을 포함했을 수도 있으므로 손상·6개 누락으로 단정하지 않는다. 최종 복제본의 기존 manifest를 받아 상대 경로·바이트·해시로 닫으면 된다. 9개 스크린샷과 4파일 diff만으로 전체 자산 폐쇄성을 판정하지 않는다.

## 2. 새로 재현한 P0와 좁은 수정 후보

새 표시 hook 일부는 배치, 발사, 피해/기절보다 먼저 실행된다. 특히 tentacle의 due callback은 `logicStep`이 먼저 예약 목록에서 제거한 뒤 호출한다. 그 안에서 표시 메서드가 예외를 내면 바깥 catch는 오류만 기록하고 피해까지 도달하지 않는다. 정상 화면의 오류 0건은 이 실패 경계를 보장하지 않는다.

독립 후보는 **개별 동기 표시 호출 15곳만** 예외 경계로 감싼다. 피해·대상 선택·GR/VR·타이머 본문·저장 블록을 감싸지 않고 기존 호출 순서를 유지한다. 호출 반환값은 원문에서도 판정에 쓰지 않는 곳만 선정했다. 원본 c14와 upstream 재구성본, P01 사망 패치는 수정하지 않았다.

마지막 관찰성 보완으로 `auditDisplayOnly.failures`를 0부터 시작해 잡힌 표시 예외마다 증가시키고 9,999에서 포화시킨다. 함수 자체의 메모리 숫자만 바꾸며 G·저장·RNG·오류 내용은 기록하지 않는다. **정상 검수는 이 카운터도 0이어야 하며, page/console 오류 0건만으로 표시 통과를 판정하면 안 된다.**

| 원래 호출 위치 | 보호한 표시 메서드 | 실제로 보호되는 다음 진행 |
|---|---|---|
| prefetchUnit / putUnit | BattleArt.touch (2곳) | 자료 요청 / 배치·초기 CD 난수·발견 기록 |
| unitTick | P01.launch | 실제 shot push |
| hitShot burnAoe | FoodFX.burst | 범위 피해 호출·화상·후처리 |
| castSkill 공통 | Ocean18.cast / P01.cast | 시전 상태 및 해당 스킬 분기 |
| tentacle | Ocean18.prepare / Ocean18.hit / HomeFX.hit | 예약 생성 및 각 callback의 피해·기절 |
| charge | HomeFX.hit / FoodFX.burst | 기존 피해·밀기·기절·VR 장식 callback |
| soda | Ocean18.wave | 즉시 피해·밀기 및 기존 VR bolt callback |
| castGen meteor | FoodFX.burst / P01.meteor | 20회 선택·피해 호출 |
| castGen glacier | Stage16.storm | 빙결·피해 호출 |

정적 부작용 점검에서 위 메서드는 로컬 pose WeakMap, 표시 사건/카운터, 이미지/음원 자원을 기록한다. Ocean18은 G/대상 참조를 보관하지만 해당 메서드가 전투 개체 필드를 쓰지는 않는다. Stage16은 대상 좌표를 복사한다. **예외 전 임의의 상태 변경을 되돌리는 격리 장치는 아니다.** 표시 전용 조건이 바뀌면 재검토해야 한다. 동기 예외만 다루며 비동기 오류와 부팅 실패를 해결한다고 주장하지 않는다.

후보: `private_guard_candidate/game.js`, 246,872B, SHA-256 `1b85502a0675de8b4b0602a87698c3485bbf0514b7c7cf1b8be1d6d761c0fc33`.
생성기 `build_display_guard.cjs`, 패치 `private_guard_candidate/display_guard.diff`는 고정 upstream `b1dad8…`만 받는다. **guard → Azure** 순서로 다른 agent의 표시 전용 후속 후보를 쌓는다. 이 검사의 합격을 그 후속 합성본의 실행 합격으로 옮겨 쓰지 않는다.

## 3. 새 오류 주입 검사에서 확인한 것

`check_display_guard.cjs`는 실제 선택 함수와 실제 AUDIT 표시 메서드를 Node VM에 넣는다. DOM·이미지·오디오·시계와 피해/통계 경계만 합성했다. 실제 hurt/kill 공식과 저장·보상은 실행하지 않았다. 원래 함수의 대상 선택, 피해 호출 인자, 상태, GR/VR 소비, 예약 callback 흐름을 정상 표시 기준과 비교한다. 구현과 같은 식을 따로 계산하는 테스트가 아니다.

- **9개 시나리오 / 29개 표시 오류 조건 통과.** 자료 prefetch 시나리오 1개가 포함된다.
- 정상 실행은 기존 후보와 guard의 전투 결과·표시 호출 순서가 일치한다.
- 메서드 throw / 호출 시 모듈 없음에서 guard의 전투 결과가 정상 기준과 일치한다.
- 기존 후보는 28조건에서 중단 또는 결과 손실. P01.cast의 모듈 없음 1조건은 원래 optional chaining으로 이미 안전했다.
- tentacle 합성 3적 조건에서 정상 **피해 호출 6회**가 표시 예외로 **0회**가 되는 것을 관찰했다. 바깥 logicStep catch는 4회 오류를 기록한다. guard는 동일한 6회를 유지한다. 이것은 게임에서 4회 callback마다 한 적만 맞는다는 뜻이 아니다.
- 실제 피해 경계 자체에 던진 예외는 guard가 삼키지 않고 전파된다. 표시 오류 카운터에도 들어가지 않는다.
- 동일 29조건에 카운터 검증을 보강했다. 정상 경로는 0, 메서드 throw는 실제 주입 횟수와 일치, 선택적 P01 부재는 0, 나머지 호출 시 모듈 부재는 양수다. 별도의 짧은 helper 대조로 9,999 포화와 정상 호출의 무증가를 확인했다. 기존 전투 시나리오 수는 늘리지 않았다.
- later/logicStep/targetable/findTarget/inArea/applyProcs/monWeight/hurt/kill/saveRun/loadRun 텍스트는 guard 전후 동일하다.

결과 `display_guard_results_PRIVATE.json`에 함수별 핀과 각 조건을 기록했다. 원본 회귀 suite, 앱, 브라우저, GPU, 기기, 4K를 실행하지 않았다. 이미지 로드 실패의 실제 브라우저 fallback, draw/body/tick 전체 실패, 캔버스 스택 회복도 이 검사 밖이다.

## 4. 아직 닫히지 않은 경계

1. **청룡 A의 t0 계약:** upstream soda 피해/밀기는 즉시인데 Ocean18 wave는 255ms 뒤부터 1170ms 구간을 이동한다. performance.now와 auditFit 좌표 보정이 실제 접촉·정지·배속과 일치하는 계약도 아니다. guard가 이 차이를 고치지는 않는다. Azure 후속 표시 후보의 별도 검토 항목이다.
2. **36/38의 출처:** 제작자 결과이며 raw 최신 실행 로그는 미수신이다. 읽은 kraken_test.py의 G.uhq 4·12 기대값은 제거된 u45 표시 큐와 맞물린다. 보고된 실패 2건의 실제 로그를 확인한 것으로 쓰지 않는다. 검사 기대값 변경 시 피해/기절 검사를 같이 제거하면 안 된다. 코드상 네 later callback과 네 유효 피해·서로 다른 네 대상은 다른 개념이다.
3. **기존 전투·저장 경계:** pending callback의 runId/epoch, Q04 완전 capture, P01 사망, 원자적 보상, HERO 결과불명 저장은 그대로 미완이다. 현재 G/state만 확인하는 기존 callback을 이 표시 수정의 새 회귀로 돌리지 않는다. 동시에 해결된 것으로도 보지 않는다.
4. **아트와 4K:** c14/R4 기본 청룡 자체가 짧은 탄산 사족형 계열이므로 AUDIT만 몸 정체성을 바꿨다고 쓰지 않는다. 긴 몸 콘셉트와 실제 자산 계보는 별도 아트 결정이다. 작은 sprite frame·텍스처 예산은 native 세로 2160×3840 / 가로 3840×2160의 선명도·메모리·GPU 통과 근거가 아니다. 4K 기기 검증은 미수행이다.

## 5. 담당자에게 전달할 최소 조치

기존 단일 game 작성자가 고정 upstream → 이 guard → Azure 후속을 **한 통합 후보**로 검토한다. 원래 36/38 로그와 최종 파일 manifest를 붙여 집계·회귀 의미를 닫는다. 동일 표시 예외 문제에 대한 검사는 이번 결과를 재사용하고, 새로운 통합 변경이 만드는 실제 잔여 위험만 추가 검증한다. 본편 적용·P01 중첩·승인 변경·새 큐 발급은 이 산출물에 포함되지 않는다.
