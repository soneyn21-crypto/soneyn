# 새 유저 R0 준비판 — '저장됨' 안내와 재개 불일치 원인 감사

2026-12-08 KST · 기존 T-20261207-008 / W-06 / 단일 game·Q04 후속

**확인된 원인:** 현행 `saveRun()`은 라운드0에서 저장하지 않고 `false`를 반환한다. `pausePanel()`과 홈 이동 버튼은 그 결과를 사용하지 않은 채 '저장됨'이라고 표시하고 홈으로 보낸다. 홈과 다른 reader도 R0 기록을 재개 가능한 판으로 인정하지 않는다. 따라서 이 현상은 **R0 준비판을 지속 저장하지 않는 계약과 저장 성공 UI의 불일치**로 설명된다. 이 감사는 R1 이상 전체 저장 손실이나 저장소 장애를 재현한 것이 아니다.

정본·원격·game/home/ftue는 수정하지 않았다. 실제 함수의 격리 재현만 수행했으며 최종 저장 계약 변경은 기존 codex-home/Q04 작성자에게 맡긴다.

## 1. 실제 UI 관찰과 이번 소스 재현의 구분

총괄이 베타 `1796709209-7a55`에서 실제 UI로 관찰한 순서:

1. '새 유저로 보기' → 초기 진주0/보석15/일반20/고급2.
2. 환영창 '바로 시작' → 실제 전투 준비 화면에 진입.
3. 3명 소환, 코인130→43, 기력3, 전투력54, 표시 라운드0.
4. 일시정지 → '홈으로 (저장됨)' → 홈에 '출발!'만 표시.
5. '출발!' → 새 준비판 코인130/유닛0/기력0/전투력0.

총괄 관찰에는 게임 상태 주입·시간 가속·콘솔 실행·초기화가 없었다. 담당자가 제기한 '바로 시작을 눌러도 홈에 머묾'은 이 관찰에서 재현되지 않았다. 그 별도 증상을 이번 R0 저장 건과 합치지 않는다.

이번 감사에서는 위 화면을 직접 다시 조작하지 않고 **실제 소스 함수만 Node VM에 추출**, 저장/DOM을 대역으로 두고 R0 사례를 국소 재현했다. 아래 수치 재현은 synthetic fixture이며 총괄의 실제 UI 증거와 구분한다.

## 2. 최신 새 유저 모드와 기준 파일

private 기준: `nyam-ops@d8234ff40f29b72524f1b04dc747d6c8f83863ea`.

- `mailbox/director/20261208-1454-web-claude-newuser-mode-and-store-drafts.md`, blob `c94de6d0245dd9471e508e67be5026637f409ebf`: 같은 베타에 새 유저 모드, `BUILD_CFG.kind=test`, `SAVE_NS=t`, 프로필 '나', 가족 저장과 분리했다는 담당 보고. 정상무료 첫3판을 검수할 수 있다는 뜻이며 통과 보고가 아니다.
- `tools/pkboot.js`, blob `45cf65cc04635ca539b142e140f1e18fa9079ac8`: `#first-run` 또는 `pk_newuser`로 NEWU를 정하고, 로딩 중 data.js 이후 kind를 test로 바꾸며 inline script 처리 때 SAVE_NS를 t로 둔다. 홈 이동 때 namespace를 바꾸는 코드는 이 경로에서 확인되지 않는다. 저장 차단 환경에서는 메모리 대역과 `__PK_MEMSTORE` 안내도 존재하므로 실제 지속성 검수는 별개다.

| 역할 | 로컬 실제 파일 | SHA256 |
|---|---|---|
| game | `beta_dev/asset_integration/slot_sources/v3-game.js` | `b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2` |
| home | `beta_dev/v4_review/rebuilt-v4/home.js` | `7ba34c15f156bc3dbea4669ae86046b200129130edb241d9175d5e4e84fa9b46` |
| ftue | `beta_dev/onboarding_research/copy-fix/candidate/ftue.js` | `ccacd37f443b301920b1f883ffe5c555228c77372993db2a20c2982d013f1e38` |
| save | `beta_dev/source/src/c14/fruit/save.js` | `2e4e4d1042ce3238f5c57660cbf1a8ba5dd40e1cc0e0c9dc3cfce8d6483b2ba7` |

