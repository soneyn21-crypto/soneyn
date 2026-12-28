# 첫 적응·유입·수익 구조 — 성공 사례 조사와 냠냠디펜스 적용안 (web-claude, 2026-12-08)

사용자 지시(13:04): 진입장벽을 아주 낮게, 파격적 초반 선물(아이템·신수·뽑기권), 콘텐츠는 하나씩 개봉, 성공 게임의 방식·수익 구조를 모아 디렉팅, 사용자 요구와 부딪히면 상의.
메인 GPT(director)에게 넘기는 참고 자료다. 수치는 출처의 값이며 우리 게임 측정값이 아니다.

## 1. 숫자로 본 기준선
- GameAnalytics 2026 벤치마크: D1 중앙값 약 22%(상위 10% 약 40%), D7 약 4%(상위 10% 약 12%), D30 약 0.7%(상위 10% 약 4%). 첫 5~15분 안에 재미가 안 보이면 떠난다. 온보딩은 설명서가 아니라 "재미 시연"이어야 한다. (investgame.net 요약 PDF, gamedevreports.substack.com)
- 구간별 진단(AppAgent): D1 약함 = 온보딩·기대 불일치, D7 하락 = 습관 형성 실패, D30 약함 = 깊이·라이브 운영 부족.
- 장르 참고(segwise/mistplay): 매치 장르 D1 32.65% / D7 14.2% / D30 7.15%.

## 2. 사례별로 가져올 것
| 사례 | 확인된 사실 | 우리가 가져올 것 |
|---|---|---|
| 운빨존많겜(111%) | 출시 초 유료 유입 → 이후 자연 유입이 추월, 한국 다운로드 1위·국산 전략 매출 1위. "배우기 쉽지만 도전적", 무작위 소환+합성, 2인 협동 (Sensor Tower) | 규칙 한 줄(뽑고 합친다), 운이 터지는 순간을 첫 판에 반드시 한 번, 남에게 보여주고 싶은 장면 |
| Royal Match | 플레이를 끊거나 짜증나게 하는 장치를 넣지 않음, 패스로 진행·보상·수익을 묶음. 수익은 "아깝게 실패" 순간의 이어하기 (cubix, Naavik) | 초반엔 광고·팝업·강제 안내 0. 과금 지점은 "조금만 더" 순간 하나로 |
| Homescapes·Royal Match | 부스터를 처음엔 무료로 써 보게 해 사용법과 상점을 함께 익힘 (GameRefinery) | 뽑기권·강화·2배속을 "무료 체험 → 익숙해진 뒤 상점" 순서로 |
| Unity FTUE 가이드 | 첫 판에 달성 가능한 목표, 앞으로 열릴 것 지도 보여주기, 첫 세션에 첫 지역·보스까지, 공짜 선물, 낮은 난도 | 첫 세션 = 첫 보스 처치 + "다음에 열리는 것" 한 줄 |
| Roblox 온보딩 | 핵심만 가르치기, 재미까지 빨리, 더 하고 싶게 끝내기. 온보딩 끝은 의도된 기쁨의 순간 | 첫 세션의 마지막을 신수 강림 컷으로 |
| 출석·복귀 설계 | 좋은 보상을 일정 중간중간에 배치, 하루 빠져도 처음으로 안 돌리는 관대한 연속 출석, 복귀자 무료 10연 확정 (GameDeveloper, ironSource, GameRefinery) | 신규 7일 달력(빠져도 이어짐), 2·7일차에 큰 보상 |
| 하이브리드 수익 | 보상형 광고 먼저, 전면 광고는 나중에 검증 후. 보상형은 87%가 긍정적. 다만 광고가 결제를 깎아먹을 수 있음. 스타터팩은 너무 싸게만 잡지 말 것 (Unity, Verve/eMarketer, AppsFlyer, Deconstructor of Fun) | 수익을 붙인다면 순서: 보상형 광고(선택) → 스타터팩 → 패스 |

## 3. 지금 게임 상태 (c14/v5 코드에서 확인)
- 있음: 홈 메뉴 3단계 개봉(첫 판 전 4개 → 첫 판 뒤 3개 → 첫 보스 뒤 4개), 첫 5분 안내, 첫 보스 뒤 2배속 개방, 매일 출석 우편(뽑기권 2·진주 50), 신수 확정 카운트, 선택 목표(focus-goal).
- 없음: 신규 전용 선물 묶음, 7일 신규 달력, 첫 판 "대박 순간" 보장, 유입·잔존 측정, 실제 결제·광고.

