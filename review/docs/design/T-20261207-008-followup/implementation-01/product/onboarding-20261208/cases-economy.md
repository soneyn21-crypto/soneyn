# 성공 게임의 초기 적응·보상·수익화 사례

조사일: 2026-12-08 KST. 대상: 냠냠디펜스 기존 T008 제작 방향 연구. 원격 쓰기·게임 접속·구매·배포는 수행하지 않았다.

## 결론

사용자의 방향과 맞는 채택안은 **쉽게 시작해 실제로 재미를 경험하고, 의미 있는 무료 보상을 받고, 이해한 기능 위에 다음 기능을 하나씩 여는 구조**다. 성공작의 매출 규모는 이 방식을 선택할 참고 근거지만, 특정 보상이나 메뉴 개방 방식이 흥행을 발생시켰다는 인과 증명은 아니다. 공개된 수익·유저 지표, 개발자 회고, 현재 기능 설명, 냠냠 적용 가설을 아래에서 구분했다.

### 자료의 강도

- **A: 사업자 보고값** — 공식 회사/개발팀 발표. 제3자 감사·동일한 지표 정의를 자동으로 뜻하지 않는다.
- **B: 사업자 설명·회고** — 제작 의도와 운영상 관찰. 무작위 실험의 인과 결과와 구분한다.
- **C: 현행 기능** — 공식 지원/스토어에 명시된 해금·보상·유료 기능. 지역·버전에 따라 바뀔 수 있다.
- **D: 냠냠 적용 가설** — 아래 제안. 채택하더라도 실제 신규 이용자 데이터로 검증해야 한다.

## 1. 수치와 범위를 먼저 맞춘 표

| 대상 | 확인한 수치/범위 | 날짜·출처 | 해석의 제한 |
|---|---|---|---|
| Supercell 전체 | 2025 매출 $3.01bn, EBITDA $1.06bn. 같은 회고에서 Clash Royale 복귀 이용자2배·신규 이용자 거의500% 증가 보고 | 2026-02-10, 02-12 추가 설명. S01 | 회사 매출을 Brawl/Clash 개별 매출로 쓰지 않는다. 복귀/신규 증가의 절대 인원·정확한 분모는 이 글에 없음. |
| Brawl Stars | 개발팀은2025가 MAU·매출 기준 역대2위였다고 보고 | 2026-03-07. S02 | 절대 MAU·개별 매출 미공개. 이벤트 효과를 전체 연간 성공의 유일 원인으로 해석하지 않는다. |
| Royal Match | CVC 투자자료는 연간 플레이어200m을 기재 | 2025-09-04 발표자료 p14. S03 | 월간 이용자가 아니다. 같은 슬라이드의 매출>$2.3bn은 집계기간이 명시되지 않아 정확한 연간/누적 비교표에서 제외. |
| MONOPOLY GO! | 2025년 중 누적 앱내구매 $6bn 돌파 추정, Scopely는 약$200m/월 지속 발생이라고 설명 | 2026-01-16. S04 | $6bn은 Sensor Tower 추정치를 사업자가 인용. iOS/Google Play IAP 범위, 광고·직접결제 등 제외. 회사 순매출/이익이 아니다. |
| Candy Crush 프랜차이즈 | 2023-09 누적 매출>$20bn, 다운로드>5bn | 2023-09-27. S05; 2025-05-21 S06에서 같은 하한 재언급 | Saga 단일 게임이 아니라 프랜차이즈. 2026 현재 누적치로 바꾸지 않는다. King 전체2023 MAU를 Saga 단일 유저 수로 쓰지 않는다. |

## 2. Royal Match — 먼저 핵심 퍼즐, 이후 팀과 패스

**확인한 기능(C).** 공식 도움말에서 팀은 레벨21, Royal Pass는 레벨37에 열린다. 패스는 레벨 클리어로 얻는 열쇠를 통해 단계가 진행되며 무료 보상과 구매 보상이 같은 진행에 연결된다. 구매 혜택은 추가 보상, 최대 생명 증가, 프로필 표시, 팀 선물 등을 포함한다. 월말 미수령 보상은 자동 지급한다. 공식 Google Play 소개는 광고 없는 게임을 강조한다. [S07·S08·S09]