이 해시는 국소 재현에 사용한 정확한 입력이다. 현재 게시 JavaScript 전체 바이트를 이 감사에서 새로 내려받아 전수 대조한 것은 아니다. 다만 아래 동작은 총괄의 R0 실제 관찰과 일치한다.

## 3. 원인 연결 — 정확한 함수와 위치

| 위치 | 실제 코드/행동 | 이번 현상과의 관계 |
|---|---|---|
| game `newRun`, 308–313행 | `r:startR-1`, `startR`, `phase:'pre'`, 코인130으로 생성 | `newRun(1)`의 정상 최초 상태가 R0이다. 잘못된 저장 파일에서만 생기는 값이 아님 |
| game `saveRun`, 1480행 | `if(!G||state!=='play'||G.r<1||G.mode==='tower'||G.mode==='daily')return false;` | 정상 일반전 준비판도 저장소 쓰기에 도달하지 않음 |
| home `pausePanel`, 494–496행 | `saveRun();saveMeta();` 후 반환값을 보지 않음. 항상 '홈으로 (저장됨)' 버튼, 실패 flag가 없으면 '화면을 벗어나도 여기서 그대로 기다려요' | R0 조기 반환은 SAVE.fails를 올리지 않으므로 실패 표시도 안 뜨고 성공처럼 보임 |
| home `pausePanel`의 `gohome`, 496행 | `saveRun();saveMeta();home()` | 두 번째 R0 저장도 false지만 그대로 홈 이동 |
| home `home`, 61행 | `let run=store.get(KR());if(run&&!(run.r>=1)){run=null;store.set(KR(),null)}` | 실제 R0 저장은 없어서 이어하기가 안 보임. 임시로 R0 writer만 허용해도 홈이 그 기록을 null로 만들 수 있음 |
| home `home`, 79–87행 | `run`이 있을 때만 이어하기, 출발은 `startPanel` | KR이 없으면 출발만 보이는 것이 소스와 일치 |
| home `startPanel`, 167–168행 + ftue `ftueFresh`, 33행 | 신규/선택1개 조건에서 `store.del(KR());newRun(1);play()` | 저장이 없다고 판단하여 130코인·빈 판으로 새로 시작 |
| save `validRun`, 26행 | `r.r>=1` 필수 | 준비판을 지원하려면 기존 reader/import 검증도 함께 대조해야 함 |
| ftue `goalRunView`, 78행 | `validRun(r)`와 `r.startR<=r.r`를 모두 요구 | R0/startR1은 validRun만 완화해도 format 차단. 목표의 이어하기 소비처도 같은 계약을 가져야 함 |
| home `afterLogin`, 524행 | `if(rr0&&rr0.r)contPrompt(rr0)` | R0의 r=0은 falsy이므로 재접속 안내도 누락될 수 있음 |
| game `loadRun`, 1488행 이후; home `play`, 166행 | newRun 후 저장 필드를 복원; 초기 tutorial 상태를 다시 설정 | R0 지원 시 상태 복원 범위/튜토리얼 단계도 기존 계약에서 확인해야 함 |

**`G.r<1` 한 글자만 고치는 수정은 불충분하다.** writer·home cleanup·validRun·goal reader·afterLogin 판정이 함께 작동한다. 기존 Q04/저장 검사기가 따로 적용된 경우 그 판정도 같은 기준에서 대조해야 한다. 이 감사는 미확보된 최신 독립 저장 후보의 전체 검증 규칙을 추측하지 않는다.

또한 현재 `saveRun` payload에는 `G.en`(기력)이 없고 `newRun`/`loadRun`이 그대로 복원하지 않는다. 따라서 R0를 저장 대상에 넣는 것만으로 관찰된 기력3까지 정확하게 돌아온다고 약속할 수 없다. 이 사실을 R1 이상의 실제 저장 손실 재현으로 확대하지 않고, 준비판 재개 인수 항목으로만 둔다.

