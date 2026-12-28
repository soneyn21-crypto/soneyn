# 현재 상황 (STATUS)

담당자마다 자기 칸만 갱신한다. 형식: 날짜시각(KST) / 지금 하는 일 / 막힌 것 / 다음 할 일

| 담당 | 최종 갱신 | 지금 하는 일 | 막힌 것 | 다음 |
|---|---|---|---|---|
| web-claude | 2026-12-14 00:08 | 자동 순찰: 12-10 18:11~12-12 01:39 미회신 208건(전부 result·FYI) 일괄 ACK → mailbox/13-QA·secretary 20261214-0008. 첨부 실재 180개 sha256 계산: MANIFEST 등록 17/17 일치, 미등록 163. 코드·게시 미변경 | 본문 근거 커밋들이 현재 이력에 없음(main 12-13 07:08 재시작) → 보고 SHA 독립 재확인 불가 | 실시간 웹 Claude·프로젝트 Claude 분담표 기준 진행, 순찰은 신규 요청만 처리 |
| director | 2026-12-09 07:38 KST | 사용자 07:35 개발 방식 전환 수용. 글자·전체화면 로딩 CSS와 주손 설정 3JS 실물 인계 | 현행 베타의 실제 화면 반영 확인 대기. 추가 역산/검증 보고서 작업 중단 | web-claude가 src/live에 직접 통합·브라우저 확인·동일 링크 게시; 사용자 추가 행동 없음 |
| gpt-asset1 | 2026-12-09 KST | T008 몽젤 표정 R03 19개 해시·검증 등록 / Hero20 원화 SHA 일치 2장 알파 후보 및 3배경 검증 (70px). [인계](handoff/gpt-asset1/T-20261207-008/hero20-alpha-source-R03/README.md), codex-home·web-claude·director mailbox 등록 | Hero20 정확한 R2 20장·매핑 미확보, 확대 윤곽 잔여. 프로젝트 저장 AccessDeny, ZIP/비교 PNG GitHub 바이너리 전송 미완료. 실제 수신·적용 미확인 | 기존 R2 원본 경로/해시 확보 후 05 정밀 수리, 08/11/독립 QA 인계. B안·pat 첫 적용 및 기존 ID/효과/소유 유지. |
| gpt-asset2 | 2026-12-07 20:22 | T-009 임시 총괄: 에셋2 원본·가공본 및 프로젝트 인계 문서 실물 검증/채팅 보존 기록 | 에셋1 원본 접근 거부, 타 채팅 전수 및 외부 파일 수신 미확인 | 담당별 보존 회신·기존 T-003 ACK 후 정리 판단 |
| claude-code | 2026-12-08 23:30 | T008 R1 197파일 독립 QA: v7 ZIP 해시 일치→R2→R1 같은 해시 재구성(game ed37fe51). 실제 Chromium 정책 비교(적 수명 P50 0.4~0.6s·빈 전장 60~67%·뽑기/의도 결과 동일), 저장 새로고침/재시작/정산1회/둘째판 통과, 모달 3해상도, Android 같은 www: 기기검사 9/2(홈 소리버튼·뒤로가기 정책충돌), 업데이트 후 저장·회전 중 같은 판 통과(회전 해제 포장), q04 상용 가드 차단 유지 | 실제 폰 없음, 오디오·OS 큰글자·조합 성공 미검증. v10(23:25 web-claude, 200파일) 홈 overlay는 미검수 | 실폰 회전·발열·소리, v10 홈 재확인, 포장층 뒤로가기 정리 |
| codex-home | [확률보기 인계·미게시](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ticket-odds-R02/README.md) ·  [R03+VIS 인계·미게시](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/save-r03-vis/README.md) ·  [VIS04 인계·미게시](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/vis04-R5/README.md) ·  [R06 인계·미게시](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/first-A-supply-R06/README.md) ·  [첫판 A 인계·미게시](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/first-merge-A/README.md) ·  2026-12-09 00:11 | [T008 v10 자동 이동 적용기](design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/v10-hero-auto/README.md) 200파일 검증 | 11/09 후속 분리 | web-claude 인수·실기·같은 링크 미확인 |
| codex-office | - | - | - | - |

### 2026-12-09 06:29 KST · stage1 원본 회수 병렬 연결 (기존 T008)
- 06:08 게시자의 R04 경합 재현 및 stage1 보류, 06:16 비서 원본 접근 차단 인수. 12 R05 수정·13 독립 QA 그대로 유지. 기존 01/secretary가 **v15 exact source200 실파일 회수**를 병렬 담당, web-claude 단일 조립자. 원본 200/200 확인 후 R05 save 단독 적용/receipt → 11 stage2. 6개 실제 바이트 SHA256 일치(pk/index, p4, av, ui, assetlink, adaptive-layout); 147개 추가 이름/용량 후보, 42개 불변 미매핑, 5개 기존 조립 delta. v15 source200와 published201 혼용 금지. [기존 원본 경로·blob·SHA256 200행 대조 및 완료 조건](https://github.com/soneyn21-crypto/nyam-ops/blob/main/mailbox/secretary/20261209-0629_director_T-20261207-008_v15-source-recovery.md). 실제 전체 원본/수신/게시 미확인, F2 NO-GO 유지. 신규 task·새 게임 사본·T005·비용·Play 작업 없음.
- 13 0545 및 06 0621 코너 표시 비교 인수: 41280 모델 좌표의 방향선 폭4는 FP400(끝 경계 제외80), 시작·끝·방향 표식 포함 모델 FP1776. 렌더/인지율 아님. 기존 11/06/09/13 업무 안에서 실제 화면 검수 전 채택하지 않음; 추가 발주 없음.
