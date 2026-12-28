# 진행 중인 판의 히든 미션 지급 상태 보존 후보

## 인수 범위

이 후보는 **새 저장이 성공한 같은 판을 이어 할 때 히든 미션을 다시 지급하는 결함**과 **그 판의 미션 공속 보너스가 사라지는 결함**을 고친다. 기존 기력 후보 위에 `ms`, `msSpd` 선택 필드와 작은 검증 함수만 추가했다. 스키마 `v:2`, 저장 키, 프로필/namespace, 미션 조건·보상, 정상 새 판의 지급, R0·특수모드 저장 정책은 그대로다.

**실제 v6 계정의 중복 지급이 확정됐다는 보고는 아니다.** 라이브에서는 R26 재접속 뒤 미션 문구와 유닛 증가 정황이 관찰됐다. 여기서는 회수한 실제 원본 함수·데이터로 같은 결함을 독립 재현했다.

정본·원격·게시본·플레이어 저장·기존 energy 후보는 수정하지 않았다. `candidate/game.js`는 정본 작성자가 인수할 국소 후보다.

## 기준과 인수 파일

| 구분 | SHA-256 |
| --- | --- |
| 회수 원본 game | `b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2` |
| 적용 기준: 기존 energy game | `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235` |
| **미션 추가 game 후보** | **`de685eaa2b09771b0b662612d8de734c8327d96fbe035ed8305ce4b0cfdee6ba`** |
| 실제 data | `329cebaab70524b5f731f125b714930211eb1a7295ec0a947a116917f9d646f9` |
| 함께 확인한 정확한 fruitless 모듈 (10,631 bytes) | `e92fca6cd4f7b5df08065bccc471c765a90bc5465a2d626f40a2ab90bff066bd` |

- `candidate/game.js`: energy 수정이 포함된 미션 후보.
- `patch/game-run-missions-on-energy.patch`: **energy 기준에만** 적용하는 diff.
- `build-candidate.py`: 기준 해시를 검사하고 이 후보/diff를 재생성한다.
- `exactsource/`: 원본·energy 기준·현재 data/save/sec_save와 확인한 fruitless 모듈의 복사본.
- `source-manifest.json`: 기본 입력 경로·해시와 별도 통합 입력 기록. fruitless 모듈은 `../combination-input/modules/fruitless-beta.js`의 최초 복사본에 붙은 마지막 LF 한 바이트만 제거하여, 총괄이 확인한 원격/ZIP `12913ee3` 모듈의 정확한 10,631 bytes와 위 해시에 맞췄다. 코드 등 다른 바이트는 변경하지 않았다.
- `verification/original-repro.json`, `verification/result.json`, `verification/fruitless-integration-result.json`: 실행 결과.

현재 통합 빌더가 energy 해시를 요구하므로 **빌더 입력을 이 후보로 무조건 바꾸거나 해시 검사를 해제하면 안 된다.** 기존 입력을 유지하고, 총괄/정본 작성자가 조립 후 올바른 game 소스 지점에 이 국소 diff를 반영해 다시 패키징·해시 기록한다. 이 문서는 최종 조립·게시가 완료됐다고 주장하지 않는다.

## 원인과 최소 수정

실제 `checkMissions`는 `G.ms[m.id]`가 없고 조건을 만족하면 그 값을 `1`로 만들고 `giveMission`을 호출한다. `M.msFound`는 계정에서 발견한 미션을 기록하지만 같은 판의 지급 여부 판단에는 쓰이지 않는다. 원본 `saveRun`과 `loadRun`은 `G.ms`와 `G.msSpd`를 모두 누락했다.

근거 위치는 `exactsource/original-game.js`의 `checkMissions`/`giveMission`(950~960 부근), `saveRun`/`loadRun`(1480 부근)과 `exactsource/data.js`의 `MISSIONS`다. 후보에서는 새 `runMissionState`가 1480 부근에 있으며 바로 아래 writer/reader에만 연결한다.

실제 역할 네 가지를 충족하는 `u01,u11,u06,u10`으로 원본 함수를 실행했다. 처음 `완벽한 파티` 보상으로 유닛이 4→5명, 미션 지급 횟수가 1이 됐다. 저장→복원 뒤 실제 `checkMissions`를 다시 실행하자 지급 횟수가 2, 유닛이 6명이 됐다. 저장 객체에는 `ms`와 `msSpd`가 없었다. 별도 실제 `메카 공장` 조건에서는 공속 보너스 `0.05`가 저장 전 존재했으나 복원 직후 0이 됐다.

새 검증 함수는 현재 `MISSIONS` 목록에 있는 **자체 속성의 숫자 `1`만** 지급 플래그로 복사한다. 임의 ID, 상속 속성, 문자열 `"1"`, `true`, 배열은 허용하지 않는다. 공속은 유한한 숫자이고 0 이상이며 **유효하게 지급된 미션들의 현재 공속 보상 합계 이하**일 때만 보존한다. 현재 데이터에서 공속 보상은 `m_mecha`의 `0.05` 하나이므로 전역 최대도 `0.05`다. 공속만 있고 해당 지급 플래그가 없으면 0으로 읽는다. 누락 값을 추정해 지급하지 않는다.

