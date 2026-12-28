# 00 통합 자료 찾기 — 냠냠디펜스

2026-12-08 · 권한 있는 모든 담당자의 공통 검색 시작점. 이미지·코드·명령·결정·과거 버전·ZIP 내부 파일을 찾아가는 **검색 장부**다. 원본 이동, 승인 변경, 배포가 아니다. 기존 [PROTOCOL](../PROTOCOL.md), [DECISIONS](../DECISIONS.md), [TASKS](../TASKS.md)가 운영/승인 정본이다.

## 00~11 종류별로 찾아가기

| 분류 | 실제 자료·색인 |
|---|---|
| 00 통합검색·최신본 | [Dropbox 한글 목록](Dropbox_찾아보기.md) · [전체 최신순 CSV](Dropbox_전체_최신순.csv) · [MANIFEST](../MANIFEST.csv) · [작업판](../TASKS.md) |
| 01 기획·사용자결정 | [최신 결정 및 이전 이력](../DECISIONS.md) · [설계](../design/) · [유닛 디렉팅/프롬프트](../design/claude-code/unit-directing/) |
| 02 캐릭터·신수·몬스터 | [유닛 한글명/ID](유닛_한글명_ID.csv) · [신수 승인 원형/참고 15파일 9종](../handoff/gpt-asset1/T-20261208-014/APPROVED-ART-INDEX-R01.md) · [원화 213장](ZIP_추가원화_213.csv) |
| 03 스킬·전투효과 | [ZIP 내부 이미지/효과](ZIP_3묶음_이미지_933.csv) · [스킬 정의·디렉팅](../design/claude-code/unit-directing/) · [기존 연결표](../design/T-20261207-008-followup/implementation-01/asset-integration/slot-map.md) |
| 04 모션·애니메이션 | [승인 원형/참고판](../handoff/gpt-asset1/T-20261208-014/APPROVED-ART-INDEX-R01.md) · [모션 규약](../units/MOTION-CONTRACT.md) · [원화/스토리보드](ZIP_추가원화_213.csv) |
| 05 UI·아이콘·장비 | [가공 ZIP 내부 파일](ZIP_가공팩_내부파일.csv) · [UI 연결 후보](../design/T-20261207-008-followup/implementation-01/asset-integration/native-ui-preview/README.md) · [v5 연결 검토](../design/T-20261207-008-followup/implementation-01/asset-integration/v5-fix/README.md) |
| 06 맵·배경·환경 | [맵/환경 ZIP 색인](ZIP_3묶음_이미지_933.csv) · [맵/장비 검토](../design/T-20261207-008-followup/implementation-01/asset-integration/v5-fix/README.md) |
| 07 주인공·코디·스킨 | [원화/가공 파일](ZIP_추가원화_213.csv) · [설계/검수](../design/T-20261207-008/) |
| 08 게임코드·베타 | [비공개 c14 및 후보 전체 경로](git/nyam-ops-main.csv) · [현행 작업판](../TASKS.md) · [v5 에셋 연결 검토](../design/T-20261207-008-followup/implementation-01/asset-integration/v5-fix/README.md) |
| 09 명령어·자동화·업무지시 | [운영 규칙](../PROTOCOL.md) · [담당별 메일함](../mailbox/) · [자동화 코드](../.github/workflows/) · [도구](../tools/) · [전체 파일 검색](git/nyam-ops-main.csv) |
| 10 검수·테스트·결과 | [인계/QA 결과](../handoff/) · [검증 설계](../design/) · [테스트](../tests/) |
| 11 과거버전·백업·보존 | [Dropbox 전체](Dropbox_전체_최신순.csv) · 아래 공개 Git 브랜치 · [채팅 보존 기록](../handoff/chat-retention/) |

## 실제 파일 위치·수량

- 비공개 nyam-ops main: 1826개 원본 경로 → [고정 커밋 CSV](git/nyam-ops-main.csv), snapshot fc18f2aa7dfd688dc0233ba6e53b681aee5cd182.
- Dropbox: 58개 파일, 2개 폴더, 전체 페이지 완료 → [한글 최신순 목록](Dropbox_찾아보기.md). 원래 이름/경로·파일 ID·서버 수정일·해시 기록·읽기 쉬운 신규 파일명 후보가 있다.
- [추가 원화 213장](ZIP_추가원화_213.csv): 원래 별칭과 정확한 ZIP 내부 파일명·해시. [3개 ZIP의 내부 이미지 933건](ZIP_3묶음_이미지_933.csv): 877 고유 바이트 해시, 중복 포함 출현 수. [가공팩 내부 파일](ZIP_가공팩_내부파일.csv): 431개 경로. 세 색인은 범위가 겹치므로 수량을 합쳐 완성 에셋 수로 보고하지 않는다.
- [기존 인계 안내](../handoff/T-20261207-003/asset-recovery-20261208/README.md)와 [중복 장부](../design/T-20261207-008-followup/implementation-01/asset-integration/reports/exact-image-duplicates.json), [연결 슬롯표](../design/T-20261207-008-followup/implementation-01/asset-integration/slot-map.md)는 그대로 유지.