## 4. 제안 — 첫 7일 설계 (전투 판정·기존 저장 불변, 표시·지급만)
| 시점 | 열리는 것 | 주는 것 | 의도 |
|---|---|---|---|
| 0~3분 (첫 판) | 뽑기·합성만. 버튼 2개 | 뽑기 재화 넉넉히, 첫 10회 안에 영웅급 1회 보장 | 30초 안에 첫 합성, 3분 안에 "터졌다" |
| 첫 보스(10R) 처치 | 2배속, 덱 | **신수 3종 중 1마리 선택 증정** + 강림 컷 | 파격 선물을 "내가 이겨서 받은 것"으로 |
| 첫 판 종료 | 상점·퀘스트·꾸미기 | 뽑기권 10장, "내일 오면 ○○" 예고 | 두 번째 접속 이유 만들기 |
| 2일차 | 보스 탑·오늘의 도전 | 고급 뽑기권, 주인공 외형 1종 | D1 방어 |
| 3~6일차 | 장비 → 펫 → 탈것 → 날개 (하루 하나) | 해당 콘텐츠 시작 아이템 1개씩 | 하루에 새 것 하나만 |
| 7일차 | 직업 변경·도감 완성 보상 | 신수 확정 뽑기 1회 | D7 방어, 다음 목표 제시 |
- 하루 빠져도 달력은 다음 칸으로 이어진다(리셋 없음).
- 숨긴 메뉴는 지금처럼 [더 보기]로 언제든 열 수 있게 유지(강제 잠금 아님).
- 측정: 설치·튜토리얼 각 단계·첫 판 종료·첫 보스·2일차 접속을 익명 카운트로. 측정 없이는 개선이 안 된다.

## 5. 사용자와 상의가 필요한 충돌 (결정 전 구현 금지)
1. **신수 증정 vs 수집 목표**: 신수를 너무 일찍·많이 주면 뽑기의 목표가 사라진다. 제안은 "첫 보스 뒤 3택 1 + 7일차 확정 1"까지. 천상 이상은 증정 제외. → 이 선이 괜찮은지.
2. **수익 구조 vs 기존 '추가 과금 금지'**: 지금 게임엔 결제·광고가 전혀 없고 웹 앱이라 스토어 결제도 없다. 수익을 진짜로 붙일지, 붙인다면 스토어 출시(앱 포장)까지 갈지.
[비공개]
4. **측정 vs 개인정보**: 익명 접속·단계 통계를 외부로 보낼지(서버 필요), 기기 안에만 둘지.
5. **넓은 콘텐츠 vs 낮은 장벽**: 등급 9개·유닛 60·장비·펫·탈것·날개·직업을 7일에 나눠 열면 고인 사용자는 답답할 수 있다. 기존 저장이 있는 사람은 전부 열린 상태 유지 제안.
6. **혼자 하는 게임 vs 협동**: 운빨존많겜의 핵심 차별점은 2인 협동이었다. 우리는 1인용. 협동·친구 초대는 서버가 필요해 후순위로 둘지.

## 출처
- https://sensortower.com/ko/blog/Lucky-Defense-has-become-the-highest-grossing-Korean-strategy-game
- https://sensortower.com/ko/blog/state-of-mobile-games-in-korea-2024-KR
- https://investgame.net/wp-content/uploads/2026/01/2026-01-20-Mobile_retention_benchmarks_2026.pdf
- https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game
- https://appagent.com/?p=61637
- https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md
- https://unity.com/how-to/10-first-time-user-experience-tips-games
- https://create.roblox.com/docs/production/game-design/onboarding
- https://gamerefinery.com/soft-landing-to-conversion-introducing-onboarding-best-practices-part-3
- https://www.cubix.co/blog/the-design-decisions-that-made-royal-match-a-top-grossing-game/
- https://naavik.co/digest/royal-match-finding-success-through-iteration/
- https://www.deconstructoroffun.com/blog/2024/4/8/free-to-play-starter-pack-pricing-when-conversion-is-king-we-may-price-too-low
- https://unity.com/blog/iap-to-hybrid-monetization
- https://verve.com/blog/hybrid-monetization-in-casual-games-how-beresnev-strikes-the-right-balance/
- https://www.appsflyer.com/resources/reports/app-marketing-monetization-report-2/
- https://www.gamedeveloper.com/business/the-science-craft-of-designing-daily-rewards-and-why-ftp-games-need-them
- https://medium.com/ironsource-levelup/keeping-players-engaged-common-strategies-for-daily-login-by-top-studios-b20d9b595035
- https://www.gamerefinery.com/four-ways-how-mobile-games-re-engage-lapsed-players/

