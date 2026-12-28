# T008 CORE60 R01 — v16 전투 구조 실험 패치

2026-12-09. 주형님 직접 위임한 보조 컨트롤타워의 새 배정. 기존 T008, codex-home 단일 game 작성, web-claude 단일 통합·게시, 13 독립 검수 지휘 유지. **격리 실험용 코드 제작완료, 실제 200파일 CLI·전체 전투 측정·게시·실기 미완료. F2 NO-GO와 기존 stage1/2 경계 유지.** 02 새 첫60초 수치 명세 수신 전 HP/속도/확률/코인/보상/저장/스킬 수치 확정 없음.

## 실물과 정확 입력
- 게시자 v16 1796766994-e330, main d0597f0752531be734eb452a9616017bdb30925f의 handoff/web-claude/T-20261207-008-beta-v16/HASHES-v16-source-200.txt. 비분할 200 원본만 입력. published201 금지.
- 기존 실제 원문/변환으로 game 32bb7c90→e76130df→265b4ca5→73f7c5cb→fba506d8→4434d671 일치. v16 game SHA256 4434d671dca9a79aa90fc4e617cc0ecfaed0c09b57b283e826244b8678e7d5e9. controls a3b206f7→영웅 자동·수동→first-A 변환 후 6bf93ce68535e36019e844697573780fced67068635a651f81e15d18e81b2e74 일치.
- apply.cjs game 20개 및 controls 6개 유일 anchor 적용. 역변환 두 파일 원문 완전 동일. JS 구문 컴파일 2/2, 수정 controls 재검사 및 CLI/측정기 구문 컴파일. 게임 출력 b8c2743ab89d538dcc520225f7c9bd5f84e3b0ba271e891c097bf108b7d39477 (259031B), controls 출력 e747927961b6665efda3190914fa0b71160b3c2c4b0d6df71e2e7a2082eafd68. apply SHA256 dbe4eacf491a4f0269d1005a0b3192ca7bf6a1eef10c8ead2b171bd6af6fc2e8. apply blob/measure 최신 main에서 수신 확인할 것.
- apply: 200 전체 실제 파일 SHA 검증, 파일/심볼릭 링크/변조/다른 버전/중복 적용/기존 출력/입력 내부 출력 거부. 새 stage에서 2 JS만 바꾸고 내부 manifest files 199개 재생성, 외부 NEW.SHA256SUMS 작성. off 모드는 200파일 원본과 바이트 일치하는 복사본만 만든다. trial 모드에서 런타임 config 미지정/false일 때 기존 함수 분기를 사용한다. 전체 runtime off parity는 measure의 별도 비교 대상이며 아직 실측 전.

## 구현 및 02 연결 계약
1. smartSum은 활성 판에서 유료 summon만 호출. 자동 tick은 자동 소환 설정을 켠 경우 소환만 하고 forgeAuto/mergeAll을 호출하지 않는다. 만석 시 자동 합성/자동판매 대신 무차감 거부. 기존 비용 증가 및 일반 소환 경로 보존.
2. 같은 ID 직접 드래그 합성만. 혼합 영웅 2별 자동 승급은 실험판에서 차단, 동일 별 및 기존 등급·잠금·결과 카드 검사 유지. mergePairs는 실험판 조회 시 카드 자동해금 없는 순수 조회; mergeAll 거부. 직접 실제 소비 때만 +1, 별 승급 기존 +1, 위치 이동 별도 기록. arrange는 기존 점유 유닛을 옮기지 않고 대기 유닛이 들어갈 빈 공간만 1회 검사/채움. 만석 대기 유지. 신수 조합의 기존 별도 경로는 변경하지 않음.
3. manualSkillIndex(0..2)를 지정하면 그 직업 기술 하나만 기존 자동 발동에서 제외, 더 보기의 해당 직업기술 버튼을 수동 발동으로 전환. 요청은 현재 판/직업/대상/쿨다운 검사 후 다음 정상 heroTick 1회 소비. manualCooldown 양수 값 지정 시 해당 기존 기술의 재사용 시간만 대체. 미지정이면 기존 cd 유지; 기본 index null로 훅 비활성. 기존 기력 궁극기와 구분, 기존 효과/타수/피해 그대로. 새로운 주 HUD 버튼 위치는 07/기존 통합 담당 검토 후 연결.
4. fixedSummons 배열 길이가 최초 N회. 기존 유효 보유 덱 ID(일반 소환 허용 등급, u65 제외)만 지정 가능. 유효 소비 전 nsum 기반, 카드 없음/잘못된 ID는 비용/RNG 소비 전 거부. 고정 선택 동안 forgePick/pickDeck 호출 생략(후속 RNG/연성 분포는 다를 수 있음), 정상 비용/putUnit 유지. cardsByRound: 다음 라운드 번호에 id,label,description을 갖는 서로 다른 3개 항목 지정 시 기존 wave 종료 경계에서 3택 모달 1회, 선택/건너뛰기 기록만; 효과·획득·보상 미정으로 없음. 실제 수치/카드 효과는 02 계약으로 별도.
5. config는 신규 판 시작 시 복사, test 빌드 + startR1 + M.runs=0 + 일반 신규 미재개 판에 한해 활성. tower/daily/bench/resumed 및 다른 빌드 배제. per-run WeakMap의 이벤트/선택/요청으로 저장 스키마 및 영구 권한 변경 없음. 실제 계정·라이브에 config 주입 금지. 런타임 중간에 규칙 전환하지 않고 새 격리 판으로 비교. 기존 12 R03+VIS, u65 차단, first-A 학습 래퍼, 기존 영웅 조종, 확률/저장/UI 외피를 유지. stage2 정상판 drag-count 수리는 여전히 별도이고 이번 core 조건부 집계와 이중 적용 금지.

