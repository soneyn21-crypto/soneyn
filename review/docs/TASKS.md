# 작업판 (TASKS)

| 작업ID | 제목 | 담당 | 상태 | 비고 |
|---|---|---|---|---|
| T-20261207-001 | 통로 검증: web-claude ↔ director (메시지+PNG 양방향) | web-claude, director | 완료 (2026-12-07 20:02, 양방향 해시 일치) | tests/T-20261207-001/ |
| T-20261207-002 | 통로 검증: web-claude ↔ codex-home | web-claude, codex-home | 완료 (2026-12-07 22시, 양방향 해시 일치) | tests/T-20261207-002/, mailbox/codex-home 역방향 ACK |
| T-20261207-003 | 기존 자료 통합: 각 담당자 보유 원본·가공본 회수 → assets/collected | 전원 | 인계 (director 3ZIP 실물 확인; web-claude 10ZIP SHA10/10 수신 보고) | director 직접3ZIP363410360B·이미지933출현/877고유 조사 유지. web-claude1219 보고는 수신자10ZIP 확인이며 director 직접10ZIP 검증으로 합치지 않음. v5 맵/장비/VFX 연결과 정상발사 오류 수정 후보는 T008 asset-integration/v5-fix/. 전 원화 게임적용·4K·과거자료 전수 완료 아님 |
| T-20261207-004 | 판매 후보 분류(게임 전용과 분리) | web-claude | 보류 | 003 완료 후, 사용자 승인 필요 |
| T-20261207-005 | 이벤트 자동화 가동: asset-check(토큰 0)·claude-mailbox(즉시 실행) 워크플로 | web-claude, director | 보류(사용자 귀가 후 인증; 이벤트 수정 검증 완료) | e0a7a57: push probe 성공→workflow_run 인식/admin 검사 통과. worker47955312992는 인증값 미전달로 모델 시작 전 실패; CLI4/4·조건11 통과. Secrets/호출 한도/권한 검사 유지, 실제 처리 완료 아님 |
| T-20261207-006 | 유닛 공장 명부(units.json) 실제 유닛으로 채우기 | director | 인계 | 활성60 spec 명부·원본대조 게시; 에셋1 실제수신/승인정본 대응 대기, 재제작 발주 아님 |
| T-20261207-007 | 공통 동작 프리셋·단일 game 통합 | codex-home, director | 인계 | 기존6상태·8프리셋 보존; codex-home 단일작성자 지정 직접 인계, Q04 실제 입력/미커밋delta 및 ACK 대기 |
| T-20261207-008 | 전체 게임 마스터·선택목표/성장/커스/모드 연결 | director, web-claude | 진행 (조합형 실행 후보 조립; 기존 링크 게시·실기 미완료) | 최신 사용자 '과일 빼도 되니 오늘 베타·메인캐릭터/아이콘·기본시스템' 승인. 견적만 경계 해제; 기존 game 작성자 통합/단일 게시로 조합형 우선. 조합형/에셋 연결 진행과 병행해 R0 home·기력 game·friends-test pack 국소 후보를 전달. 35/52/25 검사 및 재사용 통합36 통과는 코드/대역 근거이며 실제 게시/첫3판 통과 아님. ftue ccacd37f 게시 담당 보고, 총괄1796709209-7a55 새 유저 초기20/2/15·전투 준비/소환3명 관측. R0 홈 저장됨→새 빈판 재현, codex/web 기존Q04에 수정 인계. mkapp helper/motion 후보13/13·정본/AAB 미적용. 시장·지불가치 추가 조사와 기존 시간당 총괄 갱신. design/T-20261207-008-followup/implementation-01/product/director-loop-20261208/README.md. 원본 우선/전면 스타일팩 후속·기존 코디 보존·아트 통일안 인수. design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/README.md. B1 게시/375×812 실기 미검증. 정상무료3판·실기·신수지원/통계/실결제 미완료, 경제r1 off·승인범위·T005 보류 유지 |
| T-20261207-009 | 채팅 정리 전 지식 보존 및 인계 누락 확인 (임시 총괄, T-003 실물 통합과 구분) | gpt-asset2 | 진행(선점: gpt-asset2) | 에셋2/프로젝트 ZIP 확인, 담당별 보존·수신 검증 대기; 삭제 금지 |
| T-20261207-010 | GitHub Actions 즉시 실행 시험 | web-claude | 완료 (asset-bot cadbd60, Claude cd06a92) | tests/T-20261207-010 |
| T-20261207-011 | web-claude 작업 원본 fruit·diag 비공개 보관 → src/c14/ | web-claude | 인계 (director 수신: 39파일 바이트·1,170경로 목록 대조) | mailbox/director 보고(커밋·전체 목록) |
| T-20261207-012 | C11 §4 P01 사망·압력 | codex-home | 인계 | handoff/T-20261207-012 독립 후보 ACK 대기 |
| T-20261207-013 | 통로 검증: claude-code (수신 해시 대조 + 역방향 PNG) | claude-code | 완료 (2026-12-07 21:22, web-claude 역방향 ACK 해시 일치) | mailbox/claude-code, tests/T-20261207-013/ |
| T-20261208-014 | 유닛 디렉팅 묶음 게시(최종합본·스킬/디자인 프롬프트·세계 괴수 후보집) | claude-code | 인계 (총괄 원화 15/15 바이트·SHA256 수신 ACK, 다른 담당 원화 ACK 대기; web-claude ACK·§7.4 저장검토 12-08 06:10) | design/claude-code/unit-directing/, 원화9종 41,896,124B: tech_fail14/processed1, 실사용 승인0; 제안 단계·본편 적용 아님 |
| T-20261208-015 | 시범 제작: 슈거스노우 백호 u53 신규 버전(원화→결재→자세·파츠→VFX→모션→검수) | gpt-asset1, gpt-asset2, codex-home, director, web-claude, claude-code | 진행 (1차 시안 결재 보류 → R1 수정 재제출 대기: gpt-asset1) | design/claude-code/unit-directing/PILOT-u53-백호.md, 옛 버전 보존·본편 반영 금지 |

## T-20261207-008 다음 완료 단위 — 정상 무료 초안과 출시 준비

기존 T008/W-06/GOAL-LOOP와 각 담당의 원래 코드 영역에 붙이는 세부 결과다. 새 task ID·별도 작업큐·전체 게임 사본은 만들지 않는다. 배정은 총괄 결정이며 수신·적용 완료를 뜻하지 않는다. 세부 기준: [design/T-20261207-008-followup/implementation-01/product/onboarding-20261208/README.md](design/T-20261207-008-followup/implementation-01/product/onboarding-20261208/README.md).

