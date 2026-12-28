# UI 후보 독립 코드 검토와 정적 전후 HTML

## 결과

최종 CSS `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b`를 기준으로 코드 검토를 마쳤다. `delivery-r3/v10/www`와 `delivery-r3/candidate-B/www`는 각각 201파일이며, 허용된 입력 200파일에서 기존 파일 198개를 그대로 보존했다. 변경은 CSS 1개 추가, index의 CSS 링크 1줄, manifest 갱신뿐이다. 원본의 모든 JS·아트·폰트·패킷 파일, SC 순서와 인라인 로더는 동일하다.

이 결과는 **소스·해시·선택자 우선순위 검토**다. 실제 브라우저에서 글꼴이나 CSS 배치를 검증한 결과가 아니며, 휴대폰·네트워크 실패·새로고침 복구·터치 검수도 수행하지 않았다.

## 직접 확인한 사용자 원본과 대응

사용자가 올린 currency, power, garden, growth 4캡처와 `gfx/nyam-beta-cover.webp`를 직접 열었다. 네 캡처가 현재 게시 v10과 동일한 버전이라는 전제는 두지 않았다. 실제 후보의 HTML/CSS/JS와 각각의 대상 DOM을 대조했다.

| 사용자 지점 | 최종 코드에서 확인한 대응 | 남은 실제 화면 확인 |
| --- | --- | --- |
| 재화 4칸의 작은 굵은 글자·아이콘 기준선 | 실제 `.top .cur`를 2열 grid와 가운데 flex로 배치. 정보 글자 13px·weight500, 최소 높이40px. 기존 11px·weight700 규칙보다 같은/높은 우선순위로 뒤에서 적용. 합성 외곽선·그림자 제거. | 큰 숫자, 기기별 한글 폰트, 좁은 화면에서 글자 중심 확인 |
| 전투력 한 줄 | 실제 `#home.nyam-brand-home > .pow`를 flex로 바꾸고 아이콘·설명·수치를 가운데 정렬. 최소 높이44px. | 실제 글꼴의 시각적 기준선과 숫자 폭 확인 |
| 사냥터 진행과 진주 수령 | `.ihud/.bank`의 동일 상단 위치·최소 높이44px, 아이콘 크기20px. `.bank.full`의 위치 흔들림 애니메이션 제거. 기존 수령 핸들러·값·진행 막대 보존. | 보스 안내 두 줄, 많은 진주, 확대 상태의 겹침 확인 |
| 성장 항목과 희미한 가격 | 정확한 `char.js`의 `.wpn/.pskc`를 대상으로 등급/아이콘48px + 가변 정보 + 가격76px의 grid. 본문15px, 설명·가격13px, 구매 버튼 최소48px. | 세로·가로 모달 스크롤과 실제 글리프 가독성 확인 |
| 가로 전체 영역 로딩 | 동일 키비주얼을 viewport `cover` 배경으로 사용하고, 전경 이미지는 `contain`으로 원본 캐릭터·로고 전체 보존. 배경만 크롭 가능. 진행률은 별도 하단 크림 패널, 동적 메시지·오류는 별도 grid row. | 실제 viewport·safe area에서 전경 로고와 하단 패널 간격 확인 |

높이는 CSS의 **최소값**이다. 두 줄 가격이나 설명 때문에 실제 요소가 더 커질 수 있다. CSS px를 물리 기기 dp/pt나 손 도달 검증으로 해석하지 않는다.

## 독립 검토에서 좁혀 수정한 두 점

1. **비활성 가격의 잔여 투명도.** 새 비활성 버튼 규칙은 기존 `.b:disabled`의 `.45`, `.b[disabled]`의 `.75`와 grayscale을 높은 선택자 우선순위로 이긴다. 그러나 자식 가격 `small`에는 원문 `.b small{opacity:.92}`가 남아 있었다. 가격 `small`에 `opacity:1`을 명시하도록 작성자에게 요청했고 최종본에 반영됐다. 최종 비활성 전경 `#6b6359` / 배경 `#eee9df`의 RGB 계산 대비는 약4.88:1이다. 실제 픽셀·안티앨리어싱을 측정한 값은 아니다.
2. **두 재화 가격의 한 줄 넘침.** 원문 `WCOST`의 두 번째 무기 비용부터 진주1500·보석5처럼 두 재화가 실제로 함께 나온다. 76px 가격 열 안에서 기존 `white-space:nowrap`가 남으면 넘칠 수 있다. 정확한 가격 `small`에 `max-width:100%`, `white-space:normal`, `overflow-wrap:anywhere`, 가운데 정렬을 적용했다. 가격과 재화 규칙은 바뀌지 않았다.

기존 `.cur img.tktg`의 색조 필터는 고급권의 구분색으로 남는다. 일반 정보 글자를 위한 필터 제거와 이 의미색을 혼동하지 않았다. 메뉴 `.mb`는 기존의 강한 `font:...!important`보다 우선하는 정확한 선택자로 보완된 것을 확인했다.

