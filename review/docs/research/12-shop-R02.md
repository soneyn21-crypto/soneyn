# 12 플랫폼·서비스기술부 · 유료 상점·구매 시스템 독립 설계 R02
2026-12-09 KST · T-20261207-008 · 대표 직접 지시 반영 · 작성: 12 플랫폼·서비스기술부
상태: **독립 기술 의견 / 합의 전 후보**. 게임 코드·Play 상품·실결제·유료 SDK·서버·AAB 변경 없음. Claude D03는 여러 입력 중 한 표로 대조했다.

## 0. 조사 근거와 증거 경계
### 내부 입력 직접 확인
- 대표 원칙·전원 합동 검수: library/00_스튜디오_운영/합동검수_관문_규칙.md 및 decisions/T-20261207-008-20261209-joint-review-R01.md.
- Claude 통합 명세: library/20_통합설계/D03_유료서비스_상점_명세.md. 이 파일은 상점·상품·VIP·환불·베타·구매흐름의 설계 초안이며, 자체 문서에 가격/수량/상품과 VIP 문턱을 '합의 필요'라고 명시한다. 대표가 '의견 한 표'로 지정했으므로 최종 결정으로 승격하지 않는다.
- 07 독립 의견: research/07-shop-R02.md. 5단계 VIP, 3만 원 상한, mock namespace, 고지·환불 UI·결제 상태. 15 독립 의견: research/15-shop-R02.md. 8단계 VIP·브랜드/운영 원칙. 14 파일럿·R06 지갑 169~202, 12-social-backend-R01.md도 대조했다.
- 15-shop-R02는 최초 작성 당시 D03 미확보라고 적었지만, 본 R02 작성 시점에는 D03 실문서를 찾아 직접 대조했다. 07 문서는 D03를 읽고 추가 교차표를 기록했다. 이 문서에서 각 자료를 독립된 표로 취급한다.

### 현재 구현 확인
- 비공개 src/live/README.md는 v36이며 STATUS는 v62 게시 보고를 가리킨다. v36을 최신 상점 정본으로 취급하지 않는다.
- 공개 soneyn21-crypto/nyamnyam main의 app/sw.js는 nyamapp-v64 캐시를 사용한다. 공개 app/data.js의 PRODUCTS는 auto_pack/x3/noads/x3_noads 후보를 보유하지만 price=null이다. app/game.js의 grantProduct는 로컬 grantEnt 경로다. app/home.js의 SHOP은 무료 뽑기권·진주/보석 교환·기존 스킨 상품을 로컬 M 상태로 처리하고, gachaPanel은 클라이언트에서 rollGacha 후 saveMeta를 호출한다. app/save.js는 localStorage/R05 보호 계층이다. 이 코드에는 실제 Play Billing·서버 구매검증·서버 영수증 원장이 확인되지 않았다.
- 이 코드는 v64 공개 앱 소스 확인이며, private 최신 beta 전체가 동일하다고 단정하지 않는다. 공개판의 파일/해시가 현재 배포판과 동일한지 독립 확인하지 않았다. 실제 기기 결제/환불 샌드박스는 미실행.

### 결론의 증거 구분
- 확인 사실: 현재 확인한 코드에는 price=null 상품 정의와 로컬 grant/store가 있고, TWA에 연결된 실결제/서버 영수증 구현은 확인되지 않는다.
- 제안: 아래 adapter·원장·VIP·오류 상태·상품 유형은 R02 설계 후보.
- 미확인: 실제 Play Console 상품 등록 상태, merchant 계정, TWA의 Digital Goods API 동작, 최신 AAB의 Billing Library, 서버/계정/복구 인프라, 정식 SKU·가격, 법무 최종 문구.

## 1. 12부서 독립 결론
1. **베타 모의 구매와 정식 결제는 분리된 adapter**로 구현한다. 베타 버튼은 확인 직후 0원 모의 주문을 원자적으로 기록하고 요청된 상품만 지급한다. Google 결제창/Play API/실제 청구를 호출하지 않는다.
2. 정식 Android TWA는 Chrome Digital Goods API + Payment Request API를 통해 Google Play Billing을 호출하고, 서버가 purchaseToken을 검증한 뒤 원장 기록과 지급을 확정한다. TWA 외부(카카오톡 인앱 브라우저/일반 웹)에서는 정식 유료 구매를 노출하지 않는다.
3. 구매 원장, 지급 원장, 유료/무료 재화 lot, 영수증, VIP 적립, 환불/회수는 서버 권위. localStorage나 클라이언트의 M/PRODUCTS 값만으로 정식 유료 권리를 만들지 않는다.
4. 기존 M.gem은 모두 무료 다이아로 매핑하는 D03 방향에 기술적으로 동의하되, 원래 저장 키/기존 수량/소유 기록을 보존하고, 유료 다이아는 구매별 별도 lot으로 관리한다. 기존 저장을 유료 재화로 재해석하지 않는다.
5. 유료 다이아 또는 유료 패키지에서 나온 뽑기권이 확률형 뽑기에 사용되면, 현행 로컬 rollGacha만으로는 정식 판매를 열 수 없다. 유료 재화 차감·확률·천장·결과를 서버 한 트랜잭션으로 처리하거나, 유료 재화의 확률형 사용처를 차단해야 한다.
6. VIP는 07의 5단계·누적 순결제 3만 원 상한안을 12의 선호안으로 제출한다. 전투력/재화/확률/입장권/고객지원 우대 없음. D03의 8단계·50만 원 상한, 15의 8단계·20만 원 상한보다 짧고 명료한 인정 체계가 대표의 '과금 격차 회피'와 더 맞는다. 문턱/보상은 03·15·대표 합의 전 미확정.
7. '한 번이라도 사용 시 모든 환불 불가'는 약관으로 확정하지 않는다. 가분적 미사용분, 디지털콘텐츠 제공 개시, 일부 소비 이익/비용, 표시·광고 불일치, 미성년자 취소 등은 SKU별로 16 법무가 판단해야 한다.
8. 광고 제거는 실제 광고가 존재하고 광고 도입 자체가 승인된 뒤에만 판매한다. 현재 광고가 없으면 SKU 숨김/비활성. 무료로 열려 있는 기능을 유료로 다시 잠그지 않는다.

## 2. TWA / Google Play 결제 기술 경로
### 2.1 공식 구조
Google 공식 TWA 안내는 Play 배포 앱의 디지털 상품/구독은 Google Play Billing을 사용하고, TWA에서는 Digital Goods API가 SKU/구매 권리를 조회하며 Payment Request API가 Play 결제 흐름을 시작한다고 설명한다. Digital Goods API는 Chrome이 PWA를 TWA 안에서 실행할 때 지원되며 Chrome 101 이상이 기준으로 안내되어 있다. 공식 안내: https://developer.chrome.com/docs/android/trusted-web-activity/receive-payments-play-billing
- Bubblewrap 프로젝트는 Play Billing 기능을 활성화하고, Play Console에 상품 SKU를 등록하며, 정상 Digital Asset Links와 Play listing/test track이 필요하다.
- 2026-12-09 기준 GoogleChrome Android Browser Helper의 공식 migration 문서는 Bubblewrap CLI 1.25.0이 Billing dependency 1.2.0(Play Billing Library 8.3.0) 기본값과 targetSdk 36을 제공한다고 안내한다. Billing Library 8 이상은 2026-08-31 이후 신규 앱/업데이트의 제출 기준이다. 공식 자료: https://github.com/GoogleChrome/android-browser-helper/blob/main/playbilling/docs/play-billing-library-8-migration.md
- 실제 생성된 AAB의 Gradle dependency tree·merged manifest·targetSdk/minSdk·Billing artifact를 확인해야 한다. 문서의 버전 제안만으로 현재 빌드가 충족한다고 말하지 않는다.

