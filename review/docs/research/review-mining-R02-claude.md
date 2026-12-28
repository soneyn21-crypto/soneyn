# 냠냠디펜스 리뷰 마이닝·데이터·에셋·차별화 R02 (Claude 독립 분석)

- 작성: Claude (Opus 5.5) / 2026-12-09 / 다른 부서(ChatGPT·Codex)와 따로 낸 독립 분석
- 원자료 CSV: `/home/claude/nyam-ops/data/reviews/claude_review_mining_R02.csv` (8,754행 = 스토어 리뷰 8,723 + 웹 수집 31, 컬럼: game,source,url,rating,language,code,paraphrase / 원문은 넣지 않고 요지만 정리)
- 결론 한 줄: **유저 불만의 핵심은 '게임이 재미없다'가 아니라 '돈·운영·운 때문에 억울하다'이다.** 1~2점 리뷰 5개 중 1개(19.8%)가 "게임 자체는 재밌다"고 먼저 말한다. 높은 별점 쪽은 '보상 넉넉·귀여운 아트·캐릭터·광고 부담 적음·간단함'이 이끈다. 냠냠디펜스는 **억울함 없는 운, 독성 없는 협동, 처음부터 주는 편의, 세련된 귀여움**으로 차별화하는 것이 맞다.

---

## 0. 방법과 표본 (꼭 먼저 읽을 것)

| 항목 | 내용 |
|---|---|
| 표본 성격 | **편의 표본**: 무작위 추출이 아니고 설치 수 가중치도 없음. 비율은 "이 표본 안에서"의 값 |
| 수집 | Google Play 한국·미국(ko/en): 앱마다 '관련성순' 150개와 '최신순' 150개, 중복 제거 / App Store 고객 리뷰 RSS(최근순, 응답이 온 페이지만) / 웹 페이지 31건(App Store 페이지 리뷰, ComplaintsBoard, Reddit 미러, Steam 요약) |
| 크기 | **n=8,723** (Google Play 8,473, App Store 250 / 한국어 4,405, 영어 4,318 / 작성일 2018-09~2026-12-08, 최신순 3,923건) |
| 별점 분포 | 5점 3,441 / 4점 1,023 / 3점 923 / 2점 735 / 1점 2,601 (최신순과 불만 리뷰가 많이 섞여 실제 스토어 평균보다 낮게 나옴) |
| 게임 16개 | Random Dice, Rush Royale, 운빨존많겜(Lucky Defense), Brawl Stars, Clash Royale, 쿠키런: 킹덤, Royal Match, Archero, AFK Journey, Squad Busters, 운빨돌격대, 협타디, 랜덤다이스2, 랜덤로얄, Merge Tactics: Kingdom Defense, Kingdom Rush Battles + Legends of Kingdom Rush(Steam 요약만) |
| 코딩 | 한·영 키워드 사전으로 리뷰 하나에 여러 코드를 붙임(아래 코딩표). 긍정(P_)·부정(N_)·요청(R_)·아트/UI(A_) 4가지 축 |
| 정확도 점검 | 주요 코드 10개에서 5건씩, 총 50건을 직접 읽어 본 결과 **정밀도 약 87%**(43~44/50). 요청 코드(R_)는 '초기화' 같은 말이 상점 갱신 시간 버그도 잡아 정밀도가 약 60%로 낮음 → 요청 수치는 "언급량"으로만 해석할 것. 키워드에 걸리지 않은 리뷰가 있어 재현율은 측정하지 않음 |
| 한계 | Steam 리뷰 API가 리디렉트로 막혀 Legends of Kingdom Rush는 요약 사이트 수치만 씀. 디시·아카라이브·네이버 카페·나무위키 계열은 본문을 가져오지 못해(빈 응답·robots 차단) 한국 커뮤니티 목소리는 Google Play 한국 리뷰로 대신함. Reddit 원본은 허용 목록 밖이라 미러만 씀 |

### 코딩표 (요약)
- 부정 N_: P2W(과금 격차), PRICE(가격), GACHA(확률·뽑기), RNG(운 의존), MATCH(매칭), BALANCE(밸런스·메타), ADS(광고), BUG(버그·튕김), NET(렉·서버), GRIND(성장 정체), DIFF(난이도 급등), REWARD(보상 박함), ACCOUNT(계정·고객지원), CHEAT(핵), REPEAT(반복·콘텐츠 부족), UPDWORSE(업데이트 후 악화), ENERGY(스태미나), UI(조작 불편), SPEED(배속), FAKEAD(광고와 실제가 다름), GREED(탐욕·소통 부재), TEAMMATE(협동 상대 이탈·트롤), DEVICE(발열·용량), CHILDISH(유치), POWERCREEP(파워 인플레), GEN(구체 근거 없는 혹평)
- 긍정 P_: FUN, F2P, STRAT, ART, SIMPLE, COOP, PVP(PvP 언급), GROWTH, MERGE, ADSOK, DEVCARE, REWARD, CHAR, SOUND, VARIETY, SHORT, GEN
- 요청 R_: SPEED, AUTO_BATCH, PRESET, RESPEC, PARTY, OFFLINE, NEWMODE, NEWCHAR, MUTE_SET, REPORT_CHAT, FAIRMATCH, PITY, DEVICE, TUTSKIP, FREEPATH, LESSADS
- 아트/UI A_: CUTE, POLISH, GRAPHIC_POS, CHEAP, CHILDISH, CLUTTER, READ, ANIM_SLOW, CHAR_DESIGN, UI_INCONV

---

## A. 리뷰 마이닝 결과

### A-1. 유저가 싫어하는 것 TOP20
기준: 1~3점 리뷰 **n=4,259** 중 해당 코드가 붙은 리뷰 비율. 근거 없는 혹평(N_GEN 736건, 17.3%)은 순위에서 뺐다.

