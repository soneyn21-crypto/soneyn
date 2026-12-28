# T008 UI 피드백·대표 캐릭터 원본 인계 R01

2026-12-08 KST / 사용자 피드백을 기존 director 지휘선과 담당 부서에 전달하기 위한 실물 묶음.

## 사용자 확정 피드백

1. 키비주얼은 시작/로딩용이며 메인 포스터가 아니다. 홈은 현재 캐릭터·성장·꾸미기 중심으로 재배치한다.
2. 캐릭터·장비·펫·탈것·날개를 첫 화면에서 접근 가능하게 한다.
3. 소리·화면 명칭은 설정으로 변경한다.
4. 맵·버튼 소재와 배치·글자 기준선을 몽젤 기준으로 통일한다. 로고를 보존하고 인게임 글꼴과 중복 외곽선/그림자를 교정한다.
5. 기존 캐릭터 교체도 개선 범위다. 여러 대표 캐릭터 묶음을 가능한 한 활용하되, 직업 연결은 기존 컨트롤타워와 협의한 뒤 결정한다.
6. CEO 지원은 제작 지시·자료·검수·연결을 맡고 실제 이미지 제작은 해당 부서가 수행한다.
7. 부서 문서 작성·메일 등록과 실제 채팅 실행은 다르다. 16개 실제 채팅의 후속 실행 연결은 아직 확인되지 않았다.

## 받는 담당과 다음 실물

- 기존 gpt-asset2 + 04/06/07: 첫 map0의 바닥/길/환경 및 홈·전투·팝업 UI 에셋을 실제 장면과 함께 교정. 기존 메뉴15종을 우선 재사용 검토.
- 기존 gpt-asset1 + 04/05: 대표 캐릭터 원본의 동일 개체/변형을 확정 가능한 근거와 대조하고, 채택된 교체 본체의 투명 원본·포즈·장비 접점을 마련.
- director + 02/03/11/12: 대표 캐릭터와 기존 직업/기술/장비/소유·저장의 관계를 결정. 모든 4종 묶음을 신규 직업4개씩으로 자동 확장하지 않음.
- web-claude + 07/12: 최신 완전한 adaptive 후보에 홈/설정/폰트/버튼 변경을 국소 통합. 기존 단일 게시 창구 유지.
- codex-home + 08/11: 실제 전장 Canvas 소재/폰트/정보 겹침 접점, 좌표/기술/판정 보존.
- claude-code + 13: 같은 후보 가로/세로 첫 화면, 메뉴/설정/장비/재접속, 실제 조합1회와 팝업 버튼 접근 독립 검수.
- 01 제작운영/기존 비서: 새 16개 실제 채팅의 입력·산출물·공용 기록·실제 실행자/트리거 연결 여부를 구분하여 기존 director로 보고. ACK/문서만 생성하는 대기 루프를 작업으로 간주하지 않음.

## 포함 실물과 정확한 상태

- mascot_inventory/: 원본6장(16,466,907B), 원래 이름/ID/치수/SHA256, gallery.html, 비교 및 질문. 이 원본들은 단체판/소개판이며 개별 게임용 투명/모션 납품이 아님. 약6개 디자인 계열이라는 시각 분류는 검토 가설이며 캐릭터/직업 확정이 아님.
- references/: 몽젤 기준 원본과 키비주얼 원본. 키비주얼은 아트 품질/세계 참고이며 그 안 모든 개체/스킬/외형의 런타임 승인을 뜻하지 않음.
- assets_existing/: 기존 팩에서 회수한 메뉴15종과 설정 아이콘. 원래 p4 runtime 경로는 SOURCE_REVIEW.md 및 origin_manifest.json 참조. 과거 home_bg/구형 hero 시트는 신규 적용 원본으로 권하지 않아 묶음에서 제외.
- candidate/: 가역 UI 표시 계층 기술 참고 후보와 해시 가드 적용기. 구문/원본 해시/정확 앵커만 검사 통과. Chromium 본체 부재로 실제 DOM·클릭·회전·렌더·저장·전체게임은 검증하지 못함. 완성 UI 또는 게시 승인으로 사용 금지.
- SOURCE_REVIEW.md, audit_notes.md, source_provenance.json: 원본 코드 위치/해시/같은 버전 여부와 실제 캡처 기반 결함. 개인 Claude 사이드바가 포함된 원본 스크린샷은 공용 묶음에 넣지 않음.

지원 채팅이 직접 생성했던 맵1장은 사용자 역할 교정에 따라 미채택으로 두고 이 제작 입력 묶음에서 제외했다. 해당 이미지를 새 승인 기준이나 이미지부서 제작 완료로 표시하지 않는다.

## 기존 인계 연결

DECISIONS.md 사용자 UI 피드백 기록 commit 90a9db5a26c5f3a8495e6152f6c551132a537e11.
mailbox/director/20261208-2210_director-support_T-20261207-008_ui-feedback-and-mascot-jobs.md
mailbox/gpt-asset2/20261208-2212_director-support_T-20261207-008_map-ui-production-brief.md
mailbox/web-claude/20261208-2214_director-support_T-20261207-008_ui-layout-typography-feedback.md