## 실행
1. 원본/출력 부모 경로 실제 확인 후 `node apply.cjs EXACT_V16_WWW NEW_CORE60_WWW trial`. 원본 복사 대조는 별도의 새 출력에 `node apply.cjs EXACT_V16_WWW NEW_OFF_WWW off`.
2. 동일 실제 v16과 trial을 사용하여 `node measure.cjs HARNESS_DIR EXACT_V16_WWW NEW_CORE60_WWW NEW_RESULTS.json config-template.json`. HARNESS_DIR은 기존 release-blockers-20261208/independent-qa/source/next-verification/whole-run 경로(원래 runtime-harness.cjs 및 native Canvas 환경). 실제 사용자 브라우저/저장 금지; host 부팅 실패하면 우회하지 않고 보고.
3. 기본 두 seed 941/2173 × v16·trial-off·core60 × 뽑기만·의도 플레이 = 12회. 같은 초기 GR seed, 같은 소환 기회, 60 가상 프레임초 1배속. 의도 정책은 실제 Canvas pointerdown/move/up으로 가능한 동일쌍 합성 및 근거리 바깥/원거리 안쪽 빈칸 배치, 실제 기력기술 버튼, 설정된 경우 수동 직업기술. 카드 모달은 비교용 선택/건너뛰기(현재 효과 없음). 적 생성→kill 수명 원자료 P10/P50/P90, 미처치·미관측 우측검열, 활성 wave 시뮬레이션 시간 빈 전장 비율, 동시 적, 실제 유효 행동 수/종류, 소환 자동합성 증가분, 원시 생성·소환·GR 기록, trial-off parity. 카드 선택은 전투 유효행동과 분리. 같은 seed가 같은 실제 RNG 소비/웨이브를 의미하지 않으며 기록 차이를 함께 출력. 실제 수치/결과 미작성(200 원본 회수 대기).

## 검수 근거 및 남은 경계
- 기존 소스에서 변경 함수·helper를 추출하여 대역 실행: 기능21건 통과(소환/만석/자동/조회/합성/별/이동/대기/고정소환/직업기술/3택 등). 첫 22건 중 off smartSum fixture 1건은 harness에서 mergeCount를 빼먹어 ReferenceError; 원래 smartSum과 패치 off의 동일 stub 보완 비교 별도 4/4(쌍 유무×코인 유무). 전체 게임 25회 통과로 표현 금지.
- 발췌 검사는 실제 원문 함수와 합성 fixture. 정확 200 실파일 조립/CLI, 동일 host 12회, 브라우저·양손·회전·정지/복귀/메뉴 교체 직전 수동기술 요청·3택 UI 및 save/정산은 미실행. 기존 F2/SAVE-05/06 차단 및 실폰 QA 유지. 새 게임 후보가 먼저 나오면 이 exact-v16 도구 강제 적용 금지, codex-home이 함수별 재기준하고 전체 해시 고정.
- 다음: 02 수치 명세→codex-home 기존 정본과 비교/격리 시험→web-claude 로컬 후보 조립→13 독립 검수. 기존 stage1 저장 원본 회수와 독립. 자동 게시·추가 비용·Play 등록·본편 병합 없음. T005 보류.