### 2.2 구매 API 경계
- 초기화: TWA 안에서 window.getDigitalGoodsService('https://play.google.com/billing')가 성공하는지 확인. 지원되지 않으면 정식 구매 버튼을 비활성화하고 상품/가격만 안내한다. API 미지원 브라우저에서 외부 결제 URL로 우회하지 않는다.
- 가격: Digital Goods API getDetails()가 반환한 Play 상품명·설명·현지화 가격·통화를 화면에 표시한다. Play Console 실제 가격과 다른 임의의 정가/할인가를 결제 버튼에 고정하지 않는다.
- 구매: Payment Request API의 supportedMethods에 https://play.google.com/billing, data에 SKU를 넣어 결제 요청. 응답 purchaseToken을 즉시 서버로 전송한다.
- 확정: 서버가 Google Play Developer API로 토큰/상품/패키지/구매 상태/계정 연결을 검증하고, 원장과 지급을 커밋한 뒤 acknowledge/consume한다. 그 후에만 PaymentResponse.complete('success')와 성공 연출을 표시한다. 서버 검증/지급이 끝나지 않았으면 성공으로 보이지 않는다.
- 기존 구매: Digital Goods API listPurchases()는 미소비 일회성 권리/진행 중 구독을 확인하는 데 사용하고 서버 권리와 대조한다. Play Billing Library 8 전환 후 Android Browser Helper 1.2.0은 listPurchaseHistory()를 빈 목록으로 돌려주므로, **전체 구매 내역은 반드시 자체 서버 원장에서 제공**한다. 공식 변경 근거는 위 Android Browser Helper migration 문서.
- 3일 안에 구매 확인/acknowledge하지 않으면 Play가 자동 환불·회수할 수 있으므로, 서버는 검증 후 지급을 원자적으로 커밋하고 즉시 acknowledge/consume을 재시도한다. Play의 토큰/환불 상태를 주기적 조회·RTDN으로 반영한다.

### 2.3 브라우저별 정책
| 실행 환경 | 베타 | 정식 |
|---|---|---|
| Google Play TWA + 지원 Chrome + Billing service | 모의 구매만(실제 Billing API 호출 0) | Play Billing adapter |
| Chrome/Safari 일반 브라우저 | 모의 구매만 | 정식 결제 비활성/내역 조회는 계정 로그인 후 허용 범위만 |
| 카카오톡 인앱 브라우저 | 모의 구매만, 저장이 막히면 성공 저장 불가 안내 | 정식 결제 비활성. Chrome/Safari/TWA 이동 안내만 |
| 오프라인/저장 차단 | 모의 구매는 지속 저장 가능 여부 확인 후만, 실패 시 지급 성공 표시 금지 | 실제 구매/유료 소비/복원은 온라인 연결 필요. 전투는 기존 오프라인 유지 |

TWA에서만 Digital Goods API가 지원될 수 있으므로, 카카오톡 웹뷰를 Play 결제 가능 환경으로 간주하지 않는다. 베타의 '실제 결제 없음'과 정식의 'Play 결제 가능'은 build environment에서 분리한다.

## 3. 구매 adapter 및 환경 분리
### 3.1 공통 계약
화면은 결제 제공자를 직접 호출하지 않고 아래 개념의 PurchaseAdapter만 호출한다.
- getCatalog(): product_id·catalog_version·상품 유형·구성·표시 자격 반환
- getPrice(product_id): 베타는 기준가(가안), 정식은 Play의 현지화 가격 반환
- startPurchase(product_id, request_id): 구매 시작, 취소, 대기, 확인 중, 실패, 지급 완료를 구분
- restorePurchases(): 정식 비소비 권리/구독은 Play와 서버 대조. 소모성 다이아는 서버 계정 원장에서 복원
- getPurchaseHistory(): 서버 원장으로 실제/모의 내역 구분
- requestRefund(purchase_id): 실제 정식 구매만 Play/운영 환불 절차로 연결. 베타 기록은 환불 대상 결제가 아님.

### 3.2 BetaMockAdapter
- 실제 청구액은 항상 0원. 화면에는 작은 고정 배지 '베타 · 실제 결제 없음'을 상점/상세/구매확인/완료/내역에 유지하고, 확인창에는 '기준가(가안) ○원 · 실제 청구 0원'을 함께 쓴다.
- 정상 흐름: 구매확인 → 모의 주문ID 발급(BETA-SIM-...) → 동일한 원장/지급 경로로 아이템 지급 → 모의 영수증 저장 → VIP 모의 경험치 적립. 대표 예시 다이아 100개 상품이면 클릭 후 100개만 지급하고 실제 결제 0원.
- mock transaction, mock wallet, mock entitlements, mock VIP spend는 production entitlement/receipt와 물리적으로 분리한다. 베타 원장에 PLAY purchaseToken/GPA 주문번호를 생성하지 않는다.
- 현재 localStorage 앱에서 베타 원장은 기존 M 메타와 R05 안전 저장 경로를 이용해 한 번의 메타 커밋으로 주문·잔액·권리를 함께 기록하는 후보를 권장한다. 별도 키 여러 개에 나눠 기록해 '주문은 성공했지만 잔액은 미지급' 또는 '잔액은 지급됐지만 중복 주문'이 생기지 않게 한다. 기존 fdfbqa2_/fd 계열 키·저장 형식·기존 기록을 바꾸거나 삭제하지 않는다.
- saveMeta/writeMetaSafe 실패, SAVE.ro/locked, 충돌·손상, __PK_MEMSTORE처럼 영구 저장이 보장되지 않는 상태에서는 영구 모의 구매 성공을 표시하지 않는다. '이 브라우저는 기록을 남길 수 없어 테스트 구매를 저장하지 않았어요'로 중단한다. 메모리에서만 지급한 뒤 사라지는 것을 구매 완료라고 꾸미지 않는다.
- 베타 데이터는 mock namespace에만 저장한다. 정식 전환 시 mock 구매 내역·mock 잔액·mock entitlements·mock VIP 경험치는 정식 권리로 승격하지 않는다. 기존 정상 플레이 진행/기존 M.gem/유닛 소유·저장 데이터는 별도 승인 없이 초기화하지 않는다. 최초 구매 확인과 VIP 화면에 '베타 모의 구매와 VIP 경험치는 정식 출시 때 초기화되며 실제 결제/정식 권리가 발생하지 않습니다'를 표시한다.

### 3.3 PlayTwaAdapter
- BetaMockAdapter와 별도 production build artifact. 쿼리 파라미터/localStorage/사용자 설정으로 실제 결제 모드를 켜지 않는다.
- 정식 구매는 TWA에서만 활성화. 결제 token을 client log/분석/오류 보고에 남기지 않고 TLS로 서버 전송한다.
- 서버 응답의 transaction state·entitlement snapshot을 받아 UI에 반영. 앱 종료/재시작/네트워크 끊김 시 동일 purchaseToken/request_id로 상태를 재조회하고 새 주문을 만들지 않는다.
- 서버 비밀키·Play service account credential을 웹 코드/공개 저장소에 넣지 않는다.