이 인계로 게임 코드 정본·라이브·캐릭터 직업·스킬·저장 구조는 변경하지 않았다. 원본 대조와 담당 수신·기술/시각 검사·게임 적용은 각각 근거가 필요하다.

## 실제 공용 실물 전달

Dropbox 경로: /NyamPrivateOps01/NyamNyam_UI_Department_Handoff_20261208_R01.zip
Dropbox ID: id:BRlhtdXx19oAAAAAAAAARg
서버 수정: 2026-12-08T13:15:09Z
크기: 19472942B
SHA256: ccb43cb076c5682d6f9bcab20330ba42f7ccbf9de19df5b4bf414ca4e8db79cc
업로드 응답 completed 확인. 담당 수신/압축 해제/해시 ACK는 미확인.

이 경로의 candidate/는 이미 진행하던 기술 지원을 중단 시점에 보존한 미검증 참고 후보다. 새 원화 제작과 실제 제품 적용은 해당 부서와 기존 단일 작성자가 맡는다.

## 현재 공유 경로 구분

runtime 참고 후보 및 원본대조 문서16개는 격리 브랜치 support/t008-ui-feedback-20261208 의 commit 6e8f58e6fb2d9fac8d73853c4bae2605cba3293d 에 있다. main의 최신 공용 기록은 이 브랜치의 DECISIONS/TASKS/STATUS로 덮어쓰지 않는다. 필요한 design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/ 하위 후보만 기존 소유자가 선택적으로 인수한다.

main 후속 분석: [첫판 진단](gameplay_feedback/DIAGNOSIS.md), [재미 검수 기준](gameplay_feedback/ACCEPTANCE.md), [실행·추론 프로필](EXECUTION-PROFILE.md).

사용자 추가 덱내 랜덤소환/영웅직접조종/마스코트성장 협의: mailbox/director/20261208-2226_director-support_T-20261207-008_user-deck-controlled-hero-and-execution.md. 제품 구조 확정이 아니라 컨트롤타워 판단 요청이다.

기존 총괄 즉시 실행 도구의 결과는 다른 채팅을 깨우는 백그라운드 호출이 아니라 이 대화의 inline 실행이었다. 기존 16개 채팅이 실행됐다고 보고하지 않는다. 이 세션의 별도 high 추론 작업자 3명이 아래 05 원본 선별, 06 환경 후보, 07 UI 선별·보완을 실제 수행했다. 원래 부서 채팅의 실행과 구분한다.

## 22:40 KST 실제 제작·선별 전달 R02

- 실물 ZIP: /NyamPrivateOps01/NyamNyam_Art_Delivery_20261208_R02.zip
- Dropbox ID: id:BRlhtdXx19oAAAAAAAAARw / 업로드 completed / 서버 수정 2026-12-08T13:40:11Z
- 23,726,459 bytes / SHA256 4ef86f77be6c2cb0dac9ccb0ac127528c4863a339b6c5be4480ebca1d3c54866
- ZIP 28파일·이미지15개, CRC 통과. 기존 입력27개 바이트 보존, 이미지15개 장부 해시 일치, HTML2개 로컬 참조44개 모두 ZIP 안에 존재. 실제 브라우저 렌더 검사는 미실행.
- 압축 해제 후 START_HERE.md에서 시작. 상대 경로를 유지해야 05 gallery와 07 REVIEW가 원본을 읽는다. 개인 대화 사이드바 캡처·과거 지원 직접 제작 맵·중첩 ZIP은 제외.

| 담당 산출물 | 실제 완료 | 다음 검수/작업 |
|---|---|---|
| 05 캐릭터 | 6계열 원본 선택, 계열별 선택 위치·변형 관계·부족 파츠, 원본 참조 갤러리 | 몽젤은 승인 마스터. 크림혼형·소다린 여우형·초콜릿 용형·고글 호랑이형·흰 크림갈기형은 시각 계열 분류. 이름/직업/성장 관계를 director와 대조. 단체 그림을 개별 투명 게임 자산으로 취급하지 않음 |
| 06 환경 | map0 딸기언덕 ground 원본 1254×1254 RGB, 2,257,873B; sha256 59cf60a350375e966a03bc6922fa325295e6721fa2a634536b588112592145de | 기존 도로·배치·판정 아래 채움 위치에 비율 유지 합성. 일부 코너 장식은 안쪽으로 들어와 가로/세로·전투 밀집 확인 필요. 게임 적용 미실행 |
| 07 UI | 기존 장비·탈것·직업·설정 4원본 선별, 펫·날개 2신규 후보와 프롬프트/manifest | 신규 펫의 떠 있는 잔여 픽셀, 날개 넓은 후광을 root가 직접 확인해 **두 신규본 모두 게임 적용 보류**. 후속 편집도 담당 재검수에서 개선 실패 보고. 기존 SVG/아이콘 기능 연결 보존. 직업 배너를 선택 아바타로 자동 교체하지 않음 |

