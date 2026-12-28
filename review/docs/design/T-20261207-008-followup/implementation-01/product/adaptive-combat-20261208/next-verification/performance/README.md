# 적응형 전투 입력·성능 경계 검토

2026-12-08 · 코드 정본 편집 없음. 브라우저·폰·FPS 검수가 아니다.

## 먼저 고칠 구체적 동작

일시정지 중에도 이미 날아가던 주인공 탄이 이동하고 충돌·난수 판정을 한다. `game.js`의 `loop`는 일시정지 때도 표시 시간 `T`를 늘리고, `drawFx0`가 그 시간차를 `heroShots`에 넘긴다. `heroShots`의 이동/충돌 loop에는 `paused`·`state` 조건이 없다.

`reproduce-paused-shot.cjs`는 기존 코어 검사 fixture에서 **실제 draw/drawFx/heroShots/ppos**를 사용한다. `hurt`는 피해 경계 대역이고 Canvas는 행렬 대역이다. paused=true인 채 100px 떨어진 주인공 탄1개를16프레임 그렸을 때, 이전 polish와 적응형 후보 양쪽 모두 HP100→80, 탄1→0, GR0→1이었다. 실제 폰에서 재현했다고 기록하지 않는다. 새 적응형만의 회귀가 아니라 이번 인수에서 드러난 기존 결함이다.

최소 수정 제안: `heroShots`의 이동/충돌/난수 loop를 `state==='play' && !paused`에서만 수행하고 탄의 그림은 계속 그린다. `dt=0`만 넣는 것은 거리8미만의 탄이 충돌하는 분기를 막지 못하므로 충분하지 않다. 시뮬레이션 tick으로 옮기는 전체 구조 변경은 이번 작은 수정과 분리한다. 정산 후 같은 그리기 경로도 전투 판정을 만들지 않도록 state 조건을 함께 확인한다.

## 화면 갱신의 불필요한 DOM 경계 호출

실제 `adaptive-combat`와 `adaptive-controls`를 기존 제한 DOM/게임 fixture에 함께 연결했다. 준비 프레임을 제외한60프레임에서:

| 조건 | getComputedStyle 호출 | padding 속성 읽기 | disabled 대입 | hidden 대입 |
|---|---:|---:|---:|---:|
| 유닛0/30/120개, 코인 비행 없음 |180|720|480|70|
| 유닛120개, 코인 비행 있음 |240|960|480|70|

유닛 수에 비례해 스타일을 읽는 문제는 아니다. render→refresh.active→actionable.active 경로의3회, 코인 비행 때 coinAnchor.active의1회가 중복된다. 같은 프레임은 화면 크기·safe-area를 한 번 읽은 레이아웃을 공유할 수 있다. 실제 이벤트 밖의 캐시를 오래 유지하지 말고 회전/노치 변경 다음 프레임에 다시 읽어야 한다. 버튼 disabled와 layer.hidden은 값이 바뀔 때만 대입하면 정상 대기 프레임의 중복 대입을 줄일 수 있다.

위 숫자는 API/대입 횟수이며 실제 스타일 재계산 횟수, 강제 reflow 시간 또는 FPS 저하를 증명하지 않는다. 먼저 일시정지 판정 결함을 해결하고, DOM 중복 제거는 작은 표현 최적화로 한정한다.

## DPR와 범위

새 adapter는 기존 `fit()`이 고른 DPR을 한 번 사용한다. 기존 QCAP hi3/mid2/lo1.4 및 DPRMAX 정책을 바꾸지 않는다. 이 검토로 native4K·폰성능 통과를 주장하지 않는다. 그 외 승인 모션·저장·경제·아트는 변경하지 않았고, 새 확정 결함이나 유닛 수 비례 DOM읽기는 발견하지 못했다.

## 재현

```bash
node next-verification/performance/reproduce-paused-shot.cjs
node next-verification/performance/measure-refresh.cjs
```

기준 소스:

| 파일 | SHA256 |
|---|---|
| candidate/www/game.js | `e5eecb845cc721134ed56986411c84b80f549802974bdca53a55f376d26a7a48` |
| runtime/adaptive-combat.js | `cdf18882a17b036c2e2e82758073f7420bf8a3c768d961f78a5af13628b96b0e` |
| ui/adaptive-controls.js | `21cc86fb1b31c34cab88441598b20c1c1adad65c8ec19a691391e1ce8685008e` |


## 후속: 최소 수정 overlay 완료

총괄 요청에 따라 `overlay/game.js`를 만들었다. `candidate/www`와 정본은 수정하지 않았다. 변경은 `heroShots` 함수 안뿐이다.

- 이동·충돌·경제 난수·done 제거는 `state==='play' && !paused && !(G.cnt>0)`일 때만 진행한다.
- 탄 그림은 계속 그린다. 첫 tick 전 `b.ang`가 없으면 렌더 지역변수만0으로 두고 탄 객체에는 쓰지 않는다.
- 입력 game SHA256: `e5eecb845cc721134ed56986411c84b80f549802974bdca53a55f376d26a7a48`.
- overlay SHA256: `d5f9b63150b3afa148515773dbfb58a4a2c2a090c54151aab3125a2919d732e3`.
- `heroShots-only.patch`, `heroShots.before.js`, `heroShots.after.js`는 다른 담당자의 별도 접점 수정과 함수 단위로 합칠 수 있는 자료다. 전체 파일 덮어쓰기를 요구하지 않는다.

`test-paused-shot-overlay.cjs`: **22/22 통과**. paused/over/home/countdown × 장거리/2px 접촉/죽은 대상/범위 피해 × fallback/sprite/sheet의48조합에서 탄/HP/GR/객체 정체성 보존과 렌더 지속·유한 각도를 확인했다. 다시 정상 플레이로 바꾼 뒤24프레임은 이전 활성 로직과 매번 같고, 단일 충돌 GR1회/범위 피해1회다. 실제 draw→drawFx 경로의 paused/over/countdown3조건도 확인했다. home은 실제 draw가 idle로 넘어가므로 함수 방어 조건을 직접 검사했다.

기존 코어31검사를 `run-core-with-pause-overlay.cjs`로 재사용한 결과 **31/31 통과**. 원래 검증 기록을 덮어쓰지 않고 `core-semantics-pause-result.json`에 저장했다. `pause-overlay-result.json`은 새 반례 검사다. 전체 효과 타이머/모든 전투 시스템의 일시정지·실저장 내구성·브라우저/폰 통과로 확대하지 않는다. 구문 검사도 통과했으며 요청한 주요 범위 확인 후 추가 검사는 중지했다.