## 4. 거래 원장과 데이터 모델
모든 가격은 정수 금액 또는 Play가 반환한 amount micros와 currency로 저장한다. 부동소수점 금액 금지. 상품 구성은 purchase 시점의 catalog_version/grant_plan_version을 스냅샷으로 보존한다. product_id는 Play 등록 뒤 변경할 수 없으므로 의미가 달라지면 새 ID를 발급하고 과거 ID는 유지한다.

| 테이블 | 주요 필드·제약 | 목적 |
|---|---|---|
| product_catalog | product_id PK, catalog_version, product_type, grant_plan_version, active, repeatable, region, legal_copy_version | SKU와 구매 당시 구성/고지 버전 |
| purchase_attempts | request_id UUID unique per account, account_id, profile_id, environment, product_id, state, created_at, expires_at | 중복 탭/재시도 동일 주문 처리 |
| store_transactions | purchase_token_hash UNIQUE, encrypted_purchase_token, store, package_name, product_id, account_id, store_order_id, price_micros, currency, purchased_at, purchase_state, ack_state, consume_state, refund_state | Play 원본 거래 검증 |
| mock_transactions | mock_order_id UNIQUE, profile_id, product_id, reference_price_krw, charged_amount=0, mock_state, created_at | 베타 모의 거래만 보관 |
| purchase_lines | purchase_id, line_no, item_id, qty, grant_kind, grant_plan_version, source_lot_id, consumed_qty | 번들 구성품과 사용 여부 추적 |
| grant_ledger | grant_id, account_id, purchase_id, grant_key UNIQUE, item_id, qty, grant_state, created_at | 지급 1회 보장 |
| wallet_lots | lot_id, account_id, currency_id, source_type(free/paid/bonus/mock), source_purchase_id, granted_qty, remaining_qty, consumed_qty, created_at | 무료/유료 다이아 구매별 lot |
| wallet_ledger | wallet_tx_id, account_id, currency_id, delta, source_type, source_id, request_id UNIQUE, created_at | 잔액 증감의 append-only 원장 |
| entitlements | account_id, entitlement_id, product_id, source_purchase_id, starts_at, ends_at, status, version | 영구 외형/기간제 패스/광고 제거 권리 |
| scheduled_grants | grant_id, entitlement_id, grant_day, item_id, qty, state, unique(entitlement_id,grant_day,item_id) | 꿀단지/기간 지급의 중복 방지 |
| milestone_claims | account_id, product_id, milestone_id, proof_event_id, grant_id UNIQUE | 성장 패키지 단계별 보상 1회 |
| vip_ledger | account_id, event_id UNIQUE, source_type(paid/refund/mock), purchase_id, amount_krw, vip_delta, created_at | VIP 적립/환불 정정 |
| refund_cases | case_id, purchase_id, request_at, reason_code, sku_policy_version, supplied_lines, consumed_lines, eligible_amount, status, reviewer, decision_at | SKU별 청약철회/환불 기록 |
| transaction_events | event_id, purchase_id, old_state, new_state, source, idempotency_key UNIQUE, created_at | 거래 상태 감사 이력 |
| paid_draws | draw_id, account_id, purchase_source_id, ticket_source, odds_version, pity_before, pity_after, result_id, created_at | 유료/간접 유료 확률형 결과 원장 |

### 4.1 계정 연결
- Digital Goods API 자체는 게임 계정의 소유권을 정하지 않는다. Play purchaseToken과 서버 account_id를 연결해야 한다.
- 소모성 다이아는 Play에서 consume 후 listPurchases에 남지 않으므로, localStorage-only 계정으로는 재설치/기기 변경 후 잔액을 안정적으로 복원할 수 없다. **정식 첫 소모성 유료 상품 구매 전 복구 가능한 서버 계정 연결**이 필요하다. 익명 서버 계정→Google 연결 방식은 research/12-social-backend-R01.md와 일관되게 제안하되, 실제 강제 시점/가입 UX는 대표·web-claude·16 합의가 필요하다.
- obfuscatedAccountId/profileId는 서버 UID에서 만든 비식별 값으로 전달하고 이메일/이름/비밀번호를 결제 로그에 넣지 않는다. 다른 계정에서 이미 연결된 purchaseToken은 자동 병합하지 않고 복구 심사로 보낸다.

### 4.2 멱등성과 권위
- purchaseToken hash는 unique. 동일 토큰 재전송은 기존 transaction 결과를 반환하고 지급을 반복하지 않는다. orderId는 표시/검색 값이지 유일성 키로 쓰지 않는다.
- grant_key는 purchase_id + line_no + recipient/account 기준 unique. VIP 적립도 purchase_id당 1회.
- client request_id는 동일 요청 재시도에 유지한다. 같은 request_id에 다른 SKU/구성/금액이 들어오면 409 거부.
- 서버에서 상품·수량·가격·계정·지급 구성을 결정한다. 클라이언트가 보내는 price/qty/grants/owned flag는 권위로 사용하지 않는다.
- 지급은 purchase verification + wallet/entitlement grant + ledger commit이 한 DB transaction. 커밋 후 ack/consume. ack 실패는 지급 취소가 아니라 ack 재시도 대기이며, 이미 지급한 구매를 다시 지급하지 않는다.

## 5. 상품군별 플랫폼 처리 계약
아래 SKU는 D03 후보 ID/구성의 플랫폼 매핑이다. 가격·수량·가치·보상은 03, 그림/문구는 디자인/07, 법정 고지는 16, 운영 기간은 15가 합의해야 한다.

| 상품군 | D03 후보/Play 유형 | 서버 지급·복원 | 12 판단 |
|---|---|---|---|
| 다이아 충전 6단계 | dia_12/60/120/300/590/990 · 반복 소모성 1회 상품 | 구매별 paid wallet lot. 지급·소비·환불 provenance 보존. 복원은 서버 계정 원장 | 구현 가능 후보. 03 가격/수량 미확정 |
| 첫 충전 보너스 | 각 충전 SKU와 별도 bonus line | account_id + bonus_rule_version unique. 중복 결제/복원으로 재지급 금지 | 첫 충전 기준(첫 SKU별/전체 첫 결제) 03 합의 필요 |
| 첫 만남/시작 패키지 | start_1200/start_6600 · 계정당 1회 상품 | account-level eligibility + grant_ledger unique. 기존 보유 외형 대체 보상은 구매 전 공개·고정 | D03 후보; 중복 구성/기존 무료 권리 확인 필요 |
| 30일 꿀단지 | monthly_30 · 자동갱신 없는 일회성 30일 상품 | 즉시분 + 30일 scheduled_grants. 미접속 일분은 적립, KST 기준 서버 시각. 종료 후 수령 유예는 15/16 합의 | 초기엔 구독이 아닌 30일 패키지 권고 |
| 시즌 패스 | pass_s{season} · 시즌별 1회 상품 | 시즌ID·단계·무료/유료 트랙·소급 해금·claim unique. 종료 뒤 우편 유예 | 자동갱신/구독 아님. 시즌별 구성 snapshot |
| 성장 응원 상자 | growth_9900 · 계정당 1회 | milestone_claims + 검증된 진행 이벤트 | **현행 local M.best/최고 라운드만으로 유료 보상 지급 반대.** 클라이언트 저장값은 조작 가능. 서버 검증 이벤트를 만들거나 고정 즉시 지급 상품으로 재설계할 때까지 판매 보류 |
| 탈것·날개·외형 | SKU별 permanent entitlement | 영구 entitlement, restore. 미리보기는 소비/장착/지급 없이 임시 렌더 | 새 외형은 능력치 0. 기존 능력치 있는 탈것/날개/스킨을 외형 전용으로 둔갑 금지 |
| 광고 제거 | noads · 영구 비소모 권리 | 광고가 실제로 존재할 때만 entitlement 적용 | 현재 광고/SDK가 확인되지 않으므로 SKU 비활성. 광고 도입 자체는 대표 별도 승인 |
| 한정·시즌 상품 | SKU별 one-time, 유효기간 | server UTC/KST window, 수량/기간 한정 실제 값, 구매 후 권리는 상품 조건대로 | 가짜 타이머/가짜 희소성 금지. 종료 뒤 복각 정책은 15/03 |
| VIP | 구매 SKU 아님. verified spend에서 계산 | vip_ledger·tier version·refund adjustments | 구매/XP 직접 판매 금지, 10절 참조 |