**채택할 가설(D).** 냠냠 첫 화면은 전투와 다음에 할 행동이 중심이어야 한다. 길드·보스·꾸미기·패스를 동시에 설명하지 않는다. 소환/합치기를 해 본 뒤 카드 강화, 강화한 카드로 재도전한 뒤 신수, 기본 덱에 익숙해진 뒤 추가 모드를 연다. 실제 판수·행동 완료로 설명 순서를 조절하되 레벨21/37이라는 숫자 자체를 복제하지 않는다.

**수익구조에서 가져올 것.** 핵심 플레이와 무료 보상은 계속 진행되고, 구매자는 이미 즐기는 루프에 추가 가치를 받는 형태를 검토할 수 있다. Royal Match가 광고 없이 성공했다는 사실이 냠냠에서도 광고를 없애면 같은 수익이 난다는 증명은 아니다. 우선 초기 세션에 광고·구매 팝업을 넣어 적응을 끊는 일을 피하고, 반복 재미가 입증된 뒤 외형/패스의 구매 이유를 검증한다.

## 3. Clash Royale — 무료 핵심 보상과 복잡성 축소가 함께 가야 함

**개발팀 설명(B).** 2025 회고는 불필요한 시스템 제거와 성장 접근성 개선이 복귀 경험을 준비했고, 무료 Barbarian Evolution 캠페인·커뮤니티/크리에이터 활동이 성장과 함께 나타났다고 설명한다. 동시에 최근 정점에서 하락 중이며 상승을 지속하는 법을 아직 확신하지 못한다고 인정한다. 회고의 수치는 위 표와 같고, 이 설명은 통제 실험 결과가 아니다. [S01]

**구체적인 복잡성 수정(C).** 2025-11-10 공지에서는 Elite Wild Cards, Books 등 중복 성장 재료가 혼란과 보관만 하는 행동을 만들었다고 설명하고, 카드와 Gold 중심으로 단순화하는 개편을 예고했다. 공식 Pass Royale 설명에는 무료 트랙과 구매 트랙이 함께 있다. [S10·S11]

**냠냠 적용 가설(D).** 신수 한 마리의 확정 지급은 흥미를 만들 수 있다. 다만 초반 안내는 '얻었다→배치했다→고유 역할을 이해했다→다시 써보고 싶다'로 연결한다. 보상마다 새로운 재료·화폐·상점을 만들지 말고 이미 존재하는 카드/조각/뽑기권 경로를 사용한다. 캐릭터만 많이 받고 어느 메뉴에서 무엇을 하는지 모르는 상태는 피한다. 신규 유저가 보상 가치를 느끼기 전에 패스 구매부터 설명하지 않는다.

## 4. Brawl Stars — 신규 성장 지원은 유효하지만 무료 과강력 한정 캐릭터에는 부작용

**개발팀 관찰(B).** 2025 회고는 신규 플레이어의 Trophy Road 성장 보강이 초기 유지율에 긍정적이었다고 설명한다. 수치/실험 설계는 공개하지 않았다. 반면 과도하게 강한 한정 Buzz Lightyear는 매칭과 흐름을 방해했고, 제거 직후 활동 감소가 있었다. 무료 Meeple 지급은 기존 Credits 보상과 충돌했다. 여러 문제가 있던2025초에 매출·MAU가2024-12 대비2025-02 약20% 감소했다. 무료 지급 하나만을 감소 원인으로 단정하지 않는다. [S02]

**현행성 확인(C).** 2026-09-01 게시된 August 업데이트에서는 Starr Road가 Brawler Blast로 바뀌었다. 크레딧이 다음 희귀도 해금으로 진행하고 보유하지 않은 캐릭터를 얻는 구조다. 이전 Starr Road의 구체적인 선택 UI를2026현재 기능처럼 설명하면 안 된다. [S12]

**냠냠 적용 가설(D).** '진짜 신수를 영구히 내 것으로 받는 기쁨'은 유지하면서, 최고 단계 콘텐츠를 모두 건너뛰는 최대 성장 상태를 주지는 않는다. 하위 유닛은 재료 역할뿐 아니라 합치기·제어·지원 등 전투 역할이 계속 보이게 한다. 최초 증정은 만료/회수형 체험보다 영구 소유 후보를 우선 검토하고, 이미 보유한 이용자의 보상 처리와 지급 중복 방지를 먼저 설계한다. 이 영구 소유 원칙은 사례를 해석한 제안이며 모든 신수의 현재 성능을 낮추라는 지시가 아니다.

