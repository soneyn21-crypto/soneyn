# T008 07 · v15 R04 HUD/설정 재기준 + 조합 등급 탐색 R01
사용자 직접 위임. 실제 게시 v15 1796751391-0822 source200 장부 5368257352a17cdf5e2880760adc2641ca0a88d150ae5905e6e06cf95e129d67. v14에서 game/home/내부 장부 3개만 변경. v15의 VIS04 및 확률 보기 R02 보존. 기존 07 R03은 역사 보존하고 이 정확 가드 사용.

## 실행
```bash
node design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-recipe-r04-v15/apply.cjs --base /verified/v15-unsplit-www --out /work/07-v15-both-www --variant both
```
hud (기존 HUD/설정만), recipe (조합만), both (권장, 두 수정 함께). 각 variant는 같은 원본 v15 source200에서 독립 생성, 서로 재적용 금지. 200개 경로/해시 고정, 입력 불일치/분할 201/기존 출력/링크/중첩 거부, JS 구문·변경 허용 목록·원본 불변·출력 해시 검사. 새 source200과 외부 SHA256SUMS 출력. 기존 게시자에게 실제 인수 후 기존 선행팩·총괄 CSS47622 연결을 유지하여 후처리. v15 실제 live 파일에 이 source builder를 돌리지 않는다. 이후 game/save/index 등이 바뀌면 정본 소유자와 재기준.

## 출력 SHA256
hud:
- adaptive-controls.js e1c866ff94c3f76494a0fa556c268f6855421f934b6ddaa35db5d0fcc53c7345
- ui-polish.css 3af43eb85b37be2178d608f67669418e95a167c42ec599f7363fa29804355a4d
both:
- adaptive-controls.js e1c866ff94c3f76494a0fa556c268f6855421f934b6ddaa35db5d0fcc53c7345
- home.js ae3b299700a6818b41613102b1e27f2abc96c683dbbb356c94ad5c27a90e834d
- ui-polish.css 84a47df8f3b5c47c19081eb0f20d22aea6de43c3aaf668a04034ed736c15841c
recipe:
- home.js ae3b299700a6818b41613102b1e27f2abc96c683dbbb356c94ad5c27a90e834d
- ui-polish.css 7430ec0341b38429cde99c6b900a0aecb86d43c0f424f017ac8af0afde6d5af4
beta-build-manifest.json은 새 조립 시 재생성. game 4434d671dca9a79aa90fc4e617cc0ecfaed0c09b57b283e826244b8678e7d5e9, save 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1, index 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d, data/first-journey/모든 다른 파일은 그대로. R03의 기존 controls/CSS 출력은 hud에서 정확 동일.

## 조합창
- 사용자 전달 실제 6410px/345px는 14부 실측값. 한 결과 등급 선택기(폭 부족을 피하는 네이티브 select)로 한 등급의 원래 레시피 행만 표시. 기존 목표가 있으면 그 등급, 아니면 만들 수 있는 등급, 다음 신수 우선. 선택은 열린 창 내 redraw에만 유지, 저장하지 않는다. 비밀 목록 노출 규칙/정렬/카드·코인 조건·등급명 GN/확률 문구 그대로.
- firstPractice/확률 details/목표/연성/전체 보기·가능한 것만/일괄 실행 기존 노드와 핸들러를 이동·보존한다. '모든 등급에서 만들기' 명시, 필터와 일괄 범위 별개. 연습 바로가기는 스크롤만. 첫 연습의 가상 재료·무지급·fpExit→#ok 동작 그대로. 빈 필터 안내. 새로운 레시피·경제·save 키 없음.
- 닫기 #ok 원래 노드를 고정 상단에 이동. 본문만 스크롤. 기존 #xb 핸들러/CLOSE/ESC는 유지하고 중복 버튼만 숨김. home.js 변경은 recipePanel 함수 내부만, 그 밖 전체 바이트 동일, 기존 bind와 practice 호출 원문 동일. game.js 변경 0.
- Chromium headless 시험 화면 812×375,667×375,375×812 × 보통/큰 글자 6/6. 합성 행 25개를 재현한 합성 입력, 대표 원본 CSS+총괄 CSS 일부, 실제 납품 helper/CSS SHA 일치. 등급 5→6, 스크롤 끝에서도 #ok 위치 동일, 연습 버튼/일괄 stub/등급 유지/빈 필터/닫기 실제 click 확인. 상세 rect는 EVIDENCE.json. 실제 6410px 감소량이나 전체 게임/실기 검사라고 주장하지 않는다.
- 실제 동일 후보에 web-claude/13이 첫 연습 완료와 무지급, fpExit, 등급 선택/목표·연성 redraw, 가능한 것만, 잠금 경고 및 일괄 조합 범위, 확률 보기, 닫기 스크롤 상하·회전/노치/큰글자와 폰을 확인. F2 저장 보류/지인 초대 보류·T005 유지. 실제 수신/게시/독립 QA 미확인. 주손 기능은 기존 B2 미연결 그대로.
