# T008 · 07 기술 HUD + 설정 정리 R02 / v14(R03) 가드
사용자 직접 지시: R01 기술 버튼 개선 승인, 과일 없는 판 설정의 레거시 옵션 숨김, 소리/화면/조작 3묶음. 06 drawBg 업무는 오배정 정정으로 제외. 현 게시 v13 장부 + 12부 R03의 정확한 출력 3개를 입력 계약으로 사용한다. 아직 v14 실제 게시를 확인한 것은 아니다.

## 적용 (한 줄)
```bash
node design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-r02-v14/apply.cjs /verified/v14-unsplit-www /work/07-r02-overlay handoff/web-claude/T-20261207-008-beta-v13/HASHES-v13-source-200.txt
```
Node 내장 모듈만. R03 적용 후 내부 장부를 다시 생성한 정확 source-200에서 실행. split/후처리된 index, v10/v11/v13 또는 다른 game/source는 거부. game/index/save와 나머지 197개(내부 장부 제외) 실제 파일 해시, 경로, 파일수 및 내부 장부의 199개 항목을 대조한다. 입력 읽기 전용, 새 폴더에 3개 변경파일+receipt만 출력. 소스 원문·다른 파일은 덮어쓰지 않는다. source에 합친 뒤 내부 장부/외부 장부 재생성→기존 게시자 선행팩 후처리→브라우저 검수. CSS 추가 경로가 이미 다르면 이 도구를 강제하지 말고 정본 소유자가 접점을 재기준할 것.

## 정확한 보호 해시 (SHA-256)
- game.js: fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f
- index.html: 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d
- save.js: 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1
## 출력
- adaptive-controls.js: 477ceca3fa2b2d7e1826c19332c3019a0b5cdfdd45ef621a77c936c17f4cbf53 (17115 bytes)
- home.js: 3348e2e8d6d0dc909d67fde48366cfb139a852a247dc039ea715fcd2204cbf14 (137600 bytes)
- ui-polish.css: b50656f245c6e2d25705ce4d901acf9b126a75b8e229dae66e7a71419c2f6f6d (16933 bytes)
game.js, save.js, index.html, adaptive-layout.js, adaptive-combat.js, data.js, first-journey-beta.js 변경/출력 없음. 06 맵 및 08/11/09 lifecycle와 동작 접점 충돌 없음: 이 도구는 game.js를 쓰지 않는다. 다만 다른 game 해시는 엄격히 거부한다.

## 설정
- 소리: 기존 볼륨, 범주별 효과음, 새 효과음 선택, 음소거. 화면: 프리셋, 안내, 그래픽, 큰 글자, 흔들림/번쩍임, 조합 알림, 감상, 피해 숫자, 성능 측정. 조작: 진동, 자동 기술, 자동 조합, 모두 만들기 확인, 저장 관리 및 주손 위치.
- 과일 모듈 활성 일반전 또는 새 fruitless 정상 홈에서만 fd_dn/fd_up(간식 방향), fl_d/fl_short/fl_full/fl_long(최종 간식 축하 길이) 행 전체 hidden+inert+display:none. 기존 실제 과일/특수전은 그대로 표시. M.fup/M.finLen 값과 기존 bind 및 oninput/onchange 원문, ID 모두 유지. 과일 최종 연출은 기존 game.js finStart(G.blend)와 fruitless suikaTick 차단을 대조. 전투·간식 소리 범주 자체는 삭제하지 않음. 진동/전투 소리의 표현만 상황에 맞춤. 저장 관리/보호/조합 확인 등 의미 있는 기능 유지.
- 정확 v13/v14 adaptive-controls에는 기존 B2의 controlHand/preference/nyam_fbqa_control_hand_v1 및 배치 연동이 없다(adaptive-layout도 legacy). 표시만 변경하라는 지시를 지켜 현재는 주손 왼손/오른손 연결 예정 문구와 ny07_hand_slot만 제공한다. 가짜 토글/새 키/새 배치 없음. B2 실제 조작이 통합되면 기존 nyac_hand_settings를 ny07_hand_slot으로 이동, 안내 제거, 기존 키/핸들러/배치 그대로 사용. 현재 활성화 완료 아님.

## HUD
R01의 준비/대기/충전 문구와 폭에 따른 축약, aria/title 상세, 더보기 기력·소모·자동 상태. 기존 발동 가능 판정/누름/자동/쿨다운/강화 복구/영웅 이동/첫 연습과 R06 안내를 건드리지 않는다. 기존 R3 구매 차단을 다시 합치지 않는다.

## 자체 검사
정확 v10 controls/home 원문과 v11 hero+first-A+R06 변경을 재구성해 v13 장부의 controls 6bf93ce6…/home 26c53146… 및 CSS fda7672e…와 바이트 SHA 일치. 동일 소스에 실제 변환 적용, 43/43 순수 표시·조건·원문 보존 검사. 전체 v14 CLI와 브라우저/실기기 미실행. 실제 적용 시 두 JS 구문, 출력 고정 해시, 원본 전수 불변 재검사. 별도 QA는 812×375/667×375/375×812/큰 글자에서 기술 상태·잘림·설정 섹션·슬라이더/닫기/재진입·레거시판·저장 R03 회귀를 확인. 실제 주손 기능은 기존 11/12의 연결 뒤 검수. 사용자 재전달 필요 없음.