### 5.1 재화 분리와 기존 저장 호환
- D03의 기존 M.gem 잔액을 무료 다이아로 매핑하는 방향에 동의한다. 단, 기존 JSON 필드/키를 삭제·재해석하지 않고 구버전 M.gem은 free_diamond로 읽는다. 기존 무료 잔액을 유료 잔액으로 전환하지 않는다.
- 정식 paid_diamond는 서버 wallet_lots에 구매별로 저장한다. UI는 '다이아 합계 / 유료 / 무료'를 분리해 보여 주되, 원장과 실제 잔액이 일치할 때만 표시한다.
- 소비 순서 후보: 무료 다이아 우선, 유료 다이아는 오래된 lot FIFO. 이는 유료분을 최대한 보존하고 환불 잔여량을 정확히 계산하려는 D03 방향이다. 03/16이 경제·법률상 최종 확인.
- paid diamond 소비는 온라인 권위 트랜잭션. 오프라인 상태에서 paid wallet을 사용해야 하는 행동은 비활성/보류하고 무료 잔액만 기존 오프라인 경로로 사용한다. 서명된 제한 예산/오프라인 이중지출 방지 체계가 별도 설계되기 전에는 유료 잔액을 localStorage에서 차감하지 않는다.
- 베타 mock paid diamond는 production wallet과 별도 betaMock wallet. 정상 베타 환경에서 기존 M.gem 무료 잔액을 먼저 쓰고 부족분을 mock paid lot에서 쓰는 흐름을 테스트할 수 있다. 실제 정식 잔액으로 자동 이관하지 않는다.

## 6. 구매 상태·실패·복구 UX의 플랫폼 계약
| 상태 | 지급 | 플레이어 메시지/동작 |
|---|---|---|
| CREATED | 0 | 구매 확인 준비. 연타 방지 |
| STORE_PENDING | 0 | 결제 대기. 결제 완료 전 지급 없음, 재결제 유도 없음 |
| PURCHASED_UNVERIFIED | 0 | 결제 확인 중. 앱 종료 가능, 같은 주문 복구 |
| VERIFIED | 0 until grant commit | 서버 구매 확인 완료, 지급 처리 중 |
| GRANT_COMMITTED | 지급 1회 | 영수증/지급 내역 반영 후에만 구매 완료 연출 |
| ACK_PENDING | 이미 지급된 경우 추가 지급0 | 확인 절차 마무리 중. 다음 실행에서 ack 재시도 |
| CANCELED | 0 | 구매 취소. 기존 게임 진행 유지 |
| FAILED / UNKNOWN | 0 until server resolves | 원인/결제 상태 확인. 불명확하면 재결제 대신 구매 내역/복원 |
| REFUNDED / REVOKED | SKU별 승인 범위만 회수 | 실제 환불/회수 범위와 상태를 영수증에 기록 |
| DISPUTED / REVIEW | 자동 지급/회수 보류 | 고객지원으로 연결, 새 주문 금지 |

- 앱 종료/네트워크 끊김: 결제창이 성공했으나 서버 응답을 못 받으면 purchaseToken을 동일 주문으로 재조회. 새 purchase_request_id를 만들지 않는다.
- 중복 탭: 화면 버튼 disabled는 UX 보조일 뿐, 서버 unique/idempotency가 최종 방어.
- PENDING: Google 결제 대기 상태에서는 지급하지 않는다. 결제가 PURCHASED로 바뀌었을 때 서버가 처리.
- 재설치/기기 변경: 비소비 권리·구독은 Play listPurchases와 서버 entitlement 대조. 소모성 다이아는 server account wallet restore. 구매 내역 전체는 server purchase_history에서 제공.
- 서버 응답 후 성공 연출: grant commit 후 한 번, 2.5초 이하, 즉시 skip, 구매 금액/상품에 따른 차등 연출 없음. 지급 전 폭죽/성공음 금지. 연출은 권리를 생성하지 않는다.
- receipt 화면: 실제 Play order id 일부 마스킹, product name/실결제액/통화/시간/상태/구성/지급 수량/잔액·소비 provenance/환불 상태. 구매 token·결제수단·개인 인증정보 노출 금지. 베타는 BETA-SIM-...과 기준가(가안)/실제 청구 0원/모의 지급을 구분.
- 구매 내역은 설정 첫 화면과 상점 하단 2탭 이내. 실제 Google Play 주문 영수증을 임의 생성하지 않는다.

## 7. 환불·청약철회 시스템 (기술 기록, 법무 확정 아님)
### 7.1 법률상 설계 입력
2026-12-09 공식 국가법령정보센터 기준, 전자상거래법은 통상 서면 수령/공급 시점 기준 7일 청약철회, 디지털콘텐츠 제공 개시 예외와 가분적 콘텐츠의 미제공 부분 예외, 예외 적용 시 명확한 표시 및 시험사용 등 조치를 규정한다. 표시·광고 또는 계약과 다르게 이행된 경우 별도 3개월/인지 후 30일 규정이 있고, 청약철회에 따른 디지털콘텐츠 환급은 법정 기산점부터 3영업일 기준이다. 일부 사용/소비에 따른 이익·비용 청구 조항도 있어 '한 번이라도 사용하면 모든 상품 환불 불가'라는 단일 문구로 축약하면 안 된다.
- 전자상거래법 제17조: https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029561577
- 전자상거래법 제18조: https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1034118963
- 민법 제4·5조(성년 19세, 미성년자 법률행위에 법정대리인 동의): https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031397911
이 요약은 법률 자문이 아니다. 디지털 재화별 적용/예외/플랫폼 환불 우선순위는 16 법무가 실제 사업자/상품/대상연령을 반영해 최종 문구를 확정해야 한다.

