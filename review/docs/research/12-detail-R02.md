# 12 플랫폼·서비스기술부 — 디테일 설계 R02
2026-12-09 KST · T008 · 합동 검수용 설계안, 합의 전 구현·배포 금지. 총 40개. [편의] [재미] [지갑] 복수 태그. 모든 ms/px/프레임·횟수는 **제안 목표**(공식 기준 별도 명시). 비용은 개발/검수 인시 추정, 외부 유료 서비스 $0 전제, 타 부서 그림 제작·심사 별도. P0=데이터 유실·오작동·잘못된 소비·필수 접근, P1=경험, P2=편의 향상, 결제 전 P0는 결제 승인 시만. 현 상태 V=직접 확인한 v64 캡처 번호, C=공개 app 소스, R=기존 타부서 보고, U=미실측/후속. [전체 화면 조사](12-whole-game-polish-R02.md).

## 근거·참고 자료
H1. Nielsen, response time limits(1993): 0.1s/1s/10s은 반응 인지 가이드, 게임 실측 목표 아님. https://www.nngroup.com/articles/response-times-3-important-limits/ ; web.dev INP p75 200ms 목표 https://web.dev/articles/optimize-inp
H2. Naavik Royal Match 분석(2022): 빠른 게임 진입과 캐릭터 반응, 시점·장르 차이 https://naavik.co/deep-dives/royal-match/ ; Royal Match 미국 App Store https://apps.apple.com/us/app/royal-match/id1482155847 및 https://apps.apple.com/us/app/royal-match/id1482155847?see-all=reviews : 공개 평점 4.7/390만 ratings는 앱 전체이며 로딩 선호율 아님. 오프라인 플레이 칭찬 및 연결 복귀 후 보너스 잃었다는 동일 리뷰 사례(2023-08-06), 2025-05-30 오프라인 칭찬. 개별 사례/비대표. 07 공개 화면 11작 자료 `07-ui-benchmark-R01.md`는 14 연구의 추출/분모대로 참고, 영상은 Supercell 공식 미디어센터 https://supercell.com/en/media-center/ (자료 목록만 열람, 프레임 미재생).
H3. Android 접근성 48dp×48dp, 8dp 간격 권장 https://support.google.com/accessibility/android/answer/7101858 ; W3C WCAG 2.2 대비/200% 확대/텍스트 이미지·상태 알림 https://www.w3.org/TR/WCAG22/
H4. Parhi, Karlson, Bederson (MobileHCI 2006), 한손 엄지 단일/연속 터치 충분한 목표 9.2/9.6mm 연구. 구형 PDA와 현대 화면 차이. https://www.microsoft.com/en-us/research/publication/target-size-study-for-one-handed-thumb-use-on-small-touchscreen-devices/
H5. MDN 저장소 quota/eviction 및 persistent storage https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria ; Chrome SW lifecycle https://developer.chrome.com/docs/workbox/service-worker-lifecycle
H6. Supercell Brawl Stars 지원(잃어버린 계정·누락 구매 안내, 재구매 금지) https://support.supercell.com/brawl-stars/en/payment/index.html ; https://supercell.com/en/parents/ ; 기존 로컬 게임에는 서버 복구 권한 없음, 참고 비교만.
H7. FTC Epic Games 2023 최종 명령 $245M 원치 않는 결제 환급 https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making ; Zendle & Cairns 2018 PLoS ONE 유료 loot box와 문제 도박의 관련성 연구 https://pubmed.ncbi.nlm.nih.gov/30462669/ (관련성이지 인과 단정 아님).
H8. Play Billing 상태(PENDING/PURCHASED) 및 지급 후 ack 계약 https://developer.android.com/google/play/billing/integrate ; 국내 확률·전자상거래 적용은 16 법무 판정(16-detail-R02.md) 참조, 12가 법적 합격을 독단 확정하지 않음.
H9. 내부 R05 save.js 132 격리 시험 및 후속 director 07:22 finalization 3반례(과거), 실제 v64 재현 아님. `design/T-20261207-008-followup/implementation-01/product/platform12-save-safety-r05-v17/` ; `mailbox/web-claude/20261209-0722_director_T-20261207-008_r05-finalization.md`. 기존 포장/서버 설계 별도.
H10. Android vitals slow sessions 50ms(20FPS)/34ms(30FPS), 25% 이상 느린 프레임 세션 기준, 1분 후 측정 시작, SurfaceFlinger 실제 제시 프레임과 RAF 구별 https://developer.android.com/games/optimize/vitals/slow-session
R14. `14-review-mining-R02.md`: 6작 20편의 표본, 캐릭터6/20·그래픽5/20·꾸미기2/20·모션2/20, 안정성 부정3/20. 07 구조 11작 상태 라벨10/11/주행동7/11 별도 분모. 대표성·매출 인과·실제 선호율 아님. R06 `../library/10_리서치/R06_디테일_설계_카탈로그.md`의 111~122,143~150,161~168,169~202와 비교. 참고 게임은 실제 문서/리뷰에 나온 메커니즘 또는 비교 대상으로서 숫자/동작의 실제 구현 검증을 뜻하지 않는다.

