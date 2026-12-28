# T-20261207-008 · 07 · 대표 요청 #5 승급 비용 표시 R01
상태: 기존 character-stage R02의 능력치 상세 하위 **격리 레이아웃/상태 계약**. 미합의·미게시. [20:28 director 지시](../../mailbox/all/20261209-2028_director_T-20261207-008_v64-p0-exact-seams.md) 및 13 판정 인수. 기존 07 detail R02 blob ff61808923e23c336c2cd8099ad6a6c6da889652, commit aae734f071f91c67e2f3f6ef75d3e8aff79a8d0a 재확인. 원화/아이콘 신규 제작 및 실제 저장·차감 코드 변경 없음.

**실물:** [upgrade-cost-R01.html](upgrade-cost-R01.html), commit 799d4d094b935e05f4ec4875d7562fd54467ba63, Git blob 4df44b94b1f9494a9674bb737eb5a891d4141874, SHA256 f6994f0e5e673aea8c223854b87925f2d63725686f04d3ff8753c90226d2d7bb. 로컬 Chromium 시험본과 Git blob 일치 및 등록본 재열람 완료. 격리 기록은 생산 MANIFEST/승인 목록에 넣지 않는다. PROTOCOL에 07 발신 ID 미등록: 새 mailbox 미발송.

입력: 공개 앱 동기 사본 v64 435d1739e0d2350fdf46a6f7fcb0db251531292b, char.js c93f5989ddf379c4154ded09829830707d1b6468 L28/L30, index.html 8cca6044a6b50c33e962f05c417d8aac25675c84 L211 .qb 84px/L223 nowrap/L343 42px. 실제 실기 JPG는 13/총괄 판독 인수이며 이번 직접 재열람 없음. private v36 b451201b3501ea6ebbaa25dc864b14a61762da88와 혼용 금지.

## 제안/검사
가로 비용 2열/세로 라벨과 값 2행으로 CTA 밖에 진주·보석 표시. WCOST[gr] 그대로 바인딩; 보석 0은 기존처럼 생략. 정확 금액과 쉼표 제공, 전역 K 표기 변경 없음. 14,000/2,500 등은 대역 샘플, 확정 비용 아님. 가로 폭 600px는 해당 상세 후보만(전체 모달에 적용 금지), 48 CSS px는 실기 48dp 검증 대체 아님. 승인 원화·폰트·등급/재화 아이콘은 디자인3 결과 사용. CSS는 레이아웃 검증만.

Chromium headless 격리 실측(파일 URL 정책 차단으로 page.set_content 사용): baseline 3/3에서 cost right-panel right=3.640625 CSS px 초과. v64 일부 규칙과 구조를 재현한 대역이며 전체 앱 cascade/폰트/아이콘 적용 없음. 최초 200% 가로 CTA 가림을 발견해 가로 폭 및 비용 열 배치를 보완 후 재시험.
- 844×390, 667×375, 390×844 × root 100/200% × READY(14,000/2,500; 999,999,999/999,999,999; 0/0), SHORT, MAX = 30/30 통과.
- 비용 텍스트 전체·CTA 가시 및 순서, overflow 0, CTA 48~56px, READY 격리 클릭 1회, 비활성 클릭 0회 확인. 실제 차감·취소·중복탭·저장실패·회전·실기 노치·접근성 보조기기·독립 QA 미시험.
- 로컬 ZIP SHA256 ef77128a8c43d17be3c6990639675b912a00aa4a47510f9a314c840ffb1e9ea1, test.py bb6e57b114528c52bdd08092362bb6bece3bff669a40a3a1196eecf0346f0847, results.json b13f462cdac2cc626e7ea0a3bfb2a1d2afe49fb20a923b101e2f4c0364efbb08. ZIP 및 스크린샷 6개는 대화 산출물, private repo에는 HTML·이 판정만 등록.

## 다음 기존 담당과 합의 경계
12/11: READY는 현재 프로필/직업/등급/WCOST/잔액 snapshot에서 기존 wup 호출; 두 금액이 보이는 상태에서만 실행하는 방안은 합의 후보. SHORT는 비용 계속 표시+disabled 및 부족 문구. MAX는 비용 제거+disabled. UNKNOWN/STALE은 재조회 전 실행하지 않는 방안. CANCEL 명령 0, PENDING 중복탭 방지 및 실제 저장 성공 이벤트 전 성공 연출 금지의 방안은 기존 소유자와 논의. 이번 후보는 실제 저장/경제/차감 변경 없음.
13: 동일 최신 실제 원본·승인 디자인3 스킨에서 3뷰포트·안전영역·양손·글자 확대·두 재화 수치·취소/연타/저장실패·실기 검사. director 전원 명시 합의 및 별도 게시 요청 후 web-claude 게시 전용. 수신·통합·독립 검수·배포 모두 미확인. T005 및 보호 범위 그대로.