### 7.2 12 기술 요구
- 구매마다 SKU 정책 버전, 구성 라인, 실제 지급, 각 라인의 수령/사용/잔량, 다이아 lot 원천, 뽑기권 사용, 외형 미리보기/장착, 패스 보상 수령, 월정액 지급 날짜를 기록한다.
- 환불 판정은 상품별 policy matrix로 분기. 다이아(가분 잔량), 패키지(구성품별), 30일 상품(기간/일별 제공), 패스(단계별 제공), 성장팩(검증 milestone별), 영구 외형/기능(제공 개시·미리보기·장착 등), VIP 선물(이미 지급된 외형)마다 16의 결론을 적용한다.
- 일부 사용/제공이 있어도 전체 주문을 무조건 환불 불가로 처리하지 않는다. 미사용·미제공 부분과 법정 예외를 별도로 계산할 수 있게 원장을 보존한다.
- 환불 승인/Play voided/refund event 수신 시 transaction_events에 기록, 해당 purchase source에서 아직 남아 있는 유료 lot/미사용 entitlement만 16이 정한 범위로 회수. 이미 소비한 유료분/받은 외형/다른 구매/무료로 획득한 M.gem을 임의로 차감하지 않는다. 잔액 음수·다른 계정/구매의 자산 상계 금지.
- 환불된 구매의 VIP net spend는 차감하고 tier를 재계산한다. 이미 지급한 VIP 외형을 회수할지/보존할지는 D03·07·15 의견이 다르므로 16의 법률 검토와 대표 합의 전 자동 회수하지 않는다. 이 경우 VIP tier 상태와 실제 보유 장식 권리를 별도 필드로 유지한다.
- 환불 요청 시점, 구매 당시 고지 버전, 상품 상세 확인, 디지털 콘텐츠 제공 개시 시점, 시험사용 제공 여부, 실제 사용 내역을 분쟁 증빙으로 보관한다. 토큰/개인정보/미성년 증빙은 접근 제한 및 보존기간을 별도 확정.
- Play refund는 Play 플랫폼 요청 경로와 서버 환불/voided 상태를 동기화한다. 게임 내 정책 문구가 Google Play 환불 가능성을 제한하는 것처럼 보이지 않게 한다.
- 5분 내 취소/일 1회 같은 내부 간편 취소는 법정 권리를 축소하는 대신 기능할 수 없다. 07이 지적했듯, 5분 보장은 서버에서 동일 거래가 미사용/미전환임을 증명할 때만 추가 편의 기능으로 제안하고 법무 합의 후 구현한다.

## 8. 확률형 아이템과 VIP의 간접 과금 영향
- Google Play Payments 정책은 구매로 무작위 가상 아이템을 받는 구조에 대해 구매 전에, 구매와 가깝고 적시에 확률을 명확히 공개하도록 요구한다. https://support.google.com/googleplay/android-developer/answer/9858738?hl=en
- 한국 게임산업법/시행령은 적용 대상 확률형 아이템의 모든 결과 종류·등급·성능, 합성/변경 결과, 한정 총수·기간, 이용 상태에 따른 확률 변화, 보장 조건 등을 게임 내 구매/조회/사용 화면과 검색 가능한 홈페이지에 표시하도록 구체화한다. 광고·선전물 표시도 규정된다. 시행령 별표 3의2: https://www.law.go.kr/flDownload.do?bylClsCd=110201&flSeq=154666293
- 따라서 다이아 충전만 판매하는 것과 다이아로 고급 뽑기권을 살 수 있게 하는 것은 다른 위험이다. 유료 다이아, 유료 패키지 속 진주/뽑기권, 유료 다이아로 교환 가능한 티켓 등 간접 연결을 포함해 16이 표시 범위를 확인한다. 면제 여부를 확정하기 전에는 모든 확률형 경로를 공개하는 보수적 설계.
- **정식 유료 뽑기는 서버 권위 RNG 전까지 판매 보류** 의견. 현재 app/home.js의 rollGacha는 클라이언트 실행이고, 현재 저장은 localStorage다. 이 상태에서 paid diamond/ticket을 써서 뽑으면 클라이언트 조작·재시도·계정 복제에 취약하다. 서버는 동일 트랜잭션에서 유료 lot 차감, 확률 버전, pity before/after, RNG 결과, 카드/중복 조각 지급을 기록해야 한다. 클라이언트는 결과 표시만 한다.
- 확률표는 게임 코드와 홈페이지가 같은 versioned probability data를 읽어야 한다. 03이 원본 확률, 11이 실제 draw path, 13이 조건별 재현, 16이 표시 범위를 확인한 뒤 공개한다. 20회 천장, 기대 횟수, 중복 환산, 개별 카드 확률은 실제 조건부 분포와 코드가 일치하는 경우에만 표시. 소수점 반올림으로 양의 확률을 0.0000%로 만들지 않는다.

## 9. 미성년자·보호자 결제 처리
- 민법상 성년은 만 19세이며, 미성년자의 법률행위는 법정대리인 동의가 원칙이고 무동의 행위는 취소될 수 있다. 단순한 '만 19세 이상인가요?' 자가 체크 하나를 보호자 동의 증빙으로 간주하지 않는다.
- Play Families/연령 대상, Google Play 가족 구매 승인, 국내 법정대리인 동의/취소권, 대상 연령 선택은 16 법무·15 브랜드·대표 결재 범위. 실제 앱에서 age status를 신뢰할 수 있는 방식으로 확인하기 전에는 unknown/minor account의 실결제와 VIP 구매 유도 비활성화를 권고한다. 성인 여부를 가장하는 체크박스만으로 결제 허용 금지.
- 미성년자 취소 요청은 별도 refund_case reason=MINOR_NO_GUARDIAN_CONSENT, 보호자 증빙 접근 제한, 구매/고지/동의 시점 기록. 디지털콘텐츠 사용 여부만으로 자동 거절하지 말고 16 법무 판단으로 전달한다.
- 베타는 실제 돈을 받지 않지만, 테스트 모의구매와 VIP XP가 정식 결제/정식 VIP가 아니라는 사실을 화면에 표시한다. 아동이 사용하는 지인 베타에서는 구매 유도 문구·랭킹·반복 팝업을 쓰지 않는다.

## 10. VIP / 멤버십 기술 및 정책 의견
### 10.1 실제 게임 벤치마크
| 실제 게임/공식 자료 | 공개된 구조 | 가져올 점 | 복제하지 않을 점 |
|---|---|---|---|
| 8 Ball Pool / Miniclip VIP Points (2026-04-15 업데이트) | 구매와 각 테이블 첫 링으로 VIP 포인트. Bronze/Silver/Gold/Emerald/Diamond/Black Diamond 6단계. 구매 시 포인트 적립량을 표시. 프로모션/미니게임 코인 보상 배수가 있고 환불로 포인트가 줄면 등급 강등 가능 | 구매 전에 포인트를 알려 주고, 실제 받을 수량/현재 등급을 투명하게 보여주는 점 | 코인 보상 배수, 지출에 따른 게임 자원 우대, 공개 경쟁. 공식: https://support.miniclip.com/hc/en-us/articles/360000639967-VIP-Points-8-Ball-Pool |
| Fishing Clash / Ten Square Games VIP Status | 특정 구매 또는 상점 선물로 VIP 포인트, 50단계, 단계별 1회 보상, 진행 바·혜택 목록. 영구 특전/전용 이벤트/추가 미끼, 일부 고활동 고객 계정관리자·VIP 채팅. 환불하면 포인트 차감 가능 | 단계 진행/이미 받은 보상/환불 정정의 명확한 표시 | 50단계 지출 사다리, 추가 자원·특별 도전·VIP 전용 고객지원과 특가로 서비스/전투 격차. 공식: https://tensquaregames.helpshift.com/hc/en/3-fishing-clash/faq/264-vip-status/ |
| Lords Mobile / IGG 공식 가이드 | VIP 15단계. 매일 로그인(연속 접속 최대 600점/일) 또는 VIP 점수 아이템으로 적립. VIP12에서 연맹 선물 일괄 수령. 일부 성 스킨은 이동속도·자원생산 보너스 | 무료 활동으로도 진행되는 별도 보상 track의 가능성 | 연속 로그인 압박, VIP 전투/생산 보너스. 공식: https://lordsmobile.igg.com/project/game_tool/index.php?action=play_content&cate=7&lang=kor |
| Supercell ID Rewards / Supercell | 게임·서비스 활동으로 포인트를 얻어 Brawl Stars/Clash of Clans/Clash Royale/Squad Busters의 스킨·아이템으로 교환 | 결제와 분리된 무료 활동/외형 감사 경로 | 추첨/외부 상점 유도는 냠냠에 도입하지 않음. 공식: https://supercell.com/en/news/id-rewards/ |
| EA Play | 월 구독, 게임 라이브러리·시험 플레이·회원 보상·10% 할인. 자동 갱신/가격을 공개 | 반복 결제와 일회성 30일 상품을 정확히 구분하고 갱신/해지 조건을 명확히 표시 | 자동 갱신을 VIP 유지 조건으로 두거나 혜택 만료 압박. 공식: https://www.ea.com/ea-play/member-benefits |