| 순위 | 싫어하는 것 | 건수 | 비율 | 메모 |
|---|---|---|---|---|
| 1 | 과금 격차·페이투윈 | 734 | 17.2% | 한국어 20%, 영어 14%로 한국이 더 민감 |
| 2 | 버그·크래시·튕김 | 459 | 10.8% | 광고 보상 미지급 버그가 자주 섞임 |
| 3 | 렉·서버·연결 끊김 | 387 | 9.1% | 끊기면 에너지만 깎이고 판이 날아가는 데 분노 |
| 4 | 밸런스·메타 고착 | 373 | 8.8% | "다들 같은 덱만 씀" |
| 5 | 광고 과다·강제 | 351 | 8.2% | 길어진 광고, 마음대로 스토어로 넘어가는 광고 |
| 6 | 계정 유실·고객지원 무응답 | 335 | 7.9% | 결제 미지급, 정지 후 답이 없음 |
| 7 | 반복·할 게 없음 | 293 | 6.9% | Squad Busters에서 1위 불만 |
| 8 | 매칭 불공정 | 283 | 6.6% | 저점 리뷰에서 6.2배 더 자주 나옴 |
| 9 | 업데이트 후 악화("예전이 좋았다") | 280 | 6.6% | 저점 리뷰에서 6.9배 |
| 10 | 난이도 급등·불공정 보스 | 254 | 6.0% | Archero 1위 불만 |
| 11 | 확률·뽑기 불만 | 212 | 5.0% | |
| 12 | UI·조작 불편 | 197 | 4.6% | 상점·보관함이 복잡하다는 말 |
| 13 | 핵·어뷰징·봇 | 191 | 4.5% | PvP 게임에 몰려 있음 |
| 14 | 성장 정체·노가다 | 165 | 3.9% | |
| 15 | 개발사 탐욕·소통 부재 | 124 | 2.9% | **저점 리뷰에서 9.3배**로 가장 강하게 갈리는 항목 |
| 16 | 운 의존 과다 | 123 | 2.9% | "합성할 때 무작위 변신이 승패를 정함" |
| 17 | 스태미나·대기 시간 | 115 | 2.7% | "3시간에 3판" |
| 18 | 가격이 비쌈 | 114 | 2.7% | |
| 19 | 협동 상대 이탈·트롤 | 93 | 2.2% | 협동 디펜스에서 고유하게 큰 문제 |
| 20 | 배속·느린 진행 | 77 | 1.8% | 운빨존많겜: 2배속이 월 구독에만 묶인 데 불만 |

같이 볼 항목(언급 기준, 전체 n=8,723): 튜토리얼 강제·설명 부족 81건(평균 2.19점), 신고 기능·채팅 숨김 요청 63건(평균 2.24점), 시작부터 소리를 못 끄는 문제 12건(대부분 1점). 건수는 적지만 **평균 별점이 매우 낮은 '첫인상 사고'**들이다.

### A-2. 유저가 원하는 것 TOP20
1~12위는 4~5점 리뷰(**n=4,464**)에서 칭찬한 요소, 13~20위는 전체 리뷰(n=8,723)에서 나온 요청 언급량이다.

| 순위 | 원하는 것 | 근거 수치 |
|---|---|---|
| 1 | 손이 계속 가는 핵심 재미(중독성) | 2,038건, 45.7% |
| 2 | 예쁜 아트·귀여움·그래픽 | 270건, 6.0% (저점 대비 고점에서 3.4배) |
| 3 | 간단하고 가볍게 시간 보내기 | 224건, 5.0% (2.3배) |
| 4 | 캐릭터·스토리 매력 | 202건, 4.5% (3.2배) / 쿠키런 킹덤 고점 칭찬 2위 |
| 5 | 친구·가족과 협동 | 172건, 3.9% (언니·남자친구와 함께 한다는 리뷰가 반복됨) |
| 6 | 전략·덱 조합의 손맛 | 158건, 3.5% |
| 7 | 모드·이벤트 다양성 | 118건, 2.6% (2.2배) |
| 8 | 무과금으로도 갈 수 있음 | 113건, 2.5% |
| 9 | 광고 부담이 적거나 선택형 | 84건, 1.9% (2.9배) |
| 10 | 합성(머지)의 쾌감 | 82건, 1.8% |
| 11 | 보상을 넉넉히 줌 | 56건, 1.3% (**고점에서 5.9배**, 가장 강한 긍정 신호) |
| 12 | 성장하는 느낌 | 44건, 1.0% |
| 13 | 일괄 수령·자동·스킵 | 182건 언급, 평균 2.96점 |
| 14 | 투자 되돌리기(리스펙)·무료 초기화 | 144건 언급(정밀도 낮음), 평균 2.88점 / 운빨존많겜 미국 리뷰 2건이 직접 요청 |
| 15 | 쉬운 입문·건너뛸 수 있는 튜토리얼 | 81건, 평균 2.19점 |
| 16 | 무과금 재화 획득 경로 확대 | 71건, 평균 3.27점 |
| 17 | 3~4인 파티·친구 협동 | 69건 (랜덤로얄 35건) |
| 18 | 천장·확정 보상 | 67건, 평균 2.33점 |
| 19 | 신고·채팅 숨김(안전한 공간) | 63건, 평균 2.24점 |
| 20 | 배속 | 62건, 평균 3.26점 |

그 밖의 요청: 새 캐릭터·스킨 59, 광고 제거 상품 49, **오프라인·싱글 모드 45(영어 41)**, 새 모드 41, PC·태블릿·맥 39, 공정 매칭 23, 덱 프리셋 5.

### A-3. 높은 별점 vs 낮은 별점 공통 요소 (1~2점 n=3,336 / 4~5점 n=4,464, 저점 비율 ÷ 고점 비율)

**낮은 별점에서 몰리는 요소 (배수가 클수록 저점 전용)**
1. 개발사 탐욕·소통 부재 9.3배 (3.4% vs 0.4%)
2. 업데이트 후 악화 6.9배
3. 매칭 불공정 6.2배
4. 핵·어뷰징 4.0배
5. 과금 격차 3.0배 / 계정·고객지원 2.9배 / 가격 2.8배
6. 렉 2.5배, 밸런스 2.3배, 난이도 급등 2.1배, 협동 상대 이탈 2.0배
7. **PvP 언급 1.9배**: PvP는 칭찬보다 불만에서 더 자주 나온다

**높은 별점에서 몰리는 요소**
1. 보상 넉넉 5.9배 / 2. 아트·귀여움 3.4배 / 3. 캐릭터·스토리 3.2배 / 4. 광고 부담 적음 2.9배 / 5. 간단함 2.3배 / 6. 다양성 2.2배 / 7. 합성 쾌감 1.5배

**별점과 상관없이 비슷한 요소**: 협동(1.03), 무과금 친화(0.91), 성장 만족(0.91). 협동은 좋아하는 이유이자 이탈 상대 때문에 화내는 이유이기도 하다.

**게임 단위로 보면** (표본 평균 별점): 쿠키런 킹덤 4.18, Merge Tactics 4.14 ↔ Clash Royale 2.42, 운빨돌격대 2.73, Brawl Stars 2.84, Squad Busters 2.94. **PvP 경쟁이 중심인 게임일수록 표본 평점이 낮고**, 귀여운 아트와 PvE·수집 중심 게임이 높다.

