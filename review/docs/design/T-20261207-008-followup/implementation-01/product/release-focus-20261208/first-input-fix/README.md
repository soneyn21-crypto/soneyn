# B1 — 새 유저 전환 버튼의 전투 첫 입력 가림 수정 후보

## 상태와 범위

**로컬 인계 후보. 정본·베타 미적용.** `tools/pkboot.js`의 `modeBtn()`만 바꿨다. 게임·홈·FTUE·저장 체계·보상·그림을 수정하지 않았다. 새 전체 앱이나 작업 ID를 만들지 않는다. web-claude가 기존 단일 게시 경로에서 후보를 검토·적용하고 claude-code가 독립 UI 검수한다.

확인 기준은 요청 main `072dc026e6115218d285510fd2aa074e89910d3c`보다 5커밋 앞선 `60291c0a67863321268de7c7393c20f660281cd9`다. 비교 결과 바뀐 파일은 DECISIONS·TASKS·catalog·style-unification 문서뿐이며 pkboot 변경은 없다. 최신 PROTOCOL·DECISIONS·TASKS·web-claude 실제 경로 장부를 읽었다. 최신 기록에도 B1은 수정 필요 상태다.

- 원본 Git blob: `45cf65cc04635ca539b142e140f1e18fa9079ac8`
- 원본 SHA256: `11713ca8aeb8900efa7cf28d2bae15da7f17bfd944f103551be23472379b38ab`
- 후보 SHA256: `1073a8d04a675773c7d1a9d7a086eb0018a3f43fb0e34421bc941f92484397e2`

## 원인과 최소 수정

기존 버튼은 body에 붙고 항상 `position:fixed;left:6px;bottom:6px;z-index:99999`로 표시된다. 게임의 홈 표시 여부를 따르지 않으므로 전투 준비에서도 하단 터치를 가로챌 수 있다. 375×812 실제 베타 가림은 claude-code의 B1 보고이며 이 후보 작업에서 새 실기 관측을 한 것은 아니다.

후보는 버튼에 `pkmode` ID와 아래 스타일을 추가한다. 홈의 기존 위치는 유지하고 전투에서는 표시 상자 자체를 없애는 방식이다.

```css
#pkmode { display: none }
body > #home.on ~ #pkmode { display: block }
body > #ov.on ~ #pkmode { display: none }
```

`modeBtn()` 반복 호출은 기존 버튼이 있으면 종료한다. 버튼이 별도로 제거되었다가 다시 생성되어도 기존 `pkmode-style` 한 개를 재사용한다. 새 MutationObserver·타이머·전역 플레이 상태 훅은 없다. 기존 이미지 경로 관찰자는 바꾸지 않았고 CSS 규칙에는 이미지 URL이 없어 해당 관찰자의 스타일 재작성 대상도 아니다.

`pk_newuser` 기록, `#first-run` 전환 및 reload를 하는 기존 onclick은 바이트 단위로 같다. modeBtn 밖의 코드도 바이트 단위로 동일하므로 NEWU 판별, SAVE_NS, 저장 대역, 자료 로딩, 승인 에셋 연결에는 변경이 없다.

## 실제 소스의 DOM 계약

근거 발췌와 전체 입력 해시는 `exactsource/dom-contract.json`에 있다.

| 소스 | 확인한 계약 |
|---|---|
| c14 `index.html` 39–40행 | `#home`은 기본 `display:none`, `#home.on`은 `display:flex` |
| c14 `index.html` 396–400행 | `body` 직속에 `#home`, 그 다음 `#ov`가 처음부터 존재 |
| v4 조립 `home.js` 12행 | HOME은 기존 `document.getElementById('home')` 참조 |
| 같은 파일 `home()` 59·62행 | .on을 추가하고 HOME 내부 HTML만 재작성 |
| 같은 파일 `play()` 166행 | .on을 제거하고 플레이로 전환 |
| `mkpack.py` 41–54행 | body의 script만 추출하고 나머지 DOM 순서를 보존. 부트 스크립트를 head에 삽입 |
| `pkboot.js` modeBtn/run | 스크립트 로딩 뒤 버튼을 body 끝에 붙임 |

현재 소스에서 home 노드 자체를 생성·제거·이동하는 경로는 확인되지 않았다. 홈 재렌더는 자식만 바꾸므로 body의 버튼과 스타일은 살아 있다. 홈이 없거나 .on이 없으면 선택자가 맞지 않아 버튼은 숨는다. 나중에 홈이 **원래 body 형제 순서**로 만들어지면 CSS가 자동 대응한다. 홈을 버튼 뒤로 옮기거나 다른 컨테이너 안에 넣는 미래 구조 변경은 이 계약 밖이며 버튼이 숨겨진 상태로 남는다. 그 경우 게시 전에 계약을 갱신해야 하며 무제한 관찰자나 매 프레임 확인을 추가하지 않는다.

## 실행한 검증과 한계

`verification/verify-contract.cjs`를 Node에서 실행해 **15/15 통과**했다. 후보의 실제 modeBtn 함수를 VM에서 실행하고 최소 DOM·localStorage·location 대역을 사용했다. 기능 변경 범위, 기존 클릭 핸들러, 원본 DOM 계약, 버튼/스타일 생성, 반복 호출과 버튼 재생성 시 중복 방지, 두 모드의 저장 키/해시/reload 보존을 확인했다. `node --check candidate/pkboot.js`도 통과했다.

이 검사는 CSS 렌더링·터치 위치 검사가 아니다. 375×812 Chromium fixture 실행을 준비했으나 Playwright 기본 실행 파일이 없고 시스템 Chromium도 래퍼만 있어 브라우저 실행 전에 중단됐다. 설치는 하지 않았다. 실패 이유는 `verification/browser-attempt.json`에 기록했다. **실제 모바일·실제 베타·레이아웃 통과로 표시하지 않는다.**

재실행:

```bash
node verification/verify-contract.cjs
```

실행 가능한 Chromium이 있는 담당 환경에서, 필요하면 전용 변수로 경로를 지정해 준비된 격리 브라우저 fixture를 실행할 수 있다. 이 fixture도 전체 게임이 아니라 실제 modeBtn + 소스 DOM/CSS 계약 + 하단 클릭 대상 대역이다.

```bash
NYAM_CHROMIUM_PATH=/absolute/path/to/chromium node verification/verify-first-input.cjs
```

## 기존 담당의 적용·검수 경계

1. web-claude: 최신 pkboot의 원본 blob이 위 기준과 같은지 대조하고 `patch/pkboot-home-only-mode-switch.patch`만 적용한다. 다르면 차이부터 확인한다. game/home/ftue에 같은 기능을 중복 구현하지 않는다.
2. claude-code: 같은 게시 빌드·375×812에서 새 유저 첫 진입→전투 준비→첫 소환 입력을 확인한다. 전투·일시정지에서는 전환 버튼이 없어야 하고, 실제 홈으로 돌아가면 전환할 수 있어야 한다. 홈 모달을 열 때는 가려지고 닫으면 다시 나와야 한다.
3. 실제 홈에서 양방향 모드 전환 후 기존 계정과 새 유저의 원래 저장 대역이 유지되는지 확인한다. 새 유저 보기 기능의 기존 저장 계약을 재설계하거나 초기화하지 않는다.

R0의 ‘홈으로 (저장됨)’과 실제 재개 불일치는 별도 기존 Q04 감사/담당 영역이다. 이 후보로 해결됐다고 보고하지 않는다. 그림체 변경·기능 확대·배포 승인도 포함하지 않는다.