### 10.2 12 선호안: 5단계 감사 VIP, 최대 30,000원
이는 07의 5단계 안을 기술적으로 지지하는 12의 독립 선호안이다. D03·15와 차이가 있으며 대표/03/07/15/16 합의 전 미확정.
| 단계 | 누적 순확정 결제액(한국 원화 후보) | 확정 감사 보상 후보 |
|---|---:|---|
| VIP0 기본 | 0원 | 모두 동일한 기본 편의/지원 |
| VIP1 동행 | 1,000원 | 효과 없는 감사 스티커 |
| VIP2 모험 | 5,000원 | 효과 없는 프로필 테두리 |
| VIP3 수호 | 15,000원 | 효과 없는 로비 장식 |
| VIP4 별빛 | 30,000원 | 효과 없는 포즈/프로필 장식 |

- 계산 기준은 클라이언트가 제출한 가격이 아니라 서버 검증된 실제 순결제액. 한국 출시 초기에는 원화 정수 합산 후보. 글로벌 통화는 지역별 동등 문턱/환율 기준을 03/16이 정하기 전 계산하지 않는다.
- VIP 경험치는 상품으로 판매하지 않는다. 베타 모의 구매만 기준가(가안)만큼 beta_vip_spend를 적립하고 화면에 모의 경험치로 표시한다. 예: 기준가 1,200원 상품의 베타 모의 주문 → mock VIP +1,200, 실제 지출 0원. 정식 출시 시 beta_vip_spend·mock VIP 단계·mock reward는 초기화된다.
- 무료 플레이 성취로 VIP 순결제액을 늘리지 않는다. 대신 같은 수준의 외형/꾸미기/칭호를 얻을 수 있는 별도의 무료 모험 업적 경로를 둔다. 무료 업적을 유료 VIP 점수로 위장하지 않는다.
- 혜택은 외형·인정·선물만. 공격력/체력/치명타/소환확률/천장/입장권/전투 배속/웨이브·보상/재화·조각/무료 진주·다이아/뽑기권/빠른 고객지원/추가 덱 슬롯은 VIP 혜택에서 제외. 모든 기본 접근성·저장복구·고객지원 품질은 동일.
- VIP 표시 기본 OFF, 본인 프로필에서만 선택적으로 켠다. 결제액·랭킹·타인의 VIP 비교·다음 단계까지 남은 결제액·점멸 배너·만료/강등 카운트다운 없음. 전투 HUD·매칭 상대 화면에는 표시하지 않는다.
- 환불/오류 정정 시 VIP 순결제액을 원장으로 차감하고 등급을 재계산할 수 있게 한다. 이미 받은 외형 선물 회수 여부는 D03·07·15 의견이 미완이므로 자동 회수하지 않고 16/대표 합의 대기. 한 거래/복원/재설치/재처리로 XP·선물이 두 번 적립되지 않는다.
- D03 8단계/50만원, 15 8단계/20만원, 07 5단계/3만원은 서로 다른 후보. 12는 낮은 지출 상한과 외형만 제공하는 07 안을 우선 지지한다.

## 11. D03 · 07 · 15와 12 비교표
| 쟁점 | D03 Claude 안 | 07 안 | 15 안 | 12 독립 의견 |
|---|---|---|---|---|
| 다이아 | M.gem을 무료 다이아로 이름 매핑, 유료/무료 분리, 무료 우선·유료 FIFO | 조건부 동의, 실제 잔액과 일치 필수 | 원천·보유/권리 구분 | 동의 방향. 기존 M.gem/저장 보존, 유료는 server lots, 온라인 권위 |
| 충전/시작/패키지 | 6단계, 초회 2배, 시작팩 | 가격·가치·초회 보너스는 03/대표 미확정 | 과한 가격/가치 강조 반대 | SKU/원장 지원 가능, 가격/수량 결정 안 함 |
| 30일 상품 | 5,500원 후보, 자동갱신 없는 일회성, 미접속분 누적 | 방향 동의 | 수령/만료 압박 금지 | 동의. 구독으로 부르지 않고 30일 기간제 일회성 상품 |
| 시즌 패스 | 무료/유료 30단계, 28일, 늦은 구매 소급 | 방향 동의, 종료/claim 명확히 | 과도한 기간압박 금지 | server season/claim ledger 필요. 단계 건너뛰기 판매 금지 방향 |
| 성장팩 | M.best 라운드 milestone에 따라 지급 | 12 검증 요구 | 성장·무료 경로와 대조 | **현재 local M.best만으로 지급 반대**, 서버 검증 이벤트 또는 고정 즉시 bundle로 수정 |
| 확률형 상품 | 유료 다이아/진주/티켓으로 간접 유료 뽑기, 표/천장 | 데이터·법무·13 검증 후 | 지출격차/확률 신뢰 검토 | **서버 RNG/서버 pity 전 정식 유료 draw 보류** |
| 광고 제거 | noads 후보 | 실제 광고 없으면 판매 반대 | 광고 없는 상태에서 판매 금지 | 동의. 실제 광고·대표 승인 전 비활성 |
| VIP | 8단계/50만원, 무료활동 XP, 일부 재화·편의·외형 | 5단계/3만원, 효과0, 무료 경로 | 8단계/20만원, 비전투 보상 | 07 5단계/3만원 선호. D03의 재화·덱/고객지원 혜택 반대 |
| 환불 | 미사용/가분 부분·일부 지급·미성년 예외 초안 | 일괄 거절 반대, 12/16 정책 요구 | 실제 원장/권리/사용 여부 기록 | SKU별 provenance와 partial refund 데이터 제공. 법무 문구 확정은 16 |
| 베타 | 모의 지급, VIP mock, 출시 초기화 | mock namespace, 0원 표시 | 브랜드/고객 오인 방지 | 동의. mock ledger와 production ledger 절대 혼합 금지 |
| 구매 기록 | 구매 내역/복원/영수증 | 설정 2탭·모의 기록 구분 | 실제 거래/브랜드 응대 | 서버 원장 필수. DGAPI listPurchaseHistory 의존 금지 |