### A-4. 게임별 핵심 (1~3점 불만 상위 / 4~5점 칭찬 상위)
| 게임 | n | 평균 | 불만 1~3위 | 칭찬 특징 |
|---|---|---|---|---|
| Random Dice | 577 | 3.29 | 버그, 계정, 과금 격차 | 협동 칭찬이 많음 |
| Rush Royale | 531 | 2.98 | 과금 격차 86, 광고 44 | 전략 |
| 운빨존많겜 | 488 | 3.13 | 과금 격차, 버그 | 재미, 사운드 |
| Brawl Stars | 602 | 2.84 | 밸런스 70, 매칭 68 | PvP |
| Clash Royale | 589 | 2.42 | 매칭 88, 과금 격차 74 | 전략 |
| 쿠키런: 킹덤 | 602 | 4.18 | 뽑기, 버그, 반복 | **캐릭터·스토리 104** |
| Royal Match | 541 | 3.13 | 과금 압박 65, 난이도 37 | **광고 부담 적음 20** |
| Archero | 593 | 3.35 | 난이도 57, 스태미나 51, 광고 49 | 간단함 |
| AFK Journey | 503 | 3.70 | 렉, 버그, 뽑기 | **아트 77, 세련·퀄리티 29** |
| Squad Busters | 683 | 2.94 | **반복 77**, 과금 65 | 간단함 |
| 운빨돌격대 | 537 | 2.73 | 광고 50, 과금 37 | 사운드 |
| 협타디 | 466 | 3.07 | 광고 48, 과금 44 | 협동 |
| 랜덤다이스2 | 401 | 2.98 | 과금 46, 버그 | 협동, 리스펙 요청 29 |
| 랜덤로얄 | 568 | 3.37 | 버그 42, 렉 27 | 협동, 3~4인 요청 35 |
| Merge Tactics: KD | 559 | 4.14 | 광고 21, 버그 17 | **아트 59, 귀여움 41** |
| Kingdom Rush Battles | 483 | 3.35 | **과금 격차 96**, 밸런스 43 | 전략 |
| Legends of Kingdom Rush (Steam 요약) | 1,546 | 긍정 65% | 콘텐츠 짧음, 노가다, 주사위 운, 디펜스 기대와 다름 | 전술 전투, 아트·세계관 |

### A-5. 한국어 vs 영어
- 한국어 1~3점(n=2,131): 과금 격차 20%, 버그 13%, 광고 9%, 계정 9%, 반복 9%, 뽑기 8% → **돈과 운영에 더 민감**하고, 신고·채팅 요청 63건 중 59건이 한국어.
- 영어 1~3점(n=2,128): 과금 격차 14%, 렉 10%, 밸런스 10%, 버그 9%, 핵 6% → **공정성과 기술 품질에 더 민감**하고, 오프라인 요청 45건 중 41건이 영어.
- 한국어 4~5점: '간단함·시간 때우기'(5%), '다양성'(4%)이 상위권 → 한국 성인 캐주얼 유저는 가볍게 자주 들어오는 리듬을 원한다.

### A-6. UI·아트 관련 의견 표 (전체 n=8,723에서 언급 기준)
| 의견 축 | 건수 | 언급 리뷰 평균 별점 | 주로 나온 게임 | 요지(의역) |
|---|---|---|---|---|
| 귀여움 호평 | 105 | **4.61** | Merge Tactics 41, 쿠키런 35 | 귀여운 캐릭터가 남녀노소에게 좋다, 디자인이 사랑스럽다 |
| 세련·고급·완성도 호평 | 95 | 3.59 | AFK Journey 29, 쿠키런 12 | 방치형인데도 퀄리티가 높다, 완성도가 남다르다 |
| 그래픽 일반 호평 | 28 | 4.21 | AFK Journey, Merge Tactics | 매끄럽고 디테일하다, 생동감 있다 |
| 캐릭터 디자인 언급 | 33 | 3.88 | AFK Journey 19 | 캐릭터·맵 디자인이 매력적이다 |
| UI 불편 | 179 | 2.88 | Random Dice, Brawl Stars, 쿠키런 | 상점·보관함이 복잡하다, 카드를 하나씩 눌러 봐야 해서 번거롭다 |
| 화면 복잡·정신없음 | 25 | 3.24 | Brawl Stars, 랜덤다이스2 | 그래픽 개편 후 어지럽고 유닛 구별이 어렵다 |
| **유치함 혹평** | **10** | 3.00 | Squad Busters 4 | 단순한 게임성과 둥글둥글 매력 없는 캐릭터, 작은 체력바 때문에 유치하고 안 보인다 |
| 촌스러움·싼티 혹평 | 9 | 3.33 | AFK Journey 4 | 게임은 예쁜데 외부 광고 일러스트가 촌스러워 싸구려 게임처럼 보인다 |
| 가독성·글씨 | 5 | 3.20 | AFK Journey | 글씨가 작다 |
| 과한 이펙트 | (질적) | - | Clash Royale | 금색 레벨 효과가 과해 보기 싫다, 끌 수 있게 해 달라 |

**해석**
1. **귀여움은 유치함이 아니다.** '귀엽다' 언급은 105건, 평균 4.61점인데 '유치하다'는 10건(0.1%)뿐이다. 유치하다는 말은 귀여움 자체보다 **얕은 게임성, 개성 없는 둥근 캐릭터, 나쁜 가독성**과 함께 나온다(Squad Busters).
2. **세련미 평가는 '완성도'에서 나온다.** AFK Journey처럼 일관된 고품질 3D와 연출이 '세련·고급'을 만든다. Naavik도 고품질 3D 아트가 유입과 리텐션을 도왔다고 분석했다.
3. **UI 불편은 저점(2.88점)과 연결된다.** 특히 "개편 후 복잡해졌다"는 불만이 많다. 화려함보다 구별되는 실루엣과 단순한 허브 화면이 중요하다(Clash Royale도 허브를 정리한 뒤 반등).
4. **외부 광고 소재의 결이 브랜드 인상을 깎는다.** 게임과 결이 다른 광고는 '싸구려'와 '광고와 다른 게임'(N_FAKEAD) 불만을 같이 부른다.

