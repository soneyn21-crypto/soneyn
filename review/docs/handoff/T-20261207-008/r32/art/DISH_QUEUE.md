# 요리 전용 그림 검수 대기열

공개판 대체 표시를 먼저 나열한다. 대체 표시는 원화 부재를 확정하지 않는다. ZIP 대조 전에는 신규 생산을 보류한다.
음식은 1024×1024 투명 RGBA PNG 단독 접시, 글자와 배경 제외. 요리몬은 별도 승인 도안과 비교하고 기존 전투 아틀라스를 먼저 보존한다. 공격 주기는 G3 실측 기준이며 자세와 타격 프레임은 승인 전 발주하지 않는다.

## ex45 · 별빛 궁전 연어 정찬 · 공개
- 음식 food/ex45 · 연어, 캐비어, 트러플, 쌀, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex45 · 보스 · 원거리 · 0.83초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex46 · 흑룡 트러플 만찬 · 공개
- 음식 food/ex46 · 소고기, 트러플, 캐비어, 밀가루, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex46 · 화력 · 중거리 · 0.74초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## ex47 · 해태 진주 크림 코스 · 공개
- 음식 food/ex47 · 캐비어, 트러플, 우유, 달걀, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex47 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex48 · 천상 오색 궁중상 · 공개
- 음식 food/ex48 · 쌀, 소고기, 연어, 캐비어, 트러플 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex48 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## abaloneGarlic · 전복 마늘구이 · 실험
- 음식 food/abaloneGarlic · 전복, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/abaloneGarlic · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## abalonePorridge · 전복죽 · 실험
- 음식 food/abalonePorridge · 쌀, 전복, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/abalonePorridge · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## abaloneRamen · 전복라면 · 실험
- 음식 food/abaloneRamen · 라면 면, 고추장, 전복 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/abaloneRamen · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## cheesePotato · 치즈 감자구이 · 실험
- 음식 food/cheesePotato · 감자, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/cheesePotato · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## cheeseRamen · 치즈라면 · 실험
- 음식 food/cheeseRamen · 라면 면, 고추장, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/cheeseRamen · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## chickenCurry · 치킨 카레 · 실험
- 음식 food/chickenCurry · 쌀, 카레가루, 닭고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/chickenCurry · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## chickenPotatoCurry · 치킨 감자 카레 · 실험
- 음식 food/chickenPotatoCurry · 쌀, 카레가루, 닭고기, 감자 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/chickenPotatoCurry · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## chickenRice · 닭고기 덮밥 · 실험
- 음식 food/chickenRice · 닭고기, 쌀, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/chickenRice · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## eggKimchiRice · 달걀 김치볶음밥 · 실험
- 음식 food/eggKimchiRice · 쌀, 김치, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/eggKimchiRice · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## eggRamen · 달걀라면 · 실험
- 음식 food/eggRamen · 라면 면, 고추장, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/eggRamen · 속사 · 단거리 · 0.45초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex01 · 소고기 덮밥 · 실험
- 음식 food/ex01 · 쌀, 소고기, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex01 · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex02 · 달걀 김밥 · 실험
- 음식 food/ex02 · 쌀, 달걀, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex02 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex03 · 치즈 떡볶이 · 실험
- 음식 food/ex03 · 떡, 고추장, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex03 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex04 · 매운 생선구이 · 실험
- 음식 food/ex04 · 생선, 고추장, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex04 · 방깎 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## ex05 · 토마토 달걀볶음 · 실험
- 음식 food/ex05 · 달걀, 토마토, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex05 · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## ex06 · 당근 팬케이크 · 실험
- 음식 food/ex06 · 당근, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex06 · 경제 · 중거리 · 0.68초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 공격 시 12% 확률로 코인 +1

