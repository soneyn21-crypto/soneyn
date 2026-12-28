# 냠냠디펜스 온보딩·보상·수익 연구 인덱스

조회 기준: 2026-12-08 KST. 기존 32개 출처에 E01–E06의 1차 자료 6개를 추가해 **38개 고유 출처**로 통합했다. **12개 게임 사례**를 다루며, 벤치마크와 플랫폼 정책은 게임 사례 수에 넣지 않았다. 조사 파일 작성 외에 원격 쓰기·게임 정책 변경·배포는 없다.

## 산출물과 읽는 법

- [evidence-ledger.csv](evidence-ledger.csv): 고유 URL당 1행, 총 38행. 한국어 Excel 호환을 위해 UTF-8 BOM으로 저장했다.
- [cases-economy.md](cases-economy.md): Brawl Stars·Clash Royale·Royal Match·MONOPOLY GO!·Candy Crush 사례.
- [cases-onboarding.md](cases-onboarding.md): Pokémon TCG Pocket·Honkai: Star Rail·CookieRun·Lucky Defense·Subway Surfers와 과거 벤치마크.
- [sources-economy.json](sources-economy.json), [sources-onboarding.json](sources-onboarding.json): 원래 조사 출처 메타데이터.
- [sources-extra.json](sources-extra.json): 최신 월간·연간 벤치마크, 추가 플레이테스트 사례와 Google Play 정책 6개 출처.
- [benchmark-2026-11.csv](benchmark-2026-11.csv): E01의 4개 지표 × 4개 분위수, 총 16행. D30의 측정 월과 선택적 수익 보고 표본을 별도 열로 기록했다.

한 출처의 여러 수치는 `metric_names/values/qualifiers/units/measurement_periods/platform_scopes/metric_subjects`에 **같은 순서의 JSON 배열**로 들어 있다. `metrics_json`은 각 수치의 값·단위·기간·플랫폼·대상·보고주체를 한 객체로 묶으므로 자동 처리에는 이 열을 우선 사용한다. 수치 근거가 없는 행의 수치 열은 빈칸이다. 무제한 대여·자동 지급 같은 정성 기능을 임의 숫자로 바꾸지 않았다.

## 근거의 성격

`reporting_basis`는 직접 개발사/사업자 보고, 공식 기능 설명, 투자자 발표, 제3자 추정 인용, 벤더 자가보고, 공급사 표본 집계로 구분한다. 사업자 보고도 독립 감사나 통제 실험을 뜻하지 않는다. 특히 S04의 두 수치는 보고근거가 서로 달라 `metrics_json.reporting_basis`를 함께 읽어야 한다.

`verification_status`에는 실제 본문 확인, 검색 본문만 확인, JS/iframe/PDF 열기 실패 여부를 남겼다. 검색으로 확인한 자료를 원문 전체 열람으로 승격하지 않았다. 부모/최종 작성자가 인용할 때 정확한 URL을 다시 열어 확인할 수 있다.

`temporal_status`는 현행 조회 기능과 과거 정책/행사·과거 사업지표를 구분한다. 현재 조회한 공식 페이지라도 안에 있는 오래된 수치는 `measurement_period`를 따른다.

## 수치 오용 방지

