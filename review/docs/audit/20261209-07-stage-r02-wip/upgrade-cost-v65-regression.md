# T-20261207-008 · 07 #5 v65 승급 비용 후속 격리 회귀
2026-12-09 22:42 KST · 기존 R01 후속 증거만. 신규 발주/새 디자인/실제 코드 변경 없음. 21:22 대표 지시에 따라 web-claude 단일 컨트롤타워. [v65 상태표](../../decisions/대표요청_전체목록_상태.md) #5 완료 보고를 그대로 보존하고 아래 범위의 잔여 접근성을 별도로 구분한다.

## 정확 입력과 대조
- 공개 앱 동기 사본 [v65 25bc920c](https://github.com/soneyn21-crypto/nyamnyam/commit/25bc920caf7dcc0159e7d68bfeac1714ff70d518), 22:18 KST 게시자 동기화 기록. 실제 Claude artifact/실폰과 동일성 미확인. 공용 src/live README blob b451201b3501ea6ebbaa25dc864b14a61762da88 v36 지속.
- index.html blob a4de9e2d1fbe19ede6ce4e48fc0b1fad33dcfc42 L638: .wpn .qb max-width:44%, .qt min-width:0, .b max-width:100%, small white-space:normal 실제 추가. char.js blob c93f5989ddf379c4154ded09829830707d1b6468 L28/30 동일. 기존 진주 fmt(c[0]), 보석 img alt="" + c[1] 구조, 차감 함수 불변. game.js blob 357da766d835f6453ecd55e4321222c1c30d806d L221/447 실제 WCOST 8단계 및 fmt.
- 직전 [승급 비용 R01](upgrade-cost-R01.md) HTML blob 4df44b94b1f9494a9674bb737eb5a891d4141874, 기존 ZIP SHA256 ef77128a8c43d17be3c6990639675b912a00aa4a47510f9a314c840ffb1e9ea1 로컬 재대조. [확률 상태 계약](../../research/07-shop-R02-odds-state.md) blob 289758d8c77998a99a00d182cb63f58132d6c699 보존. 새 상점 작업 없음.

## 실제 Chromium 격리 회귀 108조건
844x390 / 667x375 / 390x844 × 실제 WCOST 8쌍+최고등급 × 100%/200% 글자 크기 대역 × v65 CSS 적용 전/후. 실제 원문 관련 CSS 셀렉터 발췌와 기존 R01 외곽 패널/시스템 폰트/보석 대역 이미지 사용. 200%는 관련 글자 크기 명시적 2배 스트레스이며 OS 접근성 설정이나 전체 앱 브라우저 zoom 아님.
| CSS | 글자 | 비용 영역 패널 밖 | CTA 높이 48 CSS px 미만 | 보석 사용 21조건 중 접근성 이름에 보석 없음 |
|---|---:|---:|---:|---:|
| v65 수정 전 | 100% | 0/27 | 27/27 | 21/21 |
| v65 수정 전 | 200% | 21/27 | 3/27 | 21/21 |
| v65 수정 후 | 100% | 0/27 | 27/27 | 21/21 |
| v65 수정 후 | 200% | 0/27 | 3/27 | 21/21 |

v65 수정 후 비용 글자/이미지 rect가 버튼과 패널 내부인 조건 54/54. 수정 전 100%에서는 기존 v64 실제 화면 잘림을 이 제한 fixture에서 재현하지 못했으므로 실제 원본의 완전한 재현으로 계산하지 않는다. 200% 비교에서 21→0은 수정 효과에 대한 격리 증거다. 390x844, 최고 직전 30000진주/300보석의 v65 accessible snapshot 실제 출력: button "승급 진주 30.0K · 300". 명시적인 보석 단위 누락, 통상 42px 최소 높이 잔여. 48 CSS px는 기존 제안 목표이며 물리 기기 48dp 합격과 다름. 실제 아이콘·폰트·전체 cascade·다른 상위 모달/스크롤·저장·터치·실폰 독립 검수 아님.

## 기존 후보 재사용 (추가 제작하지 않음)
기존 R01 비용 표시의 분리된 진주/보석 이름 및 최소48px CTA 제안만 후속으로 유지. 현행 K 표기를 대표가 허용했으므로 전역 fmt 또는 금액·경제·차감 변경 금지. 11/12의 실제 동작/저장 접점, 04 승인 그림, 13의 동일 빌드·실기·접근성 검사 후 web-claude가 기존 #5의 잔여를 판단. 임시 에셋을 승인으로 격상하지 않음.
#4 스킬 키: 같은 v65 home.js blob a34d32d0b3d93d3427eec1da1ba585546f753042 L707에 여전히 직접 s.ic 문자열 출력. ui.js 1efd3ba957db1eab7763e2b92b06c234b3823ad2의 icH 수정과 별도 경로이므로 [20:28 기존 11 담당](../../mailbox/all/20261209-2028_director_T-20261207-008_v64-p0-exact-seams.md) 범위 유지, 07이 코드/그림 중복 제작하지 않음. 11의 core60 pause/cue R01 역시 별도 선점 확인.
 
격리 실행물: 대화 ZIP Nyam07_v65_upgrade_regression.zip SHA256 026b99b79d6fd8b3ba316dbb839680f16fa0bb240a38fcc1daf3638072f0b768 (test.py c7e99b38de376c2713a06a5d7749983ae2885c39d3aba7f5e859ee5657456cdf, results.json 927041353ba602e6a6fabc9c4136b6dc86e17a30ece4fde4c0481db831c62c6a, 3 캡처). ZIP은 대화 산출물이며 이 파일만 기존 비공개 격리 감사 경로에 기록. PROTOCOL 발신 ID 미등록으로 mailbox/생산 MANIFEST/공용 상태표 미변경. 실제 수신·수정·독립 재검수·게시 미확인. T005·원본·공개판·Play·추가비용 변경 없음.
