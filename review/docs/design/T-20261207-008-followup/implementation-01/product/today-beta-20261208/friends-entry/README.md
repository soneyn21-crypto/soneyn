# 지인 초대용 모드 고정 — 명시적 패키징 후보

**상태: 최신 로더 위 로컬 후보·국소 검증 완료. 정본/원격/라이브 게시 미적용.** 기존 T008의 패키징 두 파일만 대상으로 한다. 출력에 `--friends-test`를 명시했을 때만 비가족 모드를 고정한다.

## 최신 기준과 변경 범위

최종 기준은 **nyam-ops `e757be8be9cc54251090b792fed29ad9343df965`**의 `tools/pkboot.js`다. 16:10 v6 로더의 병렬 스크립트 미리 받기·순서 실행·고정 안내·단일 진행률·12초 안내/45초 오류를 그대로 보존한다. 앞선 B1 홈 전용 버튼 후보 `1073a8d0…`는 이미 upstream v6에 반영되어 있으므로 그 이전 파일로 되돌리지 않는다.

| 파일 | 기준 | 후보 |
|---|---|---|
| pkboot.js | blob `b41458dea6abf622e24b09d9e62b526e57a4111a`; SHA256 `8bbae643aff357973ff1ff14e44b7f14dcc6b950ad37846b985c918308b336ad` | SHA256 `103ba171876809afb2475cef15610dd2404ab874e420f5fb30f97c9711a16b4d` |
| mkpack.py | blob `e8b3624ffe50a4df3d83ddf2c3dd2489c4779e0a`; SHA256 `261ee0d8f174cf8afd7bafad22c5481969f037ddec8e367ec2cb283c86b29000` | SHA256 `278d53cda719ac6a0c9a849dc24428e1281a3961225912df9c930ef5916d5786` |

산출물은 `candidate/mkpack.py`, `candidate/pkboot.js`, 각각의 `patch/*.patch`, `source-manifest.json`, `verification/`이다. 두 후보 파일은 같은 폴더에 두고 기존 평면 조립 결과를 입력으로 사용한다. 코드/에셋 전체를 새로 만드는 패키징 엔진이 아니다.

## 실제 달라지는 동작

| 경로 | 기본 개발용 출력 | --friends-test 출력 |
|---|---|---|
| 가족 저장이 있는 기기 | 최신 v6의 가족 모드/홈 전환 유지 | test 고정 |
| 빈 기기 | 최신 v6의 기본 test 유지 | test 고정 |
| 이전 pk_newuser=0 | 최신 v6 그대로 가족 모드 선택 가능 | 무시하고 test 고정; 기존 값은 지우거나 덮어쓰지 않음 |
| #first-run / 해시 변경 / 다시 열기 | 최신 v6 전환 계약 유지 | 해시와 관계없이 test 고정 |
| 홈의 계정 전환 버튼 | 최신 v6/B1 동작 유지 | 생성하지 않음 |
| 홈 좌하단 7탭 비상 통로 | 최신 v6 동작 유지 | pointer listener 자체를 등록하지 않음 |
| modeSw 내부 함수 | 기존 전환 동작 | 즉시 반환 |
| 저장 | 기존 개발용 계약 | 기존 SAVE_NS=t, fdt* 계약 유지 |

`FRIENDS_TEST`는 패키징 때 부트 코드에 넣는 불리언이다. URL이나 localStorage의 별도 옵션으로 해제하지 않는다. 지인용 `NEWU`를 먼저 확정하고 `save.js`가 실행되기 전에 `SAVE_NS='t'`를 설정한다. 기존 inline 스크립트가 `SAVE_NS='p'`를 쓰더라도 원래 run 경로가 다음 스크립트 전 다시 t로 맞춘다. `data.js` 실행 직후 기존 주입이 `BUILD_CFG.kind='test'`로 바꾸고 다음 `game.js`가 프로필을 초기화한다. 최신 preload 실행과 script-tag fallback 모두 이 순서를 통과했다.

기존 fdt 진행은 그대로 불러온다. **이 출력은 기존 테스트 기록을 초기화하는 ‘새 계정 만들기’가 아니다.** 저장 키·프로필 데이터·원본 파일·계정 보유·보상·경제를 삭제하거나 재설정하지 않는다.

## 프로필 노출 경로 감사