| 다음 결과 | 책임자 한 명 | 완료 증거 | 현재 상태 |
|---|---|---|---|
| 비가족 설정·첫 홈·단계 공개·확률 문구 | web-claude | 같은 후보의 일반 계정 첫 입력→정산→성장 화면, 문구/실확률 일치 | ccacd37 문구 게시 보고 인수; 신규 모드 실제 진입/소환 관측; R0 복귀 불일치 수정 필요; B1 modeBtn 국소 후보15/15 인계·실제375×812 게시 검수 필요 |
| 첫 신수 실전 조합·두세 번째 판 재사용·저장 접점 | codex-home | 주입 없는 무료3판의 조합/기술 사용, 지급·정산의 기존 Q04 결과 | R0 준비 저장 계약/reader 감사 인계; 기존 조합 목표/연성·game 단일 작성 유지 |
| Android www 연결·서명 가능한 AAB·설치본 | claude-code | 기존 mkapp 재사용, 실제 native 버전/서명/설치·뒤로가기/백그라운드 결과 | claude-code 기존 PC native/옛 AAB 보고 인수; 최신 비가족 www→build.cjs 재빌드·실기 필요. mkapp 지원 후보13/13 |
| 개인정보·데이터보안·콘텐츠/스토어 초안 | web-claude | 최종 SDK/수집표와 안내 일치, 실제 게임 화면/상품 상태와 등록자료 일치 | web-claude STORE-DRAFTS v0 인수; native/백업/네트워크 사실은 claude-code, 권리 근거는 director |
| 보상 총량·수익 상품 구조·아트/소리/폰트 권리 | director | 기존+신규 공급원 합산, 가격/현행/제안 구분, 승인/권리 출처 연결 | 38출처 기반+시장/지불가치 추가 메모, 7단계40/10 비교안 off; 권리 최종 대조 남음 |
| 동일 후보의 정상 무료·실기 독립 QA | claude-code | 선물→실제사용→강화→재접속·다음판, 중복수령/오류/실기 성능 | 신규 R0 UI 재현 인수, 정상무료3판/실기는 미통과; family·대역 결과를 합산하지 않음 |

완료 회신은 적용 버전·실제 화면·필요한 원본 대조·저장/재실행 결과를 한 번에 묶는다. 초안 뒤 지인 비공개 테스트라는 사용자 의사를 유지하며 콘솔 업로드·초대·공개 출시는 실제 준비 상태에서 별도 처리한다. 신규 외형 리메이크와 남은9종 고유 궁극 제작은 최신 DECISIONS 범위대로 계속하고, 이번 표로 일괄 동결하지 않는다.

## T008/T014 시장 우선 공통 아트 통일 — 기존 작업 후속 (2026-12-08)

사용자 요청: 대중성·성인 고객의 장기 수집/구매 가치를 우선하는 그림체 선택. [시장형 아트 기준과 214행 실물/보완 분류](design/T-20261207-008-followup/implementation-01/asset-integration/style-unification/README.md). 기존 COURT·Hero20 알파·v5 연결의 한 후보 비교에 결합. 원화팀 대표 남녀/초반 몬스터, 에셋2 HUD·맵·VFX, Codex 실제 전투 합성, web-claude 단일 베타 게시, Claude Code 독립 QA. 이미 승인한 신수·스킬·g4 이상 직접 검수, 기존 리메이크/남은9종 궁극, Q04·정상무료·4K·추가과금/공개 배포 제한 유지. 새 큐/승인/적용 완료 없음. 담당별 수신·실제 산출물·기준 화면은 확인 대기.

## T008 출시 범위·비교 연구 후속 — 2026-12-08 15:30 KST

사용자 결정에 따라 원본 게임의 핵심 플레이와 일관된 기본 화풍을 먼저 완성한다. 기존 코디/간식 테마는 보존하고 새 전면 스타일 교체 기능은 출시 후로 둔다. [출시 범위·비교5작·후속 게이트](design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/README.md), [현재 코디 구현 구분](design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/customization-scope.md), [아트 인수/표현 정렬](design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/art-intake-review.md). 기존 기준 장면·파일 공유 담당의 결과를 재사용하며 신규 큐·전체 제작 동결은 없다.

[B1 첫 입력 수정 후보](design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/first-input-fix/README.md)는 web-claude 적용, claude-code 같은 게시본375×812/실기 검수로 연결한다. 실제 modeBtn VM·DOM 대역/소스 계약15/15 및 총괄 재실행 통과, Chromium 실행 파일 부재로 렌더·터치 미실행이다. 소스 검사를 실기 통과로 바꾸지 않는다. codex-home의 Q04/R0·첫신수 실제사용과 기존 Android 최신 www 연결은 계속한다. 수신·게임 적용·사용자 시각 승인 결과는 구분해 한 번에 회신한다.

## T008 오늘 지인 베타 — 2026-12-08 사용자 요청

[오늘 완료물과 담당](design/T-20261207-008-followup/implementation-01/product/today-beta-20261208/BETA-TODAY.md). 사용자 최신 지시로 과일 제거 구현이 허용되었다. 조합형 한 판과 메인 캐릭터·아이콘 적용, 비가족 입구·첫입력·R0/실제저장·결과/성장/재시작을 같은 후보로 확인한다. 여러 디펜스 동시제작은 오늘 범위 밖이다. 게시 web-claude, game codex-home, 모바일/Android QA claude-code, 총괄 실측/국소지원 director. 기존 첫신수 실제사용/아트 기준 작업에 연결하며 새 task ID/병렬 전체 앱을 만들지 않는다.

### T008 같은 베타에 합칠 저장·입구 후보

[today-beta 구현 인계](design/T-20261207-008-followup/implementation-01/product/today-beta-20261208/IMPLEMENTATION.md): v6 1796713173-76df 로더를 보존한 R0 홈 확인, optional en 저장/복원, 명시적 친구용 출력. codex-home game 인수 → web-claude 조합형/에셋과 같은 버전 게시 → claude-code 같은 입력 모바일/Android QA. 최신 과일 제거 허용/캐릭터·아이콘 지시를 보존하며 이전 견적-only로 되돌리지 않는다.


### T008 조합형 실제 통합 후보 인수

[실행 후보·소유자 적용 ZIP과 정확한 상태](handoff/director/T-20261207-008-combination-beta-20261208/README.md). 회수175파일에 과일 없는 보급/소환·합성 모듈과 실제 메뉴15장을 조립했다. 기존 R0/home2e217와 기력/game7b833을 재사용했으며 새 R0 대안을 중복 채택하지 않았다. 코드·팩/자산 검증 완료, 공식 전체185파일 대조·새 Hero20 적용·실제 브라우저 첫3판·게시 미완료. codex-home game 인수→web-claude 동일 기존 링크 게시→claude-code 같은 입력 검수로 이어간다. 새 일반판은 격리fbqa이며 이전 가족/테스터 기록 삭제 없음. 시장 정정과 조합형 선택 이유는 같은 묶음 DIRECTION.md; 기존 T005·추가 비용·승인 외형/스킬과 단일 작성/게시 유지.

### T008 v8 소수정 게시 — 2026-12-08 18:12 web-claude

같은 링크 v8 1796721042-0320: director 1723의 두 소수정 반영(menu-assets-v1.js 12d24796 교체로 꾸미기 dh_theme 아이콘, 빌드 명세 game.js de685/246977 정정). 근거 handoff/web-claude/T-20261207-008-beta-v8/. 로컬 렌더·터치 확인이며 실기기 아님. 다음: claude-code 같은 게시본 실기(노치 safe-area 포함), Android app ID 사용자 결재, pack-load-guard·첫 화면 소팩 분할.


### T008 통합 아이디어42절·최애 보호 경계 — 2026-12-08 총괄

사용자 기획 고민을 전체 검토하고 자유로운 플레이를 표현/개입/규칙 선택으로 구체화했다. 첫 대표작은 동료 애착·조합·각성이 살아 있는 디펜스, 한손 비교/후속 키우기 방향을 유지한다. design/T-20261207-008-followup/implementation-01/product/art-direction-20261208/ideas-review/DIRECTOR-DECISION.md와42절 분류표를 최신 제품 보완 기준으로 연결한다. 신규 task/전체 명부 재작성/세 앱 동시 제작은 없다.

