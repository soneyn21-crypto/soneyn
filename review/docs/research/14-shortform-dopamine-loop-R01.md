# 14 유저리서치·데이터부 — 숏폼 성공 원리의 게임 적용 R01
2026-12-09 KST / T-20261207-008 / 대표 직접 위임 / 연구·개선 명세 후보

## 0. 결론
숏폼에서 가져올 것은 빠른 이해, 실제 행동의 결과가 명확한 피드백, 짧은 성취의 완결, 사용자가 원할 때 쉬운 다음 행동이다. 무한 피드·자동 다음판·불규칙 보상의 반복·과몰입을 목표로 삼지 않는다. 도파민을 측정하지 않았으며 파일명은 요청 명칭이다. 첫 10초 합성/3~5초 피드백/1판 길이는 사전 제품 가설이지 보편 과학 법칙이 아니다. 14는 구현부가 아니라 근거·수정 접점·검증 담당이다. 실제 코드 수정/경제 변경/신규 지급/결제·SDK·광고/게시 없음.

신뢰도: 상=해당 범위의 원문·공식 정책 또는 직접 소스 확인, 중=한정된 실험/관찰·업계 사례·모델 추정의 외삽, 하=간접 가설/미측정. 출처의 관측 사실에 상을 붙여도 우리 게임의 효과 수치는 상이 아님. 직접 수치 근거가 없으면 '근거 없음, A/B 테스트로 결정'이라고 표시. A/B는 안전하고 자율적인 사용성 후보만, 강박/아동 대상 과몰입/구매압박 비교는 제외.

## 1. 숏폼 원리 6개 — 사실과 채택/비채택
|원리|공개 근거·연도|신뢰도 / 한계|냠냠 적용|
|---|---|---|---|
|첫 1~3초 훅|TikTok 공식 Creative best practices/Video advertising guide [S1]: 첫 3초 내 가치 제시, 첫 6초에 훅을 우선 권고|중: 광고 회상·인지 목적의 플랫폼 지침, 일반 시청·모바일 게임의 3초 이탈률/인과 아님|실제 플레이 화면에 손쉽게 들어가고 마스코트/목표/할 행동을 첫 화면에서 알아볼 수 있게. 길고 강제적인 인트로 제거. 첫 1~3초는 실험 가설|
|즉시 피드백|Woolley & Fishbach (2017) [S2]: 활동 중 즐거움과 목표 지속의 관련성|중: 공부·운동 등 연구, 게임 보상 간격/화려한 연출의 인과·효과량 아님|소환 완료·실제 합성·기술 적중·실패 사유를 그 행동의 결과로 즉시 보여 줌. 화면과 판정 일치|
|가변 보상|Schultz/Dayan/Montague (1997) [S3]: 영장류 신경생리 및 보상 예측 오차, TikTok 추천 공식 설명(2020) [S4]: 선호 신호로 관련 콘텐츠 추천|상(기초 연구/공식 기능 설명)·하(게임 외삽): 보상 예측 오차=즐거움/중독의 단일 지표 아님. 숏폼 성공이 가변 보상 때문이라는 인과 근거 없음|기존 무료 소환 RNG를 전략의 입력으로 유지, 나쁜 결과에도 선택·회복 경로. 새 랜덤 보상/근접 실패/추격/불규칙 강화 일정을 만들지 않음|
|마찰이 적은 다음 콘텐츠|CHI 2026 TikTok 프로토타입 실험 N=48 [S5]: 자동재생 중지/스크롤 마찰 추가 시 강박적 행동 지표가 감소했으나 UX는 악화, 통제감 효과 제한적/혼합|중: 소규모 실험, 기존 UI 구조 변경의 트레이드오프, 게임 전환율 아님|불필요한 메뉴 왕복 제거, 다음판/성장/홈을 명시. 쉬운 종료와 휴식 동등하게 제공. 자동 시작 없음|
|짧은 완결 단위|GameAnalytics 2026 보고서(2025 관측) [S6]: 일반 모바일 게임 중앙 수준 세션 약3.1~3.5분; 2025 보고서(2024 관측) [S7] 5~6분|중: 표본/집계 차이, 세션 길이=전투 1판 아님; 시간만 짧으면 유지율 높다는 근거 없음|짧은 목표나 중간 휴식 지점. 기존 장기 전투 유지. 새 모드·보상 추가를 먼저 하지 않음|
|자동 재생|CHI 2026 [S5], EU 집행위 2026-02-06 TikTok DSA 예비 판단 [S8]: 무한 스크롤·자동재생·알림 등 위험과 미성년 보호 문제 제기|상(예비 판단 발표 사실), 중(연구), 최종 법 위반 확정 또는 모든 게임에 적용된 법 아님|**비채택:** 자동 다음판, 멈춤 지점 제거, 무한 반복 권유. 기존 자동 기본 공격은 명시적 전투 선택 내 유지하고 자동 재시작과 구분|
반례: Chiossi 등 CHI 2023 [S9] 60명, 10분 소셜미디어 이용 후 TikTok 조건에서 예정했던 행동을 기억·실행하는 과제 정확도 저하. 2025 후속 연구 [S10] 45명에서도 제한 없는 빠른 맥락 전환 조건의 저하. 주의·기억 연구이며 뇌 손상/장기 중독의 보편 결론 아님. 여러 정보/팝업을 빠르게 바꿔 보여 주는 것을 게임의 성공 기준으로 삼지 않음. 사용자의 목적/전략이 명료한 한 화면과 쉬운 멈춤 우선.

