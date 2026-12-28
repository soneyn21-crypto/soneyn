# T-20261207-008 · 로딩·홈·성장 정보 UI 수정 후보

## 현재 인수 대상

**최종 CSS는 `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b`다.** 전체 실행 파일은 `delivery-r3/v10/www`와 `delivery-r3/candidate-B/www`에 각각 201개다. `work/`, `delivery/`, `delivery-r2/`의 앞선 출력은 검토 이력이며 인수 대상이 아니다.

실제 변경은 **새 CSS 파일 하나, index의 head에 stylesheet 연결 한 줄, 실제 파일 장부 갱신**이다. 추가 JavaScript·콜백 래퍼는 없다. 기존 파일 200개 중 index와 장부 외 **198개를 바이트 그대로 보존**했다. 게임·조합·구매·보유·저장·스킬·주손 설정·전투 좌표/입력은 바꾸지 않았다.

두 출력은 기반이 다르다. 현행 v10의 UI만 비교하려면 `v10`, 강화 복구·수동 조작·주손 B2와 함께 검토하려면 `candidate-B`다. v10 출력을 최종 B로 부르거나, 이 로컬 제작을 게시 완료로 처리하지 않는다.

| 입력과 용도 | 입력 index SHA256 | 출력 index SHA256 | 보존된 game SHA256 |
|---|---|---|---|
| 기존 v10 200파일 | c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133 | e108466420d1b7533ea564614e6f048d5d6d196ed4072824c783cbc246025321 | ed37fe516b1ac6741893a1f61782cee408808f550f25da4c915e7313f153b266 |
| v10 UI + 최종 B 200파일 | f158ed6c7b837a035c0c9c0b036c0cfe0169c0eaeb05d75f6ee7f826af5e41e3 | 3416ae0092f6d1e8fc6a889b48230dd464d55d7199bf346ffc00566efeb7c71e | 32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda |

출력 manifest SHA256: v10 `76db7b98cd90126540974a38781946342f3d0b22c2c9f5b2bcfe7ec12807e45d`, B `ecd141c43798fa0c7f85df6bf55589f3d7a33e8ef0d848656c94a66b74769c7a`. 각 manifest는 자기 파일을 제외한 **200개 실제 파일**을 기록한다. 입력 v10의 오래된 manifest는 입력 폴더에서 수정하지 않았다.

## 직접 확인한 실물과 원인

사용자 첨부 `image(20261208-142830).webp`(재화), `143252`(전투력), `143304`(사냥터), `143326`(성장)을 직접 열었다. 기존 `gfx/nyam-beta-cover.webp` 원화 1000×563, 인수된 `04_UI`의 민트 주행동·크림 보조행동·크림 팝업 PNG 3장도 직접 열었다. 원본 UI PNG는 색과 표면 참고로만 사용했고 새 CSS에 큰 비트맵 버튼을 늘려 붙이지 않았다.

| 지적 | 확인된 원본 근거 | 이번 후보의 변경 |
|---|---|---|
| 재화 글씨가 작고 두꺼움 | index의 전역 .45px stroke, Jua 기본 상속, `ui-polish.css`의 재화 11px/700. 번들 `a/f.woff2`의 face는 fc-scan에서 Jua Regular로 확인됨 | 숫자·정보를 시스템 sans 13px/500으로 지정, stroke/그림자/합성 굵기 제거. 재화를 읽을 공간이 있는 2열로 배치하고 40px 높이 flex 가운데 정렬 |
| 전투력 글씨·아이콘 치우침 | 원본 `.pow`는 inline-block 계열이고 label·b·아이콘이 서로 다른 크기/기준선을 가짐. 총괄의 기존 라이브 측정도 block/align-normal로 확인 | 44px 높이 flex, label 14px·숫자 18px, 20px 독립 아이콘 상자. 수동 top/translateY 보정 없음 |
| 사냥터 지역·받기의 기준선 차이 | home.js `stageAnim()`은 DOM `.ihud`와 `.bank`를 각각 top 10px/8px로 만들고 받기에 Jua 및 반복 이동 애니메이션 적용 | 두 상단 요소의 top과 최소 높이를 동일화. 정보는 시스템 글꼴, 진행 막대 보존. 받기 가능 상태는 민트 테두리로 표시하고 글자가 계속 움직이던 애니메이션 제거 |
| 성장 글씨·가격이 뭉개짐 | 캡처 대상은 전투 `.row`만이 아니라 char.js의 **`.wpn/.pskc .qt/.qb`**. 기본 b/em 굵기와 `.b small`의 opacity .92도 잔존 | 실제 성장 구조에 48px 아이콘/가변 정보/76px 가격 열 적용. 이름 15px·정보/가격 13px, 가격 버튼 48px 이상. disabled 상태·핸들러 유지, 가격 글씨 opacity 1. 두 재화 가격도 76px 안에서 줄바꿈 |
| 남색 로딩과 작은 가로 그림 | index의 로딩은 남색 배경, 너비 최대 560px, 짧은 화면에서는 이미지 최대 300px | 키비주얼 원본을 viewport 전체 cover 배경으로 배치하고, 전경에는 contain으로 캐릭터·구워진 로고 전체를 보존. 진행률은 얇은 크림 패널, 동적 안내/오류는 별도 행 |

재화·전투력·사냥터 라벨·성장 글씨는 **DOM 텍스트**다. 사냥터 Canvas는 별도로 DPR(상한 3)을 적용하며, 이번 정보 글씨 문제를 Canvas 해상도 원인으로 단정하지 않았다. `ui-polish.css`는 이미 일반 stroke를 제거하므로 원본 stroke만을 현재 문제의 유일한 원인이라고 하지 않는다.