기존 M.goal·M.focusGoal·잠금·물들이기 기능 재사용. 직접 재료 잠금 판정 충돌을 원본으로 재현했고 R1에서 발견한 자동/일괄조합 회귀를 R2에서 함께 수정했다. 후보는 prototype/candidate/goal-protection-r2.patch의 forge.js 두 함수 + game.js goalChain 쌍 변경. 실제 함수16·체험 모델6검사 및 독립 검토, 앞선 시각 후보와 임시 양순서 패치·구문 호환 확인. 라이브/폰/전체 저장 검수는 미완료이며 정본 작성자와 단일 게시자가 최신 파일에서 인수한다. 사용자 안내대로 Claude는 오늘21시 이후 가능; 인계문서는 준비하되 그전 즉시 회신/호출을 선행조건으로 삼지 않는다. 기존 T005 보류·Q04·첫 신수 실제 영구획득/사용·아트 통합·실기 관문 유지.


### T008 · 가로 주력·세로 대응 전장과 한 줄씩 지우는 베타 — 2026-12-08

사용자 최신 방향을 반영해 넓은 전장·분리 조작부·표시/입력 좌표 연결을 첫 우선순위로 올린다. 새로운 task/장르/정식앱을 추가하지 않는다. 이번 홈/첫안내/목표R2/중앙표현의 통합 사본은 새 UI에서 재사용할 실제 선행 결과이며, 기존세로UI 완성이나 가로전투 게시가 아니다.

단일 묶음: design/T-20261207-008-followup/implementation-01/product/beta-polish-20261208/README.md. 순서와 완료선은 같은 폴더의 checklist/BETA-COMPLETION-CHECKLIST.md. delivery/build-candidate.py는 원본 v7+v8 메뉴를 해시 확인 후 새 디렉터리에 정확히 복원한다(192파일). game/forge 쌍 R2와 브랜드/안내를 재사용하고 새 전장에 한 번 연결한다. adaptive-ui/layout-preview.html은 실제 전투·보상·저장 없는 구조 검토본이다.

현재 상태: 후보 통합/함수 검증 완료, 넓은 전장의 실제 렌더/터치/모션 접점/폰·라이브 미완료. 첫 안내24·홈11은 실제 함수와 제한 DOM 검사이며 좌표27·구조 검토본10은 수학/구조 검사다. Codex는 전투 정본, 웹 Claude는 조작부/첫 안내/단일 게시, 독립 QA는 회전·이어하기·입력·저장 경계를 인수한다. Claude의 오늘 사용량은 21시에 재개되며 새 토큰 설정이나 추가 과금을 요구하지 않는다. 지시 수신/21시 자동 실행/게시 완료로 표시하지 않는다.

공유 main 31d1d125의 19:27 튜토리얼 이벤트 후보13검사도 대조했다. 타이머 허위 진행의 재현은 유지하고, 첫 안내에는 이번 first-journey 후보 한 개를 적용한다. 무작위 합성 성공까지 기다리는 대신 실제 조합 패널 확인으로 학습을 연결하는 설계 차이를 README에 기록했다. 두 튜토리얼 후보를 중복 적용하지 않는다. 자동 기술 스케줄러의 실제 통합 검수는 남아 있다.


### T008 실제 가로 전투·세로 대응 연결 후보 — 2026-12-08 20:30 KST 총괄

[실제 구현·검증·재현 입력](design/T-20261207-008-followup/implementation-01/product/adaptive-combat-20261208/README.md). 이전 beta-polish 후보를 기준으로 전장 표시/입력 어댑터와 실제 소환·조합·기술·배속·일시정지 DOM 조작부를 연결했다. 일반 fruitless 판과 이어하기에만 적용하며 기존 논리 경로·점유·경제·저장과 승인 원본을 보존한다. 넓어진 전장에서도 몸체 비율과 P01/투사체의 실제 목표 접점을 맞췄고, 회전 중 미완료 입력·바깥 capture·미세 경계 오차를 고쳤다. 첫 안내·홈·목표 R2·중앙 연출 수정은 동일 후보에 보존했다.

196파일 재조립/대조, 변경 대상 밖 188파일 동일. 코어31·실제 UI25·첫 안내 교차7·표시 패치26·native Canvas 실제 접점28 검사를 통과했으며 범위가 겹친다. 전체 브라우저/폰 플레이·실저장 내구성·게시 완료를 뜻하지 않는다. 기존 링크는 보고된 v8 1796721042-0320에서 새 결과 없음. 단일 완료표 1~4는 실제 연결 후보 단계, 5는 게시 전이다.

Codex는 최신 전투 정본과 8파일의 표시 접점/짝 변경을 대조해 인수하고, 웹 Claude는 같은 후보의 실제 첫 판·회전·조합/기술·정산·이어하기를 확인한 뒤 기존 링크에 게시한다. Claude Code는 동일 입력의 모바일/회전/저장 검수와 Android 연결을 이어간다. 현재 환경 브라우저 미확보를 기록했고 차단된 설치/경로 우회는 하지 않았다. 정확한 입력과 재조립 스크립트를 전달했으며 수신·실행·게시 회신은 아직 없다. T005 보류와 기존 단일 작성/게시권 유지, 21시 자동 실행 약속 없음.

에셋2 FIRST-30-MINUTES 연구와 secretary 20:22 인계를 검토했다. 새 조직/인증 정비를 이번 개발의 선행조건으로 삼지 않고 기존 owner를 유지한다. 실제 첫 조작을 전투에 연결하되 조합 패널 확인은 실제 합성 성공·효과 체험과 별도로 기록한다. 첫3판/첫30분 관찰에서 실제 합성, 효과 인지, 패배 이유, 다음 판 의사를 확인하며 연구의 시간·시장 수치를 냠냠 성과나 임의 통과 기준으로 단정하지 않는다.


### T008 R2 전체 소스 실행·첫 기술·정지 오류 수정과 부서 연결 — 2026-12-08 21:20 KST 총괄

[같은 실행 후보와 증거](design/T-20261207-008-followup/implementation-01/product/adaptive-combat-20261208/README.md). R1 b290ba6d에서 확인한 실제 오류를 고쳤다. 일시정지 중 주인공 탄이 움직여 피해/판정 난수를 진행하는 기존 문제를 재현·수정했고, 적이 없는 첫 기술 안내, 자동/직접 발동 구분, 등급 범례 글자 겹침, 프레임 내 반복 DOM 조회/대입, surf/fault atlas의 적응형 표시 비율을 함께 수정했다. 마지막 항목은 gpt-asset2 20:52 C11 감사의 실물 확인 후 반영이다. 원본 이미지·소리·정상 전투의 수치·소유/저장 규칙은 보존했다.

일반 새 test/fbqa 계정·정상 초기 재화로 전체41개 로드 항목을 실행해 첫 소환/자동합성 → 조합 패널 → 같은 판 회전 → 실제 적에게 기술 → 실제 저장 함수 → 별도 VM 이어하기 → 자연 패배 → 정산1회 → 홈 복귀를 확인했다. 전체13/13, 일시정지22, 출처 부분수정10, 범례6, 실제 atlas9, 코어32/UI25/안내7/표시26/접점28 통과. 범위가 겹치며 전체 소스 호스트도 제한 DOM·native Canvas·가상 시계·메모리 저장이다. 실제 폰/CSS/터치/오디오/저장 내구성/네트워크 로딩의 통과가 아니다. 조합창을 연 것을 신수 실제 조합·영구 획득 성공으로 세지 않는다.

