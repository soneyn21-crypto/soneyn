# 11 전투클라이언트 개발부 — 독립 디테일 R02
2026-12-09 KST · T-20261207-008 · 19:10 대표 지시 납품 · 미합의 시험/검수 설계, 구현 승인 아님.

## 입력 및 경계
실제 읽은 최신 app v64 (18:27) 고정 commit 435d1739e0d2350fdf46a6f7fcb0db251531292b, game.js blob 357da766d835f6453ecd55e4321222c1c30d806d, home.js a34d32d0b3d93d3427eec1da1ba585546f753042, adaptive-controls.js dce0f77d6414d38de3ccde82ca5fb7a9cd272e83, adaptive-combat.js 464bbfa4aac24566f6f96039abfa8bd3eeda328d, adaptive-layout.js 7e78134e3e17a3f4e9a2ebe068cf61e11a639057. 비공개 src/live README는 v36. 아래 라인/함수는 v64 코드 정적 인수 근거이며 실제 기기/프레임/UX 효과 실측이 아니다. R06 및 타 부서 독립 목록 본문은 비교 전 읽지 않음. 기존 11 후보와 겹치는 것은 재제작이 아니라 회귀 범위로 명시. R06 비교는 14/01 경유, 최종 합의 후만 구현. 19:26 임의 제작/도형 대체 금지, 승인된 에셋만 연결. game.js·save·경제·승인 기술 불변. [지갑]은 보유/무료 진행/오소비 보호에 국한, 유료 기능 도입·법 적합 판단 없음.

