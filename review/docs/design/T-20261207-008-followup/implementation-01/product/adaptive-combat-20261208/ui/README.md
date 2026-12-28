# 실제 전투에 연결하는 적응형 조작부

2026-12-08 · `adaptive-controls-r1`

## 연결 계약

`adaptive-controls.css`를 기존 CSS 뒤에 포함하고, `adaptive-controls.js`를 game/home/fruitless/first-journey 뒤에 로드한다. 엔진의 적응형 그리기 경로에서 `NyamAdaptiveControls.refresh(layout)`를 한 번 호출한다. 이 모듈은 별도의 타이머·애니메이션 루프·게임 업데이트를 만들지 않는다.

- 엔진 API: `NyamAdaptiveCombat.active()`, `getLayout()`.
- 레이아웃: 이전 `NyamDefenseLayout.compute()`의 `regions`와 `controls` 구조, 모두 CSS px.
- UI 갱신: `NyamAdaptiveControls.refresh(layout)`.
- 코인 효과 목적지: `NyamAdaptiveControls.coinAnchor()` → `{x,y}` 또는 `null`. DOM 표시 중심을 CSS 좌표로 반환하며, 레이아웃·코인 문구·글꼴 로딩 변경 때만 다시 측정한다. 해당 프레임에서 UI 갱신 뒤 호출하면 회전 직후 위치가 맞는다.
- UI 상태 확인: `NyamAdaptiveControls.inspect()`. 테스트/진단용이며 게임 상태를 바꾸지 않는다.

어댑터가 비활성, 레이아웃이 지원 불가, 전투가 종료된 경우 전체 UI가 숨겨진다. UI 자체도 과거 과일판·보스 탑·일일전·벤치마크를 제외한다. 기존 모달은 `z-index:6`, 새 UI는 `5`여서 모달 아래에 놓인다. 모달 또는 일시정지·다른 포인터의 드래그 중에는 행동을 차단한다.

## 기존 동작을 호출하는 버튼

| DOM ID | 기존 호출 | 보존하는 동작 |
|---|---|---|
| `nyac_summon` | `barTap('sum')` → 현재 `smartSum()` | 합성 뒤 소환, 재화 부족 시 보급 안내 |
| `nyac_recipe` | `barTap('myth')` → 현재 `recipePanel()` | 조합·목표·확인 모달과 실제 첫 안내 사건 |
| `nyac_skill` | 현재 `castPS(myPS())` | 선택 기술의 비용·쿨다운·실제 발동과 실패 안내 |
| `nyac_speed` | `barTap('spd')` → `cycleSpeed()` | 기존 배속 권한 확인 |
| `nyac_pause` | `barTap('pau')` → `pausePanel()` | 저장 결과와 이어하기 확인, 홈 이탈 경고 |
| `nyac_history` | `barTap('syn')` | 전투력·시너지. 배치 키만 history이며 표시는 전투력 |
| `nyac_help` | 현재 `howPanel()` | 기존 방법과 첫 안내 다시보기 |
| `nyac_more` | `pausePanel()`에 추가 조작 부착 | 자동 뽑기·모두 합성·전투력·판 강화·첫 안내·자동 직업 기술 3개 설명 |

더 보기의 후속 버튼은 같은 판·계정·프로필·모달인지 확인한 다음 기존 `resume()`과 원래 행동 함수를 호출한다. 오래된 버튼으로 다른 진행판을 건드릴 수 없다. `pausePanel()`이 원래 하던 저장 확인은 수행하지만 UI가 별도 저장키·경제·유닛 값을 쓰지는 않는다. 자동 기력 기술·자동 조합 설정은 기존 소리·화면 메뉴에 남겨 원래 저장 경계를 보존한다.

자동 직업 기술 3개는 일시정지를 유지한 채 모달 안의 `role="status"` 문단에 이름·설명·남은 시간을 표시한다. 모달 뒤 캔버스의 토스트로 안내하지 않으며, 다른 판이나 모달의 오래된 버튼은 설명도 갱신하지 않는다.