## 2. 모바일 게임 실제 사례·수치
|사례·출처|확인값|판단/한계|
|---|---|---|
|The Impact of Tutorials on Games of Varying Complexity, Andersen 등 CHI 2012 [S11]|3개 게임·8종 튜토리얼 설계·45,000+ 참가. 가장 복잡한 Foldit에서 튜토리얼 플레이시간 최대29%, 진행도75% 증가, 상황에 맞춘 설명은 시간16%, 진행도40% 증가. 단순한 Hello Worlds/Refraction에서 참여 개선 유의하지 않음. 자유 제한이 학습을 향상한다는 근거 없음.|상(실험 범위). 모바일 전용/냠냠 리텐션 아님. 그림/실제 조작부터, 복잡한 조합 설명은 필요한 순간에 제공. PDF 첫 페이지 스크린샷 확인.|
|Demystifying the First-Time Experience of Mobile Games, Passalacqua 등 2020 [S12]|40명 실험; 단순 모바일 게임에서 튜토리얼이 비숙련 플레이어의 지각된 몰입에 긍정, 숙련자에서는 효과 없음; 몰입과 지속 사용 의향 관련|중: 작은 실험, 의향이지 실제 장기 잔존 아님. 초보자 도움/숙련자 건너뛰기.|
|Google Play Games that retain 2021 사례36 Hill Climb Racing 2 [S13]|첫 점프가 어려워 이탈하는 모습을 영상으로 확인, 처음 점프를 늦춘 튜토리얼 후 거의 모든 플레이어가 완료했다고 보고, D0 개선 관련. 정확한 %·표본/대조군 미공개.|중: 회사 사례, PDF p71 화면 확인. 실제 합성의 조작 난도를 낮추고 성공 순간 관찰. 우리 증가율 미확인.|
|Debeauvais, Challenge and Retention in Games 2016 [S14]|2015 익명 모바일 게임 11버전, 분석 56,876설치 중 튜토리얼 진입 50,840(89%), 완료40,681(72%), D1 25,781(45%). 진입 전11%, 튜토리얼 중17%p 이탈. 전체 기간 14일 비활동 정의. 설치→튜토리얼 시각은 실제 로딩의 대리 지표.|중: 단일 게임, 역사 자료, 표7.2 텍스트 확인, 스크린샷 접근 오류. 첫30초 이탈률 아님. 느린 기기/실패·모달/실제 소환까지를 구분.|
|The 30-Second Hook, Game Developer 2015 [S15]|Blowfish Meets Meteor 개발자 회고: 긴 콘텐츠가 있어도 초기 단순한 학습 레벨 때문에 차별 기능을 보지 못하고 떠난 사례.|하: 개발자 정성 회고, 30초 이탈률·개선 수치 미공개. 핵심 차별점인 실제 합성/위협 대응을 초반부터.|
|Brawl Stars 공식 Google Play [S16]|여러 모바일 대전 모드 3분 미만 소개. 스토어 5억+ 다운로드 표기(해당 스토어 누적 하한).|상(스토어 기능·표기), 하(성공 원인). 모드/종료 조건 따라 실제 길이 다름. 냠냠 PvE에 실시간 PvP/매칭 기능을 발주하지 않음.|
|Random Dice: Defense 및 Lucky Defense 기존 첫10분 R01 [I1]|Random Dice 2020 제3자 리뷰 일반 PvP 약3~5분; Lucky 2026-11 제3자 신규 튜토리얼 전투 약4분. 둘 다 정확한 설치 후 첫30초 사건 및 첫 자연패배 시점 U.|중~하: 시점/장르 다름, 최신 설치본 직접 플레이 아님. 기존 정산 및 목표 재사용.|
|GameAnalytics 2025/2026 [S6/S7]|2025 관측 중앙 D1 약22%, D7 4% 미만, D30 약0.7~0.8%; 2024/2025 세션 통계 위 참조.|중: 시장 전체 벤치마크, 게임별 첫세션 이탈과 구별. 냠냠 목표치로 자동 채택하지 않음.|
정확한 첫30초 이탈율·무튜토리얼 모바일 디펜스의 개선 수치·최적 1판 길이·10초/3~5초 보상의 인과 수치: **근거 없음, A/B 테스트로 결정** [하]. 실제 연구자료가 아닌 예제 분석 페이지·광고 캠페인 ATT 팝업 조사·보상형 UA 과제 완료율을 자연 플레이 이탈률로 대체하지 않음. 모바일 사용자에게 실제 30초 경과를 관찰하고, 튜토리얼 중 이탈을 재미 부족과 조작 불능/로딩 실패로 구별한다.