| 혼동하기 쉬운 항목 | 장부 처리 |
|---|---|
| 다운로드·누적 이용자·MAU·일일/연간 플레이어 | 단위를 나누고 플랫폼/집계기간을 각각 기록. 서로 환산하지 않음. |
| 게임·회사·IP | `metric_subjects`로 구분. Supercell 전체 매출과 Candy/CookieRun IP 전체를 단일 게임 성과로 사용하지 않음. |
| IAP 소비액 추정·매출·EBITDA | 다른 지표. Scopely가 인용한 Sensor Tower 추정은 회사 순매출/이익으로 쓰지 않음. |
| 과거 캠페인·현재 상시 혜택 | HSR 과거 행사와 Pokémon 출시 가격은 현재 신규 계정 권리/한국 가격이 아님. |
| 플랫폼 순위·다운로드 구간 | Lucky Defense Android 5M+는 정확한 전 플랫폼 값이 아님. 국가 불명 순위를 세계1위로 부르지 않음. |
| 정량 결과가 없는 기능 설명 | 효과 크기·유지율 개선치 칸을 만들지 않음. 적용 아이디어는 가설 열에만 둠. |
| 기간 불명 수치 | CVC p14의 >$2.3bn 매출은 단위/기간을 임의 보충하지 않고 수치 열에서 제외. |
| 벤치마크 표본 | O16=2024 연간, E02=2025 연간, E01=2026-11 월간 스냅샷(D30는 2026-10). 표본 조건이 달라 단순 추세선으로 연결하지 않음. |
| 테스트 성공률·유지율 | E04의 90%는 튜토리얼 최종 통과율. D1 90%, +90%, +90%p로 바꾸지 않음. |
| 출시 테스트 조건 | E05의 12명·14일은 해당 개인 계정의 연속 opt-in과 프로덕션 신청 조건. 매일 플레이 횟수·자동 승인 조건으로 바꾸지 않음. |

## 출처 색인