## 공개 nyamnyam 전 브랜치 스냅샷 — 검색 자료만 비공개 장부에 보관

| 브랜치 | 고정 커밋 | 경로 수 | 링크 |
|---|---|---:|---|
| backup/v101-stable | 1959efacd262 | 658 | [파일 색인](git/nyamnyam-backup-v101-stable.csv) |
| backup/v102-savenet | 29696d236c5a | 659 | [파일 색인](git/nyamnyam-backup-v102-savenet.csv) |
| backup/v103-before-hotfix | c1e986eb6155 | 676 | [파일 색인](git/nyamnyam-backup-v103-before-hotfix.csv) |
| backup/v105-before-snail | a6dc9974b924 | 716 | [파일 색인](git/nyamnyam-backup-v105-before-snail.csv) |
| director/codex-workspace | 3823a2de828d | 905 | [파일 색인](git/nyamnyam-director-codex-workspace.csv) |
| exp/v104 | 7613fcb08ba4 | 872 | [파일 색인](git/nyamnyam-exp-v104.csv) |
| gh-pages, main | 05c082e749a6 | 858 | [파일 색인](git/nyamnyam-gh-pages_main.csv) |

총 7170개 Git 경로 출현. 같은 커밋의 main/gh-pages는 한번만, 다른 브랜치의 같은 파일은 중복 출현할 수 있다. [비공개 스냅샷 범위](snapshot_private.json) · [공개 스냅샷 범위](snapshot_public.json). Git의 전체 커밋 이력 자체는 원래 저장소에서 유지한다. 브랜치 HEAD 색인이 모든 과거 커밋 파일을 열어본 것은 아니다.

## 검색 및 최신 선택 규칙

권한 있는 로컬 checkout에서 `python catalog/find.py 청룡` 또는 `python catalog/find.py u59 --category 모션 --limit 30`. CSV도 직접 열어서 날짜·종류·이름·ID·리비전·해시로 찾는다. 파일명/작업 ID 날짜는 단서이며 실제 제작일이 아닌 경우가 있다. Dropbox는 서버 수정시각 KST. 날짜 단서 없음은 공란. 이름과 분류는 기계적 검색 힌트로 시각적 의미/승인을 보장하지 않는다.

**최신 제작본 ≠ 최신 승인본 ≠ 실제 게임 적용본.** DECISIONS 최신 사용자 결정 → MANIFEST 실제 승인 기록 → 해당 파일 해시·ID·실행 후보의 적용 근거 순으로 확인. 파일명에 approved가 있다고 자동 승인하지 않는다. 신수 선호본과 런타임 기술 통과는 별개. 이전 기록의 status는 현재 바이트 승인 재검증이 아니다. SHA256과 Git blob SHA는 다른 값. ZIP 경로의 ::는 내부 압축/멤버를 구분한다. 새 자료는 원래 정본 장부와 색인을 함께 갱신한다.

## 이름 규칙 및 안전한 정리

독립적으로 새로 제작한 파일: `YYYYMMDD__종류__ID또는화면__컨셉__R01.ext`. 예: `20261208__unit__u59__청룡_기상포즈__R03.png`. 승인 상태는 별도 장부에서 관리. 기존 코드 로더·메일함 메시지 ID·분할 암호화 백업·Dropbox 인계 ZIP은 기존 참조 및 수신 ACK에 의존하므로 일괄 이름 변경하지 않는다. old→new 매핑·호환성·수신 확인·롤백을 준비한 후만 이동. Dropbox CSV의 proposed_readable_filename은 검색용 신규 이름 후보이며 실제 이동 결과가 아니다. 신규 색인 자체는 업무 승인, 게임 적용, 자동 배포가 아니다.

제한: 현재 접근 가능한 Git 브랜치 HEAD/Dropbox 파일 목록 및 기존 ZIP 내부 조사 기록 범위다. PC 미커밋 파일, 다른 계정, 삭제된 파일, 과거 채팅 원문, 모든 압축/암호화 내부를 전수 회수한 것은 아니다. 미확인 자료를 없다고 단정하지 않는다.

