# 01 제작운영 인계 후보 · T-20261207-008 · 2026-12-08 23:44 KST
작성: 01 제작운영부 (이 대화의 위임 범위 내 독립 산출물; 등록된 mailbox actor로 사칭하지 않음)
수신 예정: 기존 director/비서 → web-claude, codex-home, claude-code, 10 사운드·음악부
기준 private main abc8bd9397f22484128b53d07dc1e91492003d7a. 기존 TASKS/STATUS/완료표에 대한 증거 보강 후보이며 별도 작업판/ID/발주/승인 아님.

## 1. 바로 이어갈 기존 인계
- director e44b7be66653c2e9b31833f0fe9265881d20a22c: 배치/입력 R1→R2 통합 조건부 승인, 강화 무효 구매 일시 차단 지시, 후속 팩 실패 국소 수정 지시.
- codex-home abc8bd9397f22484128b53d07dc1e91492003d7a: safety-r3 실제 후보 제작. 기존 director/claude-code/director-support/gpt-asset2 메일에 결과가 존재하며 실제 수신 별도. 새 요청을 중복 등록하지 않는다.
- 후보 경로: design/T-20261207-008-followup/implementation-01/product/release-blockers-20261208/codex-home-placement-r1/safety-r3/
- R3 입력 game.js dbb59dfeb168778a9f7d9228f9d0782bc8e21f84627cf0c9a7b6975d2b44925d 유지. output.json blob fdab3566a85d1edb94c415b12a3ac3d49ffb05d9: home.js 39a3952f0c7b377ab315d2f009a0a5e764ec90913efe8cb42068c4f16b2a544a, adaptive-controls.js f546ad3f91ea6cd85e27e11fc4f1c4b31024c99c5c90087650c4ac608c8f802a, 장부 8b4f9be07b4f424734154e9f63ae813e28ef5fafa51d16e9a410c3c9fb93242b.
- 01이 실제 ui.patch(blob 89a7cff2cf7914c7b9fdf255989a628c901daabb)를 읽음: home.js upgPanel 구매 버튼/차감 제거, adaptive-controls의 강화 안내 및 기력/소모 문구 변경. **주손 UI와 adaptive-controls.js 경합 가능**. 최신 주손 변경이 들어갔다면 해당 함수/문구만 이식, 원본 R3 전체 파일 덮어쓰기 금지. web-claude가 정본 200파일 기반으로 조립하고 후처리 201파일을 재생성, Android는 정본 유지. 별도 u57 LAB, 09 u63/first-freeze 실험, 덱/공격력 복구 실험은 이번 합입 제외. 사용자가 승인한 원화/판정/저장 보존.
- 기존 23:30 독립 QA R1 197와 v10 정본 200 장부 직접 비교: 196 SHA 일치, index.html 1 변경, ui-polish.js/css/apply.json 3 추가; game/save/sec_save/forge/data 동일. 장부 비교이며 실제 live 바이트/실행 검수가 아님. R3 통합 후에는 변경 UI/강화 차감 0/기존 강화 기록과 재개/드래그 취소/회전/주손·저장 경계 우선, 기존 검사 증거 재사용. 실제 양손/폰 QA 미완료. R3 제작자 검사 17/17 및 정지3/3, 추가 차감0/재개 1사례는 보고된 제한 범위만 인정. 

## 2. 선행팩 실패의 실제 자산 의존성(01 직접 장부 검사)
입력: handoff/web-claude/T-20261207-008-beta-v10/split/pk-index.json blob d42f50448c8c5bc74a12d79c6fd21529b66fc926, corekeys-L812/P375 blob 4d9bef64f6f182f2aff1c5e4e0d446d5077ea7ce. 기존 f 636키, 선행 c.f 169키, 관측 합집합 160키 전부 포함, 원본 대비 길이/MIME 불일치 0, 원본/선행 offset 범위 오류 0. 실제 바이너리 재해시 및 HTTP 테스트는 미실시.
| 실패 팩 | 선행 미포함 의존 키 | 그 바이트 합 | 예시 |
|---|---:|---:|---|
| 0 |164|13179040|a/eqf_g0.webp|
| 1 |90|13699288|a/sk_haetae.webp|
| 2 |85|14509580|a/uc_u63.webp|
| 3 |128|10729590|a/us_u63.webp|
| 4 |0|0|15키 전부 선행|
총 467키. 후속 팩 실패 후보의 실제 HTTP 장애 주입 시, 정상 후속 팩 진행 + 실패 팩의 대표 키 복구/명시 안내 + 선행 정상 상태를 동시에 확인. 새로운 결함 발주가 아니라 기존 director 선행팩 복구 지시의 검수 입력. 총 전송 장부 63039569B, 기존 57578565B, 선행 5461004B 중복. 실패 여부를 장부만으로 확정하지 않는다.

## 3. 10부서 신규 음원 실물 회수
기존 v10 해시 장부: s/ 46개(8 BGM 포함), snd_rm/30개, motion/audio/10개, 총 86개. 새 3곡·23효과음 제작 보고와 별개. 01이 Dropbox /NyamPrivateOps01 직접 목록 65항목/has_more=false와 제목 검색 NyamNyam_Audio, 냠냠디펜스 사운드, BGM SFX(각 0건), Library 제목 검색, 관련 공용 기록과 비교했으나 신규 26종의 정확한 납품 원본 위치·SHA를 찾지 못함. 파일 부재 단정 금지. 원본 생성 세션이 실제 ZIP/개별 경로와 SHA256, 이벤트 매핑, 상업권리 근거를 기존 10→director/통합자 인계에 연결하면 01 인수 가능. 기존 음원 삭제/새 제작/재발주 금지. 사운드부 자체 제작 보고는 전달/ACK/청취/적용과 구별.
## 4. 상태
아트15 사용자 시각 확인/계속 제작 지시 및 R02 18종 발주는 기존 director-support 기록 사용. 별도 발주하지 않는다. 본 문서는 기존 총괄의 판단/업무를 바꾸지 않는다. 제작운영부 자체 후보 등록에만 해당하며 기존 정본/메일함/상태 장부 미변경, 수신/실기/게시 미확인. 사용자 행동 없음.
