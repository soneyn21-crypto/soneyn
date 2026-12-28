# T008 · 07 UX/UI 기술 HUD + 설정 정리 R01
2026-12-09 · 사용자 00:06 직접 지시, 기존 T-20261207-008. 격리 표시 후보이며 web-claude만 통합·게시. 이전 수락 HUD ZIP SHA256 84456b21526584edb8fc17561774c46e3bee30a70d4a536da663264807ec37dd 재기준. R3 구매차단 및 오래된 전투 정본은 포함하지 않는다.

## 적용
- v10 source200: index `c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133`, controls `a3b206f77fcccaf22f53e70bea28da9041c2eec9e4f6031f40cdfc937a54412c`, game `ed37fe516b1ac6741893a1f61782cee408808f550f25da4c915e7313f153b266`.
- 00:32 게시 보고 v13 source200, version 1796743863-0295: index 동일, controls `6bf93ce68535e36019e844697573780fced67068635a651f81e15d18e81b2e74`, game `73f7c5cb9951a18bc09d68fefdfcd748a2a1e6b6edd27558ed3eda15a6bb15c4`. 최신 기능 보존. v10은 요청받은 재현용이고 현재 게시본을 v10으로 되돌리지 않는다.
- `node apply.cjs --base /exact/source200 --out /new/isolated-www --profile v13` (v10 또는 auto 가능). 전체 파일명과 SHA256 200개 완전 일치, 장부 자체 SHA도 고정. 원본/전달 도구 내부 출력·이미 존재하는 출력·심볼릭 링크·다른 입력·중복 적용 거부. 외부 설치 불필요.
- 변경 예정 3파일: adaptive-controls.js, ui-polish.css, beta-build-manifest.json. 원본 game/home/index/save/팩/SC 순서 그대로, 내부 내용 199파일 장부와 외부 200파일 SHA256SUMS 재생성. 출력 controls v10 `542994cd77cdb7bf3c6005b172a3f035064d78a49a541696a1d505121cbb7067`, v13 `e1c866ff94c3f76494a0fa556c268f6855421f934b6ddaa35db5d0fcc53c7345`; CSS append `6e76bf6d459267c298340589a2efe7a5dc71394b941a6a3881a4ef32e3e71866`. split 후처리 runtime201 위에서 실행하지 않는다. 기존 director CSS 브리지 및 split-R1 실패복구를 보존. 이후 최신 입력은 작성자와 정확 재기준; 가드 풀지 말 것.

## 표시 변경
- 기술 준비/대기/충전 글자 상태, 좁은 버튼 단축 상태, 넓으면 기력·소모량/쿨타임. ARIA/tooltip/더 보기 상세: 이름, 보유 기력, 소모량, 쿨타임, 자동 여부. psReady/castPS/dispatch/기하/활성 정책 불변.
- 기존 sndPanel 한 번 호출 후 동일 DOM 노드를 이동. **소리**: BGM, 효과음/세부, 새 효과음, 음소거. **화면**: 프리셋(기존 cross-setting 동작 유지), 안내, 그래픽, 큰 글자, 흔들림/번쩍임, 감상, 피해 숫자, 성능. **조작**: 진동, 조합 알림/확인, 자동 조합/기술. 저장 관리·닫기 하단 유지. 원래 바인딩, 입력/클릭, 세부 패널 및 저장 키 그대로.
- 13 QA 2351 감사: 간식 방향 fd_dn/up(M.fup)과 최종 간식 축하 길이 fl_d/short/full/long(M.finLen) 두 행만 조건부 숨김. 설치된 fruitless API의 신규 일반판 기본 홈 및 active 무과일 일반전에서 숨김. 과일 legacy 이어하기의 실제 전투 및 daily/tower/bench 등 별도 모드는 보존. M.fup은 drawCombo 위치에도 사용되므로 값 초기화/삭제 금지. M.finLen 기존 동작도 유지. 전투·간식 음향은 공유 카테고리, 진동·번쩍임 등은 무과일에도 유효하여 보존. 무과일에서는 두 안내 문구만 전투/보스·궁극기로 정리. 새 효과음 세부 선택창은 10 원작성자 범위로 변경하지 않음.
- **주손 상태 정직하게 처리**: B2 hand runtime(기존 `nyam_fbqa_control_hand_v1`, 실제 `nyac_hand_settings` 및 left/right)은 v10/v13에 아직 통합되지 않음. 이 버전에서 미연결 문구를 표시하고, B2 소유자가 실제 노드를 붙이면 조작 제목 바로 아래로 그대로 이동. 기존 선택/저장 실패/동작/제스처 처리 유지, 가짜 버튼이나 새 키·배치로직 추가 없음. B2 자체 최신 전투 연결은 총괄/11/web-claude 재기준 필요. 이 후보만으로 좌우 조작 기능 출시 주장 금지.

## 검사 및 다음
실제 실행 107개 (TEST-RESULT.json). v10 원본 home/controls SHA 및 v13 소유자 패치 재구성 두 원문 SHA 완전 일치, sndPanel 동일 확인, 상태·가드·원본 DOM 노드/핸들러 대역 검사. `node test.cjs [EXACT-SOURCE200]` 재현 도구 포함. 전체 200파일 디렉터리 미제공으로 CLI 전체 조립 및 실제 CSS·게임 브라우저/실폰 미실행. 
web-claude: 최신 source 가드→Node 문법·테스트→812×375/667×375/375×812·큰 글자·노치·회전, 기술 상태/자동 및 실제 발동/차감 동일, 설정 3그룹 스크롤·슬라이더·프리셋·저장 관리·닫기·재개, legacy 행 복귀, 기존 B2 연결 후 좌우 주손/저장 실패. 최신 CSS와 loader 복구 함께 보존, 실제 source/runtime 장부·브라우저 화면·수신 SHA ACK와 13 검수. 게시/사용자 행동 요구 없음. T005 보류, 원본 삭제/공개 배포/추가비용 없음.
