# 12/12 R32 · 공개판 LAB 34 R25 s12

[플레이](https://soneyn21-crypto.github.io/nyamnyam/play/?build=1212-R32) · main c5ff0a1 이후 도구 9b17210 · gh-pages 2045bcd. 복구 기준 main f9f764e, Pages 949c7cb. 두 브랜치의 기존 차이를 보존했다. 되돌릴 때는 해당 브랜치에서 변경 커밋을 revert하고 검증 후 일반 push한다.

- 공개판 확인. 999코인에서 보상 없이 공격력만 잃던 riskCoin 제외, 상한에 맞는 획득량 표시, 조커 공개 연출 생략 저장, 저등급 족보 알림 축소, 빠른 조리 상위 족보 표시. [현재 카드 36종](joker/JOKER_CATALOG.json) · [568px](joker/tarot-568.png) · [100개 검토안](joker/proposals.json). compare는 대조 대상이며 채택 결정은 없다.
- [공개 18개 검사](public-tests.txt) · [왼손 4해상도 152화면](live-screens.txt) · [업데이트](update.txt) · [main](suite-m.txt) · [Pages](suite-p.txt) · [추가 단위 및 테스트 시트](additional-tests.txt). 카드 전수 배치는 제시 조건을 고정한 화면 검사이며 실제 제시 확률은 [60만 회 별도 검증](odds/README.md). 사람의 만족도, 세로 전수, 실기기 성능은 미확인.
- [기존 138종 통합표](recipe/joined.json) · [확률·교환 비용](recipe/README.md) · [전투 3,200판](combat/README.md) · [상점과 성장 가정](commerce/README.md) · [연출](fx/FX_AUDIO_MANIFEST.json) · [콘텐츠 지시](content-master.md). 공통 풀, 전투 수치, 결제, 저장 ID 변경 없음. 전복은 실험 raw25, 한라봉은 연구 후보. 다음 검증은 신수 실사용 시간과 경제 방식별 소환 격차, 목표 레시피 전략의 영향.
- [이미지 기준 목록](art/tracked-images.json)은 추적 파일 4,130건, SHA-256 2,205종으로 R32 보고서와 내장 데이터 제외. [실행 경로](art/live-routes.json)에서 기본 ex45~48, 실험 합계 95개 음식 ID에 대체 표시 확인. [제작·복구 요청](art/GEMINI_PRODUCTION_MASTER.md). 사막 08 R02 원본은 0바이트. 승인 그림 복구 우선.
- 보류. 아트 ZIP이 32MiB 전송 한도를 넘어 README·MANIFEST 미열람. 120종 별도 목록 미수령. [납품 검사](recipe/culinary-import.md) 후 실제 임시 ID 대조 필요. 가상 행과 테스트 시트는 공개하지 않았다. 전장 로더는 배포됐고 승인 등록은 0건이다. 기존 원재료 그림 유지.
- 재개. ZIP 분할본 또는 링크 확보 후 README와 MANIFEST부터 확인. 게임 루트에서 python tools/art_intake.py HANDOFF.zip --compare . --compare ../nyam-pages --compare ../nyam-ops 실행. 시트 순서 확인 후 tools/raw_actor_sheet.py로 분리한다. tools/stage_raw_build.py의 --digests와 별도 승인 목록으로 새 사본에만 등록한다. 각 브랜치별로 4종 실제 전투, 슬롯, 양쪽 진영, 접촉 프레임과 배속을 재검수한다. 현재 로더는 접촉부터 복귀만 재생하므로 준비 자세는 원본 확인 후 연동한다. 신수 전용 스킬과 신규 모션 발주는 판정 확정까지 대기한다.
