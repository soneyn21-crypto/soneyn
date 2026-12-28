# 선행팩 실패 복구 R1 (web-claude, 2026-12-09 00:15 KST)

대상: 게시본 1796740032-8b53(201파일)의 게시자 후처리 로더(index.html)만. game.js·정본 200·팩 바이트는 그대로다.
근거 요청: mailbox/web-claude/20261208-2330 director (2), 20261208-2351 13-QA 선행팩 차단 항목.

## 입력·출력
| 구분 | 파일 | sha256 |
|---|---|---|
| 입력 (현재 게시) | index.html | a214988e6349e4178dad87f7558679c28cdf58b53696a19432c4c8b7fc80701e |
| 입력 | pk/index.json | 76807a1e4e678eb3f8e0bac8191057cb5a82bc7b6d8ec1c5bbc5548e394fa80b (불변) |
| 출력 | split-r1/index.html | c04622554a686704fccaeea8400f807c0e520330ed81b6d60883f14ae6fb2aa0 |
| 도구 | tools/split_first_pack.py | 9c4130e84887c8bcfa6307a0dd521e43c16c35e996826acfd8474f3214a8a64e |

재현: `python3 tools/split_first_pack.py --patch-r1 <게시 201 폴더> <새 폴더>` → index.html만 바뀌고 나머지 200파일은 바이트 동일(직접 비교함). 입력은 artifact 게시본 201파일을 내려받아 각 sha256을 게시 목록과 대조한 사본이다.
분할 전 정본에 처음부터 돌릴 때(`split_first_pack.py <www> <out> <corekeys…>`)도 마지막에 같은 R1이 적용된다. 이 경로는 이번에 실행하지 않았다(분할 전 www가 이 환경에 없음). 앵커는 기존 split 출력과 같은 문자열이다.

## 바뀐 동작 (앵커 6곳, 각 1회 일치 확인)
1. 뒤 팩: 한 팩이 실패해도 다음 팩으로 넘어간다. 실패한 팩은 한 바퀴 끝난 뒤 10초·30초 뒤에 두 번 더 시도한다. 각 시도 안에서는 기존 get의 최대 2회 재시도를 유지한다. 그래도 실패하면 `__pkState='failed'`, `__pkFailed=[팩번호]`, `__pkDone=0`이 되고 화면 왼쪽 아래에 "그림 일부를 못 받았어요 · 게임은 계속돼요 [다시 받기]" 안내가 뜬다. 버튼(`__pkRetry`)을 누르면 실패한 팩만 다시 받고, 성공하면 "그림을 모두 받았어요"를 2.5초 띄운 뒤 지운다. 정상 완료 때는 안내를 띄우지 않는다(`__pkState='done'`, `__pkDone=1`).
2. 대기 중인 그림: `fix`가 이미 대기 중인(`__pkw`) IMG의 현재 src(옛 blob)로 대기 키를 지우지 않는다. 같은 요소는 WAIT에 한 번만 들어가고(`__pkq`), 마지막으로 요청한 키만 남는다. 새 src가 들어오면 대기가 취소된다. 분리된 Canvas용 IMG/Audio는 WAIT에 그대로 유지한다.
3. CSS url(): 아직 안 온 팩의 경로는 style 속성과 `<style>` 내용 모두 빈 그림으로 잠시 바꿔 두고, 원문은 `__pkst`에 보관해 팩이 오면 blob으로 교체한다. 그래서 없는 경로로 404 요청이 나가지 않는다.
4. 진단용: `__pkWaitCount()`.

## 실제 Chromium 검사 (로컬 서버, Playwright route로 HTTP 장애 주입) — evidence/
| 시나리오 | 현재 게시본 a214988e | R1 c0462255 |
|---|---|---|
| 정상 | done, 4xx 0, pageerror 0 | done, 4xx 0, pageerror 0, 안내 없음 |
| p0 계속 503 | p0만 23회 반복, p1~p4 **0/303** 수신(굶음 재현) | p1~p4 **303/303**, 64초에 failed [0] + 안내, 다시 받기 → p0 164/164, done |
| 같은 조건 세로 375×812 | — | 동일 통과, 안내 표시 |
| p2 연결 끊김 3회 후 복구 | done | done (자동 재시도로 복구, 안내 없음) |
| 옛 blob → 미도착 키 대기 → 무관한 팩 먼저 도착 | 옛 그림 남음(natural 192), CSS 404 1건 | 원하는 그림 도착(natural 640), 5회 등록에 WAIT +1, 404 0 |
pageerror는 모든 실행에서 0. 스크린샷: evidence/r1-L812-p0down-failed.png, r1-P375-p0down-failed.png, r1-L812-p0down-retried.png.

## 한계
- 로컬 서버·제한 없는 통신. 실기기·실제 이동통신·artifact 호스트의 실제 장애는 검사하지 않았다.
- 세로 375에서 안내가 오른쪽 아래 베타 배지와 조금 겹친다(실패했을 때만 보임).
- 첫 선행팩(p5) 자체가 실패하는 경우는 기존 동작 그대로다("새로고침해 주세요" 문구).
- **게시하지 않았다.** director 2330 "각 검수 완료 범위만 게시"에 따라 claude-code/13의 독립 검수 뒤 기존 링크에 index.html 한 파일만 바꿔 게시한다. placement/grip 입력 통합(2330 (1))과는 따로 게시할 수 있다.