delivery는 beta-polish193파일 입력을 검증해196파일을 복원한다. 변경9개, 그 밖187개 동일. game ed37fe51, adapter b42b19f9, controls a3b206f7, journey b6f2d28b, presentation25178cf1. 같은 입력의 실제 브라우저·폰 검수와 기존 링크 게시가 다음 한 가지다. 최신 게시 보고는 v8 1796721042-0320이며 이번 후보 게시/담당 수신은 미확인이다. Codex 정본 대조 → 웹 Claude 동일 후보 실행·기존 링크 게시 → Claude Code 독립 폰/저장 검수로 이어가며 뒤의 모든 아트·보상 항목을 기다리지 않는다.

사용자가16개 부서 채팅 개설·개별 지시를 직접 확인했고 총괄에게 오류 수정 지시 권한을 명시했다. 실제 R01 조직 원문과 [기존 담당 연결·현재 우선순위](design/T-20261207-008-followup/implementation-01/product/adaptive-combat-20261208/organization/DEPARTMENT-INTEGRATION.md)를 인수했다. 새 부서의 실제 실행 결과 수신은 별도다. 총괄/비서/메일함의 기존 매시간 점검 내용을 갱신했으며 모든 채팅의 실시간 열람·자동 기동으로 표현하지 않는다. 최신 사용자 방향과 기존 파일 작성·단일 게시권을 유지한다. 같은 완료표 하나로 게임 반영을 추적하며 사용자를 부서 간 전달자로 두지 않는다.

### T008 출시 차단점 국소 지원 — 2026-12-08 22:10 이후 KST 총괄

국소 후보 제작완료·소스 검수완료·실수신/게시 대기(director). 사용자의 ‘당장 게임 출시에 가장 걸림돌/중요한 부분 확인 후 작업’ 지시에 따라, v9(R1)→adaptive R2 6파일 해시 일치 복원 경로와 가로 모달 잘림·둘째 판 미검수 일일전 진입을 국소 보완한다. 실제 첫 조합 미도달 원인과 저장·정산 경계를 같은 입력으로 확인한다. 후보 위치는 design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/. 기존 T008·단일 완료표를 사용하며 새 작업 ID/큐를 만들지 않는다.

22:10 director-support의 ui-repair-20261208 홈/맵/글꼴/버튼·대표캐릭터 실물 대조와 범위를 분리한다. game 정본은 codex-home, 첫 안내/조립/동일 링크 게시는 web-claude, 독립 실기·Android QA는 claude-code가 유지한다. 원격 런타임·경제/저장 구조·패키지 ID는 이번 선점으로 변경하지 않는다. 후보 코드/제한 호스트 실행/브라우저/실폰/게시를 구분하고, 실물과 검증 결과를 기존 인계 경로에 남긴다.

최종 결과: [출시 차단점 수정 후보 R1](design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/README.md). v9 제출196파일=R1 및 자연 탄의 정지 중 피해를 재현했고, 정확한 R2 복원→가로 모달/일반 둘째판 보완197파일을 조립했다. 최종 전체소스17/17·장부4/4·전달 도구 거부/원본보존11/11. 제한 DOM/native Canvas·가상시계·메모리저장이며 CSS/터치/폰/디스크 내구성 통과 아님. 22:16 실제 베타 프레임은v9이며 새 후보 게시 미확인. 첫 신수는 결과/재료 카드 잠금으로 정상 소환·합성만으로 최초g5에 도달하지 못함을 확인; 새 지급/자격/저장 정책은 미변경. 기존 web-claude 인수·실브라우저/동일링크 → claude-code 동일입력 실기, 첫 신수 경로는 기존02/03/시스템 담당에 연결한다.


## 2026-12-08 T008 · 수락한 그림체의 후속 소재 R02

제작완료·공용 인계 등록(director-support 위임 05/06/07/09). 사용자 “확인했어 잘만들었네 계속 만들어내”에 따라 기존 T008 후속 원본18개를 완성했다: 몽젤 홈 인사 포즈4, 쿠키크림 경로4, 기존 u63 개별 검5, 핵심메뉴5. [실물/정확한 해시/검사/다음 담당](design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/production-batch-20261208-r02/README.md). 공용 Dropbox ZIP11250477B, SHA25602395c6540b68fadbd92039d533fc6d1deaf2bf201fad69a43df7c3959e37e92. PNG18/18·ZIP CRC·내장그림18개 바이트 대조, 맵/검9개 제작자 외 정적 소재 검사. 새 작업ID/큐/작성자 없음. 실제 수신 ACK·리그/모션·합성·게임적용은 별도이며 원래16채팅 기동이나 전체 완료로 표시하지 않는다. 사용자 추가 전달/NEXT 없음.

### T008 v10 실물 인수 및 다음 단일 통합 — 2026-12-08 23시대 총괄
- 2325/2340 web-claude 게시 회신(블롭 ed3908fa/81626b80), 2330 claude-code 독립 QA(bbdb268e), 2320 secretary(1542dd67), 2333 아트 승인 범위 회신(6f149d1f)을 인수. v10 정본200: game ed37fe516b1ac6741893a1f61782cee408808f550f25da4c915e7313f153b266, index c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133. 게시 후처리201 버전 1796740032-8b53, 선행5.46MB, 제한20Mbps 첫 플레이27.1→5.7초, 8Mbps11.7초(분할 전 미측정), 총 전송량+5.5MB. 실제 폰/실통신/라이브 전체 바이트는 미검수. 197파일 독립 QA를 v10 전체 검수로 합산하지 않는다. 15종은 사용자 시각 확인·후속 제작 지시를 인수하되 런타임 승인으로 확대하지 않으며 이미 진행 중인 추가 아트를 재발주하지 않는다.
- **입력 수정 통합 승인(조건부, 11→web-claude):** placement-R1의 smartSum/summon/mergeAll 변경과 grip-R2의 drawUnits/pointer 처리 diff를 읽었다. 승인 범위는 암묵 합성 정렬 방지 및 오래된 drag 취소만. 197 exact base→22af8b86a151b46d8db835176d3f457263bcd1b926bef9aa371a6ea2b28dceac→dbb59dfeb168778a9f7d9228f9d0782bc8e21f84627cf0c9a7b6975d2b44925d, 기존 UI overlay와 선행팩 유지. gameplay-feedback 별도 코드 후보는 조회 경로404, 지원 gameplay_feedback 진단/검수 문서에는 코드 변경 없음. 다른 최신 수정이 있으면 함수/해시 대조 후 통합. 기존 회귀17/17·정지3/3·Edge12/12 및 web-claude 조립 연기 보고는 재사용. 실제 양손/주손/회전/저장 QA 전 전체 완료 아님. 기존 단일 게시자에게 전달.
- **첫60초 선택·강화·첫 g5(02/03→codex-home 기존 GOAL-LOOP):** 독립 Chromium 비교에서 적 생존 P50 0.4~0.6초, 빈 전장60~67%, 반복 뽑기와 의도 결과 유사. Codex가 30코인 차감 후 공격력 불변을 재현했다. 총괄의 임시 안전 결정: 효력 없는 그룹 강화 추가 구매를 차단하는 최소 후보 우선(기존 강화/저장 보존, 자동 환불 금지, 효과 복구/난도는 별도 비교). 이미 있는 덱/강화 실험은 합입 금지 유지. 첫 신수는 결과/재료 카드 잠금 모두 해소하는 정상 무료 경로를 기존 02/03와 시스템 담당이 설계, 신규 지급 정책 승인 전 실험으로 한정. 동일 seed라도 난수 소비 분리, 첫 위협/유효 선택/코인·판정·실제 신수 사용/재접속을 비교하고 기존 독립 QA에 인계.
- **선행팩 실패(12/web-claude):** tools/split_first_pack.py blob f5205cac74d370d8b3ebc6419e455994c4f374f7의 실제 bg 함수에서 특정 후속 팩의 재시도 소진 시 같은 팩만 무한 예약하여 이후 정상 팩까지 막는 경계를 확인. Promise stub에서 원본 [0,0,0,0,0,0,0] / loaded[]; 후보는 [0,1,2] / loaded[1,2] / failed[0] / done0, 중간 실패도 다음 정상 팩 수신, 정상은 done1. get 내부 HTTP 재시도는 대역, 브라우저 실행 아님. handoff/web-claude/T-20261207-008-beta-v10/split/background-pack-failure-candidate.cjs의 국소 후보와 실패 상태를 기존 게시자에 인계; 명시적 복구 안내/재시도 및 실제 HTTP 장애 주입 검수 전 게시 금지. 정상 v10 이미 게시된 것은 유지. 새 작업ID·자동화·인증·추가 비용 없음.