| ID | 사례 | 기준 상태 | 확인 범위 |
|---|---|---|---|
| S01 | [Supercell / Clash Royale / Squad Busters](https://supercell.com/en/news/the-best-games-havent-been-made-yet/) | 과거 자료/행사 | opened |
| S02 | [Brawl Stars](https://supercell.com/brawlstars/en/blog/community/2025-in-review-franks-blog-post/) | 과거 자료/행사 | opened |
| S03 | [Royal Match](https://www.cvc.com/media/zkqjzrp5/20250904-cvc-2025-half-year-results-presentation.pdf) | 과거 자료/행사 | opened_and_screenshot_page14 |
| S04 | [MONOPOLY GO!](https://www.scopely.com/en/news/sensor-tower-scopelys-monopoly-go-hit-6-billion-revenue-milestone-in-2025-in-record-time) | 과거 자료/행사 | opened |
| S05 | [Candy Crush 프랜차이즈](https://www.king.com/corporate-and-media/posts/press-releases/celebrating-20-years-of-gaming-excellence-kings-milestone-journey/) | 과거 자료/행사 | opened |
| S06 | [Candy Crush 프랜차이즈](https://www.king.com/corporate-and-media/posts/press-releases/king-announces-new-president) | 과거 자료/행사 | search_result |
| S07 | [Royal Match](https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/52-what-are-teams/) | 현행 조회 | opened |
| S08 | [Royal Match](https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/112-royal-pass/) | 현행 조회 | opened |
| S09 | [Royal Match](https://play.google.com/store/apps/details?gl=us&hl=en_US.UTF-8&id=com.dreamgames.royalmatch) | 현행 조회 | search_result |
| S10 | [Clash Royale](https://supercell.com/en/games/clashroyale/blog/news/coming-in-the-next-update/) | 과거 자료/행사 | opened |
| S11 | [Clash Royale](https://support.supercell.com/clash-royale/en/articles/pass-royale-11.html) | 현행 조회 | search_result_open_no_readable_lines |
| S12 | [Brawl Stars](https://supercell.com/brawlstars/en/blog/release-notes/release-notes-august-2026/) | 현행 조회 | opened |
| S13 | [MONOPOLY GO!](https://www.monopolygo.com/news/63/monopoly-go-updates) | 과거 자료/행사 | search_result_open_js_required |
| S14 | [MONOPOLY GO!](https://www.monopolygo.com/news/speed-through-incredible-rewards-with-racers-ready-set-roll) | 과거 자료/행사 | search_result |
| S15 | [Candy Crush Saga](https://candycrush.zendesk.com/hc/en-us/articles/360000750998-What-are-Boosters) | 현행 조회 | opened |
| S16 | [Candy Crush Saga](https://play.google.com/store/apps/details?gl=gb&hl=en-GB&id=com.king.candycrushsaga) | 현행 조회 | search_result |
| O01 | [Pokémon TCG Pocket](https://community.pokemon.com/en-us/discussion/13247/letter-to-the-community-sept-19-2024) | 과거 자료/행사 | 공식 개발팀 게시글 본문 확인 |
| O02 | [Pokémon TCG Pocket](https://support.pokemon.com/hc/en-us/articles/30330309361172-Pok%C3%A9mon-TCG-Pocket-Gameplay-FAQ) | 현행 조회 | 공식 FAQ 본문 확인 |
| O03 | [Pokémon TCG Pocket](https://support.pokemon.com/hc/en-us/articles/30331739144596-Pok%C3%A9mon-TCG-Pocket-Purchase-and-Premium-Pass-FAQ) | 현행 조회 | 공식 FAQ 검색 본문 확인 |
| O04 | [Pokémon TCG Pocket](https://www.pokemon.com/uk/news/read-the-pokemon-tcg-pocket-october-2026-producer-letter) | 현행 조회 | 공식 검색 본문; 직접 open iframe만 반환; 현행 정책은 O02로 교차확인 |
| O05 | [Pokémon TCG Pocket](https://asset.dena.com/files/intl/ir/pdf/report/00_2025_en.pdf#page=25) | 과거 자료/행사 | 공식 PDF 검색 인덱스 본문; 직접 open 오류; 다운로드는 O06로 교차확인 |
| O06 | [Pokémon TCG Pocket](https://dena.com/intl/news/4752/) | 과거 자료/행사 | 공식 보도자료 검색 확인 |
| O07 | [Honkai: Star Rail](https://blog.playstation.com/2023/12/17/20231217-honkaistarrail-2/) | 과거 자료/행사 | 개발팀 작성 플랫폼 블로그 검색 확인 |
| O08 | [Honkai: Star Rail](https://blog.playstation.com/2024/11/22/honkai-star-rail-version-2-7-bids-farewell-to-penacony-on-december-4/) | 과거 자료/행사 | 개발팀 작성 플랫폼 블로그 본문 확인 |
| O09 | [CookieRun: Kingdom](https://www.devsisters.com/en/games/cookierun-kingdom) | 과거 자료/행사 | 공식 제품/연혁 페이지 본문 확인 |
| O10 | [CookieRun 프랜차이즈](https://www.devsisters.com/en/stories/news/cookierun-300-million-players) | 과거 자료/행사 | 공식 보도자료 검색 확인 |
| O11 | [Lucky Defense](https://play.google.com/store/apps/details?hl=en&id=com.percent.aos.luckydefense) | 현행 조회 | 개발사 스토어 본문 확인 |
| O12 | [Lucky Defense](https://111percent.net/about/) | 과거 자료/행사 | 공식 회사 연혁 검색 확인 |
| O13 | [Subway Surfers](https://media.gdcvault.com/gdc2023/Slides/SubwaySurfers_Zimmermann_Celia.pdf) | 과거 자료/행사 | 개발사 GDC PDF 확인 |
| O14 | [Subway Surfers](https://sybo.helpshift.com/hc/en/5-subway-surfers/faq/202-what-is-subway-surfers/) | 현행 조회 | 공식 도움말 본문 확인 |
| O15 | [Subway Surfers](https://unity.com/resources/sybo-subway-surfers) | 과거 자료/행사 | 벤더/개발팀 사례 본문 확인 |
| O16 | [GameAnalytics 벤치마크](https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks) | 과거 자료/행사 | 공급사 보고 페이지 본문 확인 |
| E01 | [GameAnalytics 월간 허브](https://www.gameanalytics.com/benchmarks-hub) | 현행 조회 스냅샷; 2026-11 / D30 2026-10 | 본문·수치표·방법론 확인 |
| E02 | [GameAnalytics 2026 연간 보고](https://www.gameanalytics.com/reports/2026-mobile-pc-gaming-benchmarks) | 과거 2025년 관측; 2026-08-24 갱신 | 모바일·PC 방법론 확인 |
| E03 | [Hill Climb Racing 2 / Google Play 연구](https://services.google.com/fh/files/events/googleplay_games_that_retain_nov_2021.pdf) | 과거 2021-11 연구 | 공식 PDF 2쪽·71쪽 본문 확인 |
| E04 | [Heroes of Warland / Nitro Games](https://start.playtestcloud.com/case-studies/nitro-games) | 과거 사례; 측정일 미공개 | 벤더·개발사 사례 본문 확인 |
| E05 | [Google Play 신규 개인 계정 테스트](https://support.google.com/googleplay/android-developer/answer/14151465) | 현행 조회 정책 | 공식 도움말·신청 검토 절차 확인 |
| E06 | [Google Play 결제 정책](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en) | 현행 조회 정책 | 무작위 가상 아이템 확률 표시 조항 확인 |

## 적용과 후속 추가 경계

`application_idea_hypothesis`는 조사자의 설계 제안이며 외부 성공작에서 입증된 인과 효과나 냠냠의 확정 운영 정책이 아니다. 첫 조작·첫 판·실제 신수 사용·다음 판·D1/D7/D30와 수익/이탈을 정상 신규 계정에서 함께 관찰해야 한다. 가족 전체 해금 프로필은 신규 유입 대조군이 아니다.

### 최신 벤치마크의 범위

| 자료 | 실제 관측 기간 | 표본 조건 | 사용할 때 주의할 점 |
|---|---|---|---|
| O16: 2025 Mobile Gaming Benchmarks | 2024년 | 공급사 모바일 SDK 표본 11,600개 | 페이지 갱신일이 2026년이어도 2026년 관측 자료가 아님. |
| E02: 2026 Mobile & PC Gaming Benchmarks | 2025-01-01~12-31 | 모바일 16,000개 이상·MAU 1,000 이상·9지역; PC 3,582개·MAU 100 이상·4개월 이상 데이터 | 모바일·PC를 구분. 장르별 비교는 제공되지 않음. |
| E01: Benchmarks Hub | 2026-11 스냅샷; D30만 2026-10 | 글로벌 모바일·MAU 10,000 이상, 월별 재구성·통상 약 5,500개; 수익 지표는 선택 보고 약 1,800개 | 소규모 베타를 대표하지 않음. D30 최신 2개월은 잠정치. |

E01에서 추출한 수치는 다음과 같다. 백분율은 0~100 단위이며 ARPDAU는 USD/DAU다.

| 지표 | P25 | P50 | P75 | P95 | 관측 기준 |
|---|---:|---:|---:|---:|---|
| D1 유지율 | 12.56% | 20.33% | 28.02% | 40.36% | 2026-11 |
| D7 유지율 | 2.01% | 3.78% | 7.00% | 15.81% | 2026-11 |
| D30 유지율 | 0.38% | 0.80% | 1.80% | 6.63% | 2026-10 설치 코호트; 잠정 |
| ARPDAU | $0.0013 | $0.0101 | $0.0718 | $0.6123 | 2026-11; 선택적 수익 보고 표본 |

이 표는 출시 합격선이나 냠냠의 매출 예측이 아니다. 해당 지표별 게임 분포의 위치이며, 같은 P75라도 지표마다 같은 게임을 뜻하지 않는다. 분위수끼리 곱하거나 더해 플레이 시간·매출·LTV를 계산하지 않는다. 우리 게임의 관측값이 없으면 위치나 개선 폭을 채우지 않는다.

### 추가 게임 사례를 적용하는 방법

**Hill Climb Racing 2(E03):** 플레이 영상에서 신규 유저의 첫 점프 실패를 발견하고 초기 점프 속도를 늦췄다. 완료율과 D0 유지율 개선과의 상관관계가 보고됐지만 개선 폭은 공개되지 않았다. 냠냠에서는 첫 소환·배치·합성의 실패 지점을 관찰한 뒤 속도와 설명 시점을 바꾸는 실험의 근거로 사용한다. 출처는 2021년 인터뷰 연구로 전문가 5명·개발사 12개를 포함하며, 개별 게임의 통제 실험 원자료는 없다.

**Heroes of Warland(E04):** 튜토리얼 없는 빌드를 신규 관찰자에게 먼저 보여 주고 이해하지 못하는 지점을 확인한 뒤 설명을 반복 수정했다. 벤더·개발사는 최종 튜토리얼 통과율 90%와 정성적 D1 개선을 보고했다. 기준 통과율·기간·분모·통제군·D1 개선 폭은 공개되지 않았다. 내부 숙련자만으로 적응성을 판단하지 않고 실제 신규 유저를 관찰하는 방식에 적용하며, 이 수치로 상업적 성공이나 냠냠의 효과 크기를 예측하지 않는다.

12개 게임 사례는 **Brawl Stars, Clash Royale, Royal Match, MONOPOLY GO!, Candy Crush Saga, Pokémon TCG Pocket, Honkai: Star Rail, CookieRun: Kingdom, Lucky Defense, Subway Surfers, Hill Climb Racing 2, Heroes of Warland**다. Candy Crush·CookieRun의 IP 전체 지표는 해당 게임의 맥락 자료로만 기록했다. **Squad Busters는 S01의 실패·한계 검토이며 성공 사례 수에 포함하지 않는다.** 12개 모두가 동일한 수준의 상업 성과나 인과 증거를 가진다는 뜻도 아니다.

### 플랫폼 정책과 현재 구현을 구분하기

E05의 조건은 **2023-11-13 이후 생성된 Google Play 개인 개발자 계정**에 적용된다. 12명 이상이 신청 직전 14일 이상 연속 opt-in 상태여야 하며, 이후 프로덕션 접근을 신청하고 검토받는다. 부족한 실제 참여 때문에 추가 테스트가 필요할 수 있으나, 공식 조건을 임의의 매일 플레이 횟수로 바꾸지 않는다. 계정 유형·생성일은 이 조사에서 확인되지 않았고, 웹 베타 배포 요건과도 구분한다.

E06은 **구매로 무작위 가상 아이템을 제공하는 경우** 구매 전과 구매에 가까운 위치·시점에 확률을 명확히 알리도록 요구한다. 이 외부 정책은 우리 코드의 구현 검사 결과가 아니다. 기존 확률 표시가 있는지에 대한 확인, 표시된 확률의 정확성, 최소 보장 등급 문구 보완은 각각 별도 검토 항목이다. 정책 자료만으로 기존 확률 표시가 없다고 쓰거나 준수 완료를 선언하지 않는다.

이후 같은 URL을 다시 조회하면 기존 행에 갱신 근거를 붙이고 새 출처로 중복 계산하지 않는다. 새로운 URL은 별도 ID·조회일·기간·범위와 함께 추가한다.

검증: **38개 행·38개 고유 URL·중복 0개**, 현행 조회 15개·과거 자료 23개. 수치가 있는 출처 26개에 정량 항목 73개가 있으며, 이 중 표본 크기·정책 조건은 성과 지표와 구분했다. 같은 수치 배열의 길이 일치, 수치 없는 행의 빈칸, UTF-8 BOM CSV 재읽기와 JSON 파싱을 확인했다. 별도 월간 표는 4개 지표·16개 분위수 행이며 각 지표의 분위수 순서와 값이 일치한다. 기존 32개 행의 데이터는 O16의 오래된 후속 추가 안내를 현재 E01/E02 참조로 바꾼 것 외에는 유지했다.
