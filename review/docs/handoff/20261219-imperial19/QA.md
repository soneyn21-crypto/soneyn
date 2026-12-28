# 검수 결과와 남은 일

## 확인한 범위

- Chromium 게스트 전장에서 001~100 각 1·3·6성, 300조합을 테스트했다. trace19.py는 유닛을 지정하고 전투 시뮬레이션을 직접 진행해 대미지, 반동, 투사체 이동 또는 등급별 스킬 캔버스 변화, 유닛 표시를 확인한다. 검수용 강제 배치와 시간 제어는 공개판에 넣지 않았다. evidence/verified19.jsonl에 조합별 결과를 남겼다. 검출된 issue는 0건이다.
- intro19.py로 071~100의 6성 전신 소환 30종을 장면당 8시점으로 표본 검사했다. 매번 종료 콜백 1회, 장면 제거 완료. evidence/all19.jpg는 게임 렌더러로 뽑은 대기 포즈다. 왼쪽 위에서 071부터 행마다 다섯 종이다.
- 5-29의 게스트 전장에 구절판과 마라 대연회를 6성으로 올리고 소환 장면과 실제 전투를 녹화했다. 플레이어 입력으로 전투를 시작했다. 검수용 덱, 적 HP, 웨이브를 설정했으므로 일반 성장 기록은 아니다. 무음 30fps MP4는 ZIP의 evidence 폴더, 장면 모음은 finalreview19.jpg에 있다.
- 현재 게스트 입장, 실제 피해 숫자 레이어, 진동과 보스 경고 조건에 맞춘 qa/test_impact_settings.py가 통과했다. 저장 복구 테스트는 짧은 제한시간으로 중단된 뒤 시간 제한 없이 다시 실행해서 5개 케이스 모두 통과했다. 온라인 계정 동기화나 실제 월드보스 레이드 검증은 포함하지 않는다.

## 저사양 모의 부하

Chromium 915×412, CPU 시간 2배 제한, 저사양 모드 3배속, 5-29 정원 스킨, 8기, 적 120~124. 전투 시간 111~138초 구간의 lastPaintAt 변경 횟수로 전장 갱신을 측정했다. 우측 두 열은 requestAnimationFrame 호출 간격이다. 스크립트는 perf19.py, 로그는 evidence/perf19.log에 있다. 기존판 비교 시 9889d815e41a436ea884f4cfb4b467390b55e019의 play/를 같은 서버 /before/에서 제공하고 인자에 original을 앞에 붙인다.

|버전|전장 fps|최장 간격 ms|100ms 초과 횟수|
|---|---:|---:|---:|
|기존 A|21.3|178.1|10|
|기존 B|14.0|434.6|24|
|신규 1|28.3|99.5|0|
|신규 2|24.9|137.6|5|
|신규 3|27.5|111.0|1|

실행마다 효과 수, 클라우드 자원 상태가 달라진다. 실기기 보장 수치로 쓰지 않는다. 100ms 초과 순간 끊김이 남는다. 다음 검수는 실기기에서 첫 디코딩과 대형 웨이브를 따로 기록하고 동일한 전투 리플레이로 비교하는 것이 우선이다.

## 미통과 및 재검수

저장소의 예전 reg_play.sh 중 일부도 별도로 실행했다. 전체 회귀 통과로 간주하지 않는다. 구형 검사에는 guardians 초기화 순서, league/account.js URL 규칙, 진동 8ms 고정값, 구 튜토리얼, 대형 유닛의 기존 크기 상한, gDragon-basic 요청 대기, eggRice 수치와 과거 팩 및 사거리 선택자에 관한 실패가 있다. 현재 게임의 실제 문제와 이전 검증 도구의 전제가 서로 다른 경우를 구분해 후속 검수해야 한다. 이전 버전에도 있는 실패를 통과로 바꾸지 않는다.

동일 조건에서 재검 대상으로 고른 19개 검사 중 양쪽 모두 4개가 통과했고 같은 15개가 미통과였다. 45초 제한으로 중단된 저장 복구를 포함한다. 상세 재실행 결과는 위와 같다. 이 표는 전체 검사 통계가 아니다.

|검사|기존 9889d81|신규 1582215|
|---|---|---|
|unit/test_release_assets|FAIL|FAIL|
|unit/test_sprite_pipeline|PASS|PASS|
|unit/test_guardian_paths|FAIL|FAIL|
|unit/test_recipe_research|FAIL|FAIL|
|unit/test_gemini_register|FAIL|FAIL|
|unit/test_culinary_import|FAIL|FAIL|
|unit/test_commerce_catalog|FAIL|FAIL|
|unit/test_pantry_registry|FAIL|FAIL|
|node/test_joker_balance|FAIL|FAIL|
|browser/test_guide15_reload|FAIL|FAIL|
|browser/test_save_recovery|FAIL|FAIL|
|browser/test_battle_css|FAIL|FAIL|
|browser/test_damage_targets|PASS|PASS|
|browser/test_motion_faults|FAIL|FAIL|
|play/board_geometry|PASS|PASS|
|play/unit_identity|FAIL|FAIL|
|play/high_recipes|FAIL|FAIL|
|play/power_mode|PASS|PASS|
|play/square_range|FAIL|FAIL|

## 공개판 확인

Pages 빌드 성공 후 공개 URL에서 변경된 파일 39개와 기존 경로 7개의 Git blob 해시를 비교했다. 총 46개 모두 일치했다. evidence/checked19.log 참조. 공개판 게스트 전장에서 032, 052, 071, 075, 076, 082와 090~100의 1·3·6성 51조합을 다시 검사했다. issue 0건이며 evidence/live19.jsonl에 기록했다.
