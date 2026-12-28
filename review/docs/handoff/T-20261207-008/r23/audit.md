# 레스토랑 테마와 상점 인수 점검 · 2026-12-12

[대표 지시 원문](../../20261212-restaurant-theme/IMPLEMENT.md)과 [기존 요청 추적](../r21/requests.md)을 함께 적용한다. 이 표는 **R23 변경 전 s6**의 상태다. [게임 main d2ddee8](https://github.com/soneyn21-crypto/nyamnyam/tree/d2ddee8660e402baf47a3ec2fe4e76568b3fe52d/play)과 [공개용 785d085](https://github.com/soneyn21-crypto/nyamnyam/tree/785d085bed8313825b5040b430c00b78ea1a9510/play)의 play/ 차이는 영화관 연결 한 줄과 공개용 cinema-preview01 청크 30개다. [공개판 조작 증거](../r22/README.md)와 코드 확인을 구분했다. 아래 미확인은 조사한 범위에서 증거가 충분하지 않다는 뜻이다.

## P0 · 자산과 판정 보존

- 운영 커밋 a42e19c의 인수 폴더에는 IMPLEMENT.md만 있다. 샴페인·파리 비스트로·가스트로노미·토스카나·미슐랭 아이보리·몬테카를로는 후보 명칭이다. 승인 원본 이미지와 PDF, 단품별 소유권·가격·시즌 기간은 이 자료로 확인되지 않는다. 신규 색상 견본은 시안임을 알리고 원화와 구분한다.
- 기본 월드에는 field-orchard.webp, field-2.webp~field-10.webp, field-edge.webp가 있다. [기존 맵 연결](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L689-L718)과 [맵 테두리](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/stages.js#L171), 기존 체험 정원 garden을 유지한다. [과거 딸기 언덕](../../../assets/map-r1/manifest.json)은 6×4칸으로 현행 20칸과 다르다. [이전 캔버스 스킨](../../../src/live/field-skin.js)은 drawBg 기반이다. 현재 DOM 지도에 좌표를 복사하지 않는다. 테마별 가림·경로·터치 위치 및 기본 복원을 확인한다.
- [기존 음향 후보 4종](../../../assets/sfx-themes-R01/README.md)과 [제작 출처](../../../assets/sfx-themes-R01/LICENSE.md)는 확인했다. 레스토랑 6종과의 대응과 채택 여부는 미확인이다. 배경음과 환경음은 개별 승인 및 재생 중복 검수 후 연결한다. [로열 요리 ex45~48](../r16/asset_review.md)은 전용 원화 입수 전까지 재료 미리보기를 유지한다.
- [탈것 M01~03·날개 W01~03](../../gpt-asset1/T-20261207-008/05-mount-wings-0610-R01/README.md)은 정적 비교 시안이다. 9등급형+3시즌형 각각 12종의 승인된 개별 투명 PNG, 안장 SAT·전후 레이어·날개 소켓과 실착 모션은 별도 검수 대상이다.

## P0 · 상점과 결제 경계

| s6 경로 | 확인한 동작 | R23 인수 조건 |
|---|---|---|
| [체험 상점](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/shop.js) | pan·pot·honey·garden·jade·ruby·moon 7개. 체험 골드·캐시, 확인 후 체험 구매·장착·미리보기, 세션 종료 시 소유와 잔액 만료 | 무료 충전은 실제 재화로 이전 금지. 미리보기 취소·교체·닫기·재접속 검수. 미보유 장착, 중복 차감, 취소 후 재승인 방지 |
| [수집용 상품](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L1430-L1451) | 별도 카탈로그 17개. starter·growth만 mockBuy 소장, collection.v1에 저장. speed는 별도 무료 체험 | **honey**는 여기서는 꿀단지 30일, 체험 상점에서는 황금 재료 카드다. 찜·권리·영수증 키에 출처를 구분한다. 기존 mock ID 변경 시 복원 거부 위험이 있다 |
| [3배속 대표 승인](../../../decisions/20261212-speed3-approved.md) | 1·2배속 무료, 최초 24시간 체험. 영구권 국내 7,900원은 승인된 예정가. 기간제 보류, 자동 갱신 없음 | speed3_lifetime은 향후 Android 후보. 기존 0원 체험은 유료 권한이 아니다. PvE·일반 AI 허용, 친선 합의 및 기록 경쟁 공통 배속 조건은 온라인 기능과 함께 재검수 |
| [카드 수집](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L1395-L1429) | 장보기 토큰. 최초 20개 추가 1회, 조건 충족 시 승리 12·패배 5. 고급 장보기 9회 최고 등급 미획득 후 다음 최고 등급 보장, 중복은 카드 누적. 10회 뽑기는 매회 확률 재계산 | 현행 카드 장보기와 신화 후원 가챠를 혼용하지 않는다. 후원 캐릭터·확률·보장·중복 정책 별도 검토 |

[상점 명세](../../../library/20_통합설계/D03_유료서비스_상점_명세.md)는 초안이다. [플랫폼 의견](../../../decisions/12-shop-R02.md)과 [선물 원칙](../../../library/00_스튜디오_운영/원칙_소셜_친구선물단짝_수익화.md)에 따라 실제 상품과 무료 체험을 분리한다. 실거래 전 계정 연결, 서버 구매 검증, 거래 고유키 기반 1회 지급, 보류·취소 시 미지급, 환불·철회·복원 재검증, 수신자·보유 중복·자기 선물·반복 악용 확인이 남았다. s6에서 이 서버 연동은 확인되지 않았다. 임의 가격 확정과 결제·광고·상품 등록은 금지다. 초보·중급·단계 패키지, 선택형 광고 부활·보상, 광고 제거권·구독은 검토 단계다.

## P1 이후 · 누락 재점검

| 담당 | 기존 근거 | 남은 검증 |
|---|---|---|
| 전투·UX | [첫 가이드](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L3865-L3866)는 처음에 연습을 시작한다. [합성](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L1956-L1979)은 기존 부모 강화, 지정 요리와 hiddenTteok, G2 신수 경로가 있다. 전체합성 진입점은 s6에서 찾지 못했다. [예고 생략·잠금](../r22/README.md), [교환권·좋은 패 추천](../r17/README.md) 회귀 자료가 있다 | 연습에서 실제 1-1 보상 전투까지 연속 안내, 영구 레시피 해금, 전체합성 재노출 방지 |
| 전투·밸런스 | [계산 도구와 전복·한라봉](../r21/README.md), [합성 가치](../r22/paths.json), [신수 사용 시간](../r20/README.md), [신수별 실판정](../r21/guardians.md) | 전복은 실험판, 한라봉은 공급 가정. 마법 저항 실적용·태초급 등장 조건·4종 전용 10자세와 본체/FX 분리·분홍 몽젤 원본 검수 미완료 |
| 조커·연출 | [36종 검증](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/tools/test-simulate-play.cjs#L15-L31), 5등급, 일반 3장·로키 4장. [표시 코드](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L2534-L2537)는 기호와 일부 공유 그림 칸을 사용한다. [슬롯과 음향](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/feedback.js#L546-L604), [승패·타격 설정](../r21/README.md) 존재 | 36개 개별 타로 원화 확인, 4총사 족보별 반응, 반복 뽑기 생략 저장, 캐릭터별 후속 동작·잔광·장기 기록 |
| 성장·콘텐츠 | [5개 추천 스타일과 12칸 선호 덱](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/index.html#L1361-L1395), 일반판 수집 풀 R+PANTRY. [월드 임무·이야기](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/world.js#L19-L42), [보스 패턴](https://github.com/soneyn21-crypto/nyamnyam/blob/785d085bed8313825b5040b430c00b78ea1a9510/play/stages.js#L21-L34), 일반·속도·방어·분열·분열체·보스 유형 | 전체 보유형 추천과 취향 설문, 공중 판정·장비·후원·아레나·보스 타워·히든 퀘스트·다국어는 별도 통합 확인. 솔로와 AI가 확인되며 실제 온라인 대전 서버는 미확인 |
| QA·운영 | [이전 38화면 감사](../r22/screens.json)와 s6 터치 검사는 가로 Chromium 환경 | 세로·좌우 한손·양손·홈바, 폰트 확대, 절전 기기 발열·배터리, 무과금 성장·복각·접속 압박과 실제 만족도는 실기 및 사용자 검수로 분리 |