---
# 추가 (13:20) — 실패 사례: "이러면 망하더라"

사용자 지시(13:05): 성공 사례만큼 실패 사례도 조사, 지금 디렉팅이 틀렸을 수 있으니 같이 방향을 찾자.

## 6. 실패 사례와 원인
| 사례 | 무슨 일이 있었나 | 교훈 |
|---|---|---|
| 업계 전체 (SuperScale 조사, 개발자 500명) | 출시 게임의 83%가 3년 안에 죽고, 43%는 출시 전에 취소. 76%는 첫해에 매출 정점 | 망하는 게 기본값. 빨리 확인하고 빨리 고치는 구조가 필요 |
| Squad Busters (Supercell) | 베타에서 첫날 잔존 61%, 7일 38%로 모든 지표가 좋았는데 출시 후 무너져 서비스 종료 결정. 한 달짜리 소프트 론칭으로는 7일 이후의 장기 잔존·과금을 검증하지 못했다고 회고 | 첫인상이 좋아도 오래 할 이유(성장 구조)가 없으면 망한다. 초반 선물만으로는 부족 |
| Clash Mini (Supercell) | 몇 년간 조금씩 고치기만 하다 어려운 결정을 미룸. 시간·범위에 엄격한 제한을 건 뒤에야 진전 | 범위·기한 제한이 없으면 끝없이 다듬기만 한다 |
| Rush Wars (Supercell) | 반복적이고 자사 다른 게임과 차별점이 약함. 39만 다운로드에 매출 31만 달러(다운로드당 0.80달러) → 3개월 만에 종료 | "왜 이 게임이어야 하나"가 한 문장으로 안 나오면 위험 |
| Clash Quest (Supercell) | 수집 재미를 약하게 만든 설계 → 게임이 일직선이 되고 잔존·과금 목표 미달, 16개월 뒤 종료 | 수집 욕구를 꺾는 결정(예: 최고 등급을 쉽게 다 줌)은 치명적 |
| Gunshine (Supercell 첫 게임) | 진입장벽이 높고 한두 달이면 지루해짐 | 쉬운 입구 + 오래 할 깊이, 둘 다 필요 |
| F2P 게임 분석 (deltaDNA) | 분석한 게임의 70%가 과금이 너무 빠르거나 가혹, 45% 난이도 불균형, 34% 자원이 너무 빨리 바닥, 31% 온보딩 부실, 28% 보상 부족 | 초반에 돈 얘기 금지, 자원은 넉넉히 |
| 경제 설계 실패 (Playio, GameGrowthAdvisor) | 보상을 너무 많이 주면 남을 이유가 사라짐. 들어오는 재화가 쓰는 속도보다 빠르면 보상이 더 이상 특별하지 않게 됨. 보상부터 만들고 상점을 나중에 붙이면 물가가 무너짐 | 파격 선물은 "횟수 제한 + 쓸 곳"과 한 묶음으로 설계 |
| 수익 실패 공통 패턴 | 잔존이 증명되기 전에 유입을 삼, 과금을 나중에 억지로 붙임, 재미를 느끼기 전에 구매 창, 소프트 론칭 생략 | 순서: 잔존 확인 → 그다음 수익 → 그다음 유입 |
| 인디 개발 실패 (Gamasutra 인용, 여러 포스트모템) | 응답 인디 개발자의 70% 이상이 "범위가 너무 컸다"를 실패 요인으로 꼽음. 기능이 늘 때마다 기존 시스템 재작업·밸런스·검수가 따라 늘어남. 핵심 재미를 검증하기 전에 시스템을 쌓음 | 한 문장으로 설명 안 되면 범위가 넓은 것 |
| 리텐션 장치의 한계 (ZBD 설문, 195명) | 개발자의 80%가 푸시·출석 보너스·시즌 패스 같은 기존 방식이 식고 있다고 답함 | 출석 달력은 보조 수단. 본체는 게임 자체의 재미 |

