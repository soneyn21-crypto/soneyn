# T008 · 12 플랫폼 · 선행팩 실패 복구 R2 (웹 게시 후처리)
최신 사용자 지시: R05 저장은 현재 v20 게시 보고로 일단 마무리, 07:35 DECISIONS의 실물·속도 우선/최종 관문 1회 적용. 입력 실제 src/live/index.html(blob c423e5b9baffd25dc5d47c5e9984c895d5125eb1, 사용자 보고 unsplit c49c54d8), tools/split_first_pack.py(blob d13430c166eb7c3fd5c8497b5f3d1b95a4251b9a 당시 R1 코드) 및 실제 src/live/game.js loadAll/home.js 시작 연결. canonical tools 또는 src/live를 덮지 않은 **후처리 실행 도구 후보**. 기존 R1 이미지/CSS 대기·sweep·분할 pack 생성 유지. R1 적용 직후 r2(s)만 호출해서 네트워크 스케줄러를 교체한다. game.js/save.js/Kakao/R03 gate는 변경하지 않는다.

## 적용 방법
기존 corekeys JSON 인자를 그대로 써서, 기존 tools 대신 이 후보를 실행한다. 원본은 unsplit src/live, 출력은 새 디렉터리.
```
python split_first_pack.py /repo/src/live /work/v20-split-r2 /existing/corekeys.json
node test.cjs
python smoke.py /repo/src/live/index.html
```
(위 명령은 이 후보 디렉터리 기준; 기존 추가 corekeys 인자가 있으면 모두 그대로 전달.) 기존 도구가 변경되었으면 git diff로 R2_NETWORK/r2 및 마지막 r2(r1(t)) 접점만 인수. `--patch-r1`은 종전대로 R1 미적용 분할본용이며 이미 R1/R2 적용된 index에 중복 실행하지 않는다. 기존 팩 원본 p0~p4는 그대로, p5는 기존 분할 생성 방식, pk/index.json 및 출력 index만 후처리. 게임 정본/실제 게시 링크는 이 작업에서 수정하지 않음.

## 동작
- 목록/필수 스크립트 및 p5 다운로드 실패·무응답 → 작은 진행 안내와 '다시 시도'. 정상 필수 코드를 모두 받은 경우에만 run(0) 1회; 필수 코드 실패를 무시하고 다음 코드로 넘어가지 않음. 최초 HTML 자체가 오프라인이면 이 UI도 실행되지 않음.
- p5가 실패하면 원래 p0~p4를 순서대로 받는다. p5가 10초 이상 느려도 원래 팩 수신을 시작. 시작 팩 확보 또는 원래 팩 하나 이상 확보+필수 코드 수신 후 게임 초기화. 기존 loadAll은 계속 실행하되 6.5초 뒤 선택 그림 대기로 인한 초기화 정체를 풀어 준다(실제 이미지 완료 이벤트를 위조하지 않음). 기다리는 그림은 기존 WAIT/sweep로 도착 시 채움. **실제 게임의 이미지 미도착 가독성과 draw 예외는 브라우저 확인 필요.** 필수 코드/모든 팩 수신 불가이면 빈 게임을 정상으로 표시하지 않고 재시도 UI 유지.
- 뒤 팩 실패 시 다음 정상 팩부터 계속 받기, 실패 목록/진행률/다시 시도, 자동 재시도 추가 최대2회, 온라인 복귀 이벤트, 수동 재시도. 진행률은 받은 byte/팩 수, 완료는 원래 팩 전체 도착으로 판정(p5는 중복 최적화 팩). 중복 실행/늦게 도착한 취소 응답은 적용 금지. pack 응답 byte 수 및 asset 범위 검사. 5초 무진행 또는 20초 경과 시 느림·재시도 표시. pack idle 15초, hard 180초; 목록/코드 idle30초/hard90초. 진행 중 수동 재시도는 정체/장기 요청을 다시 받으며 일부 전송을 재시작할 수 있음. 비모달 상단 작은 상태판, 게임 제어 강제 중지 없음. 실제 좁은 화면 버튼/HUD 겹침은 게시자 검수.
- 웹 코드/팩 네트워크 실패 복구일 뿐, 첫 방문 완전 오프라인 플레이나 서비스워커 캐시를 추가하는 기능 아님. Android는 로컬 unsplit.

## 빠른 시험 결과
정확 R2_NETWORK JS의 구문 및 실제 함수 실행(가상 DOM·fetch·타이머/Blob, AbortController 없는 대역) **12/12**. 정상, p5 HTTP 실패, 중간 팩 실패 후 뒤 팩 완료·수동재시도, index/코드 오프라인, 필수 코드 실패, p5 무응답, 스트림 중간 정체, 늦은 취소 응답 무시, 전체 팩 실패, 길이 불일치, 유한 자동 재시도, 기존 메모리 저장 안내. test.cjs/results.json. 현재 환경에서 전체 Python 후처리·실제 HTTP·Chromium·실폰은 실행하지 못했으며 smoke.py는 게시자가 현재 src/live HTML로 실제 분할/구문을 즉시 확인하는 합성팩 도구(제공, 미실행).

## 비행기 모드·느린 네트워크 재현 (web-claude)
1. 로컬 HTTP의 실제 새 분할 폴더에서 DevTools Network: Disable cache, 정상 3해상도(812×375/667×375/375×812), 홈→첫판→정산→둘째판, 오류·실제 표시·R05/Kakao 유지 확인.
2. Request blocking `*pk/p5.wasm`, 새로고침. 원래 팩 요청 및 첫 화면 진입/지연 안내 확인. p2.wasm도 별도로 차단하면 p3/p4는 정상 수신하고 미도착 자산 상태판+다시 시도, 게임 계속. 차단 해제 후 버튼 → 실패한 팩만 재수신, window.__pkDone=1, __pkFailed 비어 있음, 게임 재시작 없음.
3. CDP/DevTools custom throttling 8Mbps/250ms 및 1Mbps/400ms. 실제 진행률, 5초 정체/20초 경과 표시와 재시도, 늦은 그림이 나타나는지 확인. Playwright route로 p5 또는 p2 첫 응답을 20초 지연/abort, 이후 normal 요청으로 되돌려 중복 boot/뒤 팩 굶음/콘솔 오류 확인. 1Mbps에서 큰 팩은 오래 걸리므로 완료 시간을 임의 합격 수치로 만들지 않음.
4. HTML이 이미 열린 상태에서 목록 요청 직전 Offline 또는 실제 기기 비행기 모드 on; 실패 안내/재시도 확인. 다시 online/비행기 모드 off, 버튼 → 정상 시작. 플레이 중 후속팩 수신 중에 offline → 이미 준비된 게임 조작·저장 유지, 다시 online/버튼 후 나머지 자산 보충. HTML 자체 미수신 cold offline은 브라우저 오류 영역이며 이 패치가 해결하지 않음.
5. 저장 차단/Locks 없음/카톡 UA와 오래 걸리는 preload에도 게임 진입·비모달 상태판·44px 재시도 버튼·가로세로 겹침 확인. 스크립트/팩 전체 실패에서 성공으로 표시하지 않음. 실제 친구 데이터 장애 주입 금지.

기존 개발 방식에 따라 web-claude가 실제 브라우저로 확인 후 동일 링크 갱신. 지인 배포 직전 F1~F5 종합 판정은 한 번. 다음 Android 작업은 ANDROID-NEXT.md 참조. 추가 과금/계정/Play 작업 없음.
