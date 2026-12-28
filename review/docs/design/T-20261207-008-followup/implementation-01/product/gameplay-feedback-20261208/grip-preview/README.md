# 조작 위치 검토도

**최종 adaptive-layout.js의 `computeGrip()` 직접 계산 결과**를 보여 주는 오프라인 단일 HTML과 정확한 좌표 도식이다.

소스 SHA256: `b7ce06f4e7d7aff4cd920049280f46af0b6a37daeaa9cc393134c4c0d68b7b31`

검토 도구: **grip-preview.html**. 다른 파일이나 인터넷 연결 없이 열 수 있다. 가로/세로 화면, 왼손/오른손, safe area 가정, 엄지 사용영역 후보, 눈금을 바꿔 볼 수 있다. SVG·2배 크기 PNG·원본 계산 JSON 내보내기를 포함한다.

## 보여 주는 것

- 실제 함수가 반환한 전장·HUD·양쪽 조작 영역·버튼 사각형을 그대로 사용한다.
- 가로는 주손 쪽 소환/합성, 반대편 기술/강화와 중앙 전장을 표시한다. 세로는 주손 쪽 하단 주요 4개 버튼군을 표시한다.
- 원래 정밀도의 좌표로 도형을 그린다. 표와 도식의 숫자 표시는 소수 첫째 자리이며 JSON에는 원래 값이 남는다.
- 주요 4개 `summon/merge/skill/upgrade`는 **48 CSS px**, 보조는 **44 CSS px**를 구분해 검사한다. 보조 48 미만은 별도로 표시한다.
- 버튼과 전장, 버튼끼리의 사각형 중첩 및 safe bounds 이탈을 계산한다.

**실제 게임/휴대폰 검수가 아니다.** CSS px를 Android dp나 Apple pt와 같다고 간주하지 않는다. 엄지 편안함·도달 범위·전투 가림·터치 성공률을 실측하거나 인증하지 않았다. 게임 UI의 글자/큰 글자 가독성과 저장 유지도 이 도구의 검사 대상이 아니다.

## 설계 가정

Safe area는 켜기/끄기를 선택할 수 있으며 켠 경우의 값은 다음과 같다. 특정 기기의 측정값으로 제시하지 않는다.

| 방향 | top | right | bottom | left |
|---|---:|---:|---:|---:|
| 가로 | 0 | 44 | 21 | 44 |
| 세로 | 47 | 0 | 34 | 0 |

옅은 타원/점선은 **엄지 사용영역의 설계 가정**이다. 실제 가림 면적이나 편안한 범위로 판정하지 않는다. 가로는 두 엄지 후보 영역, 세로는 선택한 주손 후보 영역을 표시한다. 표시를 끄면 실제 계산된 UI 사각형만 볼 수 있다.

## 대표 4개

모두 위 safe area 가정을 적용했다. PNG는 같은 SVG를 Inkscape로 2배 해상도에서 렌더링한 파일이다.

| 도식 | SVG | PNG | 전장 계산 크기 |
|---|---|---|---|
| 가로 812×375, 오른손 | grip-812x375-right.svg | grip-812x375-right.png | 477.28×218 CSS px |
| 가로 812×375, 왼손 | grip-812x375-left.svg | grip-812x375-left.png | 477.28×218 CSS px |
| 세로 375×812, 오른손 | grip-375x812-right.svg | grip-375x812-right.png | 351×389 CSS px |
| 세로 375×812, 왼손 | grip-375x812-left.svg | grip-375x812-left.png | 351×389 CSS px |

4개 PNG를 실제로 열어 도형·주손 좌우 반전·한국어 레이블·범위 표시를 확인했다. 이는 도식 확인이며 실제 게임 화면 확인으로 세지 않는다.

## 검증과 한계

- 812×375 / 667×375 / 568×320 / 375×812 / 360×640 × 주손 좌우 × safe area 유무, **20조합 계산 검사 20/20 통과**.
- 모든 조합에서 주요 4개가 48 CSS px 이상이다. 해당 최종 배치의 보조 버튼도 48 이상이었으나 도구의 보조 검사 기준은 44로 분리했다.
- 모든 조합에서 버튼/전장, 버튼/버튼 사각형 겹침 0. 버튼의 safe bounds 이탈 0.
- 실제 단일 HTML의 스크립트를 제한된 DOM에서 실행하여 선택 UI 변경 4회와 SVG의 x/y/width/height가 `computeGrip()` 결과와 일치하는 것을 확인했다.
- 실행 중 네트워크 API 호출 0, SVG 외부 리소스 참조 0. HTML은 연결을 막는 CSP를 포함한다.
- **실제 브라우저/CSS 검수 미완료.** Chromium 실행 시 `/usr/bin/chromium` 래퍼가 가리키는 `/usr/lib/chromium/chromium` 실제 바이너리가 없어 실패했다. 네트워크 설치 없이 기존 로컬 Inkscape 1.4로 SVG/PNG를 완성했다.

`preview-verification.json`에 범위·검사 결과·실패한 브라우저 실행 조건·파일 해시가 있다. `geometry-scenarios.json`은 20조합의 실제 함수 반환값이다.

## 재현 파일

- `layout-source.js`: 위 해시의 정확한 읽기 전용 스냅샷.
- `source.json`: 소스 경로·해시·계산 메서드·단위·검수 범위.
- `preview-template.html` / `preview-core.js`: 단일 HTML의 편집 가능한 소스와 순수 SVG 생성 함수.
- `build-preview.cjs`: 담당자가 확정한 소스 해시와 일치할 때만 단일 HTML 생성.
- `render-preview-offline.cjs`: 제한 DOM 계산/선택 확인 후 로컬 Inkscape SVG→PNG.
- `render-preview.py`: 실제 Chromium이 존재하는 환경에서 사용할 수 있는 별도 브라우저 렌더 경로. 이 환경에서는 실행 실패했고 성공 검수로 세지 않았다.

`grip-preview` 디렉터리에서 실행한다. 제한 DOM 파일은 기존 독립 QA 경로를 사용하며, 다른 배치에서는 `NYAM_GRIP_DOM_FIXTURE`로 지정할 수 있다.

```bash
node build-preview.cjs ../choice-controls/overlay/adaptive-layout.js b7ce06f4e7d7aff4cd920049280f46af0b6a37daeaa9cc393134c4c0d68b7b31
node render-preview-offline.cjs
```

계산 소스가 바뀌면 새 해시를 확인한 뒤 다시 생성한다. 전투 게임 코드만 바뀌고 layout 해시가 같으면 이 도식의 계산 입력은 그대로다. 이 작업은 `grip-preview/` 안에만 작성했으며 게임 원본·overlay 원본·계정 저장을 수정하지 않았다. 공개 배포나 원격 쓰기는 수행하지 않았다.