## 3. 우리 적용안 — 다섯 개, 모두 가역적 UX 후보 우선
### 3.1 설치/첫 실행부터 첫 합성까지
실제 앱 설치 다운로드 시간은 기기·망에 따라 제어 불가. t_install=설치 완료, t_open=첫 실행/링크 탭, t_ready=첫 유효 소환 버튼 조작 가능, t_merge=본인이 두 유닛을 실제 합성하여 높은 등급/별 결과가 판에 생긴 시점. 각각 기록. 대표 목표 '설치 후 10초'는 사용자 체감 총시간으로 보고하되 연구 비교의 합성 기준은 t_merge-t_ready≤10초(가설). 로딩/홈 대기를 빼 숨기지 않음. 실제 설치~합성도 가능한 범위에서 병기. 실패·미도달 분모에 포함.
- 첫 화면부터 실제 캐릭터·모험 시작. 옵션/덱/뽑기 소개를 한 번에 열지 않고 기존 더보기 유지.
- 소환2회→동일 짝이 실제 있고 선택 가능하면 두 칸 테두리와 짧은 손/화살표(저자극 정적 대체), 직접 드래그→실제 결과. 기존 first-journey의 paintPair/lessonHint 활용. 자동 합성·가상 조합 미리보기·타이머 경과는 성공 아님. 첫3 고정 소환이 현재 core60에서 이미 시도됨; 확률/비용/보유풀·기존 권리 수정 없이 구현 안전성부터 확인. g0 짝·정상 성공이 실제 없으면 안내는 도움으로 남고 합성 성공 강제 지급 없음.
- 0~10초 안 합성은 목표, 초보자가 천천히 해도 정상 진행/스킵/다시 보기. 30초에 실제 합성·배치·기술 중 한 가지 선택의 결과를 자기 말로 설명하는지 확인. 성공한 입력만 체험으로 인정, 타이밍/수치는 하(실험).