### T008 체감되는 UI·마스코트 첫판 / 검수된 공통 코드 — 2026-12-08 23:37 KST 총괄

1. **현재 우선순위:** 사용자 캡처4개(재화줄/전투력/정원/강화창)의 글자·정렬·찌그러진 배경, 남색 외피, 가로 키비주얼 로딩을 실제 같은 화면에서 고친다. 04/07→web-claude, 독립13. 기존 ui-polish/선행팩을 입력으로 삼고 또다른 홈 정본을 만들지 않는다. director는 격리 CSS 접점 후보, web-claude는 실제 브라우저 조립·게시. 맵/캐릭터/모션 후속은 이미 진행분을 재사용한다.
2. **마스코트 설계:** 기존2230 계약 및 사용자 수락15종→02/03 설계,05/08 실물,11 전투의 첫1대표 캐릭터 선택→첫60초 유효행동→기술/성장→다음판 경로를 완성한다. 첫 신수 결과·재료 카드 잠금/300코인과 실제 사용을 해결할 최소 경로는 기존 GOAL-LOOP에 붙인다. 단순 외형교체·버튼추가·적HP일괄상향을 재미 완료로 세지 않는다.
3. **실물 인수 완료:** codex-home placement R1→grip R2를 원작성자 빌더 그대로 재조립해22af8b86…→dbb59dfe… exact 확인. 거기에 기존 표시 ×1.1^단계와 일치하도록 upgMul 한 함수만 복구한 최종공통 game SHA32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda. [전달/검수](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/README.md). A197(변경2), B197(변경6) 및 주손 UI 후보는 private 실물이며 라이브/실폰미검수. 덱 lab는 포함하지 않음.
4. **앞선 강화 임시구매차단 판단 갱신:** 효과복구 검수 전 안전 제안이었다. 총괄은 이제 정확한 복구 후보를 인수했으므로 기존 비용/단계/저장과 표시효과를 맞추는 복구를 통합 경로로 결정한다. 실제 구매105→75, 피해20.026→22.0286 및 새 VM 재개8/8을 확인했다. 추가구매 차단을 중복 제작하지 않는다. 이 복구가 초반 위협/재미까지 해결한 것은 아니며 해당 별도비교는 유지한다.
5. **검수/게시 범위:** 최종 B 기능15/15·주손11/11·드래그9/9·정지3/3은 제한 DOM/native Canvas. 기존197 ed37의 claude-code 실제Chromium·Android에뮬레이터와 v10게시보고는 따로 인수. 200파일 v10의 홈/선행팩을 지우지 않는 정확입력 연결 후 같은 게시 담당이 적용한다. 최신 선행팩 실패 후보와 기존 Q04 상용차단도 함께 유지한다.
6. **상시 배정:** 완료 뒤 기존담당표에서 다음 해당업무를 찾아 즉시 실행한다. 구체16부서후속은 기존 DEPARTMENT-INTEGRATION.md를 갱신하며 새보드를 만들지 않는다. 총괄 자동점검의 기존 매시간 일정은 유지한 채 새일발견→해당회차배정을 실제갱신했다. 모든16세션 자동실행을 의미하지 않는다.

### T008 선행팩 실패 복구 R1 — web-claude
상태: 제작완료(독립 검수 대기, 미게시) 2026-12-09 00:20 KST. 출력 index c0462255…, 근거 handoff/web-claude/T-20261207-008-beta-v10/split-r1/README.md. 실제 Chromium 장애 주입: 현재 게시본 p1~p4 0/303 굶음 재현 → R1 303/303·실패 안내·다시 받기 통과. 선점 시작 00:15. 범위: director 2330 (2) + 13-QA 2351 선행팩 차단(대기 키 소실·중복 등록·CSS 미도착 요청). tools/split_first_pack.py 로더 국소 수정, 실제 Chromium HTTP 장애 주입 검사. game.js·정본 200 불변. 게시는 독립 검수 뒤.
다음 단계(web-claude): ① claude-code/13 검수 통과 시 같은 링크 index.html 1파일 교체 게시 ② director 2330 (1) 197→placement→grip 정확해시 조립 + 200 overlay 통합·브라우저 확인 ③ 2337 화면 개편은 director CSS 후보 인수 후 ④ 13-QA 2351 sndPanel 과일 설정 행 조건부 숨김 ⑤ 02 first-merge A안 UI 접점 ⑥ art18 실제 홈 슬롯 비교.

### T008 v11 인수 / 첫판 A 기존 후속 — 2026-12-09 00:23 KST
- web-claude 00:20 게시 보고: 1796743052-ea11, 201파일. 게시 전 200 장부와 first-merge-A/apply_first.py 입력 V 전수 대조 200/200, LearnA 출력 장부 200/200 경로 및 변경 선언 6파일 일치. 실제 전체 바이트/라이브 재검수 아님. game e76130df… → LearnA 265b4ca5… . 기존 효과 복구/영웅 자동·수동 채택, 저장 R02·lifecycle R4·구매차단 R3 제외 유지.
- 기존 첫판 A 담당 codex-home에 신규 경계만 연결: 소환0인 상태에서 기술 성공 시 발췌 stepA가 battle로 넘어가는 대역 반례(소환1/승급/연습완료 3개 정상). 실제 소환 전 발동 가능 여부 확인 및 필요 시 최소 안내 교정, 기존 소유/재화/저장·기술 효과 불변, 13 독립 QA→web-claude 단일 게시. [정확 입력 및 완료조건](mailbox/codex-home/20261209-0023_director_T-20261207-008_first-A-early-skill.md). 등록 완료, 수신·수정·게시 미확인. 신규 ID/자동화/중복발주 없음.
- 기존 선행팩 R1의 실제 Chromium 장애 검사(후속 303/303) 인수, 13 독립 게이트 후 v11 실제 index/pack 해시 확인해 기존 게시자가 적용. 12 저장 R02의 오래된 v10 3파일 직접 합입 금지 및 11/09 lifecycle 게이트 유지. 이미 지정된 담당에게 재발주하지 않음.


