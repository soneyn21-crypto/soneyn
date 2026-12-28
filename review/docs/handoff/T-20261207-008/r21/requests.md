# 대표 요청 추적 추가분 · 2026-12-12

최신 지시일은 모두 12/12. 최초일은 근거가 있는 경우에만 기재하고 그 외에는 미상으로 둔다. 아래 번호는 세부 요구사항(D), 함수식 설계(F), 플레이 경험(X)의 해당 항이다. 전체 과거 채팅의 최초 요청일이나 공개판 전수 검수 완료를 의미하지 않는다. 게임 경로는 nyamnyam 기준이다. 공개판 결과와 스크린샷은 [검증 기록](README.md)에서 별도 관리한다.

| 지시 / 최초 근거 | 담당 | ID와 기존 자료 | 구현 상태와 다음 검증 |
|---|---|---|---|
| D1·13·15·16 F12 X01·22~24 / 미상 | 총괄·QA | design/00-ceo/TODAY.md, handoff/T-20261207-008/r20~21 | 지시군별 추적 중. 부서별 최초 요청일 및 다른 대화의 승인 원본은 확인 가능한 범위만 연결. 사람 평가 100점 제안은 미채점 |
| D2~4·14 X03~06 / 미상 | 아트·전투 | [gJelly·gTiger·gDragon·gCloud](guardians.md), play/guardian-actions.webp, tools/character_package.py | 기존 2자세 확인. 패키지 검사 테스트 완료. 몽젤 분홍 원본 복원, 백호 약점 중첩, 흑룡 집중 브레스, 해태 성역은 미통합. 평타·특수 각 10프레임 실화 및 타격 시점 검수 전 최종 등록 금지 |
| D5·10·11 X02·08·16·17 / 미상 | 클라이언트·QA | play/index.html impactOptions, feedback.js pulse, stages.js renderStage, dishes.js showContacts | 타격 설정 7개와 보스 경고 테스트 완료. 실제 기기 진동·발열·배터리, FPS·음성·색각·손잡이, 보스 전용 음악 미검증 |
| D6 X02·13 / 미상 | UI | R20 slotMark, ingredientName, tools/test_slot_faces.py | R20 공개판 3,840건 통과. 전체 메뉴 세로 터치, 빠른 중복 입력 추가 검수 |
| D7 F6 X07 / 미상 | 수집·연출 | audit/gacha-reveal-R01, play/feedback.js | 슬롯 순차 정지·진동 경로 존재. 4총사 카드 한 장 리액션, 뽑기 등급별 공개·영구 생략·중복 보상·천장 UX 재검수 |
| D8 X11·12·14·15 / 미상 | 성장·전투 | play/index.html, play/world.js, play/actors.js | 역할·추천·복습·도감 현황 추가 대조. 보유 전체 편성·취향 설정·복귀 시 변경 요약·상세 실효 수치 과제 |
| D9 X19 / 12/10 자료 | 아트·운영 | [M01~03 W01~03](../../gpt-asset1/T-20261207-008/05-mount-wings-0610-R01/README.md), mailbox/all/20261210-0630_director_T-20261207-008_mount-regression-gate-reconcile.md | 비교 시안만으로 승인 불가. 각각 9+3 대조, 투명 레이어·SAT 안장·착용·선물과 공유 검토. 구매 연결 없음 |
| D12 F9·10 X13·20 / 미상 | 저장·전투 | play/save-recovery.js, install.js, play/index.html state | 저장 ID 유지, 빌드 확인과 행운권 상관 회귀 검사. 자동 보호 지정·실기 강제 종료·전체 난수 순서와 저장 악용은 추가 검증 |
| F1·3·11 X11·21 / 미상 | 밸런스 | tools/balance_engine.py, tools/recipe_compare.py, R20 guardian_time | 실전 함수 비교 테스트 완료. 성립 비용·역할 검토 목록 생성. 실효 등급 자동 적용 보류. 해금·촉진 비용·지원·장기 성장과 덱별 승률 검증 필요 |
| F2·8 X18 / 미상 | 레시피·세계관 | tools/recipe_research.py, LAB 25, pantry25, abaloneRamen, abalonePorridge, abaloneGarlic, seafoodRisotto | 기존 5요리 확인. 한라봉 candidate:mixedJuice, candidate:fruitSmoothie 연구만 완료. 기본판 공급·지역 해금·승인 아트 미반영 |
| F4 / [12/10 11:50 철회](../../../decisions/레시피포커_기획종합_20261210.md) | 전투 | play/stages.js, E, unitRange | 기존 배치 유지. 위치별 사거리·인접 보너스 신규 도입 금지. 보스 예고 유지. 은신·공중·소환·마법 저항 등 판정은 별도 대조 |
| F5·9 X20 / 미상 | 경제 | [행운권](lottery.md), LOTTERY_TIERS, purchaseLottery | 초기 난수 상관 수정. 게임 내 6코인 유지. 경제 기대값과 중복 거절 검사. 조커별 선택 빈도 추가 검수 |
| F7 X09·10·19 / 미상 | 전투·UX | resultCause, battleAdvice, matchHighlights, worldJourney.replay | 재도전 1회 터치 검사. 주 대상 직접 피해, 최고 조리 족보, 소환과 적 유형 기록. 누적 광역·지속 피해 기여, 개인 최고·공유 코드 미구현 |