### A-7. 개발사 쪽 성공·실패 사례와 수치
| 게임 | 수치 | 성공·실패 요인 | 출처 |
|---|---|---|---|
| 운빨존많겜 | 2024-05-23 출시, 2024년 8월까지 누적 약 300만 다운로드, 약 2,000만 달러. 한국이 다운로드의 70.7%, 매출의 79.4%. 111%는 디펜스 퍼블리셔 순위 19위에서 2위로 | 랜덤 소환·합성·운에 협동과 잦은 업데이트(영웅·스킨·채팅 자동 번역)를 더함. 초기 유료 유입 뒤 자연 유입이 앞지름 | https://sensortower.com/ko/blog/Lucky-Defense-has-become-the-highest-grossing-Korean-strategy-game |
| 슈퍼패스트(운빨존많겜 개발) | 상반기 매출 1,065억 원, 전년 대비 38% 성장 (기사 제목 기준, 본문 403으로 미확인) | - | https://www.inews24.com/view/1992401 , https://news.mtn.co.kr/news-detail/2026080617340919777 |
| Rush Royale | 누적 매출 5억 달러, 5,000만 다운로드 시점에 전략 1위 | 랜덤 머지 디펜스의 원조급. 리뷰에서는 과금 격차 1위 불만 | https://www.gamedeveloper.com/press-release/rush-royale-achieves-500-million-in-lifetime-revenue , https://www.pocketgamer.biz/mygames-rush-royale-hits-50m-downloads-and-snags-1-strategy-game-spot/ |
| Royal Match | 2024년 서구 1군 국가 매치3 매출의 51%. 다운로드당 매출 12월 55달러. 드림게임즈 누적 이용자 지출 30억 달러 이상 | 게임 안 광고 없음, 빠르고 정돈된 연출, 2024년에는 유저 확장에서 수익화·라이브옵스 고도화로 전환. 2023년 다운로드의 61.5%가 유료 유입 | https://www.pocketgamer.biz/royal-match-earned-51-of-all-match-3-revenue-in-2024 , https://orcz.com/royal-match-review-the-puzzle-king-that-refuses-to-be-dethroned/ |
| Clash Royale 반등 | 2025년 2월 약 1,200만 달러에서 9월 6,780만 달러로 5.7배. 하루 최고 660만 달러, 10월 다운로드 1,200만 이상 | 상자 대기열·타이머 삭제, 보상 인플레 축소, Merge Tactics 모드 추가, 업그레이드할 카드를 고르게 해 무작위성을 줄임(복귀 유저 리텐션 개선), 허브 정리 | https://appmagic.rocks/blog/ClashRoyale-Comeback , https://mobilegamer.biz/supercell-explains-clash-royales-big-comeback/ |
| Brawl Stars 반등 | 2024년 몇 달 만에 2023년 전체 매출을 넘음. 미국 2024년 3월 1,025만 달러, D1 39.67%, D30 21.30% | 시즌 한정 스킨, 정기 토너먼트, 콜라보 | https://www.pocketgamer.biz/game-analysis-how-brawl-stars-achieved-an-incredible-comeback |
| 쿠키런: 킹덤 | 미국 iOS 일 매출이 약 보름 만에 2만 달러에서 20만 달러로(약 10배) | 영어 성우 마케팅이 직접 계기. 달콤한 아트, 쉬운 입문과 깊이, 수집·스토리·꾸미기·소셜을 모두 품음. 작은 결제 위주, 250회 천장 | https://www.gamerefinery.com/the-rise-of-the-cookie-run-kingdom-how-the-game-managed-to-multiply-its-daily-revenue-by-10-in-a-month/ |
| Archero / HABBY | Archero는 첫 10개월에 평생 매출의 약 30%. 다운로드당 평생 매출 Archero 약 4달러, Archero 2 11달러 이상. Archero 2 월 약 2,700만 달러 | 표면은 빠르고 단순하게, 밑에는 리텐션·수익화 구조. 동서양 모두 통하는 아트 | https://www.deconstructoroffun.com/blog/2025/7/31/habbys-hybridcasual-empire-the-template-that-built-a-powerhouse |
| AFK Journey | 약 7개월에 1,200만 다운로드, 인앱 매출 1억 2,800만 달러. 자연 유입 약 70%(시장 약 50%), D60 7%(시장 4%) | 고품질 3D 아트가 유입·리텐션의 차별점. 4개월 시즌 리셋으로 파워 인플레를 억제하고 복귀를 유도 | https://naavik.co/digest/lessons-learned-from-afk-journey/ |
| **Squad Busters (실패)** | 첫 7개월 매출 1억 달러 이상, 2025년 5월까지 6,000만 다운로드였지만 2026년 서비스 종료. 같은 시점 DAU가 Brawl Stars의 7% 미만 | 모드 하나뿐, 마스터할 깊이가 없음, 몇 주 뒤 성장이 막힘, 소프트런치를 거의 하지 않음. 슈퍼셀 스스로 "우리가 틀렸다"고 밝힘 | https://gameworldobserver.com/2025/10/30/we-were-wrong-supercell-to-shut-down-squad-busters-two-years-after-games-release , https://www.deconstructoroffun.com/blog/2024/9/30/4-x-reasons-why-squad-busters-suffers-while-brawl-stars-soars |
| Legends of Kingdom Rush | Steam 리뷰 1,546개 중 긍정 1,009개(약 65%) | 유명 디펜스 IP를 다른 장르로 내자 "디펜스를 기대했다"는 실망이 나옴 → 장르 기대치를 지키는 것이 중요 | https://www.wasdland.com/game/legends-of-kingdom-rush-1904860/ |