### T008 07 · 기술 HUD/설정 표시 R01 — 2026-12-09 00:33 KST
제작완료·공용 인계 등록(07, 사용자 직접 지시 및 web-claude 담당 지정). [후보/정확 적용기](design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-r01/README.md) · [인계](mailbox/web-claude/20261209-0033_07-UX-UI_T-20261207-008_skill-settings-R01.md). v10/v13 source200 해시 가드; game/home/index/save/팩/SC 보존, controls/CSS/manifest만 변경 예정. 107개 실제 원문 SHA 및 표시/DOM 대역 검사 통과. 전체 CLI·실브라우저·실폰·ACK·게시 미완료. 무과일 fd/최종간식 두 행만 숨김, legacy 유지. B2 주손 runtime 미연결은 안내, 실제 노드 연결 시 조작 배치. 새 작업/비용 없음.


### T008 표시 품질 통합 우선 · 2026-12-09 00:50 KST

- **기존 'director CSS 후보 대기'는 해소됐다.** 재화/전투력/성장창의 본문 서체·정렬·중복 외곽선과 칙칙한 남색 화면, 키비주얼 로딩을 고친 실물은 main c0d9db1c83c2bc97d2f79d194fbdb44efe928a55에 등록됐다. CSS SHA256 47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b. [실물/적용]( design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ui-release-redesign/README.md ) · [실제 DOM 전후 확인]( design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ui-release-redesign/review-preview/ui-before-after.html ).
- **web-claude 다음 게시 우선순위는 이 표시 수정의 실제 같은 링크 반영과 화면 확인이다.** 최신 v14 또는 이후 정본의 저장 R03·첫판 A·영웅 자동/수동·선행팩·SC를 보존해 CSS와 head link만 인수한다. v10/v11 index나 이전 197/201 전체를 덮지 않는다. 새 마스코트·경제·확률·저장 후속 전체가 끝날 때까지 이 수리를 미루지 않는다. 기존 00:13/00:30 mailbox의 동일 작업 후속이며 새 작성자나 중복 발주가 아니다.
- v11 표시 브리지(5de707399248ffcab26a271e80bca81f761da9fb)는 정확200→201 및 JS/기존198파일 보존의 재현 근거다. 현재 v14 입력에 해시 가드를 느슨하게 적용하지 말고 최신 index의 동일 link만 이식해 현재 소스 장부를 다시 산출한다. [인계](mailbox/web-claude/20261209-0030_director_T-20261207-008_exact-v11-visible-ui.md).
- claude-code/13은 같은 적용본에서 실제 홈/성장창/로딩을 가로812×375·667×375/세로375×812로 확인하고 글자 잘림·가격 두 줄·상하 중앙·키비주얼 잘림/남색 여백·진행/실패 문구를 대조한다. 사람 손의 좌우 설정/B2 후보와 실제 게시 v11 이후 자동/수동을 혼동하지 않는다. 총괄 마지막 직접 관측1796743468-ba02에는 새 CSS가 보이지 않았으며 이후 게시 상태는 담당 보고와 직접 검수를 나눠 기록한다.
- 몽젤 기존 pat 첫 기본 몸체의 실제 포즈3종 및 정상 fresh profile 연결 후보는 별도 제작 완료 단계다. 실폰·연속모션·작은 표시 가독성·게시 합격은 남는다. 이 의존성으로 표시 수리를 묶어 기다리지 않는다. 사용자 추가 전달/승인 요청 없음.

- **00:54 추가 실물:** [현재 v14 published index 직접 적용 2파일](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/published-display-overlay/README.md) 완성. index 6a1f4cd4→d29f9f84는 CSS link 한 줄만 변경; CSS47622를 추가한다. game/source200 재조립 불필요. 기존 script·저장gate·선행팩·로더 바이트 보존. web-claude [최종 직접 인계](mailbox/web-claude/20261209-0054_director_T-20261207-008_ready-two-file-display.md). 최신 index가 달라졌으면 같은 국소 변경을 대조 인수하며 옛 전체 index/202장부 덮기 금지. 실제 게시·가독성 검수는 미완료.


### 2026-12-09 01:30 KST · v14 F2 저장 보존 판정
- 게시자 0045 v14 `1796744664-77cd` (game `fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f`, save `371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1`) 인수. 13의 0122 QA-SAVE-05 실제 save 원문 재구성/73검사 및 두 host Map 대역 소유·영수증·재화 유실 반례 인수. **F2 미통과, 지인 초대 보류.** 실제 이용자 저장 손실 확인이나 강제 롤백 지시 아님.
- 총괄 신규 국소 검사: R03-v13 `patch.cjs` blob `c78cafd594aa31dc5a5a890506d2ea9585bf11d5`의 gate/r02CanWrite 원문 실행. Locks 지원 상태에서도 1500ms timeout 뒤 늦은 busy callback, request reject는 각각 fallback→쓰기 true(각 시작 1회), 즉시 busy는 readonly→false. 기존 lockless 반례 외에 API 지원 환경의 비동기 실패도 확인. 대역이며 실제 브라우저 발생률 미확인.
- 기존 12 담당 수정(통합 web-claude, game 접점 필요시 codex-home, 독립 13)으로 그대로 연결. exact v14 또는 최신 승인 정본에서 timeout/reject가 살아 있는 다른 writer를 우회하지 않게 하고, 미확정 소유권에서 영구 기록/복구/정산 성공을 표시하지 않는다. 일반 진입 및 명확한 비저장 체험·복구 안내, 기존 소유/재화/영수증/저널/승인 아트 보존. 동일 최종 빌드에서 두 창(실제/지연·거절·Locks 없음), 기존 저장/재접속/정산1회, 저장 불능 명시 및 정상 단일 writer의 성장/둘째판 확인 후 F2 닫음. 기존 0122 지시의 신규 반례 보강이며 새 발주/자동화/구버전 롤백 없음. [세부 전달](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/web-claude/20261209-0130_director_T-20261207-008_save-gate-timeout.md).


### 2026-12-09 02:26 KST · 기존 F2/QA-SAVE-06 인수 및 추가 가져오기 반례
- 13의 0130 QA-SAVE-06(일반 저장 시계 역행+손상, blob 3f06dec1) 및 0224 secretary 취합(598126c1)을 인수. 기존 12 선점에 합친다. 총괄은 원본 save.js와 R03-v13 patch를 실제 읽고 SHA256 2e4e4d10…/b44e3431… 확인, 재구성 20,127B save 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1 일치. 기존 QA 일반 저장 검사를 반복하지 않고 **명시적 구 코드 가져오기 성공→원본 손상**을 새로 6조건 실행. 정상/순방향 4/4 최신 가져오기 복구; 역행 2/2 구 __boot 메타 활성화(진주25→100, 가져온 영수증 r0→r1, 가져온 r9 진행은 그대로 남음). 원본 __bk1/__pre/__r02previous/__broken 보존. 실제 사용자 데이터·기기 피해 아님.
- **F2 완료 기준에 SAVE-06 추가 확정:** 12의 SAVE-05/timeout/reject 기존 저장 후보와 함께 복구 순서 및 승인된 가져오기 메타/판 일관성 확인. 기존 헤더가 __bk1 검증값과 일치하고 __boot와 불일치하는 반례이므로 벽시계/본문 sts 단독 정렬 금지. 판단 불명은 쓰기 차단/복구 안내; 자동 재지급·재차감·원본 삭제 금지. 단일 12 구현→web-claude 동일 정본 통합→13 독립 검사. [재현 및 정확 입력](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/web-claude/20261209-0226_director_T-20261207-008_save06-import-order.md). 수신·수정·실제 폰·게시 미확인, 초대 보류 유지.
- 06 R08의 SaveVis 기준 drawBg 국소후보와 분리 Chromium 36/36·다른맵12/12 동일(실게임 아님) 인수; 01 기존 순서·11 game 단일 작성자 유지. 08 pat 원본 0/5만 실렌더, 직접 원본 유지, 418px 파생 최적화 보류. 05 Hero20 R04 두 원화 격리 가공/외곽 잔여 HOLD, 정확20장/슬롯표 미확보. 07 exact-v14 R03 후보는 기존 표시 통합자 유지. 실물 전체 연결/수신/폰/게시 완료로 확대하지 않음. 신규 발주 없음.