## 5. MONOPOLY GO! — 단순한 행동과 눈에 보이는 진행, 그 위의 사회성

**사업자 설명(B).** Scopely는 접근하기 쉬운 조작, 짧은 보상 루프, 시각적으로 변하는 보드, 친구 상호작용/선물/교환, 반복 이벤트와 지역화가 확산에 기여했다고 설명한다. 유명 IP와 대규모 운영도 포함된 개발사 자기평가다. [S04]

**관찰 가능한 운영(C).** 공식 업데이트 기록에는 불필요한 빨간 알림 점 제거와 Quick Wins 보상 수령 개선이 있다. 2026-01 Racers 설명은 기존 보드 플레이·Quick Wins·상점 무료 선물에서 이벤트 재료를 얻고, 팀/솔로 참여를 선택하는 구조를 보여 준다. 특정 이벤트의8시간 선물을 모든 보상의 고정 정책으로 일반화하지 않는다. [S13·S14]

**냠냠 적용 가설(D).** 유입 직후 한 번의 소환이나 합치기만으로 좋은 연출과 분명한 전장 변화를 보여 준다. 초반 목표는 한 가지씩, 보상은 받을 곳과 쓸 곳이 이어져야 한다. 복잡한 일일 숙제·상점 무료선물 왕복·알림 점을 처음부터 이식하지 않는다. 친구 협동과 이벤트는 기본 전투가 재미있어진 다음 복귀 이유로 붙인다. 신규 IP인 냠냠에는 MONOPOLY 브랜드 인지도가 없으므로 수익 수치만으로 같은 유입 효과를 예상할 수 없다.

## 6. Candy Crush — 이해하기 쉬운 코어와 반복 변주, 도움의 사용 시점

**확인한 기능(C).** 공식 소개는 색을 맞추고 목표를 완수하는 핵심 규칙과 짧게 즐기는 플레이를 중심에 둔다. 부스터는 플레이/이벤트로 무료 획득하거나 Gold Bars로 구매할 수 있으며, 시작 전·플레이 중·실패 직후에 쓰는 종류가 있다. 무료 플레이와 선택형 인게임 구매를 공식 스토어가 명시한다. [S05·S15·S16]

**냠냠 적용 가설(D).** 첫 판은 작은 입력으로 결과를 이해할 수 있어야 한다. 합치기로 아군이 변하고 적이 쓰러지는 인과를 먼저 체험시킨다. 친절한 초기 난이도와 무료 보조 수단을 제공하되 나중 콘텐츠를 단조롭게 만들 필요는 없다. 새 적·지형·조합 제약을 천천히 늘려 같은 기본 조작으로 다른 판단을 하게 한다.

**선별할 수익화.** 유료 도움말/구제 수단의 존재를 그대로 초반 실패 유도로 복제하지 않는다. 첫 적응 구간의 재도전은 학습과 자신감을 주는 편이어야 한다. 냠냠에서 결제 전환과 이용자 유지를 함께 비교하지 않고 '매출 상위게임이 하므로'라는 이유만으로 난이도 장벽을 올릴 근거는 없다.

## 7. 성공 수치만 보고 놓치기 쉬운 검증

Supercell은 Squad Busters가75m 다운로드와$100m 이상 지출 뒤 중단됐고, 핵심 플레이와 D7에 치중해 장기 유지·메타·수익화를 충분히 검증하지 못했다고 회고했다. 큰 초기 수치도 장기 성공을 보장하지 않는다. [S01]

냠냠에서는 다음을 따로 기록해야 한다(D).

| 질문 | 확인할 관찰값 |
|---|---|
| 조작을 이해했는가 | 처음 소환/합치기 성공까지 시간, 안내 반복/오입력, 도움 없이 두 번째 행동 성공 |
| 신수 선물이 재미를 만들었는가 | 수령률 외 실제 배치·스킬 체험·다음 판 재사용, 기존 유닛 선택이 유지되는지 |
| 개방이 너무 빠르거나 느린가 | 첫1~3판 종료/다음판 진입, 새 메뉴 진입 뒤 복귀 실패, 이미 이해한 이용자의 답답함 |
| 복귀가 자발적인가 | D1/D7/D30 및 플레이 이유, 출석 보상만 받고 이탈하는 비율 |
| 수익화가 유입을 해치는가 | 첫 구매 전 노출 수, 광고/상품 직후 이탈, 결제자·무결제자 유지율, 순수익과 환불 |

