# T-20261207-008 · 07 R1/R2 원본 HTML 회수 실물 (2026-12-10 KST, 격리)

대표 MCT3 직접 지시와 기존 [회수 차단 기록](../07-recipe-R2-recovery.md)의 후속. 기존 07 후보의 **원문 동일 바이트**만 보관하였다. 새로운 UI/게임 사본 제작, 정본 통합, 배포, 승인 또는 수신 ACK가 아니다. 저장소 private 및 쓰기 권한 확인. 07 세션의 공식 발신 ID 미확인 상태이므로 mailbox/공용 장부 변경 없음.

| 실행 파일 | bytes | SHA256 | Git blob | 최초 등록 커밋 |
|---|---:|---|---|---|
| [R1 조리](R1/index.html) | 19197 | 08be04aabf53813b1a3eaca0f752d6d35581767f851fff3f646281219ba524f0 | 9fe7e1e6f1d29c2c1b67e63526bbff25613d766d | 729fcc836ee0599e68d6ba4df9764872efe0f643 |
| [R2 조리](R2/index.html) | 22717 | 76d6cdd828b1e31d9da4b88fc587a0b6857c210fbd2c39e6ed528e0b4ad7ee4c | 4300b09af6d01355cb4935d99f68ef47cb2dca03 | 2bd29a8f50b535d0141ba52450f29a93c10b19c8 |
| [R2 P0 캐릭터 6탭](R2/charpanel/index.html) | 14373 | 23c89559a4cf5d99e119842820bda478d7ff155e9a679e421fc77bf1f067f542 | 4e507c839dcc79fa0ffa78880f5400bc2b606f3e | c2f560d5cc489d367eeccf37cdf16823b14d97bc |

각 원본 HTML의 로컬 SHA256/byte 수와 회수한 텍스트의 SHA256을 등록 전에 비교, 등록 후 원격 내용을 다시 읽어 SHA256·Git blob·bytes 동일 3/3 확인. R1 ZIP 내부 13/13, R2 ZIP 내부 37/37 로컬 해시 일치. **원 ZIP 바이너리는 여전히 공용 경로 미전달**: R1 ZIP 310929B SHA256 191094af16d5631298026bcc65fa52339b9ac6ad2faa03a41a7cf35f3255687f; R2 ZIP SHA256 dda83d70678b65e97e59fa11163722986576af08c61f4de8df84b8d50fc82b5d. 기존 Dropbox 파일 참조 차단 기록 유지. HTML은 독립 실행 가능하며 ZIP 완전 수신과 다르다.

## 실행법 (01/11-2/Codex)
1. 이 비공개 저장소의 최신 main을 권한 있는 기존 checkout에서 가져온 뒤 위 세 경로를 열거나 GitHub에서 각 파일의 Raw/Download로 원문을 저장한다. 전체 ZIP 다운로드나 새 공개 호스팅 필요 없음.
2. 파일의 SHA256을 표와 대조한다. 예: `sha256sum handoff/T-20261207-008/07-recipe-recovered/R1/index.html`.
3. 각 HTML은 인라인 CSS/JS의 독립 실행 UX 후보. 오프라인 브라우저에서 파일을 열어 R1 샐러드 선택/보관/조리→영수증, R2 돌리기→추천→요리→영수증, P0 각 탭을 확인한다. 로컬 file URL이 정책으로 차단되면 기존 검증기 방식(권한 있는 테스트 환경에서 원문을 Playwright page.set_content로 읽는 격리 UI 테스트)을 사용한다. 공개 사이트에 업로드하거나 play/를 덮지 않는다.
4. 01은 실물 수거 및 기존 장부 연결, 11-2/Codex는 현재 LAB30 정본에 필요한 표시 접점만 검토한다. 13-2가 동일 최신 후보에서 실제 터치/스크롤/두 손가락/키보드/취소를 독립 검수. 실제 수신·통합·검수·게시 미확인.

## 이번 회차 재실행
- 로컬 SHA와 원격 SHA가 동일한 HTML 3개를 Chromium headless page.set_content로 844×390/667×375에 각각 실행: R1 실제 시험모델 조리 영수증/재조리 차단, R2 첫 추천/조리 영수증/재조리 차단, P0 6탭 panel 표시, 각 JS 예외0/HTTP(S) 요청0. 합계 **34/34** 검사. 화면 실제 기기/전투 연동/사용자 시험/독립 QA 아님. 현재 환경의 file:// 직접 탐색은 ERR_BLOCKED_BY_ADMINISTRATOR였고 일반 PC 파일 열기는 별도 확인.
- 최신 LAB30 [source.json](../../director/T-20261207-008/LAB30/source.json) blob 7739da16da7081707090a837fde04dfdeb651ccf, 21 텍스트 확인. 18:17 [director 지시](../../../mailbox/codex-home/20261210-1817_director_T-20261207-008_LAB30-release-gate-delta.md)에 따라 이전 LAB27 [R01](../07-LAB27-quick-cook-gesture-R01.cjs) blob 43f8e3145035eb33a07b19701ecebbc7f6a65552 원격 직전 커밋/현재 일치. LAB30에 quickPresses 및 cook onclick 보호가 이미 존재하여 재적용 금지. 기존 저장/PWA blocker는 12/11-2 소유. 현재 회차 새 게임 코드/저장/경제/공개 배포/T005 변경 0.
