# 최신 게시 index에 최종 표시 CSS만 연결하는 2파일 후보

**최신 확인 게시 v14 `1796744664-77cd`의 정확한 split index를 보존하고, CSS 링크 한 줄과 최종 CSS 한 파일만 추가했다.** game/source200 전체를 재조립하지 않는다. 기존 저장 R03·첫판 A/R06·선행팩·SC·로더 함수는 그대로다. 원격 쓰기·게시·실제 브라우저 검수는 하지 않았다.

## 즉시 인수할 파일

`overlay/index.html`과 `overlay/ui-release-redesign.css` 두 파일이 실제 전달물이다. 기존 동일 링크 게시 담당이 최신 게시 index 해시를 확인하고 적용한다. 아래 도구는 정확한 index만 입력으로 받아 이 두 파일을 새 디렉터리에 재현한다.

```bash
python build-display-overlay.py \
  --index /absolute/path/to/current-published/index.html \
  --out /absolute/path/to/new-display-overlay
```

| 항목 | SHA256 |
| --- | --- |
| 정확 입력 published index | `6a1f4cd4af0a19206b20b24e0e6e825bdc96ceb4594fea216c8baaff1cbfabb1` |
| 출력 index | `d29f9f844a34a703bbe61e6127f677b1e11fdd0fa2d57d44434bcef99b875489` |
| 최종 CSS 원문 | `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b` |

입력 SHA, spec SHA, CSS SHA, 유일 앵커, 출력 SHA를 고정한다. 기존 출력·symlink·입력 폴더 내부 출력을 거부한다. 입력이 바뀌면 guard를 풀지 않는다. 기존 v11 전체 source builder의 game 해시 조건을 수정하거나 우회한 것이 아니라 **게시 index 한 파일에 대한 별도 정확 입력 도구**다.

## 입력을 확인한 방법

최신 기록을 확인한 main은 `eafaa6c7524ff59daa572da0beba519770577db2`다. 게시 담당 STATUS는00:45 v14를 기록한다. 게시 보고·장부와 저장 패치 원문은 고정 커밋 `0242aa3c96f16a31d4cc15e12c12147d5402b3f6`에서 읽었다.

- `mailbox/director/20261209-0045_web-claude_T-20261207-008_v14-published.md`
- `handoff/web-claude/T-20261207-008-beta-v14/README.md`
- 같은 폴더 `HASHES-v14-published-201.txt`
- `product/platform12-save-safety-r03-v13/patch.cjs`의 실제 patchIndex/gate

이미 읽은 정확 R1 index c046의 여섯 변경을 역대조해 옛 게시 split index a214를 정확 복원했다. 여기에 원작성자의 저장 gate를 그대로 넣은 결과가 게시 장부의 **6a1f4cd4와 바이트 SHA까지 일치**했다. 라이브에서 직접 다운로드했다고 주장하지 않는다. 원문으로 정확 복원한 게시 index다. game·home·save·pack 전체를 재생성하지 않았다.

최신 확인 기록에는 새 CSS의 원작성자 수신 완료/동일 작업 착수 보고가 아직 없었다. 게시 담당의 기록되지 않은 세션 활동을 열람한 것은 아니다. 인수 직전 기존 단일 게시 담당의 최신 base_version과 index를 확인한다.

## 정확한 변경과 CSS 순서

기존 모든 head style 뒤에 있는 `ui-polish.css` 링크 바로 다음, `</head>` 앞에 상대 경로의 아래 한 줄만 들어간다.

```html
<link rel="stylesheet" href="ui-release-redesign.css">
```

검사 결과 기존 style 끝 < ui-polish 링크 < 새 CSS 링크 < head 끝 순서다. 원본 ui-polish.js가 html 요소에 붙이는 `.nyam-ui-polish`와 새 CSS의 descendant 선택자도 일치한다. 원본 ui-polish.js에는 새 stylesheet를 뒤에 주입하는 코드가 없다. 기존 글자/disabled/성장창 대상의 구체 선택자와 important 보정은 검토된 최종 CSS47622 원문 그대로다. 이는 소스 순서·선택자 확인이며 브라우저의 실제 계산 스타일/가독성 합격은 아니다.

추가한 링크 한 줄을 제거하면 입력 index와 모든 바이트가 같다. **SC44, inline 저장 gate, 첫판 및 영웅 스크립트 참조, 선행팩 경로·로더·진행률·오류 콜백은 그대로다.** 이 후보는 split-R1이나 timeout 수정까지 포함하지 않는다. 기존 v14 게시 index는 R1 전 계열이며 해당 별도 변경과는 같은 게시 담당이 대조해 조립한다.

## 장부 경계

실제 변경 목록은 index 교체와 CSS 추가의2항목이다. `expected.json`에 이전/이후 SHA를 기록했다. 제공한 실제 v14 게시201장부에서 이 두 항목만 반영한 예상 장부는 `HASHES-expected-v14-with-css-202.txt`다. 나머지 기존200항목의 SHA는 같다.

이202장부는 **v14 전체가 그대로일 때의 예상값**이다. 이후 v15 등에서 game이나 다른 파일만 바뀌고 index는 같을 수 있다. 이 경우 두 파일 overlay는 index guard로 판단하되, 현재 게시 장부에2항목을 반영해 전체 장부를 다시 만들어야 한다. v14 전체 장부로 최신 다른 파일의 해시를 덮지 않는다. 기존 `beta-build-manifest.json`은 원래 source 단계 자료라 이번 index-only 전달에서는 바꾸지 않았다. 이를 최종 게시202파일 장부라고 취급하지 않는다.

## 검수와 다음 담당

도구 정상 실행1회, 두 출력 hash, 입력 불변, 단일 링크 제거 역대조, SC44/inline 코드 보존, CSS 위치 및 두 장부의 정확2항목 차이를 확인했다. 전체 게임/실브라우저/폰/라이브 렌더 검수는 하지 않았다. 실제 네트워크에서 CSS가 로드되는지, 사용자 지적4화면과 가로 전체 키비주얼 로딩이 최종 결합본에서 어떻게 보이는지는 기존 web-claude 담당이 확인한다.

납품은 README·SOURCE-RECEIPT·verification·expected·build 도구·입력/예상 장부2개·overlay2개, 총9파일이다. `work/` 복원 사본과 `verify-output/` 중간 실행 출력은 제외한다. 기존0013 인계에 덧붙이며 사용자 추가 전달이나 새 승인을 요구하지 않는다.
