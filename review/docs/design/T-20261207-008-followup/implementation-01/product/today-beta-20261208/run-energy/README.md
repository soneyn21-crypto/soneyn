# R1+ 재개 시 기력 초기화 — 최소 저장·복원 후보

**로컬 코드 후보·국소 회귀 완료. 정본·원격·게시 미적용.** codex-home의 단일 game 작성 영역에 인계하는 두 지점 패치다. 기존 Q04 저장 체계, 준비판 R0 정책, 정산·보상·과일·경제·모션은 바꾸지 않는다.

## 원인: 실제 관찰과 소스 재현 구분

총괄이 `1796709209-7a55 #first-run`에서 정상 UI로 관찰했다. R3에서 기력49를 보고 영웅 기술을 직접 누르지 않았으며, R4 일시정지(처치64/코인204)→홈의 라운드4 이어하기→재개 직후 R5에서 기력5를 확인했다. 유닛2·전투력42 및 통의 과일은 복원됐다. **R4 저장 순간의 실제 G.en 또는 snapshot을 읽은 관찰은 아니다.** 표시49와 표시5 사이의 모든 변화량을 이 자료만으로 확정하지 않는다.

회수된 실제 `game.js`의 SHA256은 `b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2`로 이전 감사 원본과 같다. 아래 소스 경로를 별도로 재현했다.

1. `saveRun()` 1480–1486행은 R1+ 저장 성공 시에도 payload에 **en을 쓰지 않는다**.
2. `loadRun()` 1488–1502행은 `newRun(1)`로 G를 새로 만들고 저장 필드를 복원하지만 **en은 복원하지 않는다**. `newRun()` 308–313행에도 en 초기 필드가 없다.
3. HUD 1396·1399행은 `Math.floor(G.en||0)`으로 기력을 표시한다. `update()` 1122행은 `(G.en||0)`부터 충전을 다시 누적한다. 처치·간식 등도 기력을 보충한다.
4. 따라서 원본의 실제 saveRun/loadRun 함수에 기력49.25 fixture를 넣으면 저장은 성공하지만 en은 없고, 재개 직후 유효 기력은 0이다. 이는 관찰한 감소와 정합적인 독립 소스 원인이다. 관찰 화면의 5를 정확한 경과시간 계산으로 재구성한 것은 아니다.

## 두 지점만 변경

```js
// saveRun의 기존 v2 payload
en: Number.isFinite(G.en) && G.en >= 0 && G.en <= 100 ? G.en : 0

// loadRun의 기존 Object.assign(G, ...)
en: Number.isFinite(r.en) && r.en >= 0 && r.en <= 100 ? r.en : 0
```

현행 기력 상한은 100이고 충전은 소수값을 사용하므로 정상적인 소수도 그대로 보존한다. 누락·문자열·null·배열·객체·음수·100 초과·비유한값은 안전한 기본값 0으로 취급한다. 다른 정상 판 기록까지 버리지 않고 숫자 문자열을 임의 변환하거나 손상값을 100으로 올려 주지 않는다. writer의 정규화는 payload에만 적용하며 현재 메모리 G.en을 수정하지 않는다.

버전은 **v2 그대로**, 기존 KR 저장 키 그대로다. 새 writer·migration·별도 백업·보상 지급은 만들지 않는다. R0/tower/daily/state/locked/ro/suspend/metaFail의 기존 저장 제한과 false 반환은 모두 유지한다. 기력 필드가 없는 옛 저장에는 복원할 근거가 없으므로 0으로 읽는다. 이미 잃어버린 기력을 추정해 복구하거나 보상하는 변경은 아니다.

## validator / assessor 호환성

다음 **회수된 실제 소스**를 검사와 VM 실행에 사용했다. `exactsource/`에 원문을 보존했다.