원본의 `border-image`는 `#h_go`에만 확인됐다. 성장 버튼이 nine-slice 때문에 뭉개졌다고 확정하지 않는다. 일반 버튼의 이미지 테두리를 명시적으로 제거하고 같은 padding/line-height/가운데 정렬을 적용했다. 기존 고급 뽑기권 아이콘의 hue-rotate는 의미색을 유지하기 위해 남겼다.

작은 정보용 시스템 글꼴은 기기별 실제 fallback이 다를 수 있다. 이번 변경은 Jua Regular의 장식 제목과 정보용 글꼴을 분리한 것이며, 모든 기기의 최종 글리프 선명도를 검수했다는 뜻은 아니다.

## 로딩과 동작 보존

가로 비율이 1000:563인 원화를 812×375 같은 더 넓은 viewport에 빈틈 없이 채우면 배경 일부 crop이 필요하다. 이번 후보는 **배경 cover + 전경 contain**을 사용한다. 원본 비트맵을 자르거나 수정하지 않으며, 전경 원화·정보 글자에 blur나 강제 비율 변형을 적용하지 않는다. 배경에는 옅은 크림 색만 중첩한다. 최종 광폭 로딩 원화와 일관된 구도는 기존 04/07 후속 인수 항목이다.

새 CSS는 ui-polish 다음 head 링크로 추가돼 런타임 JS가 클래스나 원화를 나중에 붙일 때까지 기다리지 않는다. `SC`, packed fetch, 실제 바이트 진행률, `lb/lp`와 `_pk`로의 이름 전환, 원본 `msg/shErr`, 12초/45초 안내, 새로고침 안내는 원문 그대로다. 원본에는 별도 재시도 버튼이 없으므로 재시도 버튼을 새로 구현했다고 하지 않는다.

동적 `pkmsg/pkerr`는 원래 fixed 위치 대신 grid의 별도 행에서 보인다. 진행률을 가짜 시간으로 만들거나 오류를 숨기지 않는다. 기존 load의 숨김/제거 동작을 덮는 `display:...!important`도 없다.

기존 `ui-polish.js/.css`, 그 적용 receipt와 modal add-on은 수정하지 않았다. `.nyac`에 대한 새 규칙은 글꼴·굵기·색·표면뿐이며 위치/크기/입력 영역 선언이 없다. B의 controls `131f6a5f…`, layout `b7ce06f4…`, adaptive-combat `c24ed39f…`를 그대로 보존한다.

## 확인 결과와 남은 인계

`VALIDATION.json`: **31/31 통과**. 정확한 두 입력의 200파일 inventory, index의 한 줄 역변환, body/SC/모든 JS 원문 보존, 201파일 출력 및 장부 대조, 재실행 무쓰기, 알 수 없는 입력·충돌 출력·symlink 거부, CSS 구조 구분자와 변경 범위를 확인했다. Python builder 구문 검사도 통과했다.

이 결과는 CSS 엔진의 기하/폰트 렌더링 검사와 다르다. 이 작업 환경에는 CSS 의미 파서·실행 가능한 브라우저 본체가 확인되지 않아 **실제 글리프 정렬, 812×375/667×375/375×812 실화면, 큰 글자, 터치, 실제 폰, 네트워크 실패/재시도는 미검증**이다. `review-preview/`는 기존 검수 담당이 최종 CSS와 실제 DOM으로 별도 구성 중인 정적 화면이며, 게임·구매 실행 검수와 구분한다.

독립 코드 검토에서 발견한 disabled 가격 자식 opacity .92는 1로 수정했다. 무기 승급의 진주+보석 두 재화 가격에 남은 nowrap도 정확한 small 선택자에서 해제하고 최대 너비 100% 안에서 줄바꿈하게 했다. 색상만으로 계산한 대비와 실제 작은 글씨 렌더링 검수도 구분한다.

다음 담당은 기존 총괄/단일 게시 담당 web-claude다. 해당 출력의 정확한 CSS/manifest로 로딩→홈→성장→전투의 동일 브랜드와 작은 글씨를 실제 브라우저에서 비교하고, 그다음 기존 독립 QA가 큰 글자·가로 모달·정상 구매 가능/불가·회전/주손을 같은 빌드에서 확인한다. 이 폴더 작성자는 원격 기록·게시·원정본 수정·새 task/mailbox 생성 없이 인계한다. 사용자가 지금 별도로 전달할 것은 없다.

## 재현

필요한 도구 파일은 `apply_candidate.py`, `known-inputs.json`, `ui-release-redesign.css`다. builder SHA256은 `219a6457328bf256c45ae61406c32846251dc09a5a4aff0ccf357e3c043924d9`다. 알려진 전체 입력 inventory만 허용하며, 다른 최신 정본에 임의로 index를 덮어쓸 수 없다.

```sh
python apply_candidate.py \
  --source /workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/v10-bridge/work/candidate-B/www \
  --output /workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/ui-release-redesign/delivery-r3/candidate-B

python validate_candidate.py
```

같은 결과가 이미 있으면 쓰기 없이 `already_applied`로 끝난다. 입력의 파일 하나라도 다르거나 출력이 충돌하면 중단한다. 각 `apply-result.json`에는 201개 결과 파일의 정확한 크기·SHA256과 검증 범위가 있다.