수치 목표는 현재 정상 신규 계정의 기준선을 측정한 뒤 정한다. 다른 장르의 D1/매출 수치를 냠냠의 확정 합격선으로 삼지 않는다. 첫 경험 실험에서 조작 수·보상량·난이도·판매 노출을 동시에 모두 바꾸면 무엇이 효과를 냈는지 알기 어려워진다.

## 출처

- **S01** Supercell, *The Best Games Haven't Been Made Yet*, 2026-02-10(02-12 추가). https://supercell.com/en/news/the-best-games-havent-been-made-yet/
- **S02** Supercell, *2025 in Review — Frank's Blog Post*, 2026-03-07. https://supercell.com/brawlstars/en/blog/community/2025-in-review-franks-blog-post/
- **S03** CVC, *2025 Half-Year Results Presentation*, 2025-09-04, p14. https://www.cvc.com/media/zkqjzrp5/20250904-cvc-2025-half-year-results-presentation.pdf
- **S04** Scopely, *Sensor Tower: MONOPOLY GO! hit $6 billion revenue milestone in2025*, 2026-01-16. https://www.scopely.com/en/news/sensor-tower-scopelys-monopoly-go-hit-6-billion-revenue-milestone-in-2025-in-record-time
- **S05** King, *Celebrating20 Years of Gaming Excellence*, 2023-09-27. https://www.king.com/corporate-and-media/posts/press-releases/celebrating-20-years-of-gaming-excellence-kings-milestone-journey/
- **S06** King, *King Announces new President*, 2025-05-21. https://www.king.com/corporate-and-media/posts/press-releases/king-announces-new-president
- **S07** Dream Games, *What are teams?*, 현행 도움말(2026-12-08 확인). https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/52-what-are-teams/
- **S08** Dream Games, *Royal Pass*, 현행 도움말(2026-12-08 확인). https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/112-royal-pass/
- **S09** Dream Games Google Play listing(2026-11-20 업데이트 표시,12-08 확인). https://play.google.com/store/apps/details?gl=us&hl=en_US.UTF-8&id=com.dreamgames.royalmatch
- **S10** Supercell, *COMING IN THE NEXT UPDATE…*, 2025-11-10. https://supercell.com/en/games/clashroyale/blog/news/coming-in-the-next-update/
- **S11** Supercell, *Pass Royale*, 현행 지원 검색 결과 확인; 원문 open은 렌더링되지 않음. https://support.supercell.com/clash-royale/en/articles/pass-royale-11.html
- **S12** Supercell, *Release Notes August2026*, 게시2026-09-01, 09-16 정비 추가. https://supercell.com/brawlstars/en/blog/release-notes/release-notes-august-2026/
- **S13** Scopely, *MONOPOLY GO! Updates*, Update1.40 검색본문 확인; 원문 open은 JS 요구. https://www.monopolygo.com/news/63/monopoly-go-updates
- **S14** Scopely, *Speed through Incredible Rewards with Racers!*, 2026-01-22. https://www.monopolygo.com/news/speed-through-incredible-rewards-with-racers-ready-set-roll
- **S15** King, *What are Boosters?*, 현행 도움말(2026-12-08 확인). https://candycrush.zendesk.com/hc/en-us/articles/360000750998-What-are-Boosters
- **S16** King, *Candy Crush Saga* Google Play listing(2026-09-07 업데이트 표시). https://play.google.com/store/apps/details?gl=gb&hl=en-GB&id=com.king.candycrushsaga

서로 다른 자료에 있는 매출·플레이어 수를 한 회계기간·같은 단위처럼 합치지 않는다. 스토어 소비액 추정·회사 보고매출·누적다운로드·MAU·연간 플레이어·유지율은 각각 다른 지표다. 보고서에 인용한 사업자의 설명은 긍정적 자기평가라는 한계를 가지며, 냠냠의 적용안은 별도 가설이다.