- `game.js`에서 `BUILD_CFG.kind`가 family일 때만 가족 프로필 목록을 고른다. test는 `['나']`이고, fdt_prof에 다른 이름이 남아 있어도 그 목록에 없는 값은 런타임에서 기본 프로필로 고른다. 원래 저장값은 지우지 않는다.
- `home.js`의 변경 버튼과 시작 시 프로필 선택창은 `PROFS.length > 1`일 때만 열린다. test는 1명이므로 표시하지 않는다. 실제 `profPick()`를 별도로 호출하는 계약 검사에서도 선택지는 ‘나’ 하나다.
- 같은 파일의 `unlockAll()`은 family 조건에서만 전체 해금을 진행한다. 친구용 계약 검사에서는 보유 목록을 늘리지 않았다.
- `index.html`은 프로필 실명을 정적으로 표시하지 않으며 save/data → game → home 실행 순서를 제공한다. packer는 친구용의 필수 스크립트가 각 1개인지와 순서를 확인한다.
- `sec_save.js`는 저장 구조 검사/명시적 migration 보조 함수다. 프로필 선택창을 만들거나 가족 목록을 선택하는 코드가 아니다. 이 파일과 save.js는 fixture에서 원문 그대로 실행했다.
- 테스트에 쓴 game/home 프로필 관련 발췌 5개는 기존 v6 조립 입력 game `b1dad8c…`, home `7ba34c15…`에도 그대로 존재함을 확인했다.

**구분:** 화면의 가족 프로필 진입·전체 해금·전환 경로를 막는 후보다. 기존 game/home JS의 비활성 가족 분기 안에 있는 과거 이름 문자열 자체는 삭제하지 않는다. 배포 바이트에서 그 문자열까지 없앴다는 주장이나 소스 비공개 보장을 하지 않는다. 임의 문자열 일괄 치환은 하지 않았다.

## 사용과 인수

기존 개발용:

```bash
python candidate/mkpack.py /absolute/path/to/flat-build /absolute/path/to/dev-output
```

지인 초대용:

```bash
python candidate/mkpack.py /absolute/path/to/flat-build /absolute/path/to/friends-output --friends-test
```

`--friends-test` 없이 만든 출력은 지인 전용으로 고정되지 않는다. 친구용에서 script 이름/순서 또는 pkboot marker가 맞지 않으면 명시적인 오류와 nonzero 종료가 난다. 실패한 출력 폴더는 배포 산출물로 사용하지 않는다. 정본이 위 기준보다 바뀌었다면 두 패치를 최신 차이에 맞춰 검토하며, 이전 pkboot 전체 파일로 덮어쓰지 않는다.

출력 flat-build에는 기존 담당자의 승인된 home/game/ftue와 로더를 사용한다. 이 후보는 R0 안내·기력 복원·게임 정본·실물 에셋을 함께 수정하지 않는다. 회수 중인 live bundle은 읽거나 수정하지 않았다.

## 검증

`node verification/verify-friends-entry.cjs` **25/25 통과**. `verification/result.json`에 결과를 보존했다.

- 실제 Python packer를 최소 평면 fixture에 두 번 실행해 일반/친구 출력과 wasm 묶음을 생성했다. 입력 파일은 바뀌지 않았고 두 출력의 자산 묶음은 바이트가 같으며 매핑으로 복구한 원본 바이트도 일치했다.
- 생성된 실제 부트 로더를 Node VM에서 실행했다. 최신 스크립트 preload와 fallback을 모두 거쳤다. save/sec_save 원문과 game/home의 실제 프로필·키·분기 함수를 사용했다.
- 빈 저장, 가족 저장 존재, pk_newuser=0/1, #first-run/다른 해시, 해시 변경 뒤 재실행, fdt_prof의 오래된 값, 기존 fdt 메타/판 보존을 확인했다. 친구용은 전환 버튼·스타일·숨은 pointer listener가 없고 modeSw/modeBtn 내부 호출도 무효였다.
- 기본 개발용은 최신 v6 가족/새 유저 전환, 기본 test, 숨은 7탭 계약을 유지했다. 후보의 opt-in 5곳만 역치환하면 최신 pkboot 원문과 전체 바이트가 같다.
- 호환되지 않는 스크립트 순서와 flag marker 없는 옛 템플릿은 친구용 패키징에서 거절했다.

DOM·localStorage·fetch·타이머는 제어된 대역이다. **CSS 렌더·375×812 실제 터치·실기기 저장 지속성·실제 베타 반영 통과가 아니다.** 총괄/게시 담당이 같은 지인용 출력에서 새 기기/기존 설정 기기의 진입, 가족 선택 부재, 첫 소환·일시정지·재접속을 확인한다.

동료의 별도 읽기 검토에서는 NS/data/game 순서와 전환 가드의 차단 결함이 발견되지 않았다. 그 검토는 로더 16:10 변경 전의 같은 가드 범위였으며 25/25 실행 검증과 합산하지 않는다.

## 기준 자료 주의

16:10 추가 내용은 `mailbox/director/20261208-1600_web-claude_T-20261207-008_beta-v6-tester-default.md`에 기록되어 있다. 그러나 e757의 `handoff/.../beta-v6/HASHES.txt`는 여전히 16:00 index `d36d06…`를 적는다. **그 값을 16:10 실제 게시 index의 해시로 사용하지 않는다.** 이번 후보는 직접 받은 e757의 pkboot blob/바이트에 고정했으며 실제 라이브 버전 대조는 총괄의 별도 회수·검수 결과를 따른다.