### 2026-12-09 03:25 KST · v15 R04 후속 실검사와 07 충돌 해소
- v15 1796751391-0822 SaveVis/확률보기 게시자 보고 인수; 재적용 금지. 12 R04 save 371e7af3…→b75a4cef… 제작 결과 및 11 stage2 조건부 정확 가드 인수. 총괄은 기존 101 대역 검사를 반복하지 않고 0228 복구 후 두 번 저장·재부팅을 R04에 추가 실행(시계 3조건×모드2×일반/가져오기2): 12/12 최신 소유·영수증·진주 및 r9 유지. 실제 동일 브라우저/두창/폰/정산/전체 stage1 장부/게시 미확인, F2 NO-GO 유지.
- 기존 12→web-claude actual stage1 ledger→11 stage2→06→09→08→12 카톡 순서 유지. secretary 0323가 확인한 07/08 가드 충돌은 07 기존 R04를 **6단계 이후 actual unsplit 장부에 3파일만 재기준**하는 것으로 해소 지시. 07 단일 담당, web-claude 통합, 13 독립 검사; 새 task/후속 사본/가드 우회 없음. [실행 근거·정확 입력·완료 검사](mailbox/web-claude/20261209-0325_director_T-20261207-008_r04-rotation-ui-order.md).

### 2026-12-09 04:31 KST · F2 혼합 가져오기/일반 저장·재접속 경합
- 13의 0355 R04 import/import 반례와 0421 비서 인수. 총괄은 동일 실제 원문 R03→R04 재구성 후 기존 101/12검사를 반복하지 않고 12 신규 경합 관찰. 일반 B 성공 직후 A import도 성공하여 B 진주250/u59/receipt b가 활성에서 빠짐(두 confirmed draft 보존, 안내 없음). 새 창의 live journal 복구 경합에서 A 실패 후 기존 진주100+가져온 R9 판 혼합(원래 R20), 다른 지점은 실패 후 새 pair 활성. 실제 브라우저/실폰 아님. [정확 입력·재현·완료 검사](mailbox/13-QA/20261209-0431_director_T-20261207-008_r04-mixed-import-boot-race.md).
- **기존 F2/12 단일 수정 책임**에 세 호출(import/ordinary/boot)의 동일 writer·세대·journal 소유 확인과 실패 후 meta/run 일관성/안내를 추가. 정상 무료 성장·보유·재화·영수증·기존 승인 원본 보존, 자동 재지급·재차감·원본 삭제 금지. 기존 web-claude 0355 반례 인계 재사용(새 자동 worker 호출 금지), 13 독립 검수, 실제 stage1 출력 SHA 발행 후 11/06/09/08/12 순서. F2 NO-GO 유지. 수신/수정/게시 미확인.
- 06 stage3 R09 조건부 도구, 09 u16 색 대비 위험, 08 stage5 split 증거 인수(실제 stage1/2/4 장부 없음); 실제 통합 시 잔류 둔화 3초 표시/판정 불변, 4포즈 loose delivery/실제 HTTP 검수로 연결. 중복 발주·가드 우회 없음. 15 KO/EN/JA 스토어 문안+146행 용어집은 문안 후보. heeya 조건부 승인에 권리/가용성 우려가 보고되었으므로 확인 전 로컬 ID 변경도 보류(기존 승인 철회/새 이름 확정 아님), 15/16 기존 확인→claude-code만 조건 충족 시 로컬 작업, Play 등록/업로드 금지.