## 40개 상세 목록
|ID·축|무엇 / 세부 수치·동작|왜·근거|참고 게임|현재(관찰 범위)|필요 에셋·담당|비용·우선순위|
|---|---|---|---|---|---|---|
|12-01 [편의][재미]|탭 100ms 내 눌림 확인 목표, 준비 작업 분리 1초 넘으면 진행 상태, 5초 정체 시 재시도, 20초 장기 연결 표시|H1·R06#1|Royal Match|V00 진행100%, C 초기 go 100%|07 진행칩·04 KV 유지|3~5h P1|
|12-02 [편의]|p5 실패/10초 지연 시 원래팩 병행, idle15초/hard180초 후보, 2회 자동 후 수동, 뒤 팩 실패 건너뛰기|H1/H2, 기존 F1 R2|Royal Match|C index bg 같은 팩 무한 재시도, R2 후보 존재|12 기존 도구·07 48dp 다시 시도|4~8h P0|
|12-03 [편의][재미]|필수 코드 모두 받은 후 부팅1회, 선택 그림만 6.5초 대기 상한 후보; 도착 시 1회 스왑, 누락 ID 기록|H1·R14 안정성|Royal Match|C index run/put, 실제 지연 미시험|04 중립 placeholder·11 이미지 fallback|4~8h P0|
|12-04 [편의][재미]|로딩 진행 단일 기준: 네트워크 바이트/팩, 코드/첫 화면 별도 단계, 100%는 실제 시작 가능 확인|H1·H2|Royal Match|V00 100%/준비중|07 단계바·로딩 말풍선|2~4h P1|
|12-05 [편의]|“오프라인 준비됨” 버전+전체 필수/선택 검증, 설치 실패 시 준비중/실패; offline HTML 미수신은 불가 안내|H5·R06#146|Royal Match|C SW install 실패 삼킴|12 기존 offline 후보 보완·07 칩|6~10h P0|
|12-06 [편의][지갑]|새 버전 대기, 판 중 reload/skipWaiting 금지, 세이브 확인 후 홈에서 사용자 선택; 이전 완전 버전 보존|H5/H9|Brawl Stars|C SW 즉시활성/캐시삭제|07 업데이트 카드·12 버전 캐시|5~8h P0|
|12-07 [편의]|이미지 URL 실패/미발견/잠금/미보유 각각 다른 4상태; 동일 키 중복 fetch 제한, 3초 뒤 1회 선택 재시도|H1/R06#145|포켓몬 도감(비교)|V73 일부 빈 그림, 원인 미확인|04/05 silhouette·07 상태표|3~5h P1|
|12-08 [편의]|저장 상태 5종: 기록 확인/임시/다른 창/충돌/실패; 정상 체크600ms, 실패 고정·접근 가능한 status. 48dp 진입|H5/H9/R06#161|Brawl Stars 복구 참고|V38 정상, C savePanel memory/suspend/metaFail 미포함|07 상태 아이콘5·텍스트|3~6h P0|
|12-09 [편의]|저장소 쓰기 probe 실패 시 memory 표시 즉시, 홈과 일시정지 유지; 성공 표기 금지. 종료 전 내보내기|H5|Royal Match 오프라인 비교|C __PK_MEMSTORE 및 pause 분기 있음; savePanel 보강|07 임시 보관칩|2~4h P0|
|12-10 [편의][지갑]|자동 이어하기는 버튼 64px 제안, 라운드·맵·마지막 확인 시각/저장 불가 모드 안내. 손상·불확실 pair는 숨기고 복구|H5/H9/R06#3|Royal Match 리뷰|V40/60, C pre/tower/daily 미지원 분기 있음|07 이어하기 카드/11|3~6h P0|
|12-11 [편의]|내보내기 3단계 2탭 진입 목표, 파일 이름은 사용자 실명 불포함, 복사 성공은 API 성공 시만, 취소는 성공 아님|H5/H6/R06#162|Brawl Stars|V38 네 버튼, C 파일 생성 토스트|07 백업 카드/파일 아이콘|3~5h P1|
|12-12 [편의][지갑]|가져오기 현재/후보 meta와 run·시점·손실 예측, 2MB 기존 가드 유지 또는 합의 후 한도, 취소0변경, 확인 후 재조회|H5/H9/R06#163|Brawl Stars|C home 기존 비교/2e6 가드, 실제 오류 미시험|07 비교표·12|4~8h P0|
|12-13 [편의][지갑]|백업 복원에서 run 포함/없음·시점·헤더 검증 일치, “이전 판 기록은 사라질 수 있어요”, 확정 전 별도 보관|H9/R06#166|Brawl Stars|C backup preview run:null, V38|07 복구 카드/12|4~8h P0|
|12-14 [편의][지갑]|claim/journal 상태 해결 전 쓰기/정산 금지, 살아있는 타 창과 미확정 중단 구분; 명시 확인 후 복구, 원문 보존|H5/H9|Brawl Stars 계정 경합 비교|C R05, 과거 finalization 3반례 미닫힘|07 충돌/복사 버튼·12|6~12h P0|
|12-15 [편의]|저장 공간 상태 점검은 쓰기 예외 기준, navigator.storage.estimate는 origin 총량 참고만; 저장 키별 대략 용량 및 내보내기, 자동 삭제0|H5/R06#148|일반 PWA|C savePanel raw 직접 get 및 SAVE.fails|07 공간경고·12|3~5h P0|
|12-16 [편의][지갑]|기기 바꾸기: origin·브라우저 달라 자동 이전 불가 안내, 3단계 복사/파일 전송/가져오기. 계정·클라우드 없음 명시|H5/H6|Brawl Stars Supercell ID와 차이|V38 기기 이동 경고 이미 있음|07 단계 그림3|2~4h P1|
|12-17 [편의]|안드로이드 뒤로가기 = 최상위 모달 닫기→판 일시정지→홈, 닫기48dp, exit confirm 1회. iOS/웹 동일 취소 의미|H3/H4|Brawl Stars 지원|V60 일시정지; 기기 뒤로가기 미실측|07 닫기/나가기·Claude Code|4~7h P0|
|12-18 [편의][재미]|회전·앱전환·복귀 0~300ms 입력 잠금(최대1프레임 이후 상태 안정 확인), 같은 run/덱/팝업 scroll 보존, 중복 RAF0|H1/H4/H9|Lucky Defense 비교|V3방향 정적만|11/07 safe-area·12|5~8h P0|
|12-19 [편의][재미]|터치48dp/간격8dp, 실측 약9mm, Canvas와 DOM hit 일치, 드래그 취소하면 소비0, 멀티터치 충돌0|H3/H4/R06#111|Lucky Defense|V667/390 HUD 축소 말줄임|07 아이콘·11 hit rect|6~10h P0|
|12-20 [편의]|큰 글씨 100/120/150% 게임 설정, 브라우저/OS 200%에서 메뉴·확률·저장 기능 유지; Canvas HUD 별도 재배치|H3/R06#117|일반 모바일|C viewport maximum-scale=1, V70 표|07 폰트/11 HUD|5~8h P0|
|12-21 [편의][지갑]|고정 글자 그림+semantic name, 동적 수량/가격/확률/CD는 실제 값 글리프/텍스트; 대비4.5:1 일반문자/3:1 큰 글자 목표|H3·16|Royal Match/쿠키런 비교|V36 영문, V70 동적 수치|04/07 개별 라벨/폰트|6~10h P0|
|12-22 [편의]|스킬·등급 색+모양·명칭, 화면읽기 label 및 조작/결과 status, 프레임마다 읽지 않기(최대1Hz 핵심 상태, 긴급만)|H3/R06#112/122|일반 수집형|V59/36, 접근성 트리 미측정|04 등급 모양9·07/11|4~8h P1|
|12-23 [편의][재미]|버튼 눌림 2~3 CSSpx/80ms 제안, 오류/완료 음 분리, 진동은 설정 ON 및 지원 환경만, 50ms 이하 짧게|H1/H4|Brawl Stars 비교|V72 버튼만, 음·진동 미청취|10 확인/오류음·07 상태|3~5h P1|
|12-24 [편의][재미]|60fps 목표, 저사양 지속30fps 목표, 10초 구간 지연>33ms 비율 보고, 10분 열/메모리; auto 그래픽만 조정, 판정 영향0 검증|H10/R14|Brawl Stars 비교|V43 20초 측정, RAF/힙 실제 미측정|12 기존 perf-measure.js·11|5~8h P1|
|12-25 [편의][지갑]|성능 측정은 20~30초 비교 동일 seed/장면, 시험 프로필 격리·종료 원래 화면, 저장·재화·보상 변경0; 진단에 저장 원문 금지|H9/H10|일반 개발 진단|C benchRun, V43 보상 영향없음 문구 실제 미시험|12 read-only 측정·07 표시|3~6h P0|
|12-26 [편의][재미]|음악/효과/전체 0~100, 샘플1회 500ms 이하, 음소거에서 샘플0; 백그라운드 mute, 터치 전 autoplay 강제0|H1/R06#115|Clash Royale 비교|V26 슬라이더, 실음 미청취|10 샘플·07|3~5h P1|
|12-27 [편의][재미]|prefers-reduced-motion/게임 효과 감소, 연출 100ms 정적 대체 후보·사용자 스킵, 화면 섬광 WCAG 3회/초 기준 전수 검토|H3/R06#113|Celeste 접근성 비교|V71/72 정적만, 실제 섬광 미확인|09/08 저자극 후보·11|4~8h P0|
|12-28 [지갑][편의]|덱·장착 비거래 변경만 이전 상태 복원 버튼 10초 제안. 실제 영구 소비는 미리보기+취소, 임의 역지급 금지|H6/H9/R06#167|Fortnite 반면교사|C deck teamPrev 및 저장 반환 무시|07 undo/11|4~7h P0|
|12-29 [지갑]|뽑기권/재화 사용 전 실제 권종·수량·전후 잔액·확률/천장 1탭 접근, 한 수량 CTA1개, 상태 바뀌면 다시 확인|H7/H8/R16-03~10|Lucky Defense|V21/70, C go min|07 확률/확인·03/16|4~8h P0|
|12-30 [지갑][재미]|뽑기·상점 거래 동일 operationID, 소비+결과+영수증 확정 뒤만 성공 연출200~350ms, skip 1회, 실패시 결과 확인중|H6/H8/H9|Brawl Stars 누락 구매 안내|C go saveMeta 미확인, V72 또 뽑기|11/12 거래 계약·09/10|6~12h P0|
|12-31 [지갑]|현금 결제 없는 현재 버전에서 무료/진주/보석 교환 명시, 확정 상품에 랜덤 정보 혼용 금지, 실가격 표시 미래 승인 전 판매 OFF|H7/H8/R16-02|Royal Match/쿠키런|V22 보석5 고정 교환 확률보기|03/07 가격칩·16|3~5h P0|
|12-32 [지갑]|희귀 장비/일괄 정리 대상 수량·반환·제외 이유 한 화면, 취소와 확정 같은 크기48dp, 재검증 후 처리|H7/R16-14|쿠키런 비교|V18 미리보기 이미 존재, 기능 회귀 필요|07 잠금/위험·11|3~6h P0|
|12-33 [지갑][재미]|보상/퀘스트/우편 수령 1회, 100ms 반응·확정 후 카운트 250ms, 실패 보류와 지급 완료 분리; 모두 받기 실제 내역|H6/H9|Royal Match 보상|V24/25/78, 실제 원장 미검증|09/10·11/12 지급 표시|5~8h P0|
|12-34 [지갑][편의]|미니게임 보상 남은 횟수·연습 구분, 탑/도전 입장권 차감 시점 명시, 일일 리셋/시계 역행 처리, 중단 손실 설명|H5/H9|Lucky Defense 비교|V27/28/40, C 이어하기 제한|07 상태 배지·03/11|4~7h P0|
|12-35 [지갑][재미]|운 보정·확률·천장 실제 데이터 동일 버전(권종/다음1회/개별 후보/보정/제외), 다회 소비 전 재조회, 확률 무단 변경0|H7/H8/R06#164·16|Lucky Defense|V21/70 확률창 존재, C go validTicket 별도|16/03/07 표·11|4~8h P0|
|12-36 [지갑]|미래 구매(PENDING≠지급), 서버 검증 구매토큰·영수증 idempotency, 지급 후 ack/consume; 취소·실패·환불·복구 2탭 이내. **현금 기능 승인 전 비활성**|H7/H8|Brawl Stars/FTC Fortnite|현재 지급 SDK/상용 권한 미검증, 결제 미승인|16 정책·12 서버 후보·07 상태|후속 12~24h P0 유료전|
|12-37 [지갑][편의]|홈 복귀/패배/복구 중 상품 자동팝업0, 할인 마감/실제 총액은 확인 가능한 정보만, 미리보기·취소 가능, 무료 경로 1~2탭|H7·R06#176·R14|Royal Match 리뷰 반례|V01 안내/선물 토스트, 실결제 없음|07/15 무료경로/03|3~5h P1·유료전 P0|
|12-38 [편의][재미][지갑]|소셜(후속) 선택형 문구+emoji만, 친구 양측 동의/차단/신고, 서버 거래ID·하루3회 후보, 오프라인 전투 영향0; 단짝 결연/종료 자유|기존 12-social-backend-R01, H6/H7|Brawl Stars 친구/지원 비교|현재 오프라인, 서버 없음|07 우편·15 문구·16 보호|후속 16~24일 소셜 MVP 범위 내 P1|
|12-39 [편의]|오류 신고 2탭, build/viewport/error code/메모리 지표 최소 복사, 저장 원문/인증토큰/실명 제거, 보내기 사용자가 결정|H5/H6/R06#150|Brawl Stars 지원|V43 성능 측정, 신고 플로우 미확인|07 도움말·12 익명 진단|3~5h P1|
|12-40 [편의][지갑]|스토어/TWA 배포 전 실제 가로/세로 3뷰, 아이콘/텍스트 10% 여백/contain, 개인정보 링크/접근성/실기, 저장 origin 변화 고지. 현재 계정·서명 유지; 구매/광고는 대표 별도 승인|H3/H5/H8/R14 AD_MATCH 반례|Royal Match 광고/실제 비교|스토어 실물 미확보, 기존 Android/TWA 체크리스트 존재|15 실제 캡처·16 정책·Claude Code|4~8h P0|
 
## 합의·검수 방법
위 40개는 연구/후보이지 최종 합격이나 비용 집행 승인 아님. 01은 A1~A6 기존 회의 순서에서 목록을 연결하고 전원의 별도 독립 회신 수집. 12는 별도 Claude 검수원/13/Codex/07/04와 실제 동일 빌드의 844x390·667x375·390x844, 확대 및 Android 실제 폰, 카톡/Chrome/Safari, offline/slow/HTTP 실패, 저장·두 탭·강제종료·버전 전환, 상점·뽑기·정산/재개를 검수. 기준 하자 0은 각 검수 케이스의 목표이지 모든 미래 장애 무결함 보장 아님. 테스트에 실제 사용자 기록 사용 금지. 13과 구현자는 구분, 16은 [지갑] 전체 국내 확률·결제·권리 대조, 미승인 g4+·캐릭터/세계관·결제/광고 별도 대표 승인. 종합 합의/게시 권한 없음.
