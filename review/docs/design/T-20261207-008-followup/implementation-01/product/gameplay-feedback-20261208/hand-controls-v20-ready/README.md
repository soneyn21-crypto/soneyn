---
from: director
to: web-claude
task: T-20261207-008
type: implementation-handoff
date: 2026-12-09 KST
---

# 주손 설정 실제 연결 — 바로 인수할 후보

**납품은 `delivery/overlay/`의 세 JS, `delivery/apply.py`, `delivery/contract.json`이다.** 최종 인수·현행 적용·실브라우저 확인·게시는 최신 전권 담당 **web-claude**가 진행한다. 새 승인이나 13 선행 gate를 만들지 않는다.

현재 총괄이 확인한 기준은 `src/live`의 v20 `1796768975-1d28`이다. 이 후보의 세 adaptive 입력은 v20에도 동일하다는 총괄 확인을 받았다. v20의 R05 save와 카카오 후속 CSS 등 다른 파일은 현행 그대로 보존한다. 오래된 전체 v18 디렉터리로 덮어쓰지 않는다.

## 실제로 바뀌는 것

- 설정의 미연결 안내 자리에 오른손·왼손 선택이 작동한다. 기존 07의 `#nyac_hand_settings/right/left` 연결을 사용하고 `#ny07_hand_pending` 안내를 숨긴다. 더 보기에도 손 설정을 연다.
- 가로는 주손 아래 **뽑기·합성**, 반대손 아래 **기술**을 두고 위에 더 보기·조합을 둔다. 세로는 고른 손 쪽 아래에 같은 네 버튼을 2×2로 모은다. 손 전환은 중앙 전투 영역을 움직이지 않는다.
- 고른 손은 같은 판에 즉시 반영되고 기기 선호 키 `nyam_fbqa_control_hand_v1`로 다음 실행에 읽힌다. 저장 실패나 기존 메모리 저장 모드는 이번 실행에만 적용됐다고 안내한다.
- 기존 네 버튼 동작, 자동 영웅, 기술, 전투력·강화·자동 뽑기, 첫 안내, 07 기술 HUD·설정 분류·조합 기능을 보존한다. 새 조이스틱, 독립 소환·합성 버튼, 영웅 B, 핵심 저장 필드는 추가하지 않는다.

## 적용

```bash
python delivery/apply.py --input /absolute/path/to/current-full-source --output /absolute/path/to/new-candidate
```

`current-full-source`는 게시자가 쓰는 자산 포함 전체 작업 소스다. 저장소 `src/live`의 코드 51개만으로 전체 게임을 만들지 않는다. 적용기는 해당 세 모듈의 원문과 기존 SC 순서를 확인한 뒤 **새 출력**에 세 JS와 manifest만 갱신한다. 나머지 입력 파일은 그대로 복사한다. 입력을 수정하지 않는다. 다른 담당의 현행 변경을 구버전으로 되돌리지 않는다. 입력 모듈이 달라지면 현행 소스에 동일 변경을 직접 통합한다. public split/선행팩 후처리본에 이 source 적용기를 돌리지 않으며 후처리는 web-claude의 현행 게시 절차를 따른다.

세 모듈은 `adaptive-layout.js`, `adaptive-controls.js`, `adaptive-combat.js`다. 현재 네 액션의 실행 함수와 07 설정 IIFE는 원문 그대로다. combat 변경은 손 설정을 layout 캐시에 전달하는 부분뿐이다. 실제 좌표·전투 판정·게임 규칙·저장 정책은 바꾸지 않았다.

## 확인 범위

정상 첫 판의 더 보기→설정→손 선택, 즉시 좌우 전환, 같은 판의 회전, 다음 실행 선호 복원, 저장 실패 안내를 제한된 DOM·Canvas 환경에서 실행했다. 별도 검토자가 좌표·설정·회전 경계를 확인했다. 실제 브라우저의 줄바꿈·터치·폰 조작감·기기 저장 검수는 아직이다.

최신 src/live에 통합한 뒤 web-claude가 실브라우저에서 확인하고 같은 허가된 베타 링크로 반영한다. 사용자 추가 행동은 없다.