### 3.2 3~5초 작은 보상 표시
대표 제안은 실제 플레이의 **행동 결과를 읽을 수 있는 피드백**으로 해석한다. 3~5초마다 새 지급/확률 보상을 발생시키지 않는다. 기존 처치 코인·합성·기술 적중·웨이브/보스 진행·보상 영수증의 실제 결과만 표현. 작은 피드백은 행동 즉시(기기 응답성과 읽힘 확인), 밀집하면 최근 3~5초의 실제 획득 코인/처치/진행 수치를 한 줄로 묶어 표시할 수 있다. 3~5초는 정보 묶음 후보(하), 정해진 빈도로 반드시 자극을 주는 스케줄 아님. 실제 사건 없으면 표시 없음, 타이머/소리/폭죽 자동 발생 금지. 전투 판정, 피해량, 실제 재화량, 지급/확률 변경0. 효과음/애니메이션은 기존 설정·저자극·접근성, 한 번의 실제 합성에는 한 번의 성공 반응. 실패는 담백한 사유, 성공과 같은 소리 금지.
우선 비교: 현재 이미 있는 코인/합성 표현 vs 같은 결과의 가독성 높은 묶음/표시. 성취 인지·과부하·오터치와 실제 효과를 검증. 빈 전장·위협 여부·core60의 기존 전략 비교를 유지, 클릭 횟수/세션 길이를 늘리는 목표로 바꾸지 않음.

### 3.3 1판 길이 선택
|후보|범위 및 근거|구현 경계|
|---|---|---|
|짧은 도전 약 2~4분|기존 10R 보스 목표를 이용; 준비3초+9 일반파14초+보스35초=약164 게임초인 이전 수치 모델(I1/02 기존 자료), 실제 종료 시간은 진행·실패·보스/배속/정지 따라 다름 [하]|새 모드보다 10R 실제 목표 달성 표시 후 쉬기/계속을 선택할 수 있는 UX 우선. 현행 25R 미니정산을 10R로 바꾸는 경제 승인 아님. 보스 실제 처치 확인 없이 완료/보상 금지.|
|보통 약 5~10분|기존 20~30R 도전·25R 중간 정산 사용. 02 기존 라운드표에서 R25 약7분대/30 약9분대, 현재 실제 시간 미확인 [하]|기존 canSettle/settleNow와 지급 영수증 보존. 사용자에게 해당 조건과 이어하기를 명확히. 기존 저장/보유 유지.|
|긴 판|현재 일반 장기 도전과 보스 탑/오늘의 도전 그대로 [I2·상(코드)]|새 시간 제한/기능 잠금 없음. 언제든 일시정지·저장/홈·종료.|
**선택지**는 초기에는 예상 소요/목표 표시와 기존 저장 휴식 기능 개선으로 한정한다. 실제 3분 완결 모드를 약속하려면 별도의 도전 규칙·정산·경제·저장 검토 및 실제 측정 후 승인. 02/03 현재 목표/보상 모델 유지. 단축 모드에 무작위 보상/유료 재시작/다음판 자동 시작 없음.

### 3.4 글 대신 실제 행동
동일한 두 캐릭터/발 기준선/칸을 실제 전장 위에서 연결하고, 작은 손 모션(또는 정적 화살표), 실제 소환/합성 버튼 위치 강조. 미리보기는 미리보기, 행동 성공 시 결과 유닛을 읽히게. 텍스트는 핵심 한 문장 + 도움 버튼; 음소거·색약·저자극 및 키보드/스크린리더용 보조 라벨 유지. 길게 읽을 도움은 선택적. 색만으로 짝이나 실패 구분 금지. 조합·기술의 실제 타깃/조건은 필요한 순간에 표시. 07/08 이미 진행 중인 UI·모션 활용, 중복 그림 제작 금지.

### 3.5 결과 화면 버튼 1번에 다음판
'같은 맵 다시 도전'과 '홈/쉬기' 동등한 접근. 실제 정상 정산 완료 후 명시적으로 새 판을 선택했을 때만 1회 실행. 지도·난이도 변경은 별도 선택, 이미 있는 목표 선택/성장 버튼 보존. 저장된 진행이 있거나 정산 미완료/읽기 실패/프로필 변경/가족·일일·탑·시험은 기존 안전 경로(이어하기 확인 등) 유지. 원클릭을 위해 저장 삭제/가드 우회 금지. 실제 실행 실패 시 안내·원래 화면 유지. 기본값 자동 다음판/타이머/재도전 권유 반복 없음. S5/S8은 종료 지점 보존 근거, 원클릭의 D7 효과 근거 없음 [하].