프로필 `statsPanel()`은 UID 생성/저장과 닫기 후 홈 이동을 포함하므로 전투용 현황으로 재사용하지 않는다. 전투 중 처치·소환·합성 수는 더 보기에 읽기 전용으로 표시한다.

첫 안내는 `NyamFirstJourney.inspect()`의 현재 단계로 실제 DOM 버튼을 강조한다. 예전 캔버스의 ‘왼쪽 캐릭터’ 좌표를 사용하지 않는다. 자동 기력 기술을 켰다면 자동 사용 문구를 보여 주며 수동 터치를 요구하지 않는다. 초반 안내는 더 보기에서 건너뛰거나 다시 볼 수 있다.

## 입력·표시 경계

- 행동은 네이티브 `click` 한 경로만 사용한다. `pointerdown`에 같은 행동을 중복 등록하지 않는다.
- 포커스가 UI 버튼에 있을 때는 기존 전역 게임 단축키로 전파되지 않게 한다. Space/Enter의 기본 동작은 막지 않아 네이티브 버튼 활성화를 유지한다. Escape는 기존 닫기/일시정지 처리에 전달한다.
- HUD는 실제 `monWeight()`를 사용하므로 보스 20마리 몫과 위험 80 경계가 유지된다. 보스 이름·HP 비율과 라운드 시간도 유지한다.
- 주 조작 대상은 최소 44 CSS px이고, 좁은 가로 568×320과 세로 375×812에서 같은 레이아웃 계약을 사용한다.
- 상태 문구는 최대 초당 10회 갱신하며 입력 차단과 레이아웃 변경은 매 호출 즉시 처리한다.
- 기존 큰 글씨 설정은 HUD와 주요 버튼에서 1.1배 크기로 반영한다. 작은 폰의 실제 글자 잘림은 브라우저/폰 검수 범위다.

## 검증

```bash
node ui/test-controls.cjs /path/to/candidate/www /path/to/adaptive-ui/layout.js
```

**25개 검사 통과.** 실제 `barTap`, `smartSum`, `myPS`, `psReady`, `monWeight`, `castPS`, `cycleSpeed`, `pausePanel`, `resume`과 실제 fruitless `smartSum` 래퍼를 읽어 실행한다. 단일 클릭, 재화 부족, 기력 부족·쿨다운, 배속 권한, 기존 저장 확인, 중복 설치, 모달·드래그 차단, 오래된 모달 소유권, 안내 문구와 CSS 좌표를 확인한다.

DOM은 제한된 대역이다. 실제 브라우저 레이아웃·폰 가독성·네이티브 키보드 기본 동작·자동 기술 스케줄러·전장 투영 검수로 확대해서 해석하지 않는다. 소환/합성 자체의 내부 구현과 조합 패널 내부는 이 UI 검사에서 경계 대역이며, 기존 검사 및 통합 실행에서 별도로 확인한다. `result.json`에 검사별 결과와 범위를 남긴다.

### 실제 첫 안내 모듈과의 연결 검증

`integration-test.cjs`는 통합 후보의 **실제 `fruitless-beta.js`, `first-journey-beta.js`, `adaptive-controls.js` 전체**를 함께 로드한다. `NyamFirstJourney`를 가짜 객체로 대체하지 않는다. 실제 `newRun/play`, `barTap/smartSum/summon`, `recipePanel`, `castPS`를 연결한 **7개 검사**에서 DOM 클릭이 실제 안내 사건으로 이어짐을 확인했다. 코인·기력 부족 및 쿨다운 중에는 진행하지 않고, 성공 사건은 한 번만 기록된다. 더 보기의 건너뛰기·다시보기와 자동 사용 설정의 안내 문구도 확인했다.

```bash
node ui/integration-test.cjs /path/to/candidate/www
```

`integration-result.json`에는 사용한 전체 파일과 실제 함수 부분의 SHA-256, 7개 결과, 경계 대역을 기록했다. 기존 25개 UI 검사도 같은 통합 후보를 대상으로 다시 실행했고 `integrated-controls-result.json`에 저장했다. 이 추가 검사는 전장 투영·자동 기술 스케줄러를 실행하지 않으며, 실제 보급 시간·적중·내구 저장·브라우저/폰 검수의 통과를 뜻하지 않는다.
