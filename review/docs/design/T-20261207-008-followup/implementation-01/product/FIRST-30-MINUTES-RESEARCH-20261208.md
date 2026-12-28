# 첫 30분 FTUE 연구 및 검증 제안
2026-12-08 / gpt-asset2 → director / 기존 T-20261207-008 참고. 사용자: "게임 시작하고 30분! ... 지루하고 없어보이면 5분도못가서 삭제당해 ... 진짜 신빙성있는 통계와 근거로 과학적으로 접근 ... 내 아이디어를 첨가". 30분은 사용자 연구 목표, 5분 삭제율은 실측하지 않은 가설. 최신 DECISIONS.md 1728d0aeb340aa1c5325239ba9415464f6a53af2의 몽젤 브랜드·동료 애착·조합·각성 디펜스·가로 주력 적응형·단일 게시/기존 승인 보존 적용. 별도 기능 발주/구현/경제 변경 아님.

## 근거와 해석
- Andersen et al. CHI 2012, The Impact of Tutorials on Games of Varying Complexity, https://www.khoury.northeastern.edu/home/scooper/index_files/pub/andersen2012impact.pdf : 45,000+명, 3게임, 8 튜토리얼 설계. Foldit 최대 플레이시간 +29%, 진행 +75%; 적시에 설명 +16% 시간/+40% 진행. 단순한 두 게임 유의미한 효과 없음. 자유 제한이 학습을 개선한다는 증거 없음. 모든 게임에 효과 일반화 금지.
- Demystifying the First-Time Experience of Mobile Games (2020), https://doi.org/10.3390/mti4030041 : 실험 40명. 초보자 튜토리얼이 주관적 flow에 긍정적, 숙련자 효과 없음. flow와 지속 이용 의향 관련. 실제 유지율 인과 검증 아님.
- deltaDNA, https://www.gamedeveloper.com/business/how-first-session-length-impacts-game-performance : 2015.10~2016.02 비교 가능한 게임 275종, 평균 첫 세션 9분보다 긴 게임 D1 31%, 짧은 게임 D1 20%. 플랫폼 5000+ 게임의 90%가 첫 세션 중앙값 20분 미만. 오래된 업계 관찰자료, 역인과/교란 가능, 강제로 오래 붙잡는 설계 근거 아님.
- GameAnalytics Q1 2024, https://gameindustrylibrary.com/documents/mobile-gaming-benchmarks-2024 : 1만+ 게임, 전체 세션 중앙값 4.45분, D1 22.91%, D7 4.20%, D28 0.85%. 첫 세션/우리 장르/삭제율과 다름.
- GameAnalytics 2025 보고서 https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks : 2024 데이터, 전체 세션 중간 50% 5~6분, 상위 25% 평균 8~9분. 첫 세션 아님.
- Identifying Onboarding Heuristics for Free-to-Play Mobile Games (2016), https://andersdrachen.com/wp-content/uploads/2014/07/heuristics_icec.pdf : 3종 모바일 게임 실험, 생리측정/설문/인터뷰/회상/engagement graph 혼합방법. 행동로그와 직접 사용자 경험 조사 병행.
- Do they like your game? (2025), https://www.sciencedirect.com/science/article/abs/pii/S0952197625001022 : 713,884+ user records, 초기 이탈 예측 연구. 첫 세션 포함 정확도 73%, 이탈 recall 81%; A/B D1 20% 증가 보고. 구체적 개입/절대 증가폭 미확인, 우리 게임 재현 보장 없음. 개인정보/취약성 기반 타깃 조작 금지. 간단한 익명 퍼널만 우선.
- Ryan et al. (2006) https://doi.org/10.1007/s11031-006-9051-8 : 자율성·유능감·관계성, 게임 즐거움/향후 이용 의향 관련. Schultz (1998) https://doi.org/10.1152/jn.1998.80.1.1 : 보상 예측 오차, 게임 이탈의 직접 인과 연구 아님. Spicer et al. (2021) https://doi.org/10.1177/14614448211027175 : 루트박스와 문제성 도박/게임 이용 관련성, 인과 아님. 손실 추격/가짜 near-miss/개인별 확률 조작 배제.
- Juiciness (2020) https://doi.org/10.1016/j.entcom.2020.100359 : 3,018명 액션 RPG, 무효과/극단적 효과보다 중간/높은 효과가 경험·동기·성과에 유리. 실제 전장 가독성/저사양 함께 검사.
- Slay the Spire GDC 2019 https://www.gdcvault.com/play/1025731 : 선택률·승리 덱 등 실제 데이터와 커뮤니티 피드백 기반 밸런스. 성공 사례이지 단일 기믹의 인과 증명 아님.