## 4. c11 코드 확인 및 실제 수정 접점
요청의 c11 현재 코드를 찾기 위해 비공개 nyam-ops main의 src/live/README 및 파일 목록과 공개 nyamnyam main의 app/을 대조했다. 비공개 src/live는 v36 1796782099-9b93, STATUS는 게시 v39보다 뒤처졌다고 기록; src/live/goals-r1.js는 404. 공개 app/ftue.js와 app/goals-r1.js 실물 및 index.html SC 로드 순서를 직접 읽음. app/에는 요청한 두 파일이 모두 있고 ftue.js→first-journey-beta.js→core60.js→skill60.js→goals-r1.js 순으로 로드됨. ftue.js의 blob은 비공개 src/live 원문과 동일. 그러나 공개 app이 요청한 'c11' 특정 게시 빌드의 전체 바이트와 동일하다는 식별 장부는 미확보(index에서 c11 문자열 없음). **이 파일들의 실제 정적 감사**이며 c11 실행/폰/브라우저 검증으로 주장하지 않는다. 웹 Claude가 최신 정본에서 아래 함수/계약을 대조하고 이미 수정된 항목은 재작업하지 않음. 코드·핵심 저장은 기존 통합자 작성권 유지.

|우선|실제 코드/현재 동작|수정 권고와 완료선|
|---|---|---|
|P0 정산 안전|app/ftue.js L62~90 goalRunView(expected): 프로필/메타/저장 잠금, 종료 영수증, 원문, validRun, stale guard. L96~111 goalRunGo: 안전 재조회 후 이어하기 또는 startPanel(true), 후속 버튼도 재검사. app/home.js L170~173 startPanel은 조건에 따라 store.del(KR())→newRun/ play; L606~620 endRun 정산/삭제·goalCardHTML(2).|원클릭은 이 보호를 재사용한 명시적 '같은 맵 다시 도전'에만. 정산 실제 저장 및 기존 판 없음/프로필/동일 맵 유효성, 단일 입력 소비·재검사, 저장 원장 실패 시 차단. startPanel(false)나 DOM 자동 클릭으로 안전 경계 우회 금지. 기존 목표·성장·홈 버튼 유지.|
|P0 실제 합성|app/first-journey-beta.js L309~342 stepA/lessonHint/paintPair/mergeAt: 동일 g0 짝 금빛 연결, 직접/보조 합성 구분 및 전후 결과 확인이 이미 있음. L71~90 model: 첫 소환에 두 줄 설명, goal/skill 단계. app/core60.js L68~80 summon: 원래 소환 수행 뒤 새 칸의 k를 첫 k로 덮는 방식. 성공 카운트 및 결과 ID/형상/등급/원래 효과 불일치 가능. L92~96 mergeAt 효과음은 source==='drag'와 active만 검사, 실제 성공 분기 확인 없음. app/game.js L511~516에서 카드 잠금 return/성공/실패가 별개.|새 튜토리얼 만들지 말고 기존 paintPair/lessonHint를 실제 HUD 위치에 연결, 성공 시점 기록. 고정 짝 소환 로직은 기존 담당이 실제 생성 전 유효 ID 선택/정상 비용/보유·형상·RNG/기존 해금 판정과 동등성을 확인; 생성 후 ID만 덮어서 해결했다고 판단 금지. 실제 승급/별 결과/수동 입력을 확인한 경우만 성공음과 안내, 단순 G.st.merges나 드래그 이벤트만으로 성공 아님. 실패/취소/만석/자동/가상 연습 별도.|
|P0 거짓 성취·시간 경계|app/goals-r1.js L10~20 startRound 래퍼는 (r−1)%10==0 && !G.boss 시 '목표 달성' 표시. 이전 보스의 실제 처치 ID/영수증 확인 없음; 게임은 라운드 진행과 보스 처치가 별개. L16/20 setTimeout 1800/2600은 G/run/profile/paused/visibility 재검사 없음. L25~35 warned=-1 전역, 250ms 타이머에서 tower 외 daily/bench/paused/hidden/runTag 가드 없음. app/game.js L624~630 kill(m)은 실제 보스 처치/보상/카운트 경로.|목표 성공은 실제 kill/clear 또는 기존 진행 사건에 연결, '10R 도달' vs '보스 격파' 문구 분리. 활성 run+profile+이벤트 키 단위 중복 방지, 종료/새판/정지/숨김 시 지연 알림 취소/보류; warned는 판별 초기화. 보스 경고는 실제 보스 예정 조건과 유효 진행 시계, 진동 설정 준수. 새 재화 지급 없음.|
|P1 알림 과밀|app/ftue.js L146~163 1초 타이머: 2배속 지급 저장 확인, 25R 정산 안내, recipeOK&&canCraft 안내, f5Tick R7 예고. 주석에는 첫5분 mergeall 약40번 반복 관찰이라고 기록(원시 영상 이번 미확보). f5WrapNotify는 mergeall 요령을 처음2회 이후 줄임. goals-r1 별도 예고와 겹칠 수 있음. app/game.js L627~628 kill은 이미 코인·파티클·콤보 표시.|기존 notify/banner에 우선순위·중복 억제만 적용. 위험/실제 조합 가능/첫 성공 우선, 코인 변화 묶음은 비차단·실제 값. ftue의 저장 확인 가드/기존 해금 유지. 3~5초마다 신규 성공 메시지/스폰/재화 지급 금지. 기존 1초 timer를 보상 timer로 전환 금지.|
|P1 첫 변신·선택|app/core60.js L117~124 CARD_AT=38, EVO_AT=52로 선택/변신 스케줄. L155~171 firstEvo는 G.st.merges 확인(카운트는 실제 높은 등급 성공과 다를 수 있음), 없으면 notify 후 evo=0, t=EVO_AT-12로 시간을 되돌림. 실제 반복 알림/시계 역행 위험. 변신은 판 위 unit ID 변경이므로 마스코트 영구 진화/실제 신수 획득과 다름.|시계는 단조 증가 유지, 최초 실제 합성 사건과 선택 결과/변신 조건 검증. 미성공이면 조용한 요청형 도움만, 반복 독촉/시간 역행 제거. 고정 카드/변신의 실효·기존 경제 승인 경계 유지. 실제 변신 보상/신수 영구 획득과 구분. 현재 38/52는 기존 로직, 신규 확정 시간표 아님.|
|P1 목표·메뉴|app/ftue.js L114~132 nextGoals는 focus→일반권→강화→고급권→보석→조합 등 순. L134~139 결과 목표 최대2/홈 앞 한 줄. L168~186 onbStage는 M.best>=10을 2단계로 보며 주석 '첫 보스 처치' 및 toast 문구와 다름. moreMenu는 숨긴 항목도 접근 가능. app/home.js L174~181 howPanel 원문에 자동 합성/약한 친구 판매/간식통 옛 설명(다른 런타임 wrapper의 대체 여부는 미검증).|첫 신규 정상 세션에는 실제 플레이 목표와 보존된 성장 사용 경로를 먼저, 가챠/상점 자동 진입 없음. 사용자가 명시한 focusGoal 존중. best≥10은 도달과 처치 구분, 기존 메뉴 권리 재잠금 금지; 표기만 사실과 일치. 최신 실제 활성 도움 화면에서 옛 문구 확인 후 맞게 교체. 단계별 실제 그림·한 문장 도움, 더보기와 스킵 유지.|
직접 소스 링크/Blob:
I2a https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/ftue.js 6fe3c45c2b7dce9699271d8e506e097e9cb1d29c
I2b https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/goals-r1.js 10e5a302d323eb09789815aceb48f4e04c509bc7
I2c https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/first-journey-beta.js b2555ac76c17a622f70f3249f02f4e1dfd1b68da
I2d https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/core60.js 9150be774c579f4b1f5effadfb2f38d7215c52d7
I2e https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/game.js ed42c606a568a6c2daf350e77e58212a5d144b85
I2f https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/home.js 2909ee2308ba16b7c0beed7a032826b265a36e1d
I2g https://github.com/soneyn21-crypto/nyamnyam/blob/main/app/index.html 3d3a00629aa12d0290e58331197b753bb74ef207
비공개 src/live/README.md b451201b3501ea6ebbaa25dc864b14a61762da88; STATUS.md 223c8a9bffa23a8770bd52916c6e5cbe6d7b3ec5. 사용자 07:35 전환(웹 Claude 직접 통합·게시) 유지. 오래된 원본 역산/기존 통합자 교체/새 중간 승인 관문 금지.