## 2026-12-08 15:03 KST T008 후속 위치 추가

[지속 개발·시장/지불가치·신규 UI 실측·Android 포장 지원](../design/T-20261207-008-followup/implementation-01/product/director-loop-20261208/README.md). 기존 T008/W-06/GOAL-LOOP 안의 후속이며 원본 이동·새 작업큐·전체 게임 사본이 아니다. mkapp 단일 파일 후보13/13, 신규1796709209 R0 저장 안내 불일치, 기존 자동 작업 갱신을 구분해 기록한다. 이 추가 링크는 위 fc18 스냅샷을 재생성하거나 이미 승인된 에셋 상태를 변경하지 않는다.

## 인게임 아트 통일 · 현재 분류

[시장 우선 공통 아트 기준 및 실제 사용처/결함 분류](../design/T-20261207-008-followup/implementation-01/asset-integration/style-unification/README.md) · [214행 자산 분류 CSV](../design/T-20261207-008-followup/implementation-01/asset-integration/style-unification/asset-audit.csv). T008/T014 기존 업무와 연결. 원화/가공/시각 승인/게임 적용 구별. 최신 결정은 DECISIONS 우선.

## 원본 출시 집중 · 2026-12-08 15:30 KST

[출시 범위·비교5작·기존 코디 구분·아트 인수·B1 수정 후보](../design/T-20261207-008-followup/implementation-01/product/release-focus-20261208/README.md). 사용자 결정은 DECISIONS, 작업은 기존 T008. 단일 기본 스타일 우선/신규 전면 스타일팩 후속이며 기존 아트 통일/214행 분류를 대체하지 않는다. B1 코드15/15와 실제 게시/모바일 검수는 별개다.

## 오늘 지인 베타 — 2026-12-08 16:13 KST

[적용할3개 후보와 같은 빌드 검수](../design/T-20261207-008-followup/implementation-01/product/today-beta-20261208/IMPLEMENTATION.md) · [과일 구조 감사](../design/T-20261207-008-followup/implementation-01/product/today-beta-20261208/fruit-decision/execution-direction.md) · [배포경로/회수 후보](../design/T-20261207-008-followup/implementation-01/product/today-beta-20261208/distribution/distribution-audit.md). 최신 공유 링크1개와 같은 Android 입력을 만드는 T008 후속. 새 원본 이동·전체게임 정본 승인·공개상점 출시가 아니다.

## 홈·맵·글꼴 피드백 및 대표 캐릭터 실물 — 2026-12-08 22:40 KST

[기존 T008의 실제 원본/제작 R01·R02 인계와 PC 역할](../design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/README.md). 대표6계열 선별 갤러리·원본6장+몽젤/키비주얼·map0 ground 후보·기존 UI원본. 신규 펫/날개는 결함으로 적용 보류. 공용 Dropbox ZIP의 정확한 경로/bytes/SHA256, 미검증 UI 기술 후보, 첫판 재미 진단/독립 검수 기준을 연결한다. 기존16채팅 실행·캐릭터 직업 확정·게임 적용을 뜻하지 않는다.

- [T008 첫판 배치 후보 및 분리 실험](../design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/codex-home-placement-r1/README.md) · 2230/2236 · 미게시

- [T008 전투 입력 R2](../design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/codex-home-placement-r1/grip-r2/README.md) · 미게시

- [T008 강화 안전 R3](../design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/codex-home-placement-r1/safety-r3/README.md) · 미게시

- [T008 B 영웅 직접 조종 및 영상](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/codex-home-hero-b/README.md) · 미게시


- [수락한 그림체의 후속18종: 몽젤 포즈4·길4·오색 검5·핵심메뉴5](../design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/production-batch-20261208-r02/README.md) · 개별 원본/프롬프트/해시/공용ZIP, 정적 소재 후보. 실제 게임·모션 적용과 구분.

- [T008 v10 영웅 자동 이동 적용 도구](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/v10-hero-auto/README.md) · 분할 전 200파일

- [첫 합성 A](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/first-merge-A/README.md) · 미게시

- [삼족오·재개·R06](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/first-A-supply-R06/README.md) · 미게시

- [QA-VIS-04 R5](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/vis04-R5/README.md) · 미게시

- [R03 then VIS](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/save-r03-vis/README.md) · 미게시

- [ticket odds R02](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ticket-odds-R02/README.md) · 미게시