## ex07 · 우유 카레 · 실험
- 음식 food/ex07 · 우유, 카레가루, 당근 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex07 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex08 · 치즈 주먹밥 · 실험
- 음식 food/ex08 · 쌀, 치즈, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex08 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex09 · 뿌리 채소전 · 실험
- 음식 food/ex09 · 판타지 뿌리, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex09 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex10 · 매콤 비빔면 · 실험
- 음식 food/ex10 · 밀가루, 고추장, 토마토 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex10 · 속사 · 단거리 · 0.41초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## ex11 · 토마토 생선 스튜 · 실험
- 음식 food/ex11 · 토마토, 생선, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex11 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex12 · 우유 찹쌀떡 · 실험
- 음식 food/ex12 · 우유, 떡, 쌀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex12 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex13 · 고기 만두 · 실험
- 음식 food/ex13 · 소고기, 밀가루, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex13 · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex14 · 생선 만두 · 실험
- 음식 food/ex14 · 생선, 밀가루, 당근 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex14 · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## ex15 · 카레 빵 · 실험
- 음식 food/ex15 · 밀가루, 카레가루, 소고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex15 · 화력 · 중거리 · 0.74초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## ex16 · 김 치즈 크래커 · 실험
- 음식 food/ex16 · 밀가루, 김, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex16 · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## ex17 · 토마토 리소토 · 실험
- 음식 food/ex17 · 쌀, 토마토, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex17 · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## ex18 · 뿌리 수프 · 실험
- 음식 food/ex18 · 판타지 뿌리, 우유, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex18 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex19 · 떡 꼬치 · 실험
- 음식 food/ex19 · 떡, 토마토, 고추장 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex19 · 광역 · 중거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex20 · 당근 달걀 샐러드 · 실험
- 음식 food/ex20 · 당근, 달걀, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex20 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex21 · 연어 김말이 · 실험
- 음식 food/ex21 · 연어, 쌀, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex21 · 보스 · 원거리 · 0.83초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex22 · 연어 크림수프 · 실험
- 음식 food/ex22 · 연어, 우유, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex22 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex23 · 연어 파이 · 실험
- 음식 food/ex23 · 연어, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex23 · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex24 · 연어 카레 · 실험
- 음식 food/ex24 · 연어, 카레가루, 쌀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex24 · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## ex25 · 연어 치즈구이 · 실험
- 음식 food/ex25 · 연어, 치즈, 토마토 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex25 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex26 · 연어 달걀 초밥 · 실험
- 음식 food/ex26 · 연어, 달걀, 쌀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex26 · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## ex27 · 캐비어 달걀 카나페 · 실험
- 음식 food/ex27 · 캐비어, 달걀, 밀가루 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex27 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex28 · 캐비어 감자풍 뿌리전 · 실험
- 음식 food/ex28 · 캐비어, 판타지 뿌리, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex28 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex29 · 캐비어 크림 파스타 · 실험
- 음식 food/ex29 · 캐비어, 밀가루, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex29 · 속사 · 단거리 · 0.45초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex30 · 캐비어 연어롤 · 실험
- 음식 food/ex30 · 캐비어, 연어, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex30 · 보스 · 원거리 · 0.83초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex31 · 트러플 리소토 · 실험
- 음식 food/ex31 · 트러플, 쌀, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex31 · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## ex32 · 트러플 오믈렛 · 실험
- 음식 food/ex32 · 트러플, 달걀, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex32 · 화력 · 중거리 · 0.74초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## ex33 · 트러플 스테이크 · 실험
- 음식 food/ex33 · 트러플, 소고기, 양파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex33 · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## ex34 · 트러플 크림수프 · 실험
- 음식 food/ex34 · 트러플, 우유, 판타지 뿌리 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex34 · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## ex35 · 트러플 피자 · 실험
- 음식 food/ex35 · 트러플, 밀가루, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex35 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex36 · 트러플 떡구이 · 실험
- 음식 food/ex36 · 트러플, 떡, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex36 · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex37 · 황금 연어 캐비어 초밥 · 실험
- 음식 food/ex37 · 연어, 캐비어, 쌀, 김 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex37 · 보스 · 원거리 · 0.83초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 추가 적 최대 3마리 연쇄 타격

