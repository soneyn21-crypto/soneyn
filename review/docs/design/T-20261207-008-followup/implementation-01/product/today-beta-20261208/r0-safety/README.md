# 오늘 베타 — R0 미저장 안내 및 홈 이동 확인 후보

**상태: 코드 후보와 국소 회귀 검증 완료. 정본·원격·라이브 게시 미적용.** 기존 T008/W-06/Q04의 UI 완화안이며, 준비판 저장 구현은 아니다. web-claude가 기존 단일 조립·게시 경로에서 인수하고 claude-code가 같은 게시본을 검수한다. codex-home의 game 단일 작성과 Q04 writer/reader 작업을 대체하지 않는다.

## 반영할 파일

`candidate/home.js`에서 **`pausePanel()` 한 함수만 변경**했다. `patch/home-r0-safety.patch`와 교체 함수 `patch/pausePanel.js`를 함께 제공한다. ftue/game/save는 바꾸지 않는다.

- 입력 home SHA256: `7ba34c15f156bc3dbea4669ae86046b200129130edb241d9175d5e4e84fa9b46`
- 후보 home SHA256: `2e217ac9a4b35d1c3fc8d6defa31fe6e856d701b16728a9496ca11f988f868cb`
- 짝이 되는 기존 ftue: `ccacd37f443b301920b1f883ffe5c555228c77372993db2a20c2982d013f1e38`
- 짝이 되는 기존 game: `b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2`

checked HEAD: `e0fba911fdfb6fa2b5e507a0bf61764aa4bed6a3`. 최신 PROTOCOL·DECISIONS·TASKS·실제 경로 장부를 읽었다. 앞선 감사 기준 d8234ff 이후 이 HEAD까지 home/ftue/game 수정은 없다. `RESULT-web-claude-beta-v3.md`는 v4 home 7ba34c15 및 v5의 동일 home/game 유지를 보고하고, 최신 경로 장부는 ftue ccacd37을 조립 입력으로 명시한다. 이번 작업은 해당 정확한 조립 파일을 사용했으며 라이브 파일을 새로 다운로드하여 바이트 대조한 것으로 주장하지 않는다. 입력 원문은 `exactsource/`, 해시는 `source-manifest.json`에 보존했다.

## 사용자가 보게 되는 차이

| 현재 판 | 일시정지 안내 | ‘홈으로’ 동작 |
|---|---|---|
| 일반전 첫 준비판 R0/startR1/pre | 준비 상태가 아직 저장되지 않으며 소환·코인 상태를 이어갈 수 없다고 표시 | 확인창: **취소 · 계속하기** / **준비 상태 버리고 홈으로** |
| 일반전 R1+, 판·메타 writer가 둘 다 true이고 기존 제한 없음 | **현재 판을 저장했어요** 및 **홈으로 (저장됨)** 유지 | 홈 이동 직전 다시 저장 결과를 확인하고 성공이면 이동 |
| R1+ 저장 실패·불명 | 현재 저장을 확인하지 못했다고 표시. R0 정책 미지원과 구분 | 취소/명시적 이동/저장 다시 확인 중 선택 |
| 읽기 전용·잠김·저장 일시 중단 | 기존 저장 제한을 구체적으로 표시 | 확인 없이 홈으로 보내지 않음 |
| pkboot 메모리 대역 | 창을 닫거나 새로고침하면 사라질 수 있는 임시 보관이라고 표시 | 지속 저장 성공으로 부르지 않고 확인 제공 |
| tower/daily | 기존에 이어하기를 지원하지 않는 판이라고 표시 | R0로 오분류하거나 저장 성공이라고 하지 않음 |

취소·창 닫기·Escape의 CLOSE 경로·기존 ftue의 appBack은 모두 현재 판을 계속한다. 원래 G 객체를 바꾸지 않으므로 R0 코인43/유닛3/기력3도 취소 후 그대로 남는다. 새 판 생성, 저장 키 삭제, 강제 R1 전환은 하지 않는다. 사용자가 손실 안내를 본 뒤 명시적으로 ‘버리고 홈으로’를 눌러야 미저장 홈 이동이 일어난다.