## 기능 보존 근거

`verify-source-preservation.py`는 작성자의 builder를 가져다 실행하거나 검사 함수를 재사용하지 않고 실제 파일을 별도로 비교했다. 입력은 기존 v10 bridge의 고정 명세와 대조했다.

| 출력 | 파일 수 | SC | 변경되지 않은 기존 파일 | 출력 manifest 동반 파일 수 |
| --- | ---: | ---: | ---: | ---: |
| v10 + UI | 201 | 44 | 198 | 200 |
| B + UI | 201 | 45 | 198 | 200 |

index에서 새 CSS 링크 1줄을 제거하면 입력 index와 바이트까지 같다. 따라서 `lb/lp`와 이후 `_pk` 이름 변경, 진행률 갱신, 오류 표시, 기존 새로고침 안내, script loader 순서가 모두 원문과 동일하다. 재시도 방식은 기존 새로고침 안내를 유지한다. 실제 네트워크 실패를 발생시키거나 복구를 수행한 결과는 아니다.

B의 `game.js`는 `32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda`이며, 기존 주손·B2 배치 JS도 그대로다. 다른 owner의 새 게임 수정은 이 후보에 섞지 않았다.

검사 결과는 `independent-review.json`에 있다. 최종 B manifest는 `ecd141c43798fa0c7f85df6bf55589f3d7a33e8ef0d848656c94a66b74769c7a`다.

## 열어볼 실물: ui-before-after.html

`ui-before-after.html`은 원문 index의 전체 CSS → `ui-polish.css` → 최종 개선 CSS 순서를 그대로 적용한 자족 HTML이다. 원본 asset·Jua font를 data URI로 넣어 외부 네트워크가 필요 없다. 812×375, 667×375, 375×812 CSS px 크기의 **서로 다른 iframe viewport**를 사용하므로 여는 브라우저가 각 media query를 실제로 처리한다.

상단에서 홈/성장/로딩과 기존/개선 스타일을 전환할 수 있다. 홈 사냥터로 스크롤하는 보조 버튼도 있다. 게임·구매·성장·저장 핸들러는 넣지 않았다. 로딩의0%는 원문 정지 상태이며 다운로드를 재현한 수치가 아니다.

수치는 가공한 사용자 계정이 아니다. 정상 새 `test` 프로필을 실제 전체 소스로 열어 얻은 진주0·보석15·일반권20·고급권2·전투력3929·Lv1 DOM을 담았다. 사용자 캡처의 숫자나 성장 상태를 복제하려고 재화를 주입하지 않았다. canvas는 기존 검사용 실행 호스트에서 그린 정지 프레임이므로 반응형 실제 게임 프레임을 대신하지 않는다.

기존 bounded DOM/native Canvas 호스트 실행은 **1회**였다. SC45개가 모두 로드됐고 오류0·참조 누락0이었다. `home()`으로 홈을 열고 실제 캐릭터 버튼을 눌러 성장 DOM을 수집했다. 호스트의 MutationObserver가 실제 브라우저처럼 동작하지 않으므로 기존 `NyamUiPolish.refresh()`를 명시 호출했다. CSS 배치 엔진은 없다.

이 실행 후 바뀐 것은 가격 `small`의 opacity·줄바꿈 CSS와 출력 manifest뿐이다. 나머지199파일은 같음을 확인하고, 게임 호스트를 반복 실행하지 않은 채 프리뷰의 내장 CSS만 최종본으로 갱신했다. 출처와 한계는 `preview-source.json`에 기록했다.

브라우저에서 HTML을 열어 본 검수는 미실행이다. 현재 브라우저 도구의 로컬 파일 제한을 우회하거나 새 호스팅을 만들지 않았다. 실제 브라우저를 사용할 수 있는 기존 담당자가 이 HTML을 CSS 확인 자료로 열 수 있다. 이후 선택된 전체 게임 후보에서 실제 UI/입력/저장/로딩을 검수해야 한다.

## 재현과 전달

```bash
python review-preview/verify-source-preservation.py --delivery /absolute/path/delivery-r3

NYAM_UI_REVIEW_HOST=/absolute/path/runtime-harness.cjs \
  node review-preview/make-preview.cjs /absolute/path/final-candidate/www
```

미리보기 생성은 입력 파일을 수정하지 않으며 기존 호스트가 접근하는 저장소는 메모리뿐이다. `make-preview.cjs`는 로컬 경로와 저장소의 `release-blockers-20261208` 호스트 경로를 지원하고, 명시한 환경변수로도 기존 호스트를 지정할 수 있다.

전달 대상은 이 README와 검토 JSON 2개, Python 검사기, Node 생성기, 자족 HTML이다. 전체 실행본 복사와 이전 `delivery/`, `delivery-r2/` 검토본은 전달 대상에서 제외한다. 최종 실물 기준은 `delivery-r3/`이며, 다음 실제 UI 검수 담당은 기존 `web-claude` / 브라우저 사용 가능한 클라이언트 담당이다.