## ex38 · 트러플 캐비어 카나페 · 실험
- 음식 food/ex38 · 트러플, 캐비어, 밀가루, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex38 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex39 · 왕실 비프 웰링턴 · 실험
- 음식 food/ex39 · 소고기, 트러플, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex39 · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## ex40 · 왕실 연어 파이 · 실험
- 음식 food/ex40 · 연어, 트러플, 밀가루, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex40 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex41 · 흑진주 해산물 정식 · 실험
- 음식 food/ex41 · 생선, 연어, 캐비어, 쌀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex41 · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## ex42 · 트러플 치즈 퐁뒤 · 실험
- 음식 food/ex42 · 트러플, 치즈, 우유, 밀가루 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex42 · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## ex43 · 캐비어 연어 크림 타르트 · 실험
- 음식 food/ex43 · 캐비어, 연어, 우유, 밀가루 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex43 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## ex44 · 산해진미 솥밥 · 실험
- 음식 food/ex44 · 소고기, 생선, 트러플, 쌀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/ex44 · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## fruitSmoothie · 사과 오렌지 우유 스무디 · 실험
- 음식 food/fruitSmoothie · 오렌지, 사과, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/fruitSmoothie · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## garlicBread · 마늘빵 · 실험
- 음식 food/garlicBread · 밀가루, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/garlicBread · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## garlicChicken · 마늘 닭구이 · 실험
- 음식 food/garlicChicken · 닭고기, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/garlicChicken · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## garlicPork · 마늘 돼지고기구이 · 실험
- 음식 food/garlicPork · 돼지고기, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/garlicPork · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## garlicShrimp · 마늘 새우구이 · 실험
- 음식 food/garlicShrimp · 새우, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/garlicShrimp · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## kimchiCheeseRamen · 김치치즈라면 · 실험
- 음식 food/kimchiCheeseRamen · 라면 면, 고추장, 치즈, 김치 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/kimchiCheeseRamen · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## kimchiPancake · 김치전 · 실험
- 음식 food/kimchiPancake · 김치, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/kimchiPancake · 광역 · 중거리 · 0.73초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## kimchiRamen · 김치라면 · 실험
- 음식 food/kimchiRamen · 라면 면, 고추장, 김치 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/kimchiRamen · 방깎 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## kimchiRice · 김치볶음밥 · 실험
- 음식 food/kimchiRice · 쌀, 김치 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/kimchiRice · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## kimchiStew · 돼지고기 김치찌개 · 실험
- 음식 food/kimchiStew · 김치, 돼지고기, 대파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/kimchiStew · 광역 · 중거리 · 0.73초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 2초 동안 초당 이번 타격 피해의 12% 추가 · 재생 보스 회복 억제

## mixedJuice · 사과 오렌지주스 · 실험
- 음식 food/mixedJuice · 오렌지, 사과 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/mixedJuice · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 다른 아군 피해 10% 증가 · 중첩 없음

## mushroomPasta · 버섯 크림 파스타 · 실험
- 음식 food/mushroomPasta · 밀가루, 버섯, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/mushroomPasta · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## mushroomRisotto · 버섯 리소토 · 실험
- 음식 food/mushroomRisotto · 쌀, 버섯, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/mushroomRisotto · 방깎 · 원거리 · 0.67초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 맞은 적 2초간 받는 피해 12% 증가 · 영웅 표식 합계 최대 16%

## mushroomSoup · 버섯수프 · 실험
- 음식 food/mushroomSoup · 버섯, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/mushroomSoup · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## pantry18 · 라면사리 · 실험
- 음식 food/pantry18 · 라면 면, 라면 면 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry18 · 속사 · 단거리 · 0.42초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 미확정

## pantry19 · 볶음김치 · 실험
- 음식 food/pantry19 · 김치, 김치 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry19 · 방깎 · 중거리 · 0.7초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 미확정

## pantry20 · 돼지고기구이 · 실험
- 음식 food/pantry20 · 돼지고기, 돼지고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry20 · 화력 · 중거리 · 0.76초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 미확정

## pantry21 · 닭구이 · 실험
- 음식 food/pantry21 · 닭고기, 닭고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry21 · 화력 · 중거리 · 0.76초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 미확정

## pantry22 · 감자구이 · 실험
- 음식 food/pantry22 · 감자, 감자 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry22 · 감속 · 단거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 미확정

