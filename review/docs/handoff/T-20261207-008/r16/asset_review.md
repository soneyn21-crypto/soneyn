# 로열 요리 4종 원화 대조

기준은 운영 저장소 a5c46b7의 [목록](../r15/inventory-r14.csv.gz)과 게임 57e7d78이다. R15 첨부 목록은 R14 시점의 자료다. 미디어 2,854행에서 ex45~48 및 네 요리의 정확한 한글 이름에 해당하는 경로가 없다. 이는 이름이 다른 비공개 원화의 부재를 증명하지 않는다.

| 비교 조건 | 분류 | 처리 |
|---|---|---|
| candidate, no exact match | 351행, SHA256 333개 | assets 221건은 효과음·음악 120, 효과 55, 수집본 20, 아트 19, 모션 4, 맵 3. design 61건 및 handoff 69건은 UI·시안·검수 화면·기존 캐릭터·맵·효과 등이 섞여 있다. U48은 기존 유닛 시안으로 ex48에 연결할 근거가 없다. |
| embedded candidate, no exact match | 25행, SHA256 23개 | 내장 위치 앞의 키를 대조했다. 디자인 미리보기 12, 딸기 맵 장식 2, storm 효과 4, MCT4 개별 실험의 boss·burger·cookie·omelet·rice·salad·shake 7. 로열 전용 키가 없다. |
| [R24 실물](../09-food-contact-wave-recovery-R24/README.md) | WebP 4, PNG 1 | 양파구이·떡·웨이브 전용이며 원화 승인 및 독립 QA 전 보류로 기록됐다. |
| 기존 효과 | fire·ice 4종, rankup 6종 | play 내부 데이터와 이미 일치한다. 중복 투입 제외. |

[04 원화 검토](../../../mailbox/director/20261211-1408_04-art-direction_T-20261207-008_royal-preview-art-truth-R02.md)와 [R15 ID별 인계](../r15/README.md)의 대체 표현을 유지한다. 승인된 신규 전용 원화와 게임 ID를 일대일 대조할 수 있는 건은 0건이다. play/dishes.js의 recipeIngredientPreview를 활용하고 재료 미리보기임을 표시한다. 원화가 확보되면 ID별 실제 자세와 타격 프레임을 확인한다.