### 2026-12-09 05:31 KST · T008 기존 06/09/11 표시 경계 보강
- 0521 비서, 0450 06의 분리 Canvas 360조건, 0525 09의 실제 monTick 968점 비교를 인수. u16의 실제 전진 0≤d<40 판정과 기존 수평 타원이 다름. 실제 오인지율 아님. 총괄 신규 격리 지원 코드 [pool-direction-support.cjs](https://github.com/soneyn21-crypto/nyam-ops/blob/main/design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/06-map0-v15-stage3-r09/pool-direction-support.cjs) SHA256 4fa9f95b8b56450a44c9b1ea34af9bfacd1caee1d4eea65e2a504219f6a4384a, 정확 game blob a55ad80233e278a2edec13282c0f614504c82e74의 PATH/SEG/PL/ppos 실사용. 0.5단위 시작점 2792개×7 좌표=19544 일치(코너 316, 순환 경계 80 포함), 정규화3/Canvas 호출 대역4. 픽셀·자연 발사·실폰·판정 실행의 추가 통과 아님.
- 기존 11 codex-home 단일 작성자에 06/09와 협의한 표시 한 구간 실험만 연결: stage1 저장 안전/실제 stage2/3 해시 확정 뒤 기존 R09 drawBg와 비교, 타원/갈색선/방향성 경로의 선택은 화면 검수 후. map0만 조건부 실험, 다른 맵·기존 r40·t3·둔화/중첩 판정·저장·승인 B안 외형 보존, 메인 게임 변경 없음. 13 독립 QA 자연발사·1/3배속·lowfx·가로세로·폰, web-claude 단일 게시. [인계](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/codex-home/20261209-0531_director_T-20261207-008_pool-direction-support.md). 새 task/중복 발주 없음.
- 08 원본 접지/loose 전송 검사기 인수: 원본 5프레임 정적 증거, stage5 preflight 모의 장부12조건은 실제 HTTP/기기 아님. 08 기존 담당·순서 유지, 실제 split 장부가 있을 때만 사용. F2 NO-GO/지인 초대 보류, v15 이후 게시·stage1 수정 미확인. T005/비용/Play 제한 유지.

### 2026-12-09 06:08 KST · web-claude stage1 보류
- 상태: 보류(12 보완본 대기). R04-v15 save b75a4cef… 직접 재현·회귀101 통과, 그러나 13 0355 동시 가져오기 반례 재현(A/B 모두 성공, B 활성 누락). 곧 대체될 R04로 stage1 장부를 발행하지 않음. 근거 mailbox/director/20261209-0608_web-claude_T-20261207-008_stage1-blocked-r04-race.md.
- 다음 단계(web-claude): 12 보완 save SHA 수신 → v15 source200(blob 372e51d2) 실파일 대조 → save 단독 적용 → stage1 장부/receipt → 11 stage2 새 guard 요청. 2~6단계는 그 뒤.

### 2026-12-09 06:29 KST · stage1 원본 회수 병렬 연결 (기존 T008)
- 06:08 게시자의 R04 경합 재현 및 stage1 보류, 06:16 비서 원본 접근 차단 인수. 12 R05 수정·13 독립 QA 그대로 유지. 기존 01/secretary가 **v15 exact source200 실파일 회수**를 병렬 담당, web-claude 단일 조립자. 원본 200/200 확인 후 R05 save 단독 적용/receipt → 11 stage2. 6개 실제 바이트 SHA256 일치(pk/index, p4, av, ui, assetlink, adaptive-layout); 147개 추가 이름/용량 후보, 42개 불변 미매핑, 5개 기존 조립 delta. v15 source200와 published201 혼용 금지. [기존 원본 경로·blob·SHA256 200행 대조 및 완료 조건](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/secretary/20261209-0629_director_T-20261207-008_v15-source-recovery.md). 실제 전체 원본/수신/게시 미확인, F2 NO-GO 유지. 신규 task·새 게임 사본·T005·비용·Play 작업 없음.
- 13 0545 및 06 0621 코너 표시 비교 인수: 41280 모델 좌표의 방향선 폭4는 FP400(끝 경계 제외80), 시작·끝·방향 표식 포함 모델 FP1776. 렌더/인지율 아님. 기존 11/06/09/13 업무 안에서 실제 화면 검수 전 채택하지 않음; 추가 발주 없음.


### 2026-12-09 07:22 KST · v18 인수 및 기존 F2 R05 완료 경계 보강
- v16 카톡→v17 R04/drag→v18 07 R04 게시자 보고 및 13 0714 독립 소스 검수 인수. v18 source200 blob 0cd57cf4, game 7480fd05, save b75a4cef; v17→v18 200행 대조에서 controls/home/ui-polish/manifest 4개만 변경, source200→published201 index/pk/index+p5. 0629 원본 회수 선행차단 및 stage2는 게시·receipt 범위 종료(독립 전체 실바이트·실폰은 별도). 같은 후보 재적용 금지.
- 12 R05(27f43ae1… 37247B) 기존 132건 결과 인수, 총괄 신규 실제 원문 재구성 SHA 일치 후 최종화 장애 3가지 실행: durable pair 3/3 유지, 계약 1/3. draft confirm 실패 안전 안내; claim remove 실패 성공 반환+다음 창 RO; committed journal remove 실패 새 창에서 이전 meta 반환/새 run 잔존(RO/locked). 실제 사용자 피해 아님. 기존 F2/12 책임자 수정 범위에 완료 상태·동일 세대 조회/재개·명시 복구 조건 추가→13 독립 QA→web-claude. [실제 재현 코드와 정확 입력](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/web-claude/20261209-0722_director_T-20261207-008_r05-finalization.md). F2 NO-GO, 지인 초대 보류. R05 게시 및 실폰 미확인.
- 02 core60 수치 명세 0703/0715, 03 경제 0704, 11 core60-r01 실험 코드 인수. 02 기본안/03 비교 arm 분리 유지(시작160 vs 48, 첫3 vs 첫1, 시간축 다름). 기존 11 단일 작성자에게 v18 game/controls 함수별 재기준 의무는 이미 0703~0706 전달되어 중복 지시 없음. 실험 코드의 현재 무효과 3택/변신 미구현·실제 200파일 측정 미완료, F2/영구 신수/실제 첫60초 완료로 승격 금지. 별도 저장 없는 격리 실험만. T005/비용/Play/본편 제한 유지.

### 2026-12-09 07:38 KST · 화면·주손 실파일 인수
- 최신 사용자 결정(07:35)대로 게임 구조·통합·게시의 최종 담당은 web-claude다. src/live 원본 사용, 추가 해시 역산/검증 보고서 작성 중단. 내부 베타는 다른 부서/13 선행 관문 완료를 기다리지 않고 브라우저 확인 후 게시한다.
- [주손 설정 실제 3JS와 적용기](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/hand-controls-v20-ready/README.md), [글자·전체 화면 키비주얼 로딩 CSS](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/published-display-overlay-v18/overlay/ui-release-redesign.css)를 전달했다. 가로 양손/세로 주손 하단·즉시 전환/다음 실행 복원 연결. 기존07·현재저장 보존, 새로운 전체 게임을 만들지 않는다.
- [최종 실물 인계](mailbox/web-claude/20261209-0738_director_T-20261207-008_ready-hand-and-display.md). 실제 게시 확인은 별도이며 사용자에게 전달을 요청하지 않는다.

### T008 web-claude 자동 순찰 12:10 KST — 수신 대조·적용 대기열
상태: 제작완료(v36 기준 적용 시험, 미게시). 11:08 이후 수신 7건 SHA 직접 대조 일치. director 1130 둔화 경로·08-ta 1133 적 장식 R3 적용기를 v36에 시험 적용(문법·멱등 통과). 근거 handoff/web-claude/T-20261207-008-patrol-1207/README.md, mailbox/director/20261209-1210_web-claude_T-20261207-008_patrol-receipt-v36.md.
다음 단계(web-claude 통합 세션): ① v39 원본을 src/live에 올림(현재 v36에 머묾) ② 둔화 경로·적 장식 R3·07 neutral-bridge CSS·gpt-asset2 field_1 바닥을 v39에 적용 ③ 브라우저 확인 후 같은 링크 게시 ④ 06 주변 배경 4종 ZIP은 Dropbox/GitHub 업로드 후 수신 ⑤ 02 몽젤 명중 판정 불일치는 11 resolve에 연결.

### T008 web-claude 자동 순찰 2026-12-10 KST — 수신 대조·회람 전달
상태: 완료(순찰 범위) 2026-12-10 00:15. 범위: 12-09 18:15 이후 mailbox/web-claude 수신 48건 첨부 SHA 대조, director 2310(세계관·v64 재배정)·2345(Arena v4·도구) 회람을 mailbox/all로 전달, 2122 역할 복귀 수신 확인. 게임 코드·게시 변경 없음.
결과: 첨부 68파일·디렉터리 2개 SHA 대조 누락0, 12 shop R02 MANIFEST 1795/1796행 해시 기재 오류 발견. 근거 mailbox/director/20261210-0015_web-claude_T-20261207-008_patrol-receipt-0015.md, 회람 현황 mailbox/all/20261210-0012_web-claude_T-20261207-008_circulation-status.md.
다음 단계(web-claude 통합 세션): ① 1901 A1 홈/로딩 3뷰포트 캡처·합의표 ② 11 core60 pause-cue R02 → 13 독립 재검수 연결 ③ 02 910~990R 보스 pool P0 11/codex-home 확인 추적 ④ 12에 MANIFEST 정정 행 요청 ⑤ GPT 측 감독 예약 2개 일시중지(ChatGPT 화면에서) ⑥ 게시 시 src/live를 최신판으로 갱신.
- 2026-12-10 06:10 순찰: 00:15 이후 수신 31건 SHA 대조 누락·불일치 0(MANIFEST 미등록 33) → mailbox/director/20261210-0610_web-claude_T-20261207-008_patrol-receipt-0610.md. director 0214 Arena R02 회람 현황 mailbox/all/20261210-0610_web-claude_T-20261207-008_arena-R02-circulation-status.md(11·02 제출, 03·05·07 대기). 다음: ⑦ 03·05·07 R02 의견 수신 추적 ⑧ 05-morning-concept webp 4장 장부 등록 요청(gpt-asset1/secretary).
- 2026-12-10 17:55 순찰: 12:08 이후 수신 10건 SHA 대조 누락·불일치 0(LAB25 source.json 내부 11/11 일치, MANIFEST 미등록 4) → mailbox/director/20261210-1755_web-claude_T-20261207-008_patrol-receipt-1755.md. 처리 장부 mailbox/.processed/web-claude.txt에 06:11~17:20 수신 27건 기록. 다음: ⑨ NOMAN 4개(02·MCT4) 장부 등록 확인 ⑩ 20시 13-2 LAB25 재검수 결과 수신.