| 파일 | 실제 판정 | 후보 영향 |
|---|---|---|
| `save.js` validRun 26행 | 라운드·칸 배열·과일 구조를 확인. 모든 키의 whitelist 없음 | optional en이 있어도 통과 |
| `sec_save.js` assessLocalSave 10–35행 | run의 r/startR/coins/kills/nsum 및 cells 일부 확인. 알 수 없는 키를 일괄 거부하지 않음 | 정상 소수 en을 포함한 실제 JSON 통과 |
| `ftue.js` goalRunView 60–90행 | 기존 버전·프로필·저장 제한·validRun·assessor 및 구조 확인 | 기존 v2+en 기록으로 resume 판정 |

en 자체의 값 제한은 이번 loadRun 경계에서 처리한다. 기존 assessor를 새로 쓰거나 완화하지 않았다. 이것은 현재 회수본에 대한 결과이며 codex-home의 다른 미인수 Q04 후보까지 검증한 결과는 아니다.

## 기준과 결과 파일

- 확인한 private HEAD: `7afe835648608d2475709f3305f06034dd38b21c`
- web-claude 최신 v6 보고: `1796712778-cf1e`. `handoff/web-claude/T-20261207-008-beta-v6/HASHES.txt`도 game b1dad8c0를 명시하므로 이번 패치 입력은 회수본·담당 보고와 일치한다.
- 원본 game SHA256: `b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2`
- 후보 game SHA256: `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235`
- sec_save SHA256: `af1d7c0d21054f299b82c202e6fc7d5a464b176b5dc58c48c7b8262d005d8989`

`candidate/game.js`, `patch/game-run-energy.patch`, `candidate-manifest.json`, `source-manifest.json`를 제공한다. 후보에서 두 en 표현식을 제거하면 원본 game과 바이트 단위로 일치한다. 다른 함수·에셋·동작 수정은 없다.

## 검증

`verification/verify-run-energy.cjs` **52/52 통과**, 후보 game 문법 검사 통과. 실제 writer/loader/store와 현재 validRun/assessor/goalRunView를 실행했다. 저장 실패와 기력에 무관한 전투/배치 서비스 및 메타 지속 저장 경계만 대역이다.

정상 기력 0/.25/49/49.25/99.999/100의 왕복, v 없음/v1/v2 옛 저장, 손상값10종, writer의 잘못된 입력11종, 기존 잠금3종·쓰기 실패·메타 실패, R0/tower/daily/home 저장 제외, 전체 JSON 손상 차단을 확인했다. 추가 필드 외 기존 payload가 같고, 재개 후 다른 복원 필드도 원본 loader와 같은 fixture 결과임을 비교했다. 원본의 기력 누락·0으로 복귀도 실제 함수로 먼저 재현했다.

```bash
python build-candidate.py
node --check candidate/game.js
node verification/verify-run-energy.cjs
```

실행 결과는 `verification/result.json`이다. 이 결과를 실기나 실제 게시본의 저장 왕복 통과로 표시하지 않는다.

## 기존 담당 인수 및 좁은 실기 기준

codex-home이 현재 단일 game의 원본 해시를 대조하고 두 지점만 인수한다. 입력이 바뀌었다면 전체 후보 파일을 덮어쓰지 않고 최신 saveRun/loadRun과 assessor 계약부터 재대조한다. builder는 다른 원본 해시에서 중단한다. web-claude가 합의된 하나의 game을 기존 게시 경로에 조립한다.

동일한 새 게시 버전의 일반전 R1+에서 기력이 쌓인 화면→일시정지→홈→이어하기, 그리고 재접속→이어하기를 확인한다. 영웅 기술 사용 등 정상 소모를 구분하고, 소수 충전/표시 버림으로 생기는 작은 표시 차이와 0부터 다시 충전하는 초기화를 혼동하지 않는다. 유닛·코인·과일·라운드와 기존 정산도 기존 QA 경로에서 함께 확인한다.

기력 외 기술 재사용 대기시간 등 모든 일시 상태의 복원 충실도까지 이번 두 지점 패치로 보장하지 않는다. R0 미저장 안내 후보와는 다른 결함이며 이 패치로 준비판 저장이 지원된다고 표시하지 않는다.