중간 정산 결과 화면도 같은 pausePanel 안에 있는 별도 홈 이동 통로였으므로 같은 확인 함수를 사용하게 했다. 정산 함수·영수증·금액 계산은 그대로다. 결과 화면의 판 저장 문구는 실제 저장 반환값에 맞추고 닫기 기본 동작은 계속하기로 연결했다.

## 확인한 실제 계약과 구현 이유

- game `saveRun()` 1480행: R0와 tower/daily는 false. 일반 R1+는 기존 `store.set()`의 결과를 반환한다. `paused=true`는 이 writer의 차단 조건이 아니므로 확인창 중 저장 재확인이 가능하다.
- game `store.set()` 54–57행: locked/ro/suspend면 false. 저장 예외면 false. 메타는 기존 `writeMetaSafe()`로 보낸다. `saveMeta()` 82행은 그 결과를 그대로 반환한다.
- **판 쓰기 실패 뒤 메타 쓰기가 성공하면 SAVE.fails가 지워질 수 있다.** 따라서 최종 flag만 읽지 않고 `runOK`와 `metaOK`를 각각 보관한다. false/undefined/throw는 성공으로 표시하지 않는다. 메모리 대역·잠김 등도 추가로 제외한다.
- home `bind()` 26–28행은 `map.x`를 닫기 기본 동작으로 삼는다. 새 확인창은 `x:stay`를 제공해 기존 Escape/배경 닫기/X와 ftue `appBack()`을 그대로 사용할 수 있다. 공용 `ocConfirm()`은 취소·닫기 계약이 이 용도에 충분하지 않아 바꾸거나 재사용하지 않았다.
- 확인창을 만들 때의 run/meta/profile을 캡처한다. 그 사이 컨텍스트가 바뀐 오래된 확인 버튼은 다른 판이나 계정을 홈으로 보내지 않는다.

## 검증

`verification/verify-r0-safety.cjs` **35/35 통과**. `verification/result.json`에 원결과를 보존했다. 실제 소스의 newRun, store, saveRun, saveMeta, 정산 함수, bind, hide, resume, appBack을 Node VM에서 실행했다. DOM/show와 메타 지속 저장의 경계는 대역이다.

검증에는 원본의 거짓 성공 재현, R0 소환0/3회, 취소 시 전체 G 동일성, X/CLOSE/appBack, 명시적 버리기, R1 정상 저장, run 실패 뒤 meta 성공으로 실패 flag가 지워지는 경우, 홈 클릭 직전 새 실패, meta 실패, 기존 잠금3종, 메모리 대역, tower/daily, 오래된 run/meta/profile 콜백, 중간 정산→홈 우회가 포함된다. 후보 home 문법도 통과했다.

```bash
python build-candidate.py
node --check candidate/home.js
node verification/verify-r0-safety.cjs
```

`build-candidate.py`는 원본 home 해시가 다르면 중단한다. 게시 담당이 다른 home 변경을 이미 반영했다면 전체 파일을 덮어쓰지 말고 최신본의 동일 함수에 이 패치를 재검토한다.

## 오늘 게시 전 필요한 좁은 실기 확인

같은 게시 버전에서 (1) 새 유저 첫 준비판 소환 후 홈 클릭→취소 시 코인/유닛/기력이 유지되고 (2) 다시 홈 클릭→명시적 버리기에서만 나가며 (3) R1 이후 정상 저장→홈→이어하기·재접속이 원래대로 작동하는지 확인한다. B1 버튼 가림 후보와 함께 같은 버전에서 확인하되 두 후보의 결과를 혼동하지 않는다.

이번 검증은 브라우저/실기/실제 저장 지속성 통과가 아니다. 준비판 R0 자체의 지속 저장, 기존 payload의 기력 필드 등 writer/reader 복원 범위는 기존 codex-home/Q04 후속으로 남는다. 전체 코호트·스토어·경제·그림체·과일 구조 변경과 연결하지 않는다.
