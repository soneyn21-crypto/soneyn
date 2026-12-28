# R21 · 전투 설정과 결과, 행운권, 레시피 연구

[대표 추가 지시 대조](requests.md) · [신수 4종](guardians.md) · [행운권 난수 전후](lottery.md)

- [main 96a9fcf](https://github.com/soneyn21-crypto/nyamnyam/commit/96a9fcf2cd6275dd2af89a2cd022f7ba49675481) · [gh-pages 43bfafa](https://github.com/soneyn21-crypto/nyamnyam/commit/43bfafae77e813498df08be3318745f95b4046ee). R21은 운영 작업 번호. 게임의 실제 업데이트 표기는 LAB 34 · R25 · s4로 기존 s3보다 한 단계 높였다. 두 브랜치의 영화관 경로 차이를 보존했다.
- play/index.html, dishes.js, stages.js, feedback.js 수정. 전투 설정 → 타격 연출에서 7종 선택을 이 브라우저의 별도 키로 저장한다. 진동을 끌 때 슬롯 진동도 꺼진다. 보스 예고를 강화 연출에서 분리했다. 저장소 거절 시 해당 실행에만 적용된다.
- 최고 족보는 실제 조리에 쓴 패 가운데 rankStrength가 가장 높은 첫 패다. 위조 표시를 유지한다. 신수는 G3 소환 종류를 중복 없이 기록한다. 주 대상 직접 피해는 개별 요리몬의 기본 공격과 직접 추가 피해 중 남은 체력 이내만 집계한다. 광역, 연쇄, 지속, 영웅, 별도 스킬 피해를 합한 총 기여도가 아니다. 전장 이탈 후에도 해당 판의 1위는 남고 새 판에서 초기화된다.
- tools/test_highlights.py는 파이브 카드 후 낮은 패 조리, 몽젤 소환, 체력 7인 적 처치, 유닛 제거 후 방어형 1·속도형 2를 남긴 패배를 구성하고 재도전한다. tools/test_impact_settings.py는 터치와 새로고침, 같은 공격의 체력·코인·시간 비교, 진동 요청 모의, 배속 변수 1·2·3에서 134초 예고를 검사한다. Android 진동기나 전 배속 연속 재생을 확인한 것은 아니다.
- tools/character_package.py --template으로 패키지 양식을 출력한다. manifest.json --game-id gJelly처럼 기대 ID를 지정한다. test_character_package.py에서 누락·승인 상태·투명도·그리드·순서·타격 시각을 확인한다. 검사기는 승인권자 확인이나 자세별 화풍 판정을 대신하지 않는다.

## 비교 실험

게임 저장소에서 아래와 같이 실행한다. 결과 JSON은 이 폴더에 보관한다.

```sh
python tools/balance_engine.py > balance.json
python tools/recipe_research.py --samples 100000 > recipes.json
python tools/recipe_compare.py balance.json recipes.json > compare.json
python -m unittest tools.test_balance_engine tools.test_recipe_research tools.test_recipe_compare tools.test_character_package
node tools/test-lottery-stream.cjs
python tools/verify_play.py
python tools/verify_play.py --root ../nyam-pages
```

- 실제 step으로 무영웅 1-1 G3 한 칸, 15초간 일반·밀집·방어·보스·속도 적을 비교했다. 일반 67개와 실험판 173개 ID에는 기본 재료와 신수가 포함된다. 밀집 일반 적 6마리 상대 몽젤 265.57, 크림 해태 256.09 DPS. 백호와 raw0 조합의 방어형 상대 추가 기여는 일반 0, 실험판 약 7.63 DPS다. 배치 한 곳의 측정으로 전 구간 우열을 단정하지 않는다. 마법 저항·방어 감소·치명타·속성은 --scenario 별도 가정식이다.
- 기본 18종 5칸의 순서 있는 중복 조합 1,889,568개, 순서 없는 중복 조합 26,334개. 각 다중집합의 모든 순서 확률을 합산하고 5개 조건에서 각 10만 손패로 검산했다. 전복은 실험판 25번으로 4개 조합 외에 같은 전복 2개의 전복구이도 있다. 한라봉은 오렌지 공급·문양·숫자로 가정했다. 실험판 2웨이브 이후 전복죽 0.05080%가 0.04454%로 하락한다. 확정 도입하지 않았다.
- 성립 확률 p, 평균 시도 1/p, 난도 −log₂p, 고정 경제 5코인/p. 고정·재추첨 없이 독립 반복하고, 선택한 1회 교환으로 성공하는 경우만 비용을 더한다. 교환권 수급 시간과 실제 전투 중 자원 경쟁을 제외한다.
- 같은 역할·스킬에서 더 싼 레시피가 자연 등급 기준 DPS, 사거리, 방어형 아군 상호작용, 적별 피해·감속·방어 감소·표식·코인 측정치에서 모두 뒤지지 않은 경우를 뽑았다. 일반 11건, 실험판 1웨이브 61건, 이후 55건이다. 오므라이스와 연어 스테이크는 고정 경제 기준 평균 403.65 / 80.72코인이지만 몽젤 합성 경로가 다르다. 후속 작업은 합성 가치와 해금·덱별 비교다. 등급이나 전투 수치는 자동 변경하지 않았다.

## 공개판 교차 검증

- [타격 설정](impact.png) · [568×320 패배 요약](recap-568.png) · [844×390 패배 요약](recap-844.png). 테스트가 손패와 적을 배치한 장면이다.
- replay.py는 공개판에서 실제 전투 함수를 호출하고 자동 판단을 같은 주기로 넣어 R18의 두 시드와 비교한다. 20261212 승리 195.4초, 32회 조리·26회 합성, 풀하우스와 마린 피셔. 2674696973 패배 210.1초, 29회 조리·22회 합성, 페어 스트레이트와 캐비어 토스트. 보스 체력 11%와 방어형 2마리가 남았다. 승패·조리·합성·잔여 적 수가 기존 표본과 일치했다. 화면 확인 사이에는 연출 큐를 비운다. 실시간 타격 타이밍이나 사람이 느끼는 재미의 증거로 사용하지 않는다.
- update_check.py에서 이전 s3의 HTML을 주입하고 공개판 s4를 감지했다. 실제 기본 주소에서 현재와 원격은 모두 s4였다. s5·s3·s4 응답을 모의했고 상위 버전에만 업데이트 버튼이 나타났다.
- intake 폴더는 실제 신수 ID별 발주용 빈 매니페스트다. 요청한 방향과 목표만 넣고 원화·버전·프레임 규격·타이밍·승인은 실물 수령 전까지 비워 뒀다. 4건 모두 미승인으로 검사 실패하는 것을 확인했다. 공개판 에셋으로 등록하지 않았다.
- 두 브랜치의 로컬 verify_play.py가 종료 코드 0으로 끝났다. 추가 비교 단위 테스트 2건은 별도 실행했다. 공개판 8개 파일 바이트 일치, 검사 21개 통과. asset_routes 일반 및 실험판 출력은 R15 기준과 일치했다. local-tests.txt, public-tests.txt 참조.
