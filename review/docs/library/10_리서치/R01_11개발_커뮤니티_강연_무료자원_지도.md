# 11 전투클라이언트 개발부 — 제작자 정보원 지도 R01
2026-12-09 KST | T-20261207-008 | 웹 Claude 리서치 발주 R01

목적: 냠냠디펜스의 첫판 재미, 전투 성능, 반복 개발, 비공개 테스터 확보에 직접 도움이 되는 공개 정보원. 무료 자료부터 사용한다. 웹에서 확인 가능한 사이트·공식 안내·강연 색인을 확인했으며, 회원 전용 게시판의 현행 규정이나 유료 기능, 강연 재생 전체까지 확인한 것은 아니다. 오래된 사례는 설계 방법을 참고하고 당시 수치를 현재 시장 기준으로 사용하지 않는다.

## 1. 개발자 커뮤니티

### 국내
| 정보원 | 성격·질문하기 좋은 주제 / 언제 쓰는가 | 홍보·모집 주의 |
|---|---|---|
| [인디터](https://cafe.naver.com/indiedev) | 국내 인디 개발 교류. 첫판 난이도, 구현 고민, 개발 과정 공유, 한국어 피드백 요청 | 카페 본문 및 현행 규칙 직접 확인 불가. 가입 후 공지·모집 허용 게시판 확인. [과거 확인 자료](https://www.inven.co.kr/webzine/news/?news=174037&site=indie) |
| [게임코디](https://gamecodi.com/) | 엔진·클라이언트 개발자 중심 기술 정보. Canvas 병목, 저장 동기화, 입력 오류의 최소 재현 질문 | 현행 사이트 직접 열람 제한. 기술 질문과 광고 분리, 공지 확인 전 모집 금지. [최근 연계 소식 색인](https://w.gpgstudy.com/news/user/gpgstudy-4?p=2) |
| [GpgStudy 소식](https://w.gpgstudy.com/news/user/gpgstudy-4?p=2) | 국내 게임 기술·발표·개발 글 탐색. 엔진/성능 구현에 도움 되는 원문을 찾을 때 | 개별 링크의 규칙 확인; 소식 색인은 광고 게시판이 아님 |
| [디스이즈게임](https://www.thisisgame.com/) | 게임 매체. 개발자 인터뷰, 출시 사례, 대중 반응 분석; 출시 후 보도자료 참고 | 현재 별도 개발자 코너의 정확한 경로/투고 규정 미확인. 기사 제보·공식 연락처를 확인해 승인 후 제안; 기사 게재 보장 없음 |
| [인디플](https://cafe.naver.com/indiplus) / [한국인디게임협회](https://k-indiegame.or.kr/pages/business) | 인디 제작자 행사·멘토링·테스트 교류, 지원사업. [2026년 행사 모집 사례](https://sports.khan.co.kr/article/202603101056003) | 현행 카페 규칙은 가입 후 확인, 협회 사업별 자격·기간·비용 확인. 회원제 혜택이 모두 무료라고 가정하지 않음 |
| [IGG-K](https://iggk.net/ko) | 인디 게임 개발자 디스코드·교류 행사. 시연 영상, 전투 피드백, 동료 제작자 접점 | 공식 사이트 경유 가입, 서버의 feedback/showcase 규정 확인. 행사 일정은 매번 확인 |
| [디시인사이드 인디 게임 개발 갤러리](https://enter.dcinside.com/mgallery/board/lists/?id=game_dev) | 개발 질문, 빌드·UI 비평, 실무 고민. 거친 반응도 얻고 싶을 때 | 게시판 최신 공지 확인, 반복 홍보 금지, 댓글은 정성 자료로만 활용. 개인정보·비공개 소스 노출 금지 |
| [소무소프트](https://somusoft.com/) | 게임 제작 질문, 웹게임, 자료 공유. 작은 웹 프로토타입의 기술 피드백 | 해당 게시판 허용 범위 확인. 광고가 아니라 질문/시연 목적 명시 |
| [인디라!](https://www.facebook.com/groups/indiera/) | 국내 개발자 네트워킹·정보 교환 후보 | 가입 및 최근 그룹 운영·홍보 규칙 직접 미확인. 운영진 승인 후 접근 |

### 해외
| 정보원 | 언제 쓰는가 | 홍보·모집 규칙 |
|---|---|---|
| [r/gamedev](https://www.reddit.com/r/gamedev/) | 엔진 선택, 최적화, 반복 테스트, 배포 경험 질문. 구체적 재현 코드와 시도한 해결책 제시 | 일반 자기 홍보/시연 링크를 기술 질문으로 위장하지 말 것. [피드백 스레드 안내](https://www.reddit.com/r/gamedev/comments/1cqt2so/feedback_megathread_need_feedback_on_a_game/) 참고, 게시 당일 최신 스레드와 [규칙](https://www.reddit.com/r/gamedev/about/rules/) 확인 |
| [r/IndieDev](https://www.reddit.com/r/IndieDev/) | 개발 진행 GIF, UI 변경 전후, 제작자의 피드백. 캐릭터 스케일·HUD 읽힘 의견 | [사이드바](https://old.reddit.com/r/IndieDev/)에서 게시 주제별 규칙 확인. 캡슐 비교 요일 규칙 등 운영 세칙 존재; 게임 구매자 모집보다 개발자 의견 중심 |
| [r/incremental_games](https://www.reddit.com/r/incremental_games/) | 자동 성장, 누적 보상, 반복 플레이가 실제 핵심일 때 성장경제 토론 | [2026년 규정 변경](https://www.reddit.com/r/incremental_games/comments/1r40mgr/changes_to_the_subreddits_rules/)의 개발자 홍보 간격 30일·실제 플레이 가능한 콘텐츠 요건 확인. [AI Disclosure 공지](https://www.reddit.com/r/incremental_games/comments/1tublm5/generative_ai_disclosure_is_now_required_for_all/): 개발사/제작자 게임 게시물 AI 사용 공개(공지를 기준으로 예외·최신 조건 재확인). 장르에 맞지 않으면 게시하지 않음 |
| [r/TowerDefense](https://www.reddit.com/r/TowerDefense/) | 실제 TD 플레이어에게 배치·적 압박·스킬 개입이 재미있는지 질문. 장르 적합도 최상 | [규칙](https://www.reddit.com/r/TowerDefense/about/rules/) 본문 열람 제한; 모더레이터에게 테스트 모집·홍보 허용 여부 먼저 확인 |
| [itch.io Community](https://itch.io/community) | 인디 프로토타입, 개발일지, 기술·기획 피드백, 게임잼 | [커뮤니티 규칙](https://itch.io/docs/general/community-rules): 무단·대량 홍보 금지. [출시 공지 게시판](https://itch.io/board/10022/release-announcements): itch 페이지, 설명, 시각 자료 중심. 최신 게시판별 요건 확인 |
| [TIGSource Forums](https://forums.tigsource.com/) | 장기 개발일지, 핵심 루프 개선 과정, 다른 인디 제작자 리뷰 | 직접 접속 확인 제한. 현행 활동량 및 게시 규칙 미확인; 바로 홍보하지 말 것 |
| [Game Dev League Discord](https://discord.com/invite/gamedev) | 엔진·언어·디버깅·개발 피드백 대화. 질문이 구체적일 때 | 가입 전 공개 규칙 확인 제한, 입장 후 rules 및 채널별 규칙 확인 |
| [Game Dev Network Discord](https://discord.com/servers/game-dev-network-280521930371760138) | 개발자 교류와 도움, 포트폴리오·시연 피드백 | 공개 안내의 무단 DM·스팸 금지 준수. showcase/feedback 허용 채널만 |
| [How To Market A Game](https://howtomarketagame.com/) | 출시 설명문, 스토어 페이지, 짧은 시연 영상, 커뮤니티 운영을 배우는 제작자 블로그 및 커뮤니티 입구 | Steam 중심. 모바일 성공률로 환산 금지. Discord 세부 규칙은 입장 후 확인 |
| [r/playmygame](https://www.reddit.com/r/playmygame/) | 실제 플레이 가능한 공개 프로토타입 피드백 요청 | [규칙](https://www.reddit.com/r/playmygame/about/): 직접 플레이 링크·설명·최소 완성도, 제작자 참여, 월 1회 등; 단순 AI 생성 게임 제한 및 NDA 불허. AI 사용 사실 공개하고 자격 확인; 비공개 자료 게시하지 않음 |
| [r/AndroidClosedTesting](https://www.reddit.com/r/AndroidClosedTesting/) | Android 비공개 테스터 후보 발굴. 실제 기능 테스트와 상호 피드백 | 최신 게시 규칙 확인. 이메일 공개 요구 금지, 설치만 교환하거나 가짜 활동·리뷰 교환 금지. 예전 20명 안내가 남아 있더라도 공식 Google 최신 요건 우선 |

커뮤니티 공통: [Reddit 게임 커뮤니티 참여 가이드](https://developers.reddit.com/docs/guides/best-practices/community_games). 질문은 한 문제·한 장면·한 재현 절차로 작게. 예: 동일 seed 60초 비교에서 소환만과 배치·합성·수동 광역기 정책의 위험 적분이 왜 같은가? 모바일 영상 15~30초, 측정 조건, 본인이 시도한 방법, 필요한 의견 1개를 함께 제시한다. 실제 프로젝트 자료 공개는 대표 승인 범위 내에서만.

## 2. GDC Vault 무료 강연 추천 10개
Vault 무료 콘텐츠로 색인된 항목을 선별했다. 링크·제목·무료 표시 확인, 영상 전체 시청은 하지 않았다. 일부 지역/시기 재생 제한 가능. 우선순위는 현재 문제 적합도.

| 순위 | 강연(연도) | 언제 쓰는가 / 이번 적용 과제 |
|---|---|---|
| 1 | [How I Got My Mom to Play Through Plants vs. Zombies (2012)](https://www.gdcvault.com/play/1015541/Playtesting-for-Game) | 쉽지만 깊은 디펜스 첫판 설계. 첫 소환→첫 합성→첫 위협→기술로 해결을 단계적으로 학습시키고 말 없이 플레이 관찰 |
| 2 | [The Gamer's Brain, Part 2: UX of Onboarding and Player Engagement (2016)](https://www.gdcvault.com/play/1023231/The-Gamer-s-Brain-Part) | 지각·주의·기억 한계. 동시에 많은 안내 대신 다음 행동 한 개, 실제 성공 후 보상 피드백 |
| 3 | [The Mobile Traps: How to Avoid the Most Common Mistakes Driving Mobile Gamers Away (2016)](https://gdcvault.com/play/1023371/The-Mobile-Traps-How-to) | 모바일 진입·조작 마찰 제거. 저사양 로딩, 버튼 크기, 재시작 체크 |
| 4 | [A Course About Game Balance (2016)](https://gdcvault.com/play/1023032/A-Course-About-Game) | 수치와 선택의 상호작용. 소환비·HP·보급·쿨다운 중 한 축만 바꿔 비교 |
| 5 | [Effective Testing for Free-to-Play Games (2016)](https://www.gdcvault.com/play/1023234/Effective-Testing-for-Free-to) | 작은 팀의 검증 비용 절감. B/C 정책 실험과 사용자 테스트의 질문·가설·결과를 분리 |
| 6 | [Research Methods to Improve Live Game Retention, D1 to D100 (2019)](https://www.gdcvault.com/play/1026091/Research-Methods-to-Improve-Live) | 첫날부터 장기 이탈 이유. 14일 테스터 일지와 자발적 재도전, 실제 불편 구간 |
| 7 | [Playing Your Own Game: How Mobile Indies Can Maximize Their Chances Before Global Launch (2015)](https://gdcvault.com/play/1022205/Playing-Your-Own-Game-How) | 모바일 인디의 출시 전 전략. 지금 당장 필요한 기능과 나중 기능 구분 |
| 8 | [Creative Corner-Cutting: Tower of Guns Postmortem (2015)](https://www.gdcvault.com/play/1021896/Creative-Corner-Cutting-Tower-of) | 소규모/1인 제작에서 재사용과 범위 절감. FPS 사례이지 TD 사례는 아님; 모션·효과 공통화에 적용 |
| 9 | [The Art of Reanimating Plants vs. Zombies 2 (2014)](https://www.gdcvault.com/play/1021268/The-Art-of-Reanimating-Plants) | 작은 캐릭터의 움직임과 정체성. 몽젤 공통 기준, 피격·공격 실루엣 확인 |
| 10 | [Free-to-Play Summit: F2P Indie Acquisition, Retention, Monetization Tactics (ARM) (2023)](https://www.gdcvault.com/play/1029073/Free-to-Play-Summit-F2P) | 소규모 F2P의 유입·리텐션·수익화 균형. 광고 지출 전에 첫판 유지율과 자연 재도전을 확인 |

### 포스트모템 및 디자인 글
| 자료 | 언제 쓰는가 |
|---|---|
| [Game Developer 포스트모템 모음](https://www.gamedeveloper.com/keyword/postmortems) | 신규 기능이 늘 때 다른 팀의 성공·실패·일정 회고를 찾음 |
| [Gamasutra 포스트모템 색인](https://postmortem.forthrast.com/) | 과거 개발자 원문을 장르/제작 조건별로 찾을 때. 비공식 색인이므로 원문과 시점 확인 |
| [GDC 포스트모템 영상 10선](https://www.gamedeveloper.com/audio/10-can-t-miss-video-postmortems-from-the-gdc-vault) | 소규모 제작 범위·우선순위 사례를 빠르게 비교 |
| [Postmortem: Red Rocket Games' OMG! TD!](https://www.gamedeveloper.com/business/postmortem-red-rocket-games-omg-td-) | 신화 기반 TD 제작 사례. 프로토타입 및 출시 운영의 실제 선택을 비교 |
| [Optimizing Tower Defense for Focus and Thinking — Defender's Quest](https://www.gamedeveloper.com/design/optimizing-tower-defense-for-focus-and-thinking---defender-s-quest) | 11부 최우선 글. 잡무/시각 부담을 줄이고 배치·타이밍·자원 사이 의미 있는 판단에 집중 |
| [Deconstructor of Fun: Clash Quest, The Unofficial Postmortem](https://www.deconstructoroffun.com/blog/2022/9/17/clash-quest-the-unofficial-postmortem) | 깊은 선택처럼 보이는 시스템이 왜 유지율을 만들지 못하는지 비교. 외부 분석이며 원개발팀 공식 회고가 아님 |
| [Deconstructor of Fun 장르별 분석 색인](https://dof-2.squarespace.com/deconstructions) | Kingdom Rush, Clash Royale 등 장르 분석 탐색. 검색 색인 확인, 모든 글 직접 열람한 것은 아님 |
| [Mobile Free to Play: Crafting a Strong Core Loop](https://mobilefreetoplay.com/bible/crafting-strong-core-loop/) | 전투-선택-보상-성장-재도전의 핵심 루프가 실제 연결되는지 점검 |
| [Mobile Free to Play: Improving Games Retention](https://mobilefreetoplay.com/bible/improving-games-retention/) | 다음 판을 하고 싶은 이유, 재진입 마찰과 장기 성장 설계 |
| [Mobile Free to Play: UX / Onboarding](https://mobilefreetoplay.com/bible/user-experience-design-uiux-onboarding/) | 처음 보이는 버튼, 행동 의미, 오류 복구 및 점진적 노출 |
| [Mobile Free to Play Bible 전체](https://mobilefreetoplay.com/bible/) | 게임 경제·라이브운영·팀 내 설계 토론의 참조 |
| [How To Market A Game](https://howtomarketagame.com/) | 스토어 메시지·시연·개발일지 제작. Steam 중심이므로 모바일 전환 수치 직접 대입 금지 |

## 3. 데이터·무료 제작 자원

### 스토어 순위·리뷰
| 사이트 | 무료/제한 | 언제 쓰는가 |
|---|---|---|
| [AppBrain 한국 Google Play 무료 게임 순위](https://www.appbrain.com/stats/google-play-rankings/top_free/game/kr) | 공개 순위 조회. 설치·인기도는 추정치, 고급 이력/API는 별도 조건 | 한국 시장의 전략/캐주얼 게임 경쟁군을 주 단위로 기록 |
| [Sensor Tower 공개 Top Charts](https://app.sensortower.com/top-charts?country=KR&device=ipad&os=ios) | 공개 차트 화면, 국가·OS 전환. 다운로드/매출 추정·심화 분석은 구독 범위 확인 | 한국/미국/일본의 순위 변화와 장르 분포 비교 |
| [Appfigures 요금제](https://appfigures.com/platform/pricing) | 무료 Starter 표기 확인. 리뷰·경쟁 앱 분석의 상세 무료 한도는 미확인 | 유료 가입 전 계정 연동과 본인 앱의 리뷰 관리 기능 검토 |
| [Google Play 경쟁 게임 공개 페이지: Rush Royale](https://play.google.com/store/apps/details?hl=en-US&id=com.my.defense) | 공개 소개·리뷰 수동 열람. 모든 리뷰, 실매출, 실제 유입은 보이지 않음 | 낮은 평점·높은 평점 각 최대 30건을 정성 표본화, 반복 불만을 기능 요구로 번역 |
| [Play Console 비공개 테스트 도움말](https://support.google.com/googleplay/android-developer/answer/14151465) / [자사 앱 리뷰 API](https://developers.google.com/android-publisher/api-ref/rest/v3/reviews/list) | 본인 앱에 한해 권한 있는 Play Console·API 사용. 경쟁 앱 API로 오인 금지; 호출 조건/쿼터 확인 | 출시 전 비공개 의견과 출시 후 자기 앱 실제 피드백 추적 |

리뷰 분석 제안: 관측 날짜/국가/앱 버전(보이는 경우)/별점/불만 코드(반복·난이도·광고·저장·UI·발열)/재현 가능 여부. 공개 리뷰를 개별 사용자 신원과 연결하지 않는다. 순위·표본·예상 매출을 검증된 내부 지표로 해석하지 않으며 무단 수집·로그인 우회 금지.

### 무료 에셋·폰트·효과음
| 출처 | 상업 이용 | 언제 쓰는가 |
|---|---|---|
| [Kenney UI Pack](https://kenney-assets.itch.io/ui-pack) | CC0, 상업 가능·표기 의무 없음 | UI 크기/기능 임시 검증, 독자 IP 아트 전까지 대체 |
| [Kenney Tower Defense Kit](https://kenney-assets.itch.io/tower-defense-kit) | CC0, 상업 가능·표기 의무 없음 | 경로·적 가독성·배치칸 프로토타입. 최종 캐릭터 외형을 대체하지 않음 |
| [itch.io CC0 에셋 색인](https://itch.io/game-assets/assets-cc0) | CC0로 실제 배포된 파일은 상업 가능, 무료/유료 혼재. 개별 파일 약관 확인 | 특정 형태의 이펙트·아이콘 빠른 후보 탐색 |
| [OpenGameArt FAQ](https://opengameart.org/content/faq) | 파일별 CC0/CC BY/CC BY-SA/GPL 등 다름. CC BY는 출처 조건; SA/GPL 등은 배포 방식 권리 검토. OGA-BY 등 별도 약관 주의 | 범용 이펙트·환경 임시 소재. 상업 최종본은 16 검토 후 |
| [Google Fonts](https://fonts.google.com/) / [OFL 사용 가이드](https://openfontlicense.org/how-to-use-ofl-fonts/) | OFL 적용 폰트 상업 사용 가능, 폰트 파일 배포 시 라이선스 포함 및 수정명 조건 등 준수. 각 가족의 개별 파일 약관 확인 | 한글 Noto Sans KR, Jua 등 UI 후보 탐색; 작은 글자 가독성·용량 비교 |
| [Freesound FAQ](https://freesound.org/help/faq/) | CC0 상업 가능; CC BY 조건부 상업 가능(저작자 표기); BY-NC 상업 불가. 구 Sampling+는 별도 검토 | 짧은 타격·합성·경고음, CC0 우선. 업로더가 권리를 실제 보유했는지 추가 확인 |
| [Mixkit 라이선스](https://mixkit.co/license/) | 종류별 라이선스, 효과음 Free License 표기 확인. 게임 재배포의 세부 조건은 미확인: 상업 사용 승인 보류, 해당 파일의 규칙 확인 후 사용 | 효과음 후보 탐색, 광고/게임 배포의 권리 조건 분리 |

공통 장부: 제작자·원문 URL·파일명·라이선스 버전·다운로드일·해시·수정/표기·재배포/광고 제한. CC0([법문](https://creativecommons.org/publicdomain/zero/1.0/)) 및 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 원문 확인. 라이선스가 불명확하면 최종본에 합치지 않는다. 프로젝트 승인 몽젤·신수 정형 보존. 타사 IP/유명 캐릭터 모사 금지.

### 웹게임 성능 측정
| 도구 | 무료 범위 / 언제 쓰는가 |
|---|---|
| [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/) | 브라우저 내장. Canvas/JS/렌더 프레임, 긴 작업, 기술 동시 시전 프레임 스파이크 |
| [Chrome DevTools Memory](https://developer.chrome.com/docs/devtools/memory/) | 내장. 전투 반복 후 객체/메모리 잔류, 효과 객체 및 이미지 수명 |
| [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) | 무료 내장/오픈소스. 로딩·접근성 초기 진단; 실시간 전투 FPS 측정으로 대체하지 않음 |
| [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | 로컬 오픈소스 도구. 동일 seed 입력·스크린샷·네트워크·오류 추적; 비공개 트레이스를 외부에 올리지 않음 |
| [Chrome Android 원격 디버깅 및 로컬 서버](https://developer.chrome.com/docs/devtools/remote-debugging/local-server) | 무료. 실제 Android에서 로컬 빌드 성능과 입력/네트워크 확인 |
| [Android Perfetto](https://developer.android.com/tools/perfetto) / [기기 트레이싱](https://developer.android.com/topic/performance/tracing/on-device) | 무료 시스템 트레이싱. 실제 저사양 기기의 CPU 스케줄링·프레임·시스템 병목 |
| [프로젝트 core60 측정기](../tools/core60-measure/) | 기존 사내 도구. 완전한 최신 www와 실제 에셋 필요; 소환만 B vs 직접 합성/기술 C 정책 비교 |

권장 한 회차: 게시 담당이 확정한 동일 최신 버전, 신규 계정, 같은 seed·화질·배속·기기. 812×375 / 667×375 / 375×812, 실제 저사양 Android, 1/3배속, 냉/온 시작 분리. 첫 조작까지 걸린 시간, 프레임 시간 P50/P95/P99, 50ms 초과 작업, 반복 플레이 메모리, 동시 VFX, 발열 관찰. 30fps 기준은 프레임당 33.3ms, 목표이지 현 게임 검증 결과 아님. core60은 적 수명 P50·빈 전장·위험 적분·실질 행동 수·동일 초기 상태를 분리. 브라우저 차단 또는 자산 누락 시 실제 수치 작성 금지.

## 4. 홍보 및 비공개 테스터 모집

### 채널 선택
| 채널 | 언제 활용 | 조건 |
|---|---|---|
| 기존 지인·가족·직장 밖 동의한 참여자 | 첫 Android 비공개 테스트 6명 정도 | 개인 연락, 자발적 동의, 테스트 자체를 리뷰나 호의 요청과 분리 |
| [인디터](https://cafe.naver.com/indiedev), [인디플](https://cafe.naver.com/indiplus), [IGG-K](https://iggk.net/ko) | 제작자 관점 결함·UI 확인 그룹 6명 정도 | 실제 모집 허용 게시판/채널 및 관리자 확인 후 게시 |
| [r/TowerDefense](https://www.reddit.com/r/TowerDefense/), 국내 디펜스 커뮤니티 | 장르 플레이어 6명 정도, 배치와 스킬 선택의 체감 확인 | 먼저 관리자 승인 및 해당 언어의 실제 안내. NDA나 내부 원본 공개하지 않음 |
| [r/AndroidClosedTesting](https://www.reddit.com/r/AndroidClosedTesting/) | 부족한 인원 보충, 서로 실제 테스트 및 구체적 피드백 | 설치만 교환, 별점/긍정 리뷰 대가, 자동 테스트 계정 금지. 이메일/그룹 접근 권한은 비공개 동의 절차 |
| [r/playmygame](https://www.reddit.com/r/playmygame/), [itch.io 커뮤니티](https://itch.io/community) | 플레이 가능한 공개 데모 및 이후 출시 피드백 | 각 규칙·AI 공개·최소 완성도 충족, 대표의 외부 호스팅 승인 이후. [itch 접근 제어](https://itch.io/docs/creators/access-control) 및 [제한 배포](https://itch.io/docs/creators/limited-releases) 참고 |
| [디스이즈게임](https://www.thisisgame.com/), [인디게임협회](https://k-indiegame.or.kr/pages/business) | 출시 일정 확정 후 소개 자료·행사 참가 | 기사·행사 조건 및 비용 확인, 보도/선정 보장 없음 |

### Google Play 개인 계정 요건 (공식)
[공식 앱 테스트 요건](https://support.google.com/googleplay/android-developer/answer/14151465): 2023-11-13 이후 생성된 해당 개인 개발자 계정은 최소 12명이 14일 연속 비공개 테스트에 참여(opt-in 유지)해야 프로덕션 액세스를 신청할 수 있다. 신청은 자동 승인과 다르며 테스트 참여 및 피드백·준비도 설명이 필요하다. 단순 웹 플레이·링크 클릭·설치자 수는 Play Console opt-in을 대체하지 않는다. 현재 프로젝트 계정의 생성일은 내부 결정에 기록돼 있으나 실제 Play Console 제출·승인 상태를 이 조사에서 열람한 것은 아니다.

추천 모집 목표 18명(지인 6 + 장르 플레이어 6 + 개발자 6), 예비 포함 16~20명 확보로 12명 연속 참여 유지. 특정 인원이 매일 접속해야 한다는 공식 요구로 해석하지 않되, 실제 시험에 참여하고 의견을 남길 수 있도록 안내한다. 참여자 동의, 최소한의 정보(Play 접근에 필요한 계정 정보는 개인 전달·접근 제한), 익명 ID, opt-in 시작/종료일, 기기/OS, 빌드, 결함, 수정 후 재확인 기록. Google Group 사용은 해당 테스트 트랙에 권한이 설정된 경우만. 이탈로 연속 조건이 충족되지 않으면 Console의 실제 상태에 따라 일정 조정.

- 1일: 설치/로딩/첫판·첫 합성·광역기, 3일: 2판 이상 재도전 및 새 기능, 7일: 장시간·저사양·저장/복귀, 14일: 수정 확인 및 실제 피드백 정리. 일정은 참여자의 자발적 가능 시간에 맞춘 제안.
- 실험 질문: 왜 그 위치에 놓았나? 언제 스킬이 필요했나? 다음 판을 자발적으로 하고 싶은가? 어느 순간 멈추고 싶었나?
- 긍정 리뷰·별점·가짜 사용을 요구하거나 보상과 연결하지 않는다. 실제 비공개 테스트 피드백을 사용한다.
- 대표의 공개 배포 범위 승인 및 담당 검수 전에는 실제 모집글 게시·외부 링크 배포하지 않는다. 공개 저장소 업로드 금지 결정 유지. 본 조사에서 가입·게시·모집·추가 결제·테스트 트랙 변경은 하지 않았다.

### 모집 문구 초안(승인 후 사용, 게시 안 함)
모바일 간식·신화 조합 디펜스 게임의 Android 비공개 테스트 참가자를 모집합니다. 첫판 조작과 전략의 재미, 로딩·저장 안정성을 개선하기 위해 실제 플레이 의견을 듣고 싶습니다. 참여는 자발적이며 14일간 테스트 참여 상태 유지가 필요합니다. 짧게 여러 번 플레이한 뒤 불편했던 순간이나 재현 방법을 알려주시면 됩니다. 평점·긍정 리뷰는 요청하지 않습니다. 상세 참여 방법은 동의하신 분께 비공개로 안내합니다. 게임의 AI 제작 도구 활용 여부는 해당 커뮤니티 규정에 따라 사실대로 밝힙니다.

## 5. 냠냠디펜스 우선 사용 순서
1. 11/02/07: PvZ 강연 + Defender's Quest 글을 읽고 첫판 한 장면에서 의미 있는 선택이 있는지 확인. 기존 측정기와 사람 관찰을 함께 사용.
2. 11/13: Chrome Performance/Memory, 실제 Android 기기. 같은 seed의 소환만/의도 정책 및 로딩/저장·터치 오류 확인. 기능을 숫자로 검증하되 재미 자체는 플레이어 의견으로 확인.
3. 02/03/14: Mobile Free to Play + 공개 순위/리뷰 표본. 광고 지출 전 재도전 이유·첫판 이탈 이유 확인.
4. 01/13/15/16 및 web-claude: 18명 모집 후보 계획, 출고 전 실제 권한·관문 검수, Play Console opt-in 12명 연속 14일 기록. 비공개 자료/계정 보호. 실제 모집글 게시는 대표 승인 후.
5. 04~10: CC0/OFL/조건부 허용 소스는 임시 제작·검사에 사용. 최종 IP/라이선스 승인 및 기존 외형 보존.

한계: 국내 로그인/접속 제한 사이트(인디터·게임코디·디스이즈게임 특정 코너 등), TIGSource 및 일부 Discord/Reddit 규칙의 최신 전문을 확인하지 못했다. 정확한 세부 게시판·비용·허용 범위가 불확실하면 공지/운영자 확인을 선행한다. 강연 무료 표시는 확인했으나 개별 영상 재생 및 가입 필요 여부는 달라질 수 있다. 순위/라이선스/가입 조건은 사용 직전에 재확인한다. 현재 리서치만 완료, 외부 활동·게임 변경 없음.