**시장 배경**: 2024년 세계 모바일 게임 매출 809억 달러(+4%), 다운로드 496억(-6%). 전략은 매출 175억 달러(+16.2%), 다운로드 비중 약 4%로 매출 비중 약 21.4%. 퍼즐은 122억 달러(+14%) (https://gamedevreports.substack.com/p/sensor-tower-mobile-market-in-2025). 한국 2025 게임이용자 실태조사(성인 1만 명): 게임 이용률 50.2%로 4년째 하락, 모바일 89.1%, 이용자 46.4%가 사이버폭력을 겪었다고 답함, 자동 플레이 이용 약 30% (https://www.thisisgame.com/articles/409820). Quantic Foundry(미국 n=51,283): 여성은 디자인·판타지·스토리·완성(수집) 동기가 높고 남성은 경쟁·도전 동기가 높음. 경쟁 동기는 나이가 들수록 줄어들며, 성별보다 나이가 약 3배 더 설명력이 있음 (https://quanticfoundry.com/2015/08/28/gender-differences-in-gaming/). → **성인 대상 밝은 캐주얼은 PvP 경쟁보다 수집·꾸미기·완성 동기와 안전한 협동 쪽**이 맞다.

---

## B. 통계에 쓸 만한 데이터 출처 목록

| 분류 | 출처 | URL | 들어 있는 데이터 | 접근 조건 |
|---|---|---|---|---|
| 스토어 리뷰 | Google Play 앱 페이지 / `google-play-scraper`(Python, 비공식) | https://play.google.com/store/apps | 별점, 리뷰 본문, 추천 수, 날짜, 국가·언어별 | 무료. 비공식 수집이라 약관 확인, 대량 요청은 자제 |
| 스토어 리뷰 | App Store 고객 리뷰 RSS | https://itunes.apple.com/us/rss/customerreviews/page=1/id={앱ID}/sortby=mostrecent/json | 최근 리뷰, 별점, 버전 | 무료. 한 페이지 50개, 최대 10페이지, 국가별. 응답이 비는 경우가 잦음 |
| 스토어 리뷰 | iTunes Search API | https://itunes.apple.com/search?term=...&entity=software | 앱ID, 누적 평점 수 | 무료 |
| Steam | Steam 리뷰 API / SteamDB / SteamSpy / Gamalytic | https://store.steampowered.com/appreviews/{appid}?json=1 , https://steamdb.info , https://steamspy.com | 추천·비추천, 플레이 시간, 소유자 추정 | 무료(API는 지역·연령 리디렉트 가능) |
| 리뷰 요약 | JustUseApp, AppAgg, Common Sense Media, TapTap | https://www.commonsensemedia.org/app-reviews/rush-royale , https://www.taptap.io | 장단점 요약, 부모 리뷰, 별점 | 무료(일부 직접 접근 차단) |
| 시장 정보 | Sensor Tower(2024년 data.ai 인수) | https://sensortower.com/blog | 다운로드·매출 추정, 오디언스 페르소나 | 블로그·연간 보고서 무료, 대시보드는 유료 |
| 시장 정보 | AppMagic | https://appmagic.rocks/blog | 월별 매출·다운로드, 장르 보고서 | 일부 무료, 상세는 유료 |
| 시장 정보 | GameRefinery(Liftoff) | https://www.gamerefinery.com | 기능·수익화 기능 DB, 장르 트렌드 | 블로그 무료, DB 유료 |
| 시장 정보 | 모바일인덱스(아이지에이웍스) | https://www.mobileindex.com | 한국 MAU·매출 추정 | 일부 무료, 상세 유료 |
| 시장 정보 | Newzoo, Statista | https://newzoo.com , https://www.statista.com | 시장 규모, 이용자 수 | 요약 무료, 원자료 유료 |
| 벤치마크 | GameAnalytics 보고서 | https://gameanalytics.com/reports/sub-genre-snapshot-tower-defense-games/ | 하위 장르별 리텐션·ARPDAU | 회원가입 후 무료 |
| 벤치마크 | Liftoff Casual Gaming Apps Report | https://liftoff.ai/?p=35032 | CPI, D30 ROAS, 유입 출처 | 양식 작성 후 무료 |
| 벤치마크 | Adjust Gaming App Insights 2026 | https://a.storyblok.com/f/47007/x/20551740ee/gaming-app-insights-report-2026.pdf | 설치·세션·리텐션 | 무료 PDF |
| 업계 분석 | Deconstructor of Fun, Naavik, Mobilegamer.biz, PocketGamer.biz, Game World Observer, gamedevreports | https://www.deconstructoroffun.com , https://naavik.co , https://mobilegamer.biz , https://www.pocketgamer.biz , https://gameworldobserver.com , https://gamedevreports.substack.com | 사례 분석, 수치 요약 | 대부분 무료, Naavik Pro 유료 |
| 강연 | GDC Vault | https://gdcvault.com | 포스트모템, 디자인 강연 | 일부 무료, 전체는 유료 구독 |
| 강연 | NDC(넥슨 개발자 콘퍼런스) | https://ndc.nexon.com | 한국 개발 사례 영상·슬라이드 | 무료 |
| 공공 통계 | 한국콘텐츠진흥원 게임이용자 실태조사·대한민국 게임백서 | https://www.kocca.kr | 성인 1만 명 이용률, 플랫폼, 이용 이유, 과금 | 무료 PDF |
| 공공 통계 | 게임물관리위원회 등급분류 | https://www.grac.or.kr | 등급·확률형 아이템 표시 정책 | 무료 |
| 동기 연구 | Quantic Foundry | https://quanticfoundry.com | 게이머 동기 12종, 성별·나이 차이 | 블로그 무료, 맞춤 분석 유료 |
| 학술·데이터셋 | arXiv, Google Scholar, Mendeley Data, Hugging Face, Kaggle, PMC | https://arxiv.org/pdf/2605.01315 , https://data.mendeley.com/datasets/sjzf7xfcj6/1 , https://huggingface.co/datasets/Amiri/Google-Play-Reviews-for-Sentiment-Analysis , https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11103409/ | 리뷰 감성 분석 방법, 라벨 데이터셋 | 무료(데이터셋마다 라이선스 확인) |
| 커뮤니티(해외) | Reddit r/RushRoyale, r/randomdice, r/ClashRoyale, r/BrawlStars, r/CookieRunKingdoms, r/AFKJourney, r/gamedesign | https://www.reddit.com | 질적 불만·요청, 업데이트 반응 | 열람 무료. API는 2023년부터 유료·제한 |
| 커뮤니티(한국) | 디시인사이드(운빨존많겜 마이너 갤러리 등), 아카라이브, 네이버 공식 카페, 인벤, 루리웹, STOVE 라운지 | https://gall.dcinside.com/m/onlyluckygame , https://arca.live , https://cafe.naver.com , https://www.inven.co.kr | 실시간 여론, 패치 반응, 공략 | 열람 무료. 자동 수집은 약관·robots로 제한되어 사람이 표본을 뽑아 읽는 방식 권장 |
| 영상 | YouTube Data API | https://developers.google.com/youtube/v3 | 리뷰 영상 조회수, 댓글 | 무료(하루 10,000 쿼터) |
| 내 데이터 | Google Play Console, Firebase Analytics | https://play.google.com/console | 내 앱의 별점·리뷰, Android vitals, 퍼널, 리텐션 | 무료. **출시 후 가장 중요한 1차 데이터** |

---

## C. 에셋 조달

### C-1. 출처별 라이선스·가격·스타일 적합도
(적합도: 윤기 있는 3D 느낌의 밝은 캐주얼에 맞는 정도, 상·중·하)

| 출처 | 라이선스 / 상업 이용 | 가격 | 적합도 | 메모 |
|---|---|---|---|---|
| Kenney (https://kenney.nl) | CC0, 상업 가능, 표기 불필요 | 무료(기부 선택) | 중 | 깔끔한 로우폴리. 셰이더로 윤기를 더하면 쓸 만함. 효과음·UI 사운드도 있음 |
| Quaternius (https://quaternius.itch.io) | CC0 | 원하는 만큼 지불(0원 가능) | 중 | 애니메이션 포함 몬스터·동물. 플랫 셰이딩이라 재질 손질 필요 |
| OpenGameArt (https://opengameart.org) | 작품마다 다름(CC0·CC-BY·GPL 섞임) | 무료 | 하~중 | **GPL·NC는 피할 것**. 하나씩 확인 |
| itch.io 에셋 (https://itch.io/game-assets) | 제작자마다 다름 | 0~수십 달러 | 중~상 | 과일·음식 테마 팩이 많음. CC BY-ND 같은 '수정 금지' 조건 주의 |
| Unity Asset Store (https://assetstore.unity.com) | 표준 EULA. 다른 엔진에서도 쓸 수 있지만 **원본 파일을 따로 재배포하거나 추출할 수 있게 하면 안 됨** | 대부분 5~60달러 | 상 | 웹(PWA)은 파일이 그대로 내려받아지므로 3D를 2D 시트로 미리 렌더링하는 식으로 위험을 줄여야 함 (https://support.unity.com/hc/en-us/articles/34387186019988-Can-I-use-assets-from-the-Asset-Store-with-other-engines) |
| Fab(에픽) (https://www.fab.com) | 표준 라이선스, 상업 가능 | 유료, 매달 무료 배포 있음 | 상 | 고품질 스타일라이즈드 3D |
| CGTrader (https://www.cgtrader.com) | 로열티 프리 | 팩마다 다름 | 상 | 리깅된 치비 캐릭터 팩 |
| CraftPix (https://craftpix.net) | 상업 라이선스(https://craftpix.net/file-licenses/) | 무료 일부·유료 | 중(주로 2D) | 무료 자료(https://craftpix.net/freebies/) |
| GameDev Market (https://gamedevmarket.net) | Pro Licence: 상업, 프로젝트 수 제한 없음, 표기 불필요, 재배포·추출 금지 | 10달러 안팎부터 | 상(UI) | 윤기 있는 캐주얼 UI가 많음 |
| Layer Lab (https://layerlab.itch.io) | 1인 상업 라이선스, 재배포 금지 | 31.99달러~ | 상(UI) | 캐주얼 모바일 UI의 사실상 표준 |
| Pixabay 음악·효과음 (https://pixabay.com) | 상업 가능, 표기 불필요, 단독 재배포 금지, **일부 곡은 YouTube Content ID 등록** | 무료 | 중 | 트레일러에서 저작권 신고가 들어올 수 있음 |
| Freesound (https://freesound.org) | 소리마다 CC0, CC-BY, CC-BY-NC | 무료 | 중 | NC는 쓰지 말 것 |
| Sonniss GDC 번들 (https://gdc.sonniss.com/) | 로열티 프리, 프로젝트 수 제한 없음, 표기 불필요 | 무료(2026년판 약 7.47GB) | 중~상 | 고음질 효과음 |
| Incompetech (https://incompetech.com) | CC BY 4.0(크레딧 필수) 또는 유료 라이선스 | 무료·유료 | 중 | 게임 크레딧 화면에 표기 |
| Google Fonts / 배민 주아 (https://fontsource.org/fonts/jua/about) | SIL OFL 1.1, 게임 탑재 가능, 폰트 단독 판매만 금지 | 무료 | 상 | 둥글고 친근한 한글 |
| 눈누 (https://noonnu.cc) | 모아 둔 사이트일 뿐 라이선스는 폰트마다 다름. G마켓 산스·카페24 일부는 OFL | 무료 | 상 | **'임베딩 허용'을 꼭 확인** |
| game-icons.net (https://game-icons.net/about.html) | CC BY 3.0(표기 필수) | 무료 | 하 | 단색 실루엣이라 시제품용 |
| Mixamo (https://www.mixamo.com) | Adobe 계정, 게임 사용 가능(약관 확인) | 무료 | 중 | 리깅·애니메이션 보충 |

### C-2. 후보 팩 22개 (URL 포함)
| # | 팩 | URL | 가격 / 라이선스 | 적합도·메모 |
|---|---|---|---|---|
| 1 | Kenney Food Kit (3D 음식 200개) | https://kenney.nl/assets/food-kit | 무료 / CC0 | 과일·음식 유닛·재화 아이콘 시제품에 바로 사용 |
| 2 | Kenney Interface Sounds | https://kenney.nl/assets/interface-sounds | 무료 / CC0 | 버튼·팝업 효과음 |
| 3 | Kenney UI Audio | https://www.kenney.nl/assets/ui-audio | 무료 / CC0 | 클릭·토글 |
| 4 | Quaternius LowPoly Animated Monsters | https://quaternius.itch.io/lowpoly-animated-monsters | 0원부터 / CC0 | 적 몬스터. 걷기·공격·점프 애니메이션 |
| 5 | Ultimate Monsters Pack (Sketchfab) | https://sketchfab.com/3d-models/ultimate-monsters-pack-fd72e114d119488da71fe3a16f216c4f | 라이선스 확인 필요 | 보스타워 몬스터 다양화 |
| 6 | Textured Cute Monster Pack (OpenGameArt) | https://opengameart.org/content/textured-cute-monster-pack | 라이선스 확인 필요 | 귀여운 적 |
| 7 | Toonlab Fruit & Vegetable Toon Pack | https://toonlab.itch.io/toonlab-fruit-vegetable-toon-pack | 4.99달러~ / 상업 가능, 재배포 금지 | 과일 18종·채소 16종, 통째·자른 모양. 합성 단계 표현에 좋음 |
| 8 | 3D Stylized Fruit Prop & Icon Pack | https://denizin.itch.io/3d-stylized-fruit-prop-and-icon-pack | 0.59~1.99달러 / **CC BY-ND(수정 금지)** | 렌더된 아이콘 28개. 손볼 거라면 피할 것 |
| 9 | Cute Stylized Fruit Character Pack One (CGTrader) | https://www.cgtrader.com/3d-model-packs/cute-stylized-fruit-character-pack-one | 100달러 / 로열티 프리 | 리깅된 치비 과일 8종(애니메이션 없음). 영웅·펫 후보 |
| 10 | Cute Fruit Character Sprites (itch) | https://caz-bee.itch.io/cute-fruit-characters | 확인 필요 | 2D 과일 캐릭터 참고용 |
| 11 | Low Poly Fruit (itch) | https://mikyle.itch.io/low-poly-fruit | 확인 필요 | 가벼운 과일 소품 |
| 12 | Layer Lab GUI Pro - Casual Game | https://layerlab.itch.io/gui-pro-casual-game | 31.99달러~ / 1인 상업 | PNG 1,200개 이상, 아이콘 470개, 흰색판이라 색을 바꾸기 쉬움 |
| 13 | Layer Lab GUI Pro - Super Casual | https://layerlab.itch.io/gui-pro-super-casual | 확인 필요 | 더 밝은 슈퍼 캐주얼 톤 |
| 14 | Layer Lab GUI Casual Fantasy | https://layerlab.itch.io/gui-casual-fantasy | 확인 필요 | 보스타워·상점 프레임 |
| 15 | Casual Glossy Blue UI Pack (GameDev Market) | https://gamedevmarket.net/asset/casual-glossy-blue-ui-pack-25-game-interface-assets-for-mobile-games | 10달러 / Pro Licence | 윤기 있는 버튼·팝업·승패 화면 |
| 16 | Vibrant Theme UI Pack (GameDev Market) | https://gamedevmarket.net/asset/vibrant-theme-ui-pack | 확인 필요 | 선명한 색감 |
| 17 | Casual Game UI Kit Blue Sky (GameDev Market) | https://gamedevmarket.net/asset/casual-game-ui-kit-blue-sky-theme | 확인 필요 | 하늘색 밝은 톤 |
| 18 | Cute Chubby Pets (Unity) | https://marketplace.unity.com/packages/3d/characters/animals/cute-chubby-pets-180268 | 32달러 / Unity EULA | 통통한 마스코트형 펫. 펫·탈것 후보 |
| 19 | Friends Cartoon Animals (Unity) | https://assetstore.unity.com/packages/3d/characters/friends-cartoon-animals-257107 | 5달러 / Unity EULA | 너구리·토끼·곰 등. 리깅 여부 미확인 |
| 20 | Kubikos 22 Animated Cube Mini Animals | https://marketplace.unity.com/packages/3d/characters/animals/kubikos-22-animated-cube-mini-animals-100696 | 확인 필요 | 큐브형 미니 동물. 펫 수집용 |
| 21 | Sonniss GDC 2026 Game Audio Bundle | https://gdc.sonniss.com/ | 무료 / 로열티 프리 | 타격·마법·코인 효과음 |
| 22 | 배민 주아체 (OFL) | https://fontsource.org/fonts/jua/about | 무료 | 제목·숫자용 둥근 한글 |

※ "확인 필요"는 검색 결과에서 URL만 확인했고 가격·라이선스 페이지를 열어 보지 못한 항목이다. 사기 전에 꼭 확인할 것.

### C-3. 직접 만들기 vs 사기
| 구분 | 직접 제작(AI 보조 포함) | 구매·무료 팩 |
|---|---|---|
| 리뷰 근거 | 캐릭터 매력은 고점에서 3.2배, 아트는 3.4배 → **브랜드를 만드는 부분** | 버튼·효과음은 리뷰에서 거의 언급되지 않음 → **누구 것인지 티 나지 않는 부분** |
| 장점 | 고유성, 세계관 통일, 2차 상품·IP 확장, 라이선스 걱정 없음 | 빠름, 싸다(0~100달러), 품질 하한선 보장 |
| 단점 | 시간이 들고 품질 편차가 큼 | 다른 게임과 겹침, 스타일이 섞임, 웹에서 원본이 노출될 위험, CC BY-ND·NC 함정 |
| 권장 | **영웅·대표 유닛·펫·보스·로고·대표 일러스트**는 직접 제작(구매 팩은 형태 참고나 베이스로만) | **UI 프레임·효과음·폰트·일반 몬스터·배경 소품·파티클**은 CC0나 상업 팩을 쓰고 색과 셰이더를 냠냠 팔레트로 통일 |
| 기술 팁 | 3D 팩은 툰·광택 셰이더와 림라이트를 입혀 **2D 스프라이트 시트로 미리 렌더링** → PWA 성능 확보와 원본 노출 위험 완화를 동시에 | 첫 출시는 CC0 위주로, 매출이 나면 유료 팩으로 바꾸는 단계 전략 |

---

## D. 차별화

### D-1. 경쟁작이 비워 둔 틈 (근거 포함)
1. **억울한 운**: 운은 장르의 재미지만 "합성할 때 무작위 변신으로 진다", "확률이 불균형하다"는 불만이 반복된다. 운을 보정해 주는 장치는 거의 없다. Clash Royale은 업그레이드 대상을 고르게 해서 무작위성을 줄이자 복귀 유저 리텐션이 좋아졌다.
2. **PvP 피로**: PvP 중심 게임의 표본 평점이 낮고(2.4~2.9), 성인일수록 경쟁 동기가 줄며, 한국 이용자의 46.4%가 사이버폭력을 겪었다고 답했다. 그런데도 랜덤 디펜스 대부분이 PvP나 실시간 협동 매칭에 기대고 있다.
3. **협동 상대 이탈**: 협동 디펜스 고유의 불만(93건)인데, 이탈하면 AI가 대신하는 안전장치가 드물다.
4. **편의 기능을 돈으로 팖**: 2배속을 구독에 묶고, 일괄 수령이 없고, 되돌리기가 없다는 불만이 있다. 편의는 기본으로 주고 콘텐츠·외형으로 돈을 버는 게임이 거의 없다.
5. **오프라인·짧은 판**: 영어권 오프라인 요청이 41건 나온다. 랜덤 디펜스는 대부분 온라인 전용이다. PWA는 오프라인에 강하다.
6. **첫인상 사고**: 강제 튜토리얼(평균 2.19점), 시작부터 소리를 못 끔, 설정을 못 찾음. 고치기 쉬운데도 여러 게임이 놓치고 있다.
7. **계정 유실**: 7.9%. 웹 게임(로컬 저장)은 유실 위험이 더 크다. 이것을 오히려 신뢰의 무기로 바꿀 수 있다.
8. **업데이트 배신감**: "예전이 좋았다"(6.9배), "탐욕·소통 부재"(9.3배)가 저점과 가장 강하게 연결된다. 패치를 미리 알리고 너프하면 보상하는 정책은 드물다.
9. **귀엽지만 유치하지 않은 세련미**: 귀여움은 4.61점인데 시장의 랜덤 디펜스는 2D 캐주얼이나 저예산 톤이 많다. AFK Journey급으로 완성도 있는 '귀여운 3D' 디펜스는 드물다.

### D-2. 아이디어 26개
1. **행운 보정 게이지**: 원하는 결과가 연속으로 안 나오면 다음 확률이 올라가고, 그 수치를 화면에 보여 준다
2. **합성 2지선다**: 합성 결과를 완전 무작위 대신 두 후보 중 하나를 골라, 운과 선택이 섞이게 한다
3. **무료 되돌리기**: 주 1회 성장 재화를 100% 돌려받는 리셋
4. **AI 짝꿍 인계**: 협동 상대가 나가면 바로 AI가 이어받고 보상도 그대로
5. **비동기 협동 '도시락'**: 친구의 덱을 유령 지원군으로 불러 쓰고, 친구도 보상을 받는다
6. **완전 오프라인 모드**: PWA 서비스 워커로 지하철에서도 플레이
7. **3분 판과 일시정지**: PvE는 언제든 멈출 수 있게
8. **배속 무료**: 2배속은 기본, 3배속은 업적 보상
9. **강제 광고 0**: 보상형 광고만, 하루 상한을 두고, 광고 제거는 한 번 구매로
10. **일괄 버튼 3종**: 일괄 수령, 일괄 강화, 자동 합성
11. **첫 화면 설정**: 첫 실행 3초 안에 소리·진동·화질 설정, 튜토리얼은 30초에 건너뛰기 가능
12. **클라우드 세이브와 복구 코드**: 구글 로그인과 6자리 복구 코드
13. **확률표와 천장 진행 막대**: 항상 보이게
14. **패치 예고와 너프 환급**: 너프된 유닛에 쓴 재화는 돌려준다
15. **보스타워 공략 리플레이 공유**: 채팅 없이 리플레이와 덱만 공유
16. **시즌 리셋 대회**: 스탯을 맞춘 공정 대회라 무과금도 1등이 가능
17. **외형 중심 성장**: 펫·탈것·날개는 능력치 차이를 작게, 외형 가치를 크게
18. **둘이 함께 모드**: 부부·연인·친구가 링크 하나로 2인 협동
19. **도감·꾸미기**: 수집 완성 보상과 영웅 방 꾸미기(완성·디자인 동기)
20. **BGM 플레이리스트**: 사운드를 켜고 끄고, 좋아하는 곡을 고른다
21. **오늘의 10분 루틴 완료 도장**: 오늘 할 일이 끝났다는 완결감
22. **이모트만으로 소통**: 채팅을 없애 독성을 원천 차단
23. **덱 프리셋 3칸 무료**
24. **접근성 옵션**: 큰 글씨, 색약 팔레트, 이펙트 줄이기
25. **실패 후 '다음엔 이렇게' 팁**과 연속 실패 시 난이도 살짝 완화
26. **오프라인 방치 보상**: 자동 플레이 이용 약 30%에 대응

### D-3. 추천 차별화 TOP5
1. **"억울하지 않은 운"** (아이디어 1·2·13): 장르의 재미인 운은 살리고 억울함만 덜어 낸다. 근거: 운·확률·밸런스 불만 합계 약 17%, Clash Royale의 무작위성 축소 사례.
2. **"독성 없는 협동"** (4·5·18·22): 협동의 좋은 점(평점과 무관하게 3.9~4.0% 언급)은 살리고 이탈·트롤·채팅 독성을 없앤다. 근거: 이탈 불만, 신고 요청 63건, 사이버폭력 46.4%.
3. **"처음부터 주는 편의"** (3·8·9·10·11): 배속·일괄·되돌리기·선택형 광고를 기본으로 준다. 근거: 광고 8.2%, 요청 상위권, Royal Match의 게임 내 무광고 전략.
4. **"오프라인·3분·안 날아가는 저장"** (6·7·12): PWA의 강점과 계정 유실 0 약속. 근거: 계정 7.9%, 오프라인 요청 45건.
5. **"세련된 귀여움 + 수집·꾸미기"** (17·19, C-3의 3D 렌더 방식): 아트·캐릭터가 고점 요인 1·2위(3.4배·3.2배)이고, 성장을 외형 중심으로 바꿔 과금 격차 1위 불만을 피한다.

---

## E. 냠냠디펜스 적용안 20개 (우선순위)
P0 = 출시 전 필수 / P1 = 출시 직후 1~2개월 / P2 = 라이브 확장. 난이도: 하·중·상

| 순위 | 적용안 | 등급 | 난이도 | 근거 리뷰 신호 |
|---|---|---|---|---|
| 1 | 첫 실행 설정(소리·진동·화질)과 30초 튜토리얼 + 건너뛰기 | P0 | 하 | 튜토리얼 평균 2.19점, 소리를 못 끄는 1점 리뷰 |
| 2 | 클라우드 세이브와 복구 코드, 결제 복원 버튼 | P0 | 중 | 계정·지원 7.9%(저점 2.9배) |
| 3 | 강제 광고 0, 보상형 광고만(하루 상한), 광고 보상 지급 실패 시 자동 재지급 | P0 | 하 | 광고 8.2%, 광고 보상 버그 |
| 4 | 2배속 무료 기본 제공 | P0 | 하 | 배속 요청 62건, 구독에 묶인 배속 비판 |
| 5 | 일괄 수령·일괄 강화·자동 합성 | P0 | 중 | 일괄·자동 요청 182건 |
| 6 | 소환·뽑기 확률표와 천장 진행 막대 상시 노출 | P0 | 하 | 뽑기 5.0%, 천장 요청 67건(평균 2.33점), 확률 표시 규제 |
| 7 | 행운 보정 게이지(연속 꽝 보호) | P0 | 중 | 운 의존·확률 불만 |
| 8 | 합성 2지선다(완전 무작위 강화 대신) | P1 | 중 | Rush Royale "무작위 강화가 승패를 뒤집는다" |
| 9 | 주 1회 무료 되돌리기(성장 재화 100% 환급) | P1 | 중 | 운빨존많겜 리뷰가 직접 요청 |
| 10 | 협동 이탈 시 AI 인계와 보상 유지, 채팅 대신 이모트 | P1 | 중 | 협동 이탈 93건, 신고 요청 63건 |
| 11 | 오프라인 PvE 모드(서비스 워커 캐시) | P1 | 중 | 오프라인 요청 45건 |
| 12 | 펫·탈것·날개는 능력치를 작게(예: 총 전투력의 10% 이내), 외형 가치를 크게 | P0 | 중 | 과금 격차 17.2% 1위 |
| 13 | 패치 예고 공지와 너프 시 재화 환급 정책 문서화 | P1 | 하 | 업데이트 악화 6.9배, 탐욕 9.3배 |
| 14 | 허브 화면 단순화(메인 버튼 5개 이하), 실루엣으로 유닛 구별 | P0 | 중 | UI 불편 평균 2.88점, 화면 복잡 불만 |
| 15 | 보스타워 실패 팁과 연속 실패 시 소폭 완화 | P1 | 하 | 난이도 급등 6.0% |
| 16 | 3분 판과 언제든 일시정지 | P0 | 하 | 간단함·시간 때우기 고점 2.3배 |
| 17 | 수집 도감 완성 보상, 영웅 꾸미기 | P1 | 중 | 캐릭터 3.2배, 여성 완성·디자인 동기 |
| 18 | '둘이 함께' 링크 초대 2인 협동 | P2 | 상 | 가족·연인과 함께 한다는 리뷰, 3~4인 요청 69건 |
| 19 | 스탯을 맞춘 시즌 대회(무과금도 1등 가능) | P2 | 중 | 매칭 불공정 6.2배, AFK Journey 시즌 리셋 |
| 20 | 외부 광고 소재를 실제 게임 화면으로 통일, 가짜 광고 금지 | P0 | 하 | 광고와 다른 게임, 촌스러운 광고 일러스트 불만 |

**출시 전 체크(P0 11개)**: 1, 2, 3, 4, 5, 6, 7, 12, 14, 16, 20 중 개발 범위에 맞춰 선택. 비용 대비 효과는 1·3·4·6·20이 가장 크다(모두 난이도 하).

---

## 부록: 다시 돌리는 방법
- 수집: `/tmp/scrape.py`(google-play-scraper와 App Store RSS) → `/tmp/rv/raw.json`
- 코딩: `/tmp/work/code.py`(키워드 사전) → `/tmp/work/req.py`(요청·아트 코드) → `/tmp/work/csvout.py`(CSV), `/tmp/work/ana.py`(집계)
- `/tmp`는 세션이 끝나면 사라질 수 있다. 다시 써야 하면 nyam-ops/tools로 옮기는 것을 승인받을 것(이번 작업에서는 옮기지 않음).