## 5. 기존 연구와 검증 방법
I1 기존 FTUE-FIRST10-COMPETITORS R01, 14 CORE60-AB-CRITERIA-R01, beta_observations.csv/summarize_beta.py 재사용. 신규 설문/실사용 추적 SDK 없이 내부 성인 관찰. 버전/기기/방향/주손/일반 신규/기존 계정/도움 여부 분리. 실제 출시·새 데이터 수집 별도 승인.
|검증 항목|정의|초기 판정 가설(하)|
|---|---|---|
|첫10초 합성|t_ready부터 실제 수동 합성까지, 성공 분모/시간/실패·미도달, 링크/첫 실행부터 총 시간 별도|기존안보다 단축되고 비경험자도 스스로 실제 합성. 목표 10초; 실패자는 억지 진행하지 않고 원인 분류. 5~10명은 문제 탐지, 시장률 아님|
|첫30초 이해|실제 화면의 조작 1개와 결과를 자기 말/행동으로 설명, 외부힌트 유무|말로 길게 가르치지 않아도 스스로 진행. 현재 안내 vs 상황형 한 줄/그림 비교|
|피드백 가독성|실제 성공/실패와 화면 대응, 실제 코인/합성/기술/위협 원인, 같은 기간 알림 겹침/오터치|실제 결과를 더 잘 이해, 혼잡/차단/가짜 성공0. 3~5초 타이머 성취를 강요하지 않음|
|전투의 재미·길이|기존 core60 의도적 행동과 위협 해소/빈 전장, 자연 완료/저장 휴식/포기/오류 분리|정상 선택/진행과 휴식 모두 만족, 짧은 길이를 위해 난도/보상/실제 권리를 억지 변경하지 않음|
|다음판과 종료|자연 종료 후 실제 자발 다음 일반판 시작(기존 R02 2분), 홈/쉬기/저장 선택, 정산 원장 검수|원할 때 1클릭, 그만둘 때도 쉽게. 재도전 강제/오류/저장 손실 0. 재도전이 안 됐다고 압박하지 않음.|
실험은 한 번에 한 축, 이미 진행 중인 core60 개선과 중복 발주 없음. 비교 대상의 실제 버전을 확인하고 변경된 경제·난이도·마스코트·로딩 시간을 기록. 13은 동일 빌드에서 실제 합성/보스 성공·음향·정지/회전/앱 비표시/재시작·실패·다중 클릭·정산·이어하기를 확인. 5~10명 조사로 통계적 D1/7/30 또는 구매 증가율 확정 금지. 첫 세션 30초 활동 여부는 자발 종료/설치 실패/로딩/조작 불능/관측한도 분리. D1/7/30은 향후 승인된 코호트에서 독립 측정. 주요 성과는 이해·성취 인지·실제 전략 효과·불편 감소·자율성, 세션 시간 증대만을 최적화하지 않음.