## 첫 30분 시안 (시간은 내부 검증 가설, 강제 체류 목표 아님)
0~30초: 광고와 일치하는 몽젤/승인 신수 실제 전장, 빠른 첫 조작. 로그인/상점/공지 앞세우지 않음. 30초~2분: 직접 동료 배치·기본 공격 효과 확인, 위험/목표 표시. 2~5분: 첫 전술 선택과 실제 상태 연계(감속+광역 등 기존 기능), 작은 전투의 완결 및 저장. 5~10분: 첫 합성/각성/동료 성장 중 기존 구현으로 가능한 하나를 직접 경험하고 전후 차이 확인. 10~20분: 보스/특성 몬스터 대응과 두 번째 선택, 실패 시 원인·대안 표시. 20~30분: 첫 판 정산, 동료 애착/도감/다음 전략 선택. 어디서든 쉬거나 저장/종료 가능. 과도한 설명, 가짜 고등급 지급, 강제 실패, FOMO, 유료 전환 유도 금지. 실제 콘텐츠 시간표는 현행 전장 길이·구현 확인 후 조정.

## 검증안
P0 기존 베타 정상무료 신규 프로필, 실제 모바일·PC, 첫 시작/저장/회전/종료/재개/정산 오류 0. 기존 승인 모션 그대로. P1 5~8명씩 초보/장르 숙련자 관찰 (정성 발견 목적, 통계적 대표성 없음). 아무 설명 없이 플레이, 1/5/10/30분 관찰. 종료 후 목표·조합 설명 가능 여부, 재미/혼란/시각 품질/다시 하고 싶은 이유/그만둔 이유 조사. P2 동의 기반 익명 이벤트: first_open, battle_ready, first_action, first_kill, first_choice, first_synergy, first_awakening(있을 경우), first_boss, result, voluntary_next_run, save_exit, resume, crash. 첫 행동까지 시간, 첫 핵심 재미 도달률, 1/5/10/30분 활성 생존율(백그라운드 제외), 정상 종료/오류/저장 분리, D1/D7. 삭제는 앱 측정 가능할 때만 별도; 세션 종료≠삭제. 동일 분모 신규 이용자, 누락/표본/버전/기기/유입 기록. 직접 설문 만족도·전략 이해·피로도 같이 평가. 개인별 중독 취약성/과금 추적 최적화 금지.
A/B는 같은 버전, 무작위 이용자 배정, 1변수(예: 상황별 도움말 vs 기존 설명), 주 지표와 종료일 사전 정의. 예시 D1 25→30%p 아닌 25%→30%(+5%p) 검출, 양측 alpha .05, power .8 약 1,250명/군 (정규근사, 탈락 제외); 모집 부족하면 탐색적 결과로 보고, 유의성 주장 금지. 실제 베타 지표 없이 5분/30분 합격률이나 D1 목표를 외부 수치로 고정하지 말 것.
우선순위: 첫 화면-실제 전투 일치 > 정상 부팅과 저장 > 조작 이해 > 실제 첫 조합/각성 > 패배 분석 > 추가 콘텐츠. 기존 구현 여부 대조 후 체크리스트에 통합, 기존 기능을 다시 발주하지 않는다. 사용자 아이디어는 검증할 가설로 분류하고 총괄 판단 근거를 기록. 본편 자동 병합·배포·추가 과금 없음.