원본·기술 후보·검수 통과·실제 게임 적용은 구별한다. 이 패킷 전체를 일괄 승인/게임 적용하지 않는다. 재사용 가능 입력부터 국소 통합하고 결함 후보는 보존한 채 제외한다.

## PC 실행자가 켜졌을 때 이어받을 실제 일

- Codex: mailbox/codex-home/20261208-2236_director-support_T-20261207-008_early-combat-deck-and-hero-review.md. 먼저 기존 director의 2230 release-blocker-candidate와 R2 정확한 입력을 대조한 뒤 초반 공격 기여·자동 재배치·실제 덱 소환 풀·강화 표시를 재현하고 격리 수정한다. 영웅 직접 조종/성장 구조는 최신 director 판단과 연결한다.
- Claude Code: mailbox/claude-code/20261208-2236_director-support_T-20261207-008_first-battle-fun-and-ui-qa.md. 같은 후보에서 신규/성장 계정과 무입력·반복 뽑기·전략 플레이의 결과, UI 접근/회전/저장/실제 조합을 독립 검수한다.
- 기존 director의 2230 결과에서 첫 조합 병목은 결과 카드와 재료 카드 잠금이며 g5 비용은300이라고 계측했다. 과거 사용자 전달 보고의600~1200을 현재 사실로 고정하지 않는다. 해당 분석의 실제 폰 검수/게시 완료도 아직 확인하지 않았다.
- web-claude는 기존 단일 홈/UI 통합·게시 담당이다. Codex/Claude Code 기동 요청은 이 소유권을 바꾸지 않는다. 메일 등록과 PC 세션 실제 실행/수신은 구분한다.

후속 공용 기록에서 codex-home 배치/입력/강화 후보와 claude-code 독립 QA 실행 보고가 확인되었다. PC 기동 요청을 반복하지 않는다. 16개 채팅 재입력·파일 수동 전달을 요구하지 않으며 실제 담당 수신/통합은 별도로 추적한다.

## 최신 release-blockers 입력용 UI 적용 후보 — 2026-12-08 KST

최신 release-blockers 입력용 [실제 적용기](candidate-r2-compat/apply_candidate.py), [UI JS](candidate-r2-compat/ui-polish.js), [UI CSS](candidate-r2-compat/ui-polish.css), [검증 결과](candidate-r2-compat/VALIDATION.json)를 main에 전달했다. 과거 v9 전용 적용기 대신 이 정확한 입력용 후보를 사용한다. 기존 UI JS/CSS 자체는 바이트가 같으며 새 디자인이나 전체 게임 사본을 추가한 것이 아니다.

입력 index SHA256 60c7c8fc4a80252ca125dbee490f4648b950e85434b0d6b2151abc1013476bfa, 같은 폴더 modal-entry-beta.js SHA256 31c8163942fb63fe2892004832aab3c514ef765f3f5fee49de98f6ae6d22fcbc를 요구한다. 최신 정본이 다시 변했으면 적용을 거부하고 차이를 먼저 대조한다. 출력 index SHA256 c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133.

적용: 네 파일을 같은 폴더에 두고 `python apply_candidate.py --source-index <검증한_release후보>/index.html --output <별도_새_overlay_폴더>`. 출력은 전체 게임이 아닌 4실행파일+receipt이며 기존 정본을 덮어쓰지 않는다. 같은 후보의 전체 파일과 합칠 때 실제 build manifest를 다시 생성한다.

완료 검사는 정확한 입력/의존성 해시, 원본 보존, index 삽입2곳, 기존 로더43개 순서 보존→44개, 모달 add-on 바이트 보존, 동일 재적용 쓰기0·mtime보존, 변조/과거index·누락/변조modal·오염출력 거부다. 실제 DOM·CSS·폰·터치·저장·독립QA·게시 통과는 아니다. UI의 button min-height48px가 모달44px보다 우선할 수 있어 작은 가로 화면의 모든 버튼 접근/스크롤을 실제 확인해야 한다.

## 실제 부서별 이미지 15종 제작 완료

[캐릭터6·환경3·VFX3·UI3의 개별 PNG와 전달 기록](production-batch-20261208/README.md). 추가 NEXT 없이 이번 제작 묶음을 완료했고 한글 미리보기·원본 ZIP을 함께 전달했다. 정지 원화 후보이며 런타임/모션/독립QA/게임 적용과 구분한다.


## 수락한 그림체의 후속18종 제작 완료 — R02

[몽젤 포즈4·맵 연결4·황룡 개별 검5·핵심 UI5의 원본 및 공용 인계](production-batch-20261208-r02/README.md). 사용자15종 확인 후 같은 방향의 제작 계속 지시에 따른다. 18개 선택 원본/ZIP/내장 미리보기 해시를 대조했고 맵/검9개는 제작자 외 정적 소재 검사도 수행했다. 공용 ZIP11250477B, SHA25602395c6540b68fadbd92039d533fc6d1deaf2bf201fad69a43df7c3959e37e92. 실제 모션·게임 적용과 구분한다. 사용자 추가 작업 없음.