## 7. 우리 프로젝트에 비춰 본 위험 (web-claude 의견)
1. **범위가 계속 커지고 있다.** 유닛 60·등급 9·직업·외형·장비·펫·탈것·날개·보스 탑·도전·미니게임에 더해 신수별 전용 연출, 4K, 신규 유닛(A01~A03, 세계 괴수 후보), 카드게임 구상까지. 위 표의 인디 실패 1순위와 같은 모양이다.
2. **가족 말고는 아무도 해 보지 않았다.** 잔존·이탈 지점 측정이 0. 지금의 모든 결정(연출 품질, 4K, 선물 크기)은 검증 없는 추측이다.
3. **첫인상 쪽에만 답이 몰려 있다.** Squad Busters는 첫날 61%였는데도 망했다. "7일 뒤에도 켜는 이유"가 우리 게임에서 무엇인지 아직 한 문장으로 없다.
4. **만드는 과정이 무겁다.** 담당 6곳·우편함·해시 대조·승인 단계가 많아, 하루치 작업 대부분이 서로 확인하는 데 쓰인다. 오늘은 Claude 두 창구가 같은 베타를 동시에 고쳤다. 실제 플레이어 화면이 바뀐 양은 적다.
5. **수익 방향이 서로 반대로 적혀 있다.** "추가 과금 금지"와 "수익 구조 채택"이 함께 있다.

## 8. 방향 제안 (결정은 사용자)
- **한 문장 정체성부터**: 예) "과일을 떨어뜨려 합치면 친구가 진화해 간식 밭을 지키는 디펜스". 이 문장에 안 들어가는 기능은 뒤로.
- **범위 동결**: 새 유닛·새 모드·4K·신수 추가 연출은 멈추고, 지금 있는 것으로 "첫 30분 + 7일"만 완성.
- **낯선 사람 20~50명 시험**: 익명 단계 통계를 붙인 공개 시험판을 지인·커뮤니티에 뿌려 첫날·7일 잔존과 이탈 지점을 본다. 4주 이상.
- **기준선을 미리 정함**: 예) 첫날 35% / 7일 12% 미만이면 콘텐츠 추가가 아니라 핵심 재미를 고친다.
- **수익은 그 다음**: 잔존이 나오면 보상형 광고 → 스타터팩 순으로 검토.
- **창구 단순화**: 게임 파일을 고쳐 올리는 창구는 하나로.

## 추가 출처
- https://gamedeveloper.com/press-release/mobile-game-development-s-high-mortality-rate-revealed-
- https://nextbiggames.com/2026/02/16/soft-launch-metrics-mobile-games-failure/
- https://pocketgamer.biz/pressure-to-launch-a-new-game-led-to-squad-busters-global-release
- https://www.pocketgamer.biz/supercell-opens-up-on-cancelled-projects-and-the-role-of-failure-in-creativity
- https://www.pocketgamer.biz/news/71925/data-behind-supercell-decision-can-rush-wars/
- https://gamesbeat.com/supercell-shuts-down-rush-wars-after-players-shrug/
- https://deconstructoroffun.com/blog/2022/9/17/clash-quest-the-unofficial-postmortem
- https://gameworldobserver.com/2024/03/14/all-games-killed-by-supercell-everdale-hay-day-pop-clash-mini
- https://gamedeveloper.com/business/why-do-players-leave-your-game-top-5-reasons-revealed
- https://blog.playio.co/setting-reward-values-mobile-games
- https://gamegrowthadvisor.com/blog/2026-07-14-game-economy-design-virtual-currency-balancing/
- https://scrapbox.io/neilharrison/Why_Your_Mobile_Game_Isn't_Generating_Revenue
- https://www.wayline.io/blog/scope-creep-indie-games-avoiding-development-hell
- https://respawn.outlookindia.com/gaming/gaming-news/80-of-mobile-game-devs-face-a-growing-player-retention-crisis