## 6. 하지 말 것과 안전선
- 무한 스크롤식 끝없는 전투 연결, 다음판 자동재생/자동결제/카운트다운, 그만두기 버튼 숨기기: 금지. 전투의 자동 기본 공격은 사용자가 시작한 유한/저장가능 세션 내에서만. 쉬기·저장·홈을 늘 사용할 수 있게. 재도전/이탈은 자발 선택, 실패 아님.
- 미성년자 과몰입 및 구매/희소성/후원·확률 강화: 금지. 아동·연령 불명 계정의 상용 사회/결제 기능은 기존 14 보호안 참조, 보호자 제어/옵트아웃/개인정보 최소. 무료 콘텐츠를 보존. 실제 승인된 나이 정책 전 아동 대상 지출/행동 타깃팅이나 반복 참여 실험 없음. Play Families [S18] 적용 범위/국내 법은 16 출시 직전 대조.
- 손실 회피 조작: 출석 끊김 손실, 실패 직후 구매, 잠긴 기능/캐릭터 슬픔, 허위 한정·근접 실패, 쉬는 동안 잃는 보상 금지. 기존 저장·획득·미수령의 실제 상태만 표시. 무료 권리/확률/비용 변경 금지.
- 가변 보상/자동 재생을 재방문 최적화로 설계하지 않음. 선택과 전략을 다양하게 만드는 기존 RNG의 표시와 무료 회복 경로 유지. WHO ICD-11 [S17]는 통제력 저하와 기능 손상 등을 정의하며 모든 게임 사용자에게 장애가 발생하는 것은 아님. 자발적 휴식/시간 관리/음소거/저자극 제공. 자율성·후회·피로/불편이 나빠지면 확대 중단. S8은 TikTok 예비 판단이며 냠냠 게임에 해당 법 위반을 확정하는 것이 아님.

