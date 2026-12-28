# R68 · s46 패배 분석과 모바일 조작

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/) · [복구 기준 094589d부터 배포 75bc50e까지](https://github.com/soneyn21-crypto/nyamnyam/compare/094589d...75bc50e)

- c6b7a7a · play/index.html, world.js. 일반 솔로 패배 원인과 남은 적 또는 보스 체력, 다음 판 추천 행동을 첫 화면에 표시한다. 이미 대응 요리가 있다면 유지할 수 있도록 안내한다. 자동 편성·소비 없음. [이전](qa/before-boss.png) · [보스](qa/lead-boss-568.png) · [적 누적](qa/lead-crowd-568.png)
- 1039527, 0c866aa · play/shop.js, ui-std.css. [가로](qa/store-568.png)와 [세로](qa/store-390.png)에서 탭과 상품명, 가격, 체험 안내 정리. 6개 탭 × 7크기에서 구매 없이 검사했다. guideArt 임시 그림은 정식 승인 원화로 집계하지 않는다.
- c664f21, aaa4f8a, 9831e3d, 75bc50e · play/popup-std.css, ui-std.css, index.html. 제목 가로 스크롤과 짧은 전장 작은 배치칸, [영웅 탭](qa/hero.jpg), 보상 설명 터치 영역 수정.
- adc65c6, ff2d615 · play/ui-std.js, index.html. 새 카드 묶음마다 한 번 450ms 오터치 방지. 로키 교체와 새로고침을 동시에 쓸 때 두 버튼을 기존 행에 유지한다.
- tools/test_retry_lead.py, test_shop_layout.py, verify_play.py, audit_screens.py. 로컬 전체 검사 중 통합된 닫기 버튼 문제 수정 후 해당 검사부터 재개. 094589d 추가 통합 후 관련 8개 스크립트와 4종 38화면 재검사. 브라우저 가상 화면이며 실제 기기와 사람의 평가가 남았다.

## 재검증

게임 루트에서 python tools/qa_reap.py python tools/verify_play.py 실행. 공개판은 check_public.sh에 게임 루트와 빈 결과 폴더를 전달한다. qa/first.py는 공개 주소, 결과 JSON, s46을 받는다. 문제 발생 시 094589d 이후 이번 변경만 역적용하고 동시 수정과 재검증 후 일반 푸시한다.

[리소스 48건](qa/assets.json) · [기능 52건](qa/check68.log) · [화면](qa/screens68.log) · [업데이트](qa/update.log) · [1-4·1-5 전략](qa/public68.log)

75bc50e를 양쪽 브랜치로 일반 푸시하고 s46 해시 대조 후 공개 검사를 실행했다. 공개 검사 중에도 다른 작업자가 s46 표기를 유지한 채 70a36f6, 389d965, 78a989e를 배포했다. 52건은 실행 구간 전체 기준이다. 화면 검사는 field-5.webp가 한 번 [503](qa/503.log)을 반환해 원본 SHA-256 일치 확인 후 재실행했다. 4개 해상도 × 38화면 이상 없음. 1-4·1-5 각 500시드 × 5정책의 결과가 [이전 기준](../r65/qa/first65.json)과 일치했다. 이후 66cca54 조커 상향에 이 비교 결과를 적용할 수 없다.

후속 tools/test_joker_refresh.py, test_orchard.py, verify_play.py는 실제 광고 없이 취소, 3초 모의 보상 후 중복 수령 차단 및 로키 교체, 일반·확장·실험 1-1 체력 분리 검사다. [로컬과 공개](qa/new68.log) 모두 통과. 60%는 389d965가 일반 솔로 처치형 중장갑에 적용한 체력 계수이며 사용자 승률이 아니다.

남은 과제는 동일 s46 내 배포 구분과 캐시 갱신, 조커 수치 변경 후 5,000판 재측정, 1-1 실제 초보자 관찰, 폭식 대작전 추격과 성장 흐름, 전용 FX 505~525 검수 및 실제 기기 검증이다. [6개 ZIP 인수 원장](../r40/intake/README.md)과 후속 에셋 작업을 유지한다.

## 이관

66cca54 이후 [재검사](qa/latest.log)에서 조커 36종, 모의 광고 취소·보상 후 로키 교체, 과수원 체력, 재도전 21건, 상점 7크기가 통과했다. 0baae91은 테스트 코드만 변경했다. 이후 nyam-ops 75ce038의 10:19 담당 변경을 확인했다. web-claude 직접 개발 체제로 이관하며 게임 추가 변경은 하지 않았다. decisions 1010 기록 중 4번은 모의 화면 적용, 2·5·8번은 후속 수정이 있어 실효성 재검증 필요. 1·3·6·7은 최신판과 추가 대조 필요.
