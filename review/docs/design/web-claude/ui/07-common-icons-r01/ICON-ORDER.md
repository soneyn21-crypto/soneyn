# 07 공통 UI 아이콘 24종 제작 주문 R01
T-20261207-008 · 04-art-direction 작업 연결 · v27 1796774837-350c 기준. BACKLOG-R1 07 #7. 15의 앱 런처 아이콘 3안과 별개. 홈·정산 R01/R02의 기존 아이콘 도형을 먼저 활용한다. 이 주문의 참고 SVG는 최종 채택 그림이 아니다.

## 04 제작 규격
- B안 프리미엄 피규어: 둥근 에나멜·금속 재질, 왼쪽 위 큰 광원, 얇은 갈색 윤곽, 모서리 명암. 기존 승인 그림의 형태 보존. 이모지/폰트 글리프/스티커 테두리 금지. 물음표만 의미상 예외.
- 투명 WebP 128×128 개별 24개, 편집 원본 512 이상 권장. 중앙 실루엣 76~84%, 8px 이상 투명 여백, 바닥 그림자 외부로 번지지 않게. 파일 경로 제안 assets/art-r1/ui-icons/<key>.webp. 기존 파일이 동일 기능·화풍으로 합격하면 새 생성하지 않고 기존 경로를 회신.
- 20/24/32/48px 원본 축소, 밝은 크림/어두운 갈색 배경 비교. 고급권/일반권, 도감/퀘스트, 소환/조합은 실루엣으로 구분. 가격·재고·잠금·NEW·진행률·쿨타임·선택 테두리는 별도 UI, 아이콘에 굽지 않는다.
- 대체 연결은 기존 src()/gxSrc()/av() 또는 R02 iconize의 승인된 source map으로 web-claude가 담당. 새로운 게임 ID·재화·이벤트·캐릭터 원형·소유 변경 없음. PNG/WebP 전달 시 기존 장부에 승인/경로 연결.

| 순번 | key | 표시 | 실제 노드/위치 | 현행 참조 | 형태 | 경계 |
|---|---|---|---|---|---|---|
| 1 | pearl | 진주 | curHTML / 진주 | ic_currency_pearl → u_rw_coin | 진주 구체, 크림색 반사 | 보석과 혼동 금지 |
| 2 | gem | 보석 | curHTML / 보석 | ui_gem | 각진 분홍 보석 | 진주와 구분 |
| 3 | ticket | 뽑기권 | curHTML / 뽑기, #h_gacha | ui_ticket | 금색 절취선 티켓 | 일반권 |
| 4 | premium | 고급 뽑기권 | curHTML / 고급 | ui_ticket + tktg | 보라 티켓과 중앙 마름모 | 일반권 단순 색상 차이에 의존 금지 |
| 5 | shell | 조개 | curHTML / 조개 | d_sd_shell | 부채형 조개 | SHELL_CFG.merge일 때 노출 금지 |
| 6 | deck | 덱·카드 | #h_deck | ic_m_deck | 겹친 두 장 카드 | 뽑기권과 구분 |
| 7 | shop | 상점 | #h_shop | ic_m_shop | 차양 가게 | 가격·할인 뱃지 별도 |
| 8 | codex | 도감 | #h_codex | ic_m_codex | 펼친 도감 | 퀘스트와 구분 |
| 9 | quest | 퀘스트 | #h_quest | ic_m_quest | 체크리스트 | 보상 가능 표시 별도 |
| 10 | mini | 미니게임 | #h_mini | ic_m_mini | 네 칸 놀이 타일 | 설정과 구분 |
| 11 | deco | 꾸미기 | #h_deco | d_sd_coral1 | 화분·장식 | 소유 장식 원본 교체 금지 |
| 12 | tower | 보스 탑 | #h_tower | ic_m_tower | 탑 실루엣 | 왕관 단독 금지 |
| 13 | theme | 간식 테마 | #h_theme | ic_m_theme | 팔레트 | 꾸미기와 구분 |
| 14 | mail | 선물함 | #h_mail | ic_m_mail | 봉투와 봉인 | 읽지 않은 점 별도 |
| 15 | daily | 오늘의 도전 | #h_daily | ic_m_daily | 달력과 별 | 일일 가능 표시 별도 |
| 16 | help | 방법 | #h_how2 / #nyac_help | 기존 도움 아이콘 | 물음표 메달 | 문자 자체는 아이콘의 의미만 |
| 17 | settings | 설정 | #h_snd | icH(sound) | 톱니바퀴 | 소리 단독 기능으로 오인 금지 |
| 18 | eq | 장비 | #hc_eq | icH(shield) | 방패 | 수량 별도 |
| 19 | pet | 펫 | #hc_pet | icH(paw) | 발바닥 | 대표 캐릭터 외형 임의 생성 금지 |
| 20 | mount | 탈것 | #hc_mt | icH(mount) | 말 머리 | 펫과 구분 |
| 21 | wing | 날개 | #hc_wg | icH(wing) | 두 날개 | 캐릭터 실제 날개 원화 별도 |
| 22 | summon | 소환 | #nyac_summon / sum | 현재 HUD 텍스트 | 별+소환 원 | 비용·금액은 실제 HUD 값 |
| 23 | skill | 기술 | #nyac_skill / skill | 현재 HUD 상태 링 | 번개 모양 기술 토큰 | 준비/충전/대기 링과 숫자 별도 |
| 24 | recipe | 조합 | #nyac_recipe / myth | 현재 HUD 텍스트 | 3개 마름모 결합 | 성공·가능 상태는 게임 판정 |
 
## 실물
- [icon-reference.html](icon-reference.html): 기존 R02 도형 21종 + 전투 소환/기술/조합 참고 3종. 72개 SVG 인스턴스, 24개 key, 모든 gradient 참조 유효/중복 없음. 실행 화면에서 비교 가능. 실제 픽셀·실폰 검수는 미실시.
- [icon-map.json](icon-map.json): 24개 slot/source map. 런타임에 자동 반영하지 않는다.
- #6 로딩은 이미 director의 [실제 전체 화면 로딩 CSS](../../../T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/published-display-overlay-v18/overlay/ui-release-redesign.css)가 존재. v27 index에는 기존 작은 남색 로딩 스타일 및 ui-polish.css 링크만 확인했으므로 동일 CSS를 web-claude가 현행 head 뒤에 연결할 것. 이 작업에서 중복 CSS를 만들지 않는다. 현재 버전에서 로딩 성공/실패/진행 캡처는 게시자 확인 필요.
