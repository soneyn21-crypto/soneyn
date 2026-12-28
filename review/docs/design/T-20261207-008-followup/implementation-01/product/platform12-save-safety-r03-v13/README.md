# T008 · 저장 안전 R03-v13 (2026-12-09 KST)
**v13 1796743863-0295 전용. R02 및 이전 A 기준 R03을 먼저 합치지 않는다.** 사용자 요청에 따른 재기준만 수행. 기존 게임 게시/정본 수정 없음.

입력: handoff/web-claude/T-20261207-008-beta-v13/HASHES-v13-source-200.txt (blob f369b51c2bf9103e3e9da5eb6a730f19341d51ac, SHA256 40c6494b16fdc16bf439dabb757393d4966f01b57507252e35145862442b2760). Codex PackB.SHA256SUMS와 원문 동일, 200행. v12→v13 변경 5개(내부 장부 포함): beta-build-manifest.json, data.js, first-journey-beta.js, game.js, home.js. 원작성자 common→hero→first-A→R06 game 변환 재현 및 v13 game 73f7c5cb9951a18bc09d68fefdfcd748a2a1e6b6edd27558ed3eda15a6bb15c4, unsplit index c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133, save 2e4e4d1042ce3238f5c57660cbf1a8ba5dd40e1cc0e0c9dc3cfce8d6483b2ba7 실제 원문 SHA 일치. 전체 200 실물 디렉터리는 미확보.

## 적용
Node 내장 모듈만. 원본 200을 읽기 전용으로, 새 출력 폴더를 지정:
```
node apply.cjs /verified/v13-www /work/r03-v13-overlay /repo/handoff/web-claude/T-20261207-008-beta-v13/HASHES-v13-source-200.txt
```
입력 200 전수 SHA·경로 및 3파일 고정 SHA·patch SHA 검증, 분할 201/이전 후보/변조/기존 출력/소스 중첩/symlink 거부. 변경 파일 3개만 생성. CLI 전체 실행은 실제 200 미확보로 미검증.
| 파일 | 출력 SHA256 | bytes |
|---|---|---:|
| save.js | 371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1 | 20127 |
| game.js | fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f | 251883 |
| index.html | 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d | 93783 |
patch/test는 이전 R03과 바이트 동일. 기존 fdfbqa2_ 키와 저장 형식, 잠금 미지원/거부/지연 정상 진입, __PK_MEMSTORE 기존 안내와 메모리 저장 보존. 다른 탭 실제 소유권 충돌은 쓰기만 차단. 잠금 없는 동시탭 원자성/휘발성 저장 영속성 보장 없음. 손상 및 복구 실패 저장 차단 유지.

## 결과 및 게시
v13 game에서 R03 저장 접점만 역변환하면 전체 원문 바이트 완전 일치. R06 u65 공급 차단·round-probe 변환 7곳, 직접 합성 호출 3곳, 영웅 LANE 보존. data/home/first-journey 포함 나머지 197개 오버레이 제외. save/index 출력 이전 R03과 동일. 원본 오류 4/4 재현, 후보 73/73 재실행(중단 18, 호환 17 포함), 구문 3/3, 입력 가드 단위 10/10. 실제 브라우저/폰/물리 종료 시험 아님. 
적용 순서 v13 정본→3파일→내부 build-manifest와 전체 새 장부 재생성→기존 선행팩 후처리 및 기존 담당 실패복구 승인 범위 유지→web-claude 브라우저 확인 뒤 동일 링크 게시. 분할 index 직접 덮지 않음. 브라우저 확인: 정상 저장→재개/정산, 메모리 fallback 강제(기존 안내, 정상 첫판), Web Locks 없는 지속 저장/거부/지연, 탭 충돌, R06 round-probe/R6 안내/u65 공급차단, 실제 합성/영웅 이동. 실 사용자 저장 장애 주입 금지. 실제 인앱 기기 및 독립 QA 별도. 미해결 저널 상태에서 다운그레이드 금지. 후속 게임 변경은 사용자 지시대로 R03 이후로 유보; 이 문서가 다른 작업을 직접 중지시킨 것은 아님. 게시 및 수신 ACK 미확인.