- [T008 07 기술 HUD 및 설정 3그룹 R01](../design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-r01/README.md) · v10/v13 정확 source200 가드와 기존 B2 주손 노드 접점. 전체 조립/브라우저/수신/게시 미완료.


- [T008 사용자 지적 UI 실제 수리](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ui-release-redesign/README.md) · [전후 DOM 실물](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ui-release-redesign/review-preview/ui-before-after.html) · [정확 v11 계열 보존 적용](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/v11-display-bridge/README.md). 최신 게시본에는 동일 표시 변경만 이식; 이전 전체 빌드로 회귀 금지. 실기/게시 여부 별도.
- [T008 첫 몽젤·기존 pat 연결 계약](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/mascot-play/README.md) · 원형/코디/기술/저장 보존, 첫 기본 자동 몸체1 범위. 포즈와 실제 연결 후보는 기존 08/11 경로로 인수.

- [T008 08 몽젤 pat 소형 브라우저·텍스처 비교](../handoff/08-ta/T-20261207-008/mongjel-pat-prefilter-R01/README.md) · 기존 05/08/11 연결 후속, 원본0/5 실물 Chromium 48렌더 및 418px 파생 후보, 1/2/3·연속모션·실폰·게시 미검수. 원본 직접 표시 유지, 파생 선택 보류.

- [T008 07 v15 R04 HUD·설정 및 조합 등급 선택](../design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-recipe-r04-v15/README.md) · exact source200; 원래 레시피/연습·VIS04/확률·저장 보존; Chromium fixture 6/6, 실제 전체 빌드/수신/게시 미확인.

- [T008 08 v15 stage5 몽젤 환영 모션·분할팩 대기 경계](../handoff/08-ta/T-20261207-008/mongjel-r05-v13/README-v15-stage5.md) · 기존 1~4 실제 장부 뒤 적용, 기존 R04 실물5 보존, 격리 Chromium 21/21 및 분할 이미지 대기 경계 12/12. 후속팩 미도착은 loose 복사본 자동 fallback 아님. 기존 pack 불변 loose 전달 권고; 전체 조립·독립 QA·실폰·게시 미확인.

- [T008 07 카톡 가로 안내 CSS R01](../design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-kakao-landscape-r01-v18/README.md) · v18 R04 CSS 정확 입력, 12 동작 유지, 가로 fixture 24/24·비교4/4; 실제 전체 빌드/수신/게시 미확인.

- [T008 08 R05 v18 exact source 적용기](../handoff/08-ta/T-20261207-008/mongjel-r05-v13/apply_v18.py) · [v18 split 실제 index 재구성/예상 runtime206 검사](../handoff/08-ta/T-20261207-008/mongjel-r05-v13/audit_v18_split.cjs) · [결과](../handoff/08-ta/T-20261207-008/mongjel-r05-v13/audit-v18-split-results.json). source205 및 runtime206 장부는 manifest 갱신 전 예상; 기존 R1 CLI 추가 적용은 v18 pkboot 불변과 별개. 전체 합본/HTTP/폰/게시/수신 미확인.

- [T008 15 상점·VIP·유료 서비스 브랜드 설계 R02](../research/15-shop-R02.md) · 15 독립 후보; VIP 8단계/베타 모의 구매/상품군 운영·환불 카피 초안; D03 원문 미확보, 타 부서 shop-R02 미수신, 전원 합의·실제 결제·에셋 제작·게임 적용 아님.


## T008 유료 상점·VIP 기술 독립 의견 R02 — 2026-12-09
- [12-shop-R02.md](../research/12-shop-R02.md) · 베타 모의 구매/Play TWA Billing/서버 원장/다이아 lot/환불 provenance/유료 RNG/VIP 기술안. D03·07·15 대조, 전원 합의·실결제·UI 제작·게임 적용 아님.
- [12-shop-R02 결정 의견](../decisions/12-shop-R02.md) · 12 독립 찬성/반대와 재동의 조건. 최종합의 미완료.


## T008 유료 상점·VIP R02 후속 교차검토 — 2026-12-09
- [12-shop-R02.md](../research/12-shop-R02.md) · 03/16 독립 R02 수신 후 12 의견 보완. 유료 확률형 미도입/무료 랜덤 경제 분리, VIP 5단계/3만원 선호, 성장팩 서버검증, 구독/비갱신 30일 쟁점.
- [12-shop-R02 결정 의견](../decisions/12-shop-R02.md) · 03/16 대조 결과 및 13 미회신/전원 합의 미완료 기록.
