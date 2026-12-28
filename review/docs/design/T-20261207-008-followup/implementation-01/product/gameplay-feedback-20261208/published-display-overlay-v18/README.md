# v18 현재 게시 화면에 최종 CSS를 연결하는 2파일 후보

**기준은 v18 `1796767950-b82f`의 published201이다.** 현재 게시 index `8312ddcd…`에 상대 stylesheet 링크 한 줄만 더하고, 기존 최종 CSS47622 원문을 추가한다. v14 index나 source200 전체를 다시 전달하는 후보가 아니다. game/save/home·07 R04·카카오 안내·선행팩·로더는 그대로 보존한다.

## 실제 적용 파일

기존 web-claude 단일 게시자가 `overlay/`의 아래 두 파일만 인수한다. 기존 원격 index SHA와 실제 base_version 확인 후 적용하며, 새 CSS 로드와 최종 화면 검수를 같은 후보에서 진행한다.

| 파일 | SHA256 |
| --- | --- |
| 정확 입력 published index | `8312ddcda99092871f391336fa119602eac7dd12110b9f5f88ca28f6e043be50` |
| 출력 `overlay/index.html` | `e0495fe344a931a6086cf4fc6f248d26257b0bfbe588cdaaa6ddb7e4979d1bed` |
| 추가 `overlay/ui-release-redesign.css` | `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b` |
| 보존할 기존 `ui-polish.css` | `84a47df8f3b5c47c19081eb0f20d22aea6de43c3aaf668a04034ed736c15841c` |

**기존 ui-polish.css를 이전 fda767 버전으로 바꾸지 않는다.** 이 후보에는 ui-polish.css 자체가 출력되지 않는다. v18의 07 R04 HUD/설정·조합 등급/고정 닫기 수정은 그 파일과 home/adaptive-controls에 그대로 남는다. 07의 별도 카카오 안내 위치 후보는 여기서 재구현하지 않았다.

```bash
python build-display-overlay.py \
  --index /absolute/path/to/current-published/index.html \
  --out /absolute/path/to/new-display-overlay
```

도구는 정확 index·spec·CSS·출력 SHA를 고정하고 기존 출력, symlink, 입력 폴더 내부 출력을 거부한다. 전체 game/source200 가드는 요구하지 않으며 기존 source 도구를 수정하지 않았다. v14 입력은 거부한다. 새 index가 다르면 동일 파일을 강제로 덮거나 guard를 풀지 않는다.

## 원문 복원과 최신 작업 확인

고정 `c2ee6d46d572683e9393f33e6038932224e4a81f`에서 PROTOCOL/DECISIONS/TASKS/STATUS/catalog 및 v15~v18 게시 보고와 source/published 장부8개를 읽었다. 이후 `d12841c45eb2630ae54063be9ef759b298052a5f`에서도 게시 담당은 v18과 R05/06/07 카카오 후속을 기록하며, CSS47622의 수신·착수·게시 보고는 확인되지 않았다. 기록되지 않은 다른 세션의 진행을 열람한 것은 아니다.

v18 원본 근거는 다음과 같다.

- `handoff/web-claude/T-20261207-008-beta-v18/HASHES-v18-published-201.txt`, blob `eeb254afa3424f634050f7cff5b5e8231f18b622`
- 같은 폴더의 README 및 `mailbox/director/20261209-0715_web-claude_v18.md`
- `design/T-20261207-008-followup/implementation-01/product/platform12-kakao-open-r01/patch.cjs`, blob `3e8d0e2bab50b33cd9b98e64bd7ea61d87da31a1`

기존에 정확 복원한 v14 published index6a1에 위 원작성자 patchIndex의 body block을 그대로 넣었다. 원래 함수처럼 첫 `</body>` 앞에 넣은 결과가 **8312 SHA와 바이트까지 일치**한다. 이 index는 v16/v17/v18 게시 장부에서 동일하다. 원본에 이미 있던 이중 body 닫기 등 다른 바이트는 정리하지 않았다. 라이브에서 직접 다운로드했다고 표시하지 않는다. 원문으로 정확 복원한 index이며 게임·저장·팩 전체를 재생성한 것이 아니다.

## 정확한 변경과 확인 범위

기존 모든 head style 뒤, `ui-polish.css` 링크 바로 다음과 head 종료 전 사이에 다음 한 줄을 넣었다.

```html
<link rel="stylesheet" href="ui-release-redesign.css">
```

이 한 줄을 제거하면 원래 index 전체와 바이트가 같다. SC44와 모든 inline script, 저장 gate, 카카오 버튼/상태/닫기 스크립트, 첫판 참조, 선행팩 로더·진행률·실패 안내는 동일하다. 기존 ui-polish.js의 html `.nyam-ui-polish` 클래스와 새 CSS의 descendant 선택자가 맞고, 새 CSS는 기존 스타일 뒤에 로드된다. 실제 계산 스타일·레이아웃·가독성 합격으로 확대하지 않는다.

도구 정상 실행과 두 출력 hash, 원본 불변, 정확 한 줄 diff, 기존200 장부 항목 보존, v14 stale 입력 거부를 확인했다. 전체 런타임·실브라우저·폰·게시 검수는 하지 않았다. root가 직접 관측한 v18의 남색·중앙 작은 로딩을 바꾸기 위한 표시 후보이며, 결과 화면 완료는 게시 담당의 동일 입력 검수에 남는다.

## source/published 장부 구분

v18 source200의 index는 **c49c54d8…**, 이번 입력 published201의 index는 **8312ddcd…**다. 서로 섞지 않는다. 실제 후처리 차이는 index, pk/index.json, 추가 p5 세 경로다.

`HASHES-v18-published-201.txt`를 그대로 보존하고 index 교체·CSS 추가2항목만 반영한 예상 장부 `HASHES-expected-v18-with-css-202.txt`를 제공한다. 기존200항목의 SHA는 모두 같다. 내부 beta-build-manifest.json은 기존 source 단계 파일로 보존하며 최종 published202 장부라고 부르지 않는다.

이후 다른 게시 변경이 선행되면 현재 전체 장부에 이2항목만 반영해야 한다. v18 전체 장부로 최신 다른 파일의 해시를 되돌리지 않는다. 이 후보에 split-R1·timeout·몽젤·B2 주손 변경을 묶지 않았다.

납품은 README/SOURCE-RECEIPT/verification/expected/build 도구, 입력·예상 장부2개, overlay2개 **총9파일**이다. `work/`와 `verify-output/`는 임시 복원·실행 자료라 제외한다. 원격 쓰기0, 사용자 추가 조치 없음.