## 7. 출처 장부 (연도·링크)
S1 TikTok for Business, Video Advertising Guide (조회 2026, 게시일 미확인): https://ads.tiktok.com/business/en/guides/video-advertising-guide ; Creative Best Practices(2025 게시 추정, 조회 2026): https://ads.tiktok.com/resources/help/article/creative-best-practices?aadvid=7538083277907935249
S2 Woolley & Fishbach, Immediate Rewards Predict Adherence to Long-Term Goals (2017): https://pubmed.ncbi.nlm.nih.gov/27899467/
S3 Schultz, Dayan, Montague, A neural substrate of prediction and reward (Science 1997): https://pubmed.ncbi.nlm.nih.gov/9054347/
S4 TikTok, How TikTok recommends videos #ForYou (2020-06-18): https://newsroom.tiktok.com/how-tiktok-recommends-videos-foryou?lang=en-AU
S5 Effects of Adding Friction to Attention-Capture Patterns in TikTok (CHI 2026): https://doi.org/10.1145/3772318.3791716
S6 GameAnalytics, 2026 Mobile & PC Gaming Benchmarks (2025 data): https://www.gameanalytics.com/reports/2026-mobile-pc-gaming-benchmarks
S7 GameAnalytics, 2025 Mobile Gaming Benchmarks (2024 data): https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
S8 European Commission, preliminary findings on TikTok addictive design (2026-02-06): https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act
S9 Chiossi et al., Short-Form Videos Degrade Our Capacity to Retain Intentions (CHI 2023): https://doi.org/10.1145/3544548.3580778
S10 Context-switching in short-form videos: What is the impact on prospective memory? (2025): https://pubmed.ncbi.nlm.nih.gov/40553577/
S11 Andersen et al., The Impact of Tutorials on Games of Varying Complexity (CHI 2012): https://doi.org/10.1145/2207676.2207687 ; https://grail.cs.washington.edu/wp-content/uploads/2015/08/andersen2012tio.pdf (p1 화면 확인)
S12 Passalacqua et al., Demystifying the First-Time Experience of Mobile Games (2020): https://doi.org/10.3390/mti4030041
S13 Google Play/The Behavioural Architects, Games that retain (2021-11), Case Study 36 p71: https://services.google.com/fh/files/events/googleplay_games_that_retain_nov_2021.pdf (화면 확인)
S14 Thomas Debeauvais, Challenge and Retention in Games (2016), Table 7.2 p119: https://escholarship.org/uc/item/6k3357qx ; https://escholarship.org/content/qt6k3357qx/qt6k3357qx.pdf (텍스트 확인, PDF 화면 접근 오류)
S15 The 30-Second Hook (Game Developer, 2015): https://www.gamedeveloper.com/design/the-30-second-hook
S16 Supercell Brawl Stars, Google Play (2026 조회): https://play.google.com/store/apps/details?hl=en&id=com.supercell.brawlstars ; 공식 소개 https://supercell.com/en/games/brawlstars/
S17 WHO Addictive behaviours: Gaming disorder (2020): https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder
S18 Google Play Families 정책 (2026 조회 정책, 출시 전 재확인): https://support.google.com/googleplay/android-developer/answer/9893335
I1 design/T-20261207-008-followup/implementation-01/product/FTUE-FIRST10-COMPETITORS-20261209-R01.md; design/14-research/CORE60-AB-CRITERIA-R01.md; research/14-market-R01.md; research/14-spending-psychology-R01.md; 02 첫60 및 첫30분 기존 계약. I2 위 실제 코드 7파일. 최신 c11 빌드의 직접 실행·실제 이용자 조사 없음.