## pantry23 · 오렌지주스 · 실험
- 음식 food/pantry23 · 오렌지, 오렌지 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry23 · 경제 · 중거리 · 0.68초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 미확정

## pantry25 · 전복구이 · 실험
- 음식 food/pantry25 · 전복, 전복 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry25 · 보스 · 원거리 · 0.78초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 미확정

## pantry26 · 사과주스 · 실험
- 음식 food/pantry26 · 사과, 사과 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry26 · 지원 · 중거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 미확정

## pantry28 · 대파구이 · 실험
- 음식 food/pantry28 · 대파, 대파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry28 · 감속 · 단거리 · 0.66초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 미확정

## pantry29 · 마늘구이 · 실험
- 음식 food/pantry29 · 마늘, 마늘 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/pantry29 · 방깎 · 중거리 · 0.7초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 미확정

## porkGukbap · 돼지국밥 · 실험
- 음식 food/porkGukbap · 쌀, 돼지고기, 대파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/porkGukbap · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## porkKimchiRice · 돼지고기 김치볶음밥 · 실험
- 음식 food/porkKimchiRice · 쌀, 김치, 돼지고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/porkKimchiRice · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## porkRamen · 돼지고기 라면 · 실험
- 음식 food/porkRamen · 라면 면, 고추장, 돼지고기 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/porkRamen · 화력 · 중거리 · 0.82초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'heavy'} · 고유기 세 번째 공격마다 추가 피해 45%

## potatoCurry · 감자 카레 · 실험
- 음식 food/potatoCurry · 쌀, 카레가루, 감자 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/potatoCurry · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## potatoSoup · 감자수프 · 실험
- 음식 food/potatoSoup · 감자, 우유 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/potatoSoup · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## scallionPancake · 파전 · 실험
- 음식 food/scallionPancake · 대파, 밀가루, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/scallionPancake · 광역 · 단거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 주 대상 근처 추가 적 최대 2마리 타격

## scallionRamen · 대파라면 · 실험
- 음식 food/scallionRamen · 라면 면, 고추장, 대파 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/scallionRamen · 감속 · 중거리 · 0.69초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ice', 'cadence': 'chill'} · 고유기 맞은 지점 주변 적 1.8초 동안 이동속도 감소 · 보스 감속 저항

## seafoodPancake · 해물파전 · 실험
- 음식 food/seafoodPancake · 대파, 밀가루, 달걀, 새우 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/seafoodPancake · 광역 · 중거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 추가 적 최대 3마리 연쇄 타격

## seafoodRisotto · 새우 전복 리소토 · 실험
- 음식 food/seafoodRisotto · 쌀, 새우, 전복, 치즈 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/seafoodRisotto · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%

## shrimpPasta · 새우 토마토 파스타 · 실험
- 음식 food/shrimpPasta · 밀가루, 새우, 토마토 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/shrimpPasta · 광역 · 중거리 · 0.78초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'ember', 'cadence': 'area'} · 고유기 추가 적 최대 3마리 연쇄 타격

## shrimpRamen · 새우라면 · 실험
- 음식 food/shrimpRamen · 라면 면, 고추장, 새우 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/shrimpRamen · 보스 · 원거리 · 0.83초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'ingredients-r01.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 추가 적 최대 3마리 연쇄 타격

## shrimpRice · 새우볶음밥 · 실험
- 음식 food/shrimpRice · 쌀, 새우, 달걀 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/shrimpRice · 속사 · 단거리 · 0.39초 · 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'rapid'} · 고유기 경로 앞쪽 추가 적 최대 2마리 타격

## shrimpSushi · 새우초밥 · 실험
- 음식 food/shrimpSushi · 쌀, 새우 구성과 조리 후 형태를 48px에서도 구별
- 전투 actor/shrimpSushi · 보스 · 원거리 · 0.82초 · 보스 우선, 이후 사거리 내 진행도 최대
- 재사용 검사 {'route': 'ingredientPreview', 'atlasG3': 'pieces.webp', 'launchFrame': None, 'hitFrame': None} · 기존 효과 {'style': 'gold', 'cadence': 'single'} · 고유기 보스에게 추가 피해 15%