`exactsource/save.js`의 실제 `validRun`과 `exactsource/sec_save.js`의 실제 검토기는 이 선택 필드를 포함한 v2 저장을 수용했다. 검토기를 바꿀 필요는 없었다.

## 실행 결과

### 원본 재현과 후보: 21/21

실제 `MISSIONS`, `UD`, `checkMissions`, `giveMission`, `saveRun`, `loadRun`, 저장 검토 함수를 Node VM에서 실행했다. 유닛 배치·일부 보드/엔진 의존성, UI·소리, 메모리 기반 localStorage는 fixture 대역이다. 브라우저·휴대폰 실플레이 검수는 아니다.

검증은 성공 저장 후 같은 판 두 차례 재개에서 추가 지급 없음, 새 판 정상 지급, 조건을 더 이상 충족하지 않는 보드에서도 이미 받은 공속 유지, 실제 티켓 지급 분기, 기존 기력 49.25 유지, 실제 저장 검토기 수용, 손상/상속/누락 필드, 잠금/읽기 전용/중지 guard를 포함한다. 아래의 남은 한계도 숨기지 않고 재현하는 검사다. 21/21은 모든 저장 문제가 해결됐다는 뜻이 아니다.

### fruitless 모듈 통합 한 건: 1/1 — 정확 바이트 재실행

최초 로컬 모듈은 마지막 LF가 한 바이트 더 붙어 10,632 bytes·`4f47cef2…`였다. 이를 원격/ZIP의 정확한 10,631 bytes·`e92fca6c…`로 바로잡은 뒤 **동일한 기존 통합 검사 한 건만 재실행**했다. 통합 검사는 여전히 1/1이며 추가 건으로 중복 집계하지 않는다. game 후보와 21개 핵심 검증 결과는 변경하거나 다시 실행하지 않았다.

확정된 모듈을 그대로 실행하고, 무관한 엔진·그리기 훅만 대역으로 제공했다. 실제 모듈의 합법적인 1초 tick 5회로 보급 1회를 발생시켰다. 이 fixture에서 R26의 지원 코인 합계 57, `elapsed:5`, `pulses:1`, 기력 51.25가 만들어졌다. 실제 미션 지급→저장→모듈이 감싼 `loadRun`→미션 확인 뒤 지원 상태, 기력 51.25, 유닛 5명, 지급 횟수 1이 전부 그대로였다. 모듈 자체나 그 경제 수치는 변경하지 않았다.

## 남은 경계 — 반드시 함께 인계

1. **기존 저장의 과거 지급은 알 수 없다.** `ms`가 없는 과거 저장은 빈 지급 플래그와 공속 0으로 읽는다. 로드 시 보상 지급·회수·추정 복구는 하지 않는다. 이후 기존 조건이 맞으면 기존 `checkMissions`가 지급할 수 있다. `M.msFound`를 판 지급 영수증으로 쓰면 서로 다른 새 판의 정상 지급까지 막으므로 그렇게 하지 않았다.
2. **지급 후 최신 run 저장 실패는 별개다.** 기존 `giveMission`이 계정 메타에 티켓을 지급한 다음 최신 판 저장이 실패하면, 이전 체크포인트에는 그 지급 플래그가 없다. 이전 저장을 재개하면 지급이 반복될 수 있다. 실제 `m_leg3` 분기로 5장 지급→새 저장 실패→오래된 저장 재개→10장이 되는 경계도 재현했다. 이 후보는 성공한 새 snapshot의 누락을 고치며, 메타/판 원자적 영수증은 기존 Q04 범위다. **실패 상황까지 중복 지급이 방지됐다고 표시하면 안 된다.**
3. 사용자 화면에서 본 R26 정황만으로 라이브의 과거 지급 원장을 확정하지 않았다. 최종 게시본은 별도 UI 확인과 최종 해시 기록이 필요하다.

## 재실행

이 디렉터리의 파일 구성 그대로, 저장 위치에 독립적으로 실행할 수 있다.

```sh
python3 beta_dev/today_beta_20261208/run-missions/build-candidate.py
node --check beta_dev/today_beta_20261208/run-missions/candidate/game.js
node beta_dev/today_beta_20261208/run-missions/verification/reproduce-original.cjs
node beta_dev/today_beta_20261208/run-missions/verification/verify-run-missions.cjs
node beta_dev/today_beta_20261208/run-missions/verification/verify-fruitless-integration.cjs
```

검증 스크립트는 자신이 있는 디렉터리를 기준으로 exactsource와 후보를 읽고 각 결과 JSON에 실제 stdout과 같은 내용을 저장한다. 이 실행은 원격·게시본·계정 데이터에 접근하지 않는다.
