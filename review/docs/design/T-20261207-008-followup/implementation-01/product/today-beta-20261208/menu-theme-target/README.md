# 간식 테마 버튼의 기존 에셋 연결 후보

**`candidate/menu-assets-v1.js`와 `patch/menu-theme-target.patch`가 유일한 최종 인수안이다.** 공개 v7의 정확 모듈을 기준으로, 기존 `h_theme`를 유지하면서 꾸미기 화면의 `dh_theme`에도 같은 기존 `menu_theme_192.webp`를 연결한다. 새 그림 제작이나 그림 바이트 변경은 없다. 실제 브라우저 표시는 아직 검수하지 않았다. 다음 동일 게시본에 인수할 미세 수정이며 현재 베타 배포를 막는 항목이 아니다.

## 원인과 수정 범위

정확 v7 `ftue.js`의 `onbApply`(179줄)는 기존 `h_theme`를 숨긴다. `decoHub`(173줄)는 `<button class="b sky" id="dh_theme">간식 테마</button>`를 만들고 `dh_theme:themePanel`로 연결한다. 이 버튼에는 `img`/`svg`가 없으므로, 기존 `putIcon`은 대상 ID만 추가해도 그대로 반환했다.

최종 후보는 다음만 바꾼다.

- `menu_theme` 대상에 `dh_theme` 추가. 기존 `h_theme`와 다른 대상은 유지한다.
- `row.id === 'menu_theme'`, `button.id === 'dh_theme'`, 실제 `BUTTON`, 직계 `img`/`svg` 없음이라는 조건을 모두 만족할 때만 장식 `img` 하나를 삽입한다. 그림은 기존 preload가 `ready`일 때의 같은 URL을 쓴다.
- 버튼 DOM·클래스·텍스트·기존 `onclick`을 바꾸지 않고 기존 첫 자식 앞에 그림만 넣는다. `alt=""`, `aria-hidden="true"`, `draggable=false`, `pointer-events:none`으로 장식임을 표시하고 버튼 클릭을 가로채지 않는다.
- 기존 `.b`의 inline-flex·gap 6px, `.b img`의 22×22px에 맞춰 22×22로 만든다. 별도 margin·버튼 스타일 변경·새 SVG 치환을 더하지 않는다.
- 삽입한 그림 로드가 실패하면 그 그림만 제거하고 같은 버튼의 재삽입을 막아 observer가 반복 생성하지 않게 한다. `restore()`도 생성한 그림만 제거한다. 기존 그림이 있는 버튼의 교체·실패 복원 경로는 그대로다.

`ftue`/`home`/게임/저장/정본/원격/게시본/원본 www/ZIP은 수정하지 않았다. 동적으로 만든 새 꾸미기 버튼은 기존 observer가 발견한다. 이미 삽입한 버튼에는 직계 그림이 있으므로 다시 생성하지 않는다. 닫혀서 분리된 노드의 listener/map 정리는 기존 `refresh`가 담당한다.

## 입력·출력

| 항목 | SHA-256 |
| --- | --- |
| 정확 입력 `menu-assets-v1.js` (5,897 bytes) | `5203984478d75b930d5a8ac193d60a459232b2810849c6a20c1f77fe9e4ac5ac` |
| **최종 후보 (6,741 bytes)** | **`12d24796029a739d20335a47d3bfd2c3c9b86c08b809ab8098c5647204ed63b5`** |
| 대조한 정확 `ftue.js` | `ccacd37f443b301920b1f883ffe5c555228c77372993db2a20c2982d013f1e38` |

`manifest.json`에 전체 경로·해시·스타일 근거를 기록했다. `exactsource/menu-assets-v1.js`는 변경하지 않은 정확 원본 복사본이다. 원본 대비 최종 diff 하나만 `patch/`에 둔다. 이전의 한 줄 대상 등록만 한 실험은 `history/target-only-finding.json`에 실패 원인·해시만 남겼으며 인수용 후보가 아니다.

## 확인 범위

원본 대비 선언한 다섯 국소 치환 지점이 각 한 번씩만 적용되고 이를 역치환하면 정확한 원본 바이트가 복원되는지 확인했다. 실제 `ftue`의 버튼·클릭 연결, 실제 v7 stylesheet의 22px 버튼 아이콘 규칙, 새 경로의 대상 제한·장식 속성·텍스트/클래스/onclick 비변경·실패/복원 조건을 소스로 대조했다. `node --check` 종료 코드 0이다. 결과는 `verification/result.json`에 있다.

**이는 소스 조건과 JS 구문 확인이다.** 새 테스트 suite·DOM fixture·브라우저 렌더 검사는 추가하지 않았다. 최종 브라우저에서 그림·배치·클릭까지 검수됐다고 표시하지 않는다.