## 4. 실제 함수 국소 재현 결과

입력 함수: 실제 `newRun`, `saveRun`, `pausePanel`, `startPanel`, `ftueFresh`, `goalRunView`, `validRun`. 홈의 R0 cleanup 문장은 source에서 그대로 추출했다. store/DOM/외부 기능은 격리 대역이며 전체 게임을 실행하거나 사용자 저장을 읽지 않았다.

| 검증 | 결과 |
|---|---|
| 실제 `newRun(1)` | round0, phase pre, coins130, 유닛0 |
| fixture를 코인43·유닛3·기력3으로 두고 실제 `saveRun` | **false**, KR 쓰기0회 |
| 실제 `pausePanel` | '홈으로 (저장됨)' **표시**, '그대로 기다려요' **표시**, SAVE.fails0 |
| 실제 gohome callback | 저장 없음, homeRun=null, state=home |
| 실제 `startPanel` | round0/pre, 코인130, 유닛0, nsum0, 기력0 |
| r0/startR1 기록을 가정한 `validRun` | false |
| 같은 기록의 실제 `goalRunView` | blocked/format |
| validRun만 임시 true 대역으로 바꾼 국소 비교 | 여전히 blocked/format (`startR>r` 경계) |
| 같은 기록의 실제 home cleanup 문장 | null로 정리됨 |

이 결과로 **지원하지 않는 준비판 저장을 성공 UI로 표현한 직접 경로**를 확인했다. 서버·네트워크·PK 모드 전환이나 localStorage 장애를 가정하지 않아도 현상을 설명할 수 있다. namespace와 메모리 대역은 후속 실기에서 별도 확인하되 이번 원인을 그쪽으로 돌리지 않는다.

## 5. 담당별 최소 수정 경계

### web-claude — 우선 거짓 성공 안내와 파괴적 홈 이동을 막기

- `pausePanel`과 `gohome`이 현재 판의 저장 결과/확정 조회를 사용하게 한다. `SAVE.fails===0`이나 메타 저장 성공만으로 판 저장 성공을 대신 판정하지 않는다.
- R0/pre는 현재 미지원임을 구분하고 '저장됨'·'그대로 기다려요'를 확정적으로 표시하지 않는다. 기존 준비 상태를 가진 채 계속하기로 돌아갈 수 있게 하고, 현재 판 보존이 확인되지 않은 상태에서 일반적인 저장 성공 홈 이동을 진행하지 않는다. 무조건 R1로 올려서 우회하지 않는다.
- reader 지원이 들어오면 home의 무조건적인 R0 삭제, afterLogin의 truthiness, goalRunView의 startR 경계를 동일한 검증된 준비판 계약과 맞춘다. UI 단독으로 임의 R0 JSON을 신뢰하거나 새로운 저장 키/writer를 만들지 않는다.

### codex-home / 기존 Q04 작성자 — 정상 준비판을 기존 저장 계약에 포함

- 정상 일반전 `r===0`, `startR===1`, `phase==='pre'`를 현재 snapshot/reader 계약 안에서 지원할지 구현한다. 음수/비정수/모드 불일치 기록까지 범위를 넓히지 않는다.
- 현재 코인·소환 비용/횟수·배치 유닛/자리·기력·과일·RNG·준비 시간·필요한 안내 상태의 보존 기준을 기존 serializer/restore에서 확인한다. 새 저장체계나 병렬 writer를 설계하지 않는다.
- 저장 성공/미기록/불명과 기존 메타·정산 영수증 보호를 유지한다. R0 복원 때문에 `startRound()`를 선실행해 웨이브·보스·티켓을 중복 발생시키거나 실제 첫 판 난이도를 바꾸지 않는다.
- 배포된 단일 game 기준에서 먼저 격리 수정한 뒤 web에게 reader/UI 변경과 함께 인수시킨다. `saveRun` 한 조건만 먼저 바꾸어 기존 home cleanup에 기록을 지우게 만들지 않는다.

### claude-code — 같은 후보의 실제 입력 검수

