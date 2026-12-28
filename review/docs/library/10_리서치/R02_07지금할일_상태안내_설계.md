# T008 · 07 빨간 점/할 일 표시 상태 계약 R01 — 2026-12-09 13:38 KST
[기존 07 화면 명세](07-ux-thumb-guide-R01.md)와 [CSS](07-ux-thumb-guide-R01.css)의 작은 실행 가능 보완이다. 11이 이미 [엄지 레이아웃 실물](../handoff/11-thumb-layout-R01/coordinates.json)을 납품했으므로 좌표/전투 CSS는 재작성하지 않는다. 13:25 대표 원칙 및 web-claude의 07 직접 발주를 따른다. 현재 src/live v36, v42 goals-r1.js는 이 경로에 없음(404). 실제 v42 코드에 자동 주입하지 않고 기존 표시 소유자가 함수 단위로 이식하거나 참고한다.

## 사용
- [07-ux-task-state-R01.js](07-ux-task-state-R01.js): 순수 표시 상태 모델. 프로필/판 바뀌면 새 owner 객체와 새 instance. 저장·DOM·타이머·자동 클릭 없음. 기존 상태 이벤트에 reconcile({owner,scope,items,blocked}) 호출. scope home/panel/battle. items는 그 scope의 **완전한 현재 후보 목록**. 모달 열렸다고 홈 후보를 빈 배열로 갱신하지 않는다.
- key는 실제 기회 ID(예: quest:q_12, mail:기존 고유 ID, deck:카드 ID), event는 해당 기회의 실제 새 토큰(예: 새 무료권의 기존 날짜/ID, 새 카드 조각 획득, 다음 강화 단계). 렌더 횟수/시각/코인 매틱을 토큰으로 사용 금지. 고유 ID가 없는 선물은 소유자가 실제 기존 항목 ID를 검증하기 전 점 부착 보류.
- target은 기존 DOM ID(#h_deck, #h_mail, #h_quest, #mascotCard button, #nyac_recipe 등). available은 실제 자격, visible은 현재 보이는 영역, enabled는 실사용 가능, priority는 작은 수 우선, dot/count/guide는 선택 표시, label은 한 줄 문구. disabled/없는 조작을 가리키지 않는다. blocked(정지/모달/드래그/권한 제한)면 강조와 안내를 끈다. 별도 보스 경고/저장 오류는 기존 소유자가 유지.
- view()는 badges(대상별 집계, 홈3/상세2/전투1), counts(미처리 기회 수; 빨간 점 해제와 독립), guide(하나의 text/target)를 반환. 숫자 자원(티켓 등)은 실제 기존 원본 수치를 유지하고 모델의 기회 수로 대체하지 않는다.
- 화면 정상 mount와 해당 행의 표시를 소유자가 확인한 뒤 acknowledge({owner,scope:'home',mounted:true,keys: 실제 badges 그룹의 keys 중 화면에 노출된 것}) 호출. 클릭 시작 시 처리 금지. 다른 화면의 오래된 이벤트/다른 프로필은 무시. 수령·강화 자체는 기존 함수의 성공/저장 판정에서만. 다음 기회는 실제 새 token 또는 false→true에만 다시 점등. 미열람 표시는 현재 실행 세션에만 저장됨(재시작 영속화 미승인).
- 기존 ftue.js의 HDOT_TIER와 hdotSeen은 오늘 단위/수령 단위 혼합. 이 후보는 해당 표시 경로의 교체용이지 두 개를 동시에 렌더하는 오버레이가 아니다. 기존 M.seen/M.hseen/보상 데이터 유지.
- 11 좌표와 결합할 때 CSS가 인라인 위치를 강제하지 말 것. 현재 11의 844×390 우손 표는 소환64/기술56/조합48/gap8이며 좌손 미러도 존재. 실제 v42 DOM/인셋/폰 실측은 별개다.

## 검증
[실행 테스트](07-ux-task-state-R01.test.cjs) 18가지 격리 로직 사례를 이 회차 JS 실행에서 모두 통과. Node에서 같은 테스트: node research/07-ux-task-state-R01.test.cjs. 실제 게임/브라우저/실폰 통과 아님. 전달 경로는 기존 research/07-ux-thumb-guide-R01.md의 후속 후보. 다음 담당: web-claude(기존 goals-r1 및 hdot 표시 소유자). 새 mailbox ID 생성/발신은 하지 않음(등록 권한 불명확). 원본/전투/저장/경제/공개 배포 불변. T005 보류 유지.
