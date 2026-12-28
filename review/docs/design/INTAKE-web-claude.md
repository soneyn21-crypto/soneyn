# 인수표 (web-claude 관리, 근거 기준)

갱신: 2026-12-07 22시대 · web-claude(냠냠 개발창). 총괄 T-008 회신의 역할 분담(인수표·작업판 정리)에 따름. 이 표는 상태 기록이며 승인·적용 결정이 아님. 근거 없는 단계 상승 금지.
단계: 미수신 → 수신(해시) → 제작자 시험 → 독립 검수 → 총괄 인수 의견 → 게임 적용

| 후보 | 담당 | 기준·해시 | 근거 | 현재 단계 | 막힘/다음 |
|---|---|---|---|---|---|
| c14 작업 원본 | web-claude | nyam-ops src/c14 553038c → b2dd6da(HERO 저장) → 49197eb(x2 알림) | director 39파일 바이트·1,170경로 목록 대조 | 수신(부분 바이트) | 전체 자산 바이트 검수 아님 |
| HERO 저장 결과불명 수정 | web-claude | b2dd6da ava.js | 제작자 ava_save_test 13/13(로컬 브라우저) | 제작자 시험 | claude-code 독립 검수 요청함 → 총괄 인수 판단 |
| x2 해금 알림 저장 확인 후 | web-claude | 49197eb ftue.js | 제작자 x2_notice_test 5/5 | 제작자 시험 | 독립 검수·총괄 판단 |
| 외형 확정 묶음1(이전안) | web-claude | 8c1429c | 총괄 HERO-SAVE-REVIEW | 인수 보류 → b2dd6da로 대체 | — |
| P01 사망·압력 | codex-home | handoff/T-20261207-012 P01.diff 66bbc131… | 제작자 Edge trace / claude-code Q61 국소 PASS(6개 기존 실패 해소, 기존 통과 D1c 유지) / web-claude c14 복제본 회귀 0 실패 | 총괄 국소 수락 의견 | 본편 미적용. game.js 작성자·Q04 순서 결정 대기 |
| PERF-01 성능 패치 | director 패치 | director/patches/PERF-01.patch | web-claude c14 통합(충돌 1곳 수동)·회귀 통과 | c14·공개 play에 포함 | 독립 성능 검수 없음 |
| AUDIT-01 연출 인계 | codex-home | Dropbox AUDIT01-Private.html 14,670,354B | director 복호화 | web-claude 미수신(키 없음) | 키는 재요청하지 않음 |
| AUDIT-02 로딩 개선 | codex-home | Dropbox AUDIT02-Private.html sha256 017f9236… | home 54개 검증, director 복호화 | web-claude 수신(암호본)·복호화 불가 | handoff/T-20261207-012/AUDIT02-ACK-web-claude.json |
| R4 독립 후보 | director | 61,212,075B sha256 52f73d17… | director 대조 | web-claude 미수신(함수별 6항목은 독립 반영) | 바이트 대조 안 됨 |
| 공개 테스트 게임 play/ | web-claude | nyamnyam 0d75b5e | play_test 8/8(실주소) | 게임 적용(공개 테스트) | 크라켄 시험 연결(반려 형태) 남아 있음 → AUDIT01 적용 시 제거 |
| 여자 화로 창기사·젤리 조련사 후보 | gpt-asset1 | 없음 | 사용자 언급만 | 미수신 | gpt-asset1에 업로드 요청함 |
| Q04 완결 checkpoint | 기존 Q04 담당 | 없음 | — | 미수신 | 완료 원장·영수증 출처 키 선행 조건 |
| Q05 GPU 성능 | 기존 Q05 담당 | 없음 | — | 미수신 | — |
| 마지막 지역 일반 보스 pool | 콘텐츠 담당 | c14·R4·public data 동일 | director combat 감사(909→910 b.img 오류) | 결함 확인 | 콘텐츠 담당 카탈로그 후보 필요 |

## web-claude가 지금 손댈 수 없는 것(작성자 확인 필요)
- game.js: settleCl/canSettle(완료 수), rcvOnce(영수증 키), 보스·정복 보상 — P01 작성자·Q04 단일 담당 순서 결정 후
- home.js endRun 정복 prefix·startPanel 시작점 — 작성자 확인 후(web-claude도 과거 편집자였음, 총괄 배정 필요)