1. 일반 무료 첫판 R0에서 소환0회와 소환3회 두 경우를 확인. 후자는 총괄 관찰처럼 코인·유닛·기력의 전후 값을 기록한다.
2. 일시정지→계속하기, 일시정지→홈→이어하기, 종료/재접속→이어하기에서 저장 안내와 실제 결과가 일치하는지 확인한다. 구현 전 완화안은 미지원 상태를 성공으로 표시하지 않고 기존 진행을 조용히 버리지 않아야 한다.
3. 저장 미기록·불명·읽기전용·메모리 대역에서는 성공이라고 표시하지 않고 기존 진행/복구 선택을 보존한다. 이는 실제 폰 또는 별도 명시적 저장 실패 검수이며 정상무료 코호트 실측과 분리한다.
4. 기존 정상 R1+ 이어하기 한 경로, tower/daily의 기존 정책, 가족↔새 유저 namespace를 회귀 확인한다. 이 확인을 이번 R0 관찰이 이미 통과/실패한 결과로 보고하지 않는다.
5. 준비판 재개 후 R1 진입이 한 번만 일어나고 보상·소환·RNG·정산이 중복되지 않음을 확인한다. 주입 없는 실제 새 유저 여정과 격리 함수/실패 대역 결과를 구분한다.

## 6. 인계 시 전달할 결론

첫 준비판에서 이미 소환·코인 소비를 했는데도 저장 대상이 아니며 UI는 저장 완료로 표시한다. **즉시 UI의 거짓 성공과 미확정 홈 이동을 막고, 기존 단일 저장 담당이 R0 준비 상태의 writer·reader 계약을 함께 맞추는 두 부분의 수정이 필요하다.** '바로 시작이 홈에 머묾'이나 R1 이상 저장 전반의 실패로 확대하지 않는다. 새 초반 선물/뽑기량 조정과 섞지 말고 같은 T008/Q04 후보로 검수한다.

본 문서 작성 외 코드·저장·원격 변경은 없다. 원본 함수·정확한 해시로 국소 원인을 좁혔으며 실제 수정/적용/실기 인수는 미완료다.

## 부록 — 실행한 재현과 원출력 보존

- [newuser-resume-repro.cjs](newuser-resume-repro.cjs): 위 국소 재현에 사용한 함수 추출·대역·시나리오를 그대로 보존했다. 이동 가능한 인계를 위해 입력4개 경로와 원본 해시 대조만 감쌌다. 새 시나리오나 수정 구현을 추가하지 않았다.
- [newuser-resume-repro-result.json](newuser-resume-repro-result.json): 앞서 성공 종료(exit 0)한 Node 실행의 stdout 원문이다. 보존을 위해 게임 재현을 다시 실행하거나 새 결과로 교체하지 않았다. 원출력의 false/쓰기0/거짓 성공 문구/새130코인/reader 차단 결과와 본문 표를 한 번 대조해 일치함을 확인했다.

최초 실행 cwd는 `/workspace/scratch/0b998c409f11`이며 입력은 본문 표의 네 로컬 경로다. 현재 폴더 구조에서는 다음 명령으로 같은 입력을 선택한다.

```bash
node beta_dev/director_loop/newuser-resume-repro.cjs
```

공유 저장소 등 입력 경로가 다른 곳에서는 **game, home, ftue, save 순서**로 정확한 네 파일을 전달한다.

```bash
node newuser-resume-repro.cjs "/actual/path/game.js" "/actual/path/home.js" "/actual/path/ftue.js" "/actual/path/save.js"
```

위 경로는 실행 환경의 실제 파일로 치환한다. 입력 해시가 본문과 다르면 재현은 중단하며 현재 소스에 맞춰 감사 기준을 갱신해야 한다. 원출력 파일을 덮어 새 실행 결과인 것처럼 취급하지 않는다. 대역은 메모리 Map 저장소·DOM 문자열/버튼 캡처·일부 외부 함수·synthetic R0 상태이며, 전체 게임/브라우저·Android·실제 사용자 저장을 다루지 않는다.