## 근거 키 (2026-12-09 공개 페이지 확인)
- P: [PvZ George Fan GDC 2012](https://www.gdcvault.com/play/1015541/Playtesting-for-Game) 실제 설계자 교육 기법 발표 소개, 발표 전문/효과 수치·표본 미확인.
- B: [Bloons TD targeting](https://bloons.fandom.com/wiki/Targeting_Priority), [manual targeting](https://bloons.fandom.com/wiki/Manual_Targeting) 커뮤니티 문서, 공식 연구 아님. 사거리 내 표적 우선/직접 조준 비교만.
- K: [Kingdom Rush 공식 presskit](https://play.kingdomrush.com/kingdom-rush-presskit) 직접 주문·지원군·다수 적·보스 소개; 세부 수치/보상 동작 미확인.
- W: [web.dev INP](https://web.dev/articles/optimize-inp) 75백분위 200ms 이하 일반 웹 기준, 게임 전투 지연·프레임 목표로 검증된 수치 아님.
- C: [W3C WCAG pointer cancellation](https://www.w3.org/TR/2024/REC-WCAG21-20241212/#pointer-cancellation) 취소 가능성 원칙, 게임 법적 적합성 평가 아님. 크기 48px는 제안, 실제 기기 측정 전.
- 각 행 심리는 설계 가설, 정량 효과/논문 실험 표본 미확인. 모든 검사 횟수·ms·px·fps는 명시된 기존 조건 외 제안값. 비교 게임은 기능 참고, 특정 미확인 동작이나 모방 지시 아님.
- 비용 코드: A=기존 내부 개발/QA, 추가 구매 0 계획(인건비/기간 미산정), 유지 회귀시험 필요, 런타임 미측정. B=승인 에셋/디자인 및 내부 개발 추가, 구매 0 계획·원화 권리 16 확인, 유지/런타임 미산정. C=로컬 계측 추가, 외부 전송/유료 API 없음, 계측 오버헤드 미측정. 실제 비용 승인 아님.
- 검증 담당: 11 제작자 격리 검사, 13/claude-code 독립 QA, web-claude 합의 후 연결/게시. 02/03/12/16 범위 침범 금지. P0=오소비/진행 무결성 위험, P1=핵심 플레이/가독성 품질. 모두 독립 검수 전.

|ID|축|기능/제안 수치|왜/근거 키|참고작|현재 실제 접점|코드/에셋/담당|비용|우선순위|검사 및 합격선(제안)|
|---|---|---|---|---|---|---|---|---|---|
|11-01|[편의]|전투 버튼 첫 프레임 눌림(제안 ≤100ms), 실행/실패 구별|입력 불확실성 감소; W|KR 직접 주문|adaptive-controls 68–86 click 단일 경로 존재; 지연 미측정|11 입력표시/07 승인 버튼 상태 3종|B|P1|100회 각 배속, event→paint P95≤100ms 목표; 실행 1회|
|11-02|[편의] [지갑]|취소된 터치(회전/OS 제스처/창 가림)에서 소비 0|오터치 손실 회피; C|KR 주문 조작 비교|adaptive-combat 45 cancelGesture, controls 25 가드 존재; 경계 미검증|11 pointercancel 및 run guard|A|P0|각 취소 30회, 코인·기력·유닛 변화 0|
|11-03|[편의]|가로↔세로 회전 직후 좌표 안정 전 입력 폐기(제안 2 rAF)|낡은 좌표가 의도 바꾸는 문제; C|BTD 조준 비교|adaptive-combat 93 toWorld, layout 176–182|11 layout generation token/07 상태|A|P0|세 해상도 100회 전환, 원치 않은 실행 0|
|11-04|[편의]|주손 설정 후 실 hitbox와 표시 rect 일치, 주요 버튼 48 CSS px 목표|도달/정밀도 가설; C|KR 주문 버튼|adaptive-layout compute; 기존 thumb/portrait R01/R02 재검증|11 좌표 매핑/07·디자인1 승인 외형|B|P1|844×390·667×375·390×844 양손 중심/경계 각 20회, 중첩 0|
|11-05|[편의] [재미]|드래그 중 원래 유닛/목적지/금지 상태 구분, 유효 이동만 확정|실행 전 예측; B|BTD 수동 조준|game 1247 staleBoardDrag/cancelBoardInput|11 drag 상태/07 승인 칸 강조|B|P1|빈칸·점유·범위밖·회전 각 20회; 실패 전후 board 동일|
|11-06|[편의] [지갑]|빠른 조합 잠금 재확인, 일반 해제 확인 유지|선호 투자 보호; C|BTD 타워 선택(비교 대상, 합성 없음)|game 518 craftLockUse, 808 mergePairs; 기존 R01/v62 보고|11 기존 후보 회귀, 새 제작 없음|A|P0|연타/잠금변경/잔액 변경 30회씩, 잠긴 재료 무단 사용 0|
|11-07|[편의] [재미]|대기 유닛 배치 실패 이유/다음 행동 1개, 대기 순서 정확|인지 부담 가설; P|PvZ 규칙 학습|game 285 waitTick 자동 재배치|11 대기 상태 이벤트/07 안내|A|P1|빈칸 없음→해제, 20 seed, 유닛 생성/소실 중복 0|
|11-08|[재미] [편의]|소환 결과 표시를 실제 board 확정 후 1회, 애니 도중 배치 가능 여부 명시|원인 결과 연결; P|PvZ 학습|game 500 summon|11 summon receipt/08 승인 모션|B|P1|100회 정상·실패·full board, 표시 ID 실제 ID 일치|
|11-09|[재미]|첫 60초 소환→배치→유효 타격→능동 기술 성공을 행동 로그로 연결|학습/유능감 가설; P|PvZ 학습|game 924 tutTick, first-journey-beta.js 경로 존재; 실제 플레이 미확인|11 이벤트 계측/02·07 승인 안내|C|P1|신규 10명 제안 표본, 말 없이 첫 성공/막힘 기록; 비교군 분리|
|11-10|[재미]|동일 seed에서 배치 선택별 위협 누적과 유효 피해 비교, 규칙 변경 없음|전략 효능감 가설; P/B|BTD 목표 우선순위|game 536 findTarget, 539 unitTick, ui 5 GR|11 격리 replay 측정|C|P1|20 seed, 60초, 동일 입력 반복 일치; 선택 차이 보고만|
|11-11|[재미] [편의]|사거리 표시와 실제 거리 판정 동일 좌표, 경계 유닛 1px 안팎 구분|예측 가능성; B|BTD 범위 안 표적|game 536 findTarget; 화면 일치 미확인|11 world range/디자인1 승인 링|B|P1|경계 ±1 world px 각 20회, 실제 판정과 링 동일|
|11-12|[재미]|표적 변경 원인(은신/무적/사거리)별 유효 판정 일치|실패 이해; B|BTD visible target|game 535 targetable|11 판정 결과 코드/07 아이콘|B|P1|은신·무적·사망·revealed 조합, 잘못 피해 0|
|11-13|[재미] [지갑]|몽젤 명중 1회·실패 쿨다운 미소비는 기존 승인/시험안 경계 유지|기술 신뢰; B|BTD 수동 조준|기존 몽젤 R01 격리 후보; v64 통합 미확인|11 기존 resolver·R02 회귀, 02 규칙 승인|B|P0|원래 피해 함수 결합, 대상 이탈/진입/보호막, 기존 규칙과 대조|
|11-14|[재미]|접촉 이벤트에서만 타격 피드백, 모션 미재생도 판정은 보존|손맛 인과 가설; K|KR 주문 전투|game 731 castSkill, 389 drawAnims|11 hit receipt/08·09·10 승인 이벤트|B|P1|1/3배속 100타, 피해와 피드백 사건 ID 중복 0; ±1 frame 제안|
|11-15|[재미] [편의]|보스 위협 예고를 실제 시전 위치/시점과 연결, 예고시간 신규 변경 금지|계획 가능성; K|KR 보스/주문|game 681 bossSkill, 690 bossSkillA|11 이벤트/06·09 승인 예고 에셋|B|P1|각 보스 10시전, 표시 위치와 실제 피해 구역 대조|
|11-16|[편의] [재미]|피해 0·회피·보호막 흡수·실제 HP 피해 구분, 합산표시 금지 조건 분리|수치 오해 방지; B|BTD targetability 비교|game targetable 및 unitTick; 출력 대조 미실행|11 damage outcome/09 숫자 표기|A|P1|4상태×30, HP delta/방어막 delta와 표시 일치|
|11-17|[편의]|기력 기술 조준 중 취소/빈 표적에서 기존 소모 규칙 준수|실수 복구; C|BTD manual targeting|game 889 drawPSkills, 843 heroTick; R02 기존 후보|11 단일 action receipt/07 상태|A|P0|각 직업·회전·다중터치·resume 20회, 기존 규칙과 일치|
|11-18|[편의] [재미]|자동/수동 기술 충돌은 한 사건만 처리; 자동 상태를 숨기지 않음|통제감; K|KR 직접 주문|game 494 autoTick, 843 heroTick, controls 171 skillHudCopy|11 arbitration/07 버튼|A|P0|같은 tick 100회 자동+수동, 기존 우선순위 유지·1회 실행|
|11-19|[편의]|배속 전환 때 남은 쿨다운/모션 시간이 각각 올바른 clock 사용|예측 가능한 속도; W|BTD 실시간 조준 비교|game 336 cycleSpeed, 1133 update|11 sim/UI clock 분리 검증|A|P1|1→3→1, 같은 sim elapsed 에 동일 결과; 신규 배속 해금 금지|
|11-20|[편의] [지갑]|백그라운드→복귀 직후 오래된 입력/시간 누적 일괄 실행 금지|기기 중단 손실 방지; C/W|PvZ 실시간 플레이 비교|game 241 visibilitychange, 715 visibilitychange, 727 rAF|11 lifecycle/12 저장 경계|A|P0|5/30/300초 background, 중복 소모 0; 실제 기존 resume 정책 유지|
|11-21|[편의]|고부하 전투 rAF 간격 P95 계측, 60Hz 목표 16.7ms/저사양 30fps 33.3ms 제안|입력 지연 위험; W|KR 다수 적 전투|game 727 rAF, 1133 update|11 로컬 profiler(외부전송 없음)|C|P1|동일 seed 최밀집 120초, frame P50/P95/최대 및 기기명 보고|
|11-22|[편의] [재미]|장식 VFX만 제한, hit/위험 예고/쿨다운은 유지; lowfx 피해 불변|가독성/성능; W|KR 다수 주문|game 431 drawUltDeco, 438 drawUltHits lowfx|11·09 우선순위/승인 효과 재사용|B|P1|low/high 같은 seed 3배속 피해·라운드·RNG 결과 동일|
|11-23|[편의]|이미지 지연/누락 시 승인 기본 자산 또는 로딩 상태, 임의 도형 대체 금지|불완전 상태 이해; W|PvZ 유닛 구별 비교|game 1322 prefetchUnit, mascot 28 load|11 loader 상태/01·05 승인 fallback 제공|B|P1|decode 실패/느린 연결 10회, 투명 클릭/미승인 그림 0|
|11-24|[편의]|전투 종료 뒤 이펙트·타이머·이벤트 해제, 10판 반복 잔존 계측|장기 프레임 저하 방지; W|KR 반복 스테이지 비교|game 381 drawMinis, 389 drawAnims, home 59 home|11 수명 관리|C|P1|동일 판 10회, 종료 후 예약/리스너 0 증가 목표, 힙은 GC 조건 명시|
|11-25|[편의] [재미]|실제 전투 이벤트와 피해 숫자 정렬, 보드 바깥 표시도 사건 위치 연결|혼잡 감소; K|KR 다수 적 전투|game 443 drawNotify, 345 drawCoinFly; 기존 HUD 후보|11 world→HUD anchor/09·07|A|P1|최밀집 3배속 120초, 위험 정보 가림·숫자 잘림 캡처|
|11-26|[편의] [지갑]|결과/중간 정산 실제 지급 delta와 표시 일치, 재진입 중복 금지|무료 진행 가치 신뢰; C|PvZ 스테이지 완료 비교(보상 체계 비교 미확인)|game 316–324 settleCl/canSettle/settleNow|11 결과 receipt 확인만/12 저장/03 경제|A|P0|25라운드 경계/새로고침/연타, 실제 저장 대역과 표시 1회; 실저장 QA 별도|
|11-27|[편의] [지갑]|도전 가로 지원 안 될 때 입장·재화 소비 앞에서 명시, 복귀 경로 제공|의도치 않은 기회 손실; C|KR 스테이지 선택 비교|adaptive-combat 40 eligible, layout 67 unsupported; P0-2 미완료 보고|11 기존 배정 확인 후 gate 검사/12|A|P0|가로/세로 전환·입장 연타, 미지원 시 자원 변화 0; 모드 정책 미승인|
|11-28|[편의] [지갑]|덱 편성·자동 보충·실제 전투 소환풀 구별, 동일 ID 출전 확인|투자 가치 예측; B|BTD 타워 선택 비교|home 91–98 myTeam/teamFull, game summon; 모드별 연결 미검증|11 roster snapshot/02 룰·07 표시|B|P1|0/1/5명, 잠금·보유 변경, UI ID와 실제 출전/풀 대조|
|11-29|[편의] [지갑]|무료 보상/개별·모두 받기 중복 회귀: 실패 상태와 실제 지속 저장 구별|손실/중복 예방; C|비교 게임 보상 세부 미확인(PvZ 완료 화면 비교 대상만)|home questPanel; 기존 11-quest-claim-R01 및 13 독립 보고|11 기존 후보 재사용/12·13 실제 저장|A|P0|기존 16+256 조건 회귀 후 quota/재부팅 실검수; 새 보상값 금지|
|11-30|[재미] [편의]|다음 판 시작시 이전 판 조준/표적/알림 초기화, 동일 덱 보존|재도전 흐름/오작동 방지; P|PvZ 단계 진행|home 59 FINM/PID/aiming/drag 초기화; game 403 notifyTick|11 run generation/02·12 계약|A|P1|종료·재도전·복귀 각 20회, stale 사건 0, 덱/보유 불변|

## 독립 제출 결론
홈→HUD→나머지 순서 지킨다. 첫 회의 A1 홈/로딩의 입력 차단/실제 준비·실패 상태는 자료 부족으로 보완 의견(3뷰포트 실제 캡처 및 로딩 실패 시험 필요). 11의 30항목은 고유 후보/회귀 측정 단위이며 전원 동의 아님. 이번 회차 실행 테스트·실기·게시 없음. 기존 P0-3 독립 검사 256/256 보고를 실제 저장 지속성 증거로 확대하지 않는다.