## 12. 13 QA에 전달할 재현/합격 시나리오
### BetaMock
1. 100 다이아 모의 상품 확인 → actual charged 0원, mock balance +100, mock VIP 기준가만큼 1회 증가, BETA-SIM receipt 1개.
2. 같은 버튼 연타/두 탭 동시 클릭/재시도 → mock order/grant/VIP가 모두 1회만.
3. saveMeta 실패, localStorage 차단, R05 read-only/locked/claim conflict, 강제 종료 각 경계 → 성공 배지/완료 연출/영수증 지급 완료 없음, 원래 게임 진행과 M.gem 보존.
4. beta→release build 전환 → mock 잔액/구매권/receipt/VIP를 정식 권리로 읽지 않음. 일반 저장 진행/기존 M.gem/유닛 소유는 보존.
5. 카카오톡 웹뷰/일반 Chrome → 베타 안내와 mock flow만. 실제 Play billing call 0회.

### Production Play sandbox (정식 전 별도 승인/실계정 테스트)
6. PurchaseToken 정상/이미 사용된 토큰/다른 계정 토큰/잘못된 SKU/변조 가격 → 권한 없는 지급 0.
7. PENDING/취소/결제 실패/PaymentResponse 성공 후 네트워크 단절/서버 timeout → pending은 지급0, 동일 token 재조회, 새 주문 금지.
8. 서버 verify→grant commit→ack/consume 각 경계에서 앱 종료/재실행 → grant exactly-once, ack 재시도, purchase history 복원.
9. 소모성 다이아 1회/다회 구매, 비소모 외형 재설치/다른 기기 복원, 30일 entitlement 만료/재구매, 시즌 패스 소급/종료 후 claim, 성장 milestone 중복.
10. 무료 다이아/유료 다이아 혼합 소비: free-first/paid FIFO가 실제 lot 원장과 화면 잔액에 일치. refund 뒤 미사용 paid lot 계산 정확.
11. Play refund/voided/부분 환급/미성년 취소/표시와 다른 상품/사용 후 신청 → 16 SKU matrix대로만 권리 조정, 음수 잔액/다른 구매 차감/중복 VIP 조정 없음.
12. 유료 뽑기: server odds_version/pity/소비/결과/지급 transaction. 두 기기 동시 추첨·재전송·네트워크 중단·확률표 변경 경계에서 중복 draw/천장 초기화 오류0.
13. VIP: 여러 SKU 합산, 여러 tier 동시 도달, 환불·취소·중복 토큰·재설치·다국가 통화, 베타 XP 초기화. 이미 지급한 장식 회수 여부는 최종 합의 정책대로.
14. TWA 지원 Chrome vs 카카오톡/일반 브라우저, Play Billing API 미지원, Digital Asset Links 오류, Play 상품 가격 미조회 → 정식 구매 disabled/명확한 이유, 외부 결제 링크 우회0.
15. 모든 화면의 가격·실결제액·구성·확률·환불/미성년 고지가 같은 product/catalog/legal version. 앱/웹/광고 표와 실제 odds/config mismatch 0.

## 13. 선행 결정과 차단 항목
- 03: 상품 SKU별 가격·구성·가치/무료 획득 경로, 다이아/진주/티켓 소비순서, 패스/성장/외형 효과, VIP 경제 합의.
- 16: SKU별 청약철회/환불 matrix, 디지털콘텐츠 제공 개시/가분 부분/일부 소비, 미성년·보호자 동의, 확률 표시 적용범위·문구, 사업자 정보/약관.
- 07/04/디자인: 실제 상점/확인/완료/오류/내역/VIP 그림·글자 포함 에셋 제작. CSS 도형/임시 아이콘 대체 금지.
- 15: 이벤트·기간·한정·VIP 이름/노출/만료압박 없는 운영정책.
- 13/Claude/Codex/독립 검수원: 구현 뒤 동일 빌드의 transaction/저장/복구/화면/오디오/실기기 독립 검수.
- 12: 계정·Play purchase token·서버 원장·멱등 지급·wallet lots·refund state machine·TWA Billing integration 후보 설계. 서버와 Play 계정/상품 생성/실제 결제 테스트는 별도 승인과 운영 예산 필요.
- **현 상태에서 실제 유료 출시 불가**: localStorage-only 게임, 서버 계정/구매검증/영수증 원장 부재, client-side random draw, TWA Billing 연결 미확인. 이건 상점 그림/버튼만 만들어 해결되는 문제가 아니다.

## 14. 최종 12부서 판정
- D03와의 동의: BetaMock 즉시 지급, 베타 VIP 별도 기록/정식 초기화, 유료·무료 다이아 lot 분리, 무료 우선·유료 FIFO, 30일 non-renewing 상품, 서버 원장, 상품별 환불 provenance, 광고 제거의 실제 광고 전 비활성.
- D03에 대한 반대/수정: 성장팩을 local M.best만으로 지급, 유료 뽑기를 client rollGacha로 처리, VIP 재화/전투/덱/고객지원 혜택, 8단계 50만원 고액 지출사다리, '사용 1회=모든 환불 불가'의 일괄 적용, 베타 mock를 정식 receipt/권리로 승격.
- 12의 선호 VIP: 07 5단계/3만원/효과0 외형 중심. 이 역시 가격·단계·혜택 최종 합의가 아니다.
- **최종합의=미완료 / 대표 결재=미완료 / 구현=미착수 / 실결제=미연동.** 본 파일은 12의 독립 기술 표와 반론이다. 다른 부서의 동의·반대·미회신을 대신하지 않고, UI/에셋 제작이나 web-claude 연결을 승인하지 않는다.

## 15. 외부 공식 자료 (2026-12-09 확인)
1. Chrome for Developers, TWA Play Billing + Digital Goods API/Payment Request API: https://developer.chrome.com/docs/android/trusted-web-activity/receive-payments-play-billing
2. GoogleChrome Android Browser Helper, Billing Library 8 migration, Bubblewrap 1.25.0 / Billing 1.2.0 / PBL8.3.0 / listPurchaseHistory no-op: https://github.com/GoogleChrome/android-browser-helper/blob/main/playbilling/docs/play-billing-library-8-migration.md
3. Google Play Payments policy, digital goods/virtual currency/ad-free features, price matching, randomized virtual item odds: https://support.google.com/googleplay/android-developer/answer/9858738?hl=en
4. Google Play developer program policy, subscription disclosures and sustained recurring value: https://support.google.com/googleplay/android-developer/answer/18265346
5. Korea E-commerce Consumer Protection Act Article 17: https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029561577
6. Korea E-commerce Consumer Protection Act Article 18: https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1034118963
7. Korea Game Industry Promotion Act Enforcement Decree, Schedule 3-2 probability display: https://www.law.go.kr/flDownload.do?bylClsCd=110201&flSeq=154666293
8. Korea Civil Act Article 4/5: https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031397911
9. Miniclip, 8 Ball Pool VIP Points: https://support.miniclip.com/hc/en-us/articles/360000639967-VIP-Points-8-Ball-Pool
10. Ten Square Games, Fishing Clash VIP Status: https://tensquaregames.helpshift.com/hc/en/3-fishing-clash/faq/264-vip-status/
11. IGG, Lords Mobile Other Tips (Korean): https://lordsmobile.igg.com/project/game_tool/index.php?action=play_content&cate=7&lang=kor
12. Supercell, Supercell ID Rewards: https://supercell.com/en/news/id-rewards/
13. EA, EA Play Member Benefits: https://www.ea.com/ea-play/member-benefits


## 16. 후속 교차 검토 — 03/16 독립 R02 수신 후 12 의견 보완 (2026-12-09 KST)
본 절은 최초 12 제출 뒤 main에 새로 등록된 03-shop-R02.md(913fa3b7…)와 16-shop-R02.md(31ba359f…)를 실제 열어 확인한 후속 비교다. 원문을 바꾸지 않고 12 의견을 보완한다. 이견/미회신은 합의가 아니다.

### 16.1 03 성장·경제설계부와 비교
- **동의:** 기존 M.gem을 무료 보석/무료 다이아로 보존, 신규 paid_diamond를 별도 wallet lot으로 분리, 유료 다이아의 사용처를 확정형 외형/꾸미기로 제한, 균일 단가/대량 보너스 없음, 첫 구매/성장 패키지의 전투 능력치 0, 무료 트랙/무료 성장 동등성, VIP XP는 검증된 실제 결제만 고정 비율로 적립, 베타 XP 별도/정식 초기화, 광고 실제 도입 전 noads 비활성.
- **중요 수정:** 12 §8의 '유료 확률형을 판매하려면 서버 RNG/pity'는 기술적 대안으로만 남기고, **현재 상점 R02에서는 유료 확률형을 도입하지 않는 03의 더 단순한 정책을 우선 지지**한다. 유료 다이아/유료 패키지/월정액/패스/성장팩에서 무료 보석·진주·티켓·뽑기권으로 교환 가능한 재화를 지급하지 않고, 유료 다이아는 확정 외형에만 사용한다. 이 조건을 지키면 유료 구매→랜덤 뽑기의 간접 연결을 차단할 수 있다. 기존 무료 보석/무료 티켓/무료 랜덤 루프는 보존하고, 그 확률 표시 대상은 16/11/13이 현행법·최신 실제 엔진 기준으로 따로 확정한다.
- **조건부 보완:** 03의 100 다이아=₩1,100 균일 단가/추가 보너스 없음은 지갑 배려 측면에서 12가 지지한다. 다만 SKU/상품 ID·가격은 03 최종 가치표와 16 법무/Play 가격 확인 전 생성하지 않는다.
- **성장 패키지:** 03의 milestone 상품은 방향 검토 가능하나, 현행 최고 라운드/진행값 M.best는 localStorage 기반이어서 조작 가능하다. 12는 현 상태에서 local M.best만으로 유료 보상을 확정 지급하는 방식에 반대한다. 서버가 검증한 progression event를 도입하거나, 구매 즉시 고정 구성 지급으로 바꿀 때만 판매 후보.
- **월정액:** 03은 자동 갱신 월 구독을 제안, 16은 D03의 비갱신 30일 상품을 기준으로 검토. 12는 두 유형을 같은 SKU/카피로 혼용하지 않는다. 첫 출시 운영이 간단한 비갱신 30일 상품을 선호한다. 자동 갱신을 채택하려면 실제 반복 가치, Play subscription lifecycle/RTDN, 가격·주기·다음 결제일·해지/환불·미성년자 안내를 모두 갖춘 별도 subscription SKU로만 진행한다.
- **기존 스킨:** 03이 확인한 현행 SKIN_B=.01 효과(보유 스킨 공격력 +1%)는 기존 소유/효과 권리다. 신규 무능력 cosmetic과 같은 entitlement로 합치거나 기존 스킨을 0효과로 재분류하지 않는다. 05/04/03/대표 승인과 별도 보존 마이그레이션이 필요.

### 16.2 16 사업·권리관리부와 비교
- **동의:** 전자상거래법상 7일 기본 청약철회, 디지털콘텐츠 제공 개시 예외 및 가분/미제공 부분, 사전 고지·시험사용, 표시·광고 불일치, 환급 3영업일 및 일부 사용/소비의 법정 범위를 구분한다. '1회 사용=모든 환불 불가' 문구는 반대한다.
- **동의:** 미성년자 계약/보호자 동의는 단순 성인 체크로 대체하지 않고, 실제 타깃 연령·Play Families/Family 구매 승인·국내 민법상 법정대리인 동의를 구분한다. 연령 미확인/아동에게 VIP 지출 진행·구매 압박을 노출하지 않는 방향.
- **동의:** D03의 유료 다이아→고급권, 유료 진주/펄→일반권, 패키지/월정액의 티켓 지급은 간접 유상 랜덤 경로를 만든다. 03의 유료 다이아 확정형 외형 전용 정책을 적용하면 이 연결을 줄일 수 있다. 단, 16/변호사가 법정 적용 범위와 기존 무료 랜덤 재화의 간접 유상 여부를 최종 검토해야 한다.
- **동의:** VIP XP는 실제 구매 확정액의 고정 비율로 적립하고, 무료 플레이 성과/랜덤 결과/출석으로 같은 로열티 점수를 가산하지 않는다. 무료 성취 보상은 별도 모험 명예 track. 환불된 거래 XP 역산 및 이미 받은 VIP 외형 회수는 16/대표 합의 전 자동 처리하지 않는다.
- [비공개]

### 16.3 VIP 후보 재비교
| 제안자 | 누적 기준/최대 | 12의 현재 의견 |
|---|---|---|
| D03 Claude | 8단계, 최고 약 500,000원, 무료 활동 점수 및 일부 재화/편의 혜택 | 재화/무료 출석 점수 혼합/고액 사다리에는 반대 |
| 03 경제 | 8단계, 최고 약 300,000원, 100원당 1 XP | 고정 결제 XP/비전투 외형 방향 동의, 단계 수·상한은 07/16과 합의 필요 |
| 15 브랜드 | 8단계, 최고 약 200,000원, 100원당 1 XP | 외형/인정·비전투 방향 동의, 상한은 보수화 검토 |
| 07 UX | 5단계, 최고 30,000원, 1원당 1 XP | 선호안 |
| 16 권리 | 5단계, 최고 30,000원, 100원당 1 XP | 선호안과 동일한 원화 문턱 |
| 12 플랫폼 | 5단계, 최고 30,000원, 순결제액 원화 정수 기준으로 구현 | **07/16 5단계·30,000원 후보 지지** |

12는 XP 단위가 1원/100원 중 무엇인지가 상품 가치가 아니라고 본다. DB에는 실제 검증 결제금액(원화 또는 micros+currency)과 환불 정정액을 저장하고, 앱에는 공개된 고정 산식으로 계산한 점수만 보여 주면 된다. 산식/환율/세금 포함 기준은 03/16/대표가 하나로 확정해야 한다. 미성년/연령 미상 타깃에서 VIP 등급 노출 자체를 제한할지 대표 결정 필요.

### 16.4 현재 합의 상태 업데이트
- 03: 독립 R02 수신·대조 완료. 12는 무료/유료 분리, 확정형 외형 전용, 균일 단가, VIP 실제 결제 고정비율 방향에 동의. 성장팩 local milestone 및 월 구독 운영은 조건부.
- 16: 독립 R02 수신·대조 완료. 12는 환불/미성년/간접 확률/판매자 정보 경계를 지지.
- 07/15: 기존 독립 R02 유지, 12의 5단계/30,000원 VIP 선호안과 추가 비교 필요.
- 13: research/13-shop-R02.md는 아직 확인되지 않음. 독립 QA 동의/반대가 아니라 미회신.
- **전원 합의=미완료.** 12의 현재 선호는 03의 확정형 유료 외형/무료 랜덤 경제 분리 + 07/16의 5단계/3만원 VIP + 16의 SKU별 법무 매트릭스다. 13의 독립 QA 및 03/16/07/15/12의 수정 후 명시 동의, 대표의 필요한 보호/가격/연령 결정 전에는 디자인 에셋 제작·web-claude 연결·Play 상품 생성·실결제·본편 코드 변경을 하지 않는다.
