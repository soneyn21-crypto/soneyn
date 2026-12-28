# 냠냠디펜스 출시 전 법·정책 리스크 총점검 R01
2026-12-09 KST · T-20261207-008 · 16 사업·권리관리부 · web-claude 리서치 발주 R01
**법률 판단은 변호사·변리사 등 전문가 확인 필요.** 상/중/하는 출시 영향과 현재 증거 부족을 합친 내부 우선순위이며 위법 판정 아님. 상=출시/신청 전에 반드시 해소 또는 적용 여부 확인, 중=소재·운영 확정 전 보완, 하=유지·정기 점검. 신규 지출/외부 가입/Play 제출/공개/코드 변경 없음.

## 0. 현재 사실과 총평
- DECISIONS.md (blob 4446bb4f5a2657c68d1cb7de5bc06b464c69906d): 07:35 web-claude 직접 구현·통합, src/live 직접 원본 사용; 10:50 개인 개발자 계정 2026-12-07 개설 및 $25 결제 완료 기록, 당일 비공개 트랙 제출 목표, 대표 승인으로 별도 GitHub Pages 개인정보/assetlinks 생성, TWA 시작 주소 미결. 12:15 16부서 High 추론 지시(실제 런타임 설정 변경/검증은 하지 않음). 기존 승인 범위와 실제 계정 상태를 별개로 유지.
- STATUS.md (223c8a9bffa23a8770bd52916c6e5cbe6d7b3ec5): 12:10 게시본 v39, src/live v36 뒤처짐. src/live/README.md (b451201b3501ea6ebbaa25dc864b14a61762da88) v36 1796782099-9b93. 이번 직접 검토는 확보된 v36 코드·현재 공개 정책 저장소이며 v39/최종 AAB 전수 검증 아님. 역산/추가 대형 검증 보고서 금지 방침 준수.
- 실제 확인: soneyn21-crypto/soneyn21-crypto.github.io privacy.html blob 740513618c5e68c419455099f0c4ffc2f0eba84a, .well-known/assetlinks.json blob bf9235fc8afe6ea064d80d2f60e000535b9b8d7f (kr.nyamnyam.defense 및 지문 1개 기재); soneyn21-crypto/nyamnyam app/index.html blob 14457b7b573ac7508056b40bec6f9261af7503aa. 공개 저장소 파일 읽기만, 라이브 HTTP·최종 서명 지문·Play 설치 상태 미검증. 기존 heeya 권리 확인 전 보류 유지. 현재 앱 ID 변경/기존 APK 삭제 금지.
- 최우선 위험 5건: 실제 privacy.html 과도한 무수집/삭제 단정, TWA 도메인/서명/접근·저장, 명칭 선행권리 미확정, 음원 46개 기존 미확인, 비공개 테스트 실제 참여/가족 정책. AI 사용 자체를 이유로 출시 불가능하다고 볼 근거 없음.

## 1. Google Play 정책
|항목|위험|정책 및 냠냠디펜스 적용|대표가 할 일|우리가 할 일|
|---|---|---|---|---|
|AI 이미지 표시|중|Google의 신규 AI asset self-declaration 지침은 Play Console 스토어·프로모션·동영상 등 제출 소재별 적용 여부 판단/체크를 요구. 모든 게임 내 정적 이미지에 워터마크 강제라고 일반화 금지. 게임 중 생성형 AI 기능의 안전 필터·신고 기능 정책과 별개.|소재·실제 적용 범위 최종 승인|04/05/15: 생성/편집/비AI 구분, 아이콘·스크린샷·KV·프로모션 소재별 AI label 체크; 16: 해당 지역 AI 표시 규정 확인. 미확인 소재는 사람 제작이라고 표시 금지|
|게임 내 AI 생성 기능|하(현재)/상(도입 시)|고정 자산을 보여주는 현재 게임과 사용자 프롬프트로 생성하는 앱 구분. 공식 AI-generated content 정책의 제한 콘텐츠 방지 및 앱 내 신고 요구는 생성 기능 도입 시 검토.|도입 여부 결정|12/16: AI API·사용자 입력/UGC 기능 도입 전 안전/비용/데이터 설계|
|가족/아동|상|대상 연령과 IARC 등급은 별개. 아동 포함 타깃은 Families 정책. 귀여운 이미지/유아풍 문구도 평가에 반영. 단순 13+/18+ 선택으로 회피 불가.|실제 대상(청소년·성인 또는 아동 포함), 광고/유료화 방침 결정|15/16: 실제 전략게임 설명과 화면·광고 정합성; 12: 아동/미상 연령 광고 ID 등 제한, 적합 SDK/인증 광고 SDK, 혼합 대상은 필요한 중립 연령 확인. 국내 만14세 미만 동의 필요시 법정대리인 동의 확인. 아동 포함 시 실제 폭력·공포/모의도박·광고 적합성 재검토|
|최소 기능/안정성|상|게임 설치 후 로딩/조작/진행이 실제 가능하고 독창적인 가치 필요. 무기능·얇은 앱·충돌/멈춤·미로딩·무응답 금지.|실제 폰으로 승인 후보 확인|web-claude/12/13: 신설치→첫판→성장→저장→재실행, 3해상도/회전/뒤로가기/저사양/네트워크 끊김/복구, 프리런치 보고서 및 vitals, 화면/실제 기능 일치. 대량 더미앱/스킨만 바꾼 여러 앱 금지|
|웹앱/TWA·스팸|상|TWA는 Chrome 공식 방식, 기술 자체 금지 아님. 무허가 사이트 WebView·단순 유입/반복 앱 금지. 동일 개발자 앱/도메인 Digital Asset Links 필요.|실제 시작 URL·운영 도메인 승인; 공개 저장소 금지 범위 유지|12: 운영 도메인 권한·HTTPS·assetlinks.json 200 및 앱 서명 SHA256(업로드 키와 구분)·정확 패키지, redirect/다른 origin 처리, 브라우저 UI fallback·오프라인/로딩/뒤로가기·저장 이전. Claude 아티팩트 도메인 제어 불가 가능성(검증 필요). 허가 없이는 검토 대상 URL 변경/업로드 금지. Capacitor 로컬 www와 TWA 원격 URL은 별도 경로|
|개인 계정 테스트|상|2023-11-13 이후 개인 계정, 12명 이상 연속 14일 opt-in, 실제 피드백 및 개선 후 production access 신청. 내부 테스트/웹 베타 불산입. 승인 보통 7일 이내이나 추가 테스트 가능.|실제 인증/트랙 신청 승인, 지인 테스터 모집·참여 유지(15~20명 권고)|13/15: 테스트 안내, 피드백·수정 버전/날짜 기록, 적정 기기 및 참여 확인, 실제 테스트 결과로 질문 작성. 유료 가짜 테스트·리뷰 조작 금지|
|콘텐츠 등급·등급분류|상|IARC 실제 설문 및 한국 표시; 판타지 폭력/무기/무료 랜덤 있음, 유료 구매·광고는 실제 기능 확인 후 답변. 국내 외부 시험 배포 예외 요건 별도.|연령/실제 출시 범위·신청 승인|13/16: 최종 그림·소리·컷인·실제 APK 검수, 국내 등급 및 번호/표시, 유료·온라인 변경시 재설문|
|유료 확률·광고|상(도입 전)|현재 무료 GACHA와 실제 돈 구매 구분. 유상 무작위 결과의 구매 직전 확률, 게임/홈페이지/광고·변동/천장·한정 조건 관련 국내 법령. Families 적용과 광고/결제 SDK 데이터 변경.|상품/가격·광고·출시 승인|03/12/15/16: 실제 유상 재화 결합 전체/법정 소규모 제외 여부 확인, Play Billing·확률 실제 값/변경 공지, 환불·복원·세금/판매자 정보. 국내 예외가 Google 면제는 아님|

### TWA 거절 사례와 예방 (사례는 자기 보고, 공식 기준 아님)
- Google Play 커뮤니티 2026-07-22 교육용 TWA 개발자가 비공개 테스트 뒤 production access 추가 테스트 요구를 보고. 07-23 자원봉사 Product Expert는 TWA만 별도로 거절한다는 주장에 반대. https://support.google.com/googleplay/android-developer/thread/453654544?hl=en&msgid=453960448
- Reddit 2026-07-22 Bubblewrap TWA 개발자는 두 차례 거절 및 테스터 참여 저하를 보고. 서비스 업체의 TWA 탓/다른 래퍼로 심사 우회 제안은 입증 안 됨. https://www.reddit.com/r/androiddev/comments/1v3knfg/twa_closed_testing_did_anyone_here_pass/
- Google Play 커뮤니티 2026-11-28 3번째 production access 거절 사례(사용자 주장): https://support.google.com/googleplay/android-developer/thread/479544967/critical-play-console-usage-metrics-discrepancy-%E2%80%93-three-production-access-rejections?hl=en-GB . 실제 Google 내부 판정 이유는 확인 못 함.
- 별도 최소/고장 기능 사례: 2024-06-28 개인 개발자가 설치 후 로드되지 않는 앱으로 거절된 경험 보고(원인 추정): https://www.curtispokrant.com/posts/a-developers-first-time-journey-through-google-play-store-publishing/ . TWA만의 사례라고 혼동 금지. 공식 최소 기능 위반에 대한 특정 TWA 심사 원문/거절률 미확인. 해결은 같은 실제 앱의 안정성과 테스트 품질 개선, 기술만 바꾸는 심사 우회 금지.
- 현재 공개 assetlinks 파일에 패키지/지문이 있음. 이 파일만으로 해당 도메인의 실제 HTTP 접근, 시작 URL/리디렉션 최종 도메인 및 Play 서명과 일치한다고 할 수 없음. 앱이 실제로 어느 주소에서 게임을 읽는지 최종 AAB와 비교. 기존 승인된 앱/저장/패키지 보존.

공식 출처(모두 2026-12-09 확인): AI 소재 고지 https://support.google.com/googleplay/android-developer/answer/17262077?hl=en ; AI 기능 범위 https://support.google.com/googleplay/android-developer/answer/14094294?hl=en-722 ; Families https://support.google.com/googleplay/android-developer/answer/9893335?hl=ko-KR ; 대상 연령 https://support.google.com/googleplay/android-developer/answer/9867159?rd=1 ; 스토어 소재 https://support.google.com/googleplay/android-developer/answer/13393723 ; 스팸 https://support.google.com/googleplay/android-developer/answer/9899034 ; 기능 https://support.google.com/googleplay/android-developer/answer/9898783?hl=en&rd=1 ; TWA https://developer.chrome.com/docs/android/trusted-web-activity?authuser=00 ; DAL https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs?authuser=557 ; 테스트 https://support.google.com/googleplay/android-developer/answer/14151465 ; 통합 정책(2026-10-29 유효) https://support.google.com/googleplay/android-developer/answer/18265346?hl=ko ; 한국 개인정보보호법 제22조의2 https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029331669 . IARC/확률 법령은 기존 design/16-rights/20261209-V28-ODDS-COMPLIANCE-DELTA-R04.md 및 DATA-SAFETY-IARC-R02 재사용(이번 전수 재법령 검증은 아님).
국내 AI 기본법 제31조(2026-07-21 시행본) https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810733 : 생성형 AI 활용 서비스의 투명성 및 실제와 구분 어려운 음향/영상 등 고지. 정적 만화풍 아트만 제작하는 게임사의 인공지능사업자 해당 여부·시행령 예외/방법은 전문가 확인 필요. 모든 정적 아트의 워터마크 법정 의무로 확대 단정 금지. 필요하면 접근 가능한 크레딧 고지 후보 “일부 이미지·음향 제작에 생성형 AI를 활용했습니다.” 단 실제 소재만 포함하고 Console 자산별 고지를 대체하지 않음.

## 2. 저작권·상표·라이선스
### 냠냠디펜스 명칭 검색 (상)
- 12/09 KIPRIS 공식 메인→상표 검색 화면 실제 접근: https://www.kipris.or.kr/khome/search/searchResult.do?tab=trademark 및 상세검색 도움말 https://www.kipris.or.kr/khome/board/help/searchByRights.do?tab=trademark . 현재 도구로 검색 폼 입력/결과 조회 완료할 수 없어 **냠냠디펜스 출원/등록 건수·권리자·지정상품 미확인**. 0건 아님. 검색 완료했다고 보고하지 않음. 실제 검색은 15/16 기존 경로에서 냠냠디펜스/냠냠 디펜스/냠냠/NYAMNYAM DEFENSE/NYAM NYAM DEFENSE/유사 발음·도형, 9류/41류 및 확장 28·16·25·30, 전체 출원 상태/유사군/지정상품/선사용 확인. 결과 화면/번호를 근거로 변리사 판단.
- 이전 공개 웹 검색의 2026-10-30 동일 제목 개발일지 https://gall.dcinside.com/mgallery/board/view/?id=aidevelop&no=6188&page=1 는 이번 재열람 접근 오류. 이전 보고 design/16-rights/20261209-V28-MASCOT-IP-SCREEN-R01.md(blob afbd90e67f0a408c94322f9d6953aff126b6a90c)의 1차 조사 단서, 동일 제작자 여부 미확인. 등록상표 증거 아님. 몽젤/몽쉘 호칭 연상, heeya/Heeya Tech Studio 혼동 우려도 기존 보류 유지. 이름/외형 변경은 대표 결정. 공개 마케팅·출원 지출 전 검토 권고. 
- 상표법 제33조 식별력 https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1030464333 , 제34조 https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1030464693 , 제108조 https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1030463675 (2026-12-09 확인). 명칭이 같다고 모두 침해 아님, 분류가 다르다고 모두 안전 아님. 지정상품 유사성·표장 외관/호칭/관념·저명성·선사용 검토. 전문가 확인 필요.

### 장르 유사작/표절 (상)
대법원 2019-06-27 선고 2017다212095 (매치3 게임) https://www.law.go.kr/LSW/precInfoP.do?precSeq=208504 (2026-12-09 확인): 일반 규칙/아이디어와 구체 창작적 표현을 구분하되 개별 요소의 선택·배열·조합에 드러나는 창작성을 함께 판단. 실질적으로 유사한 창작적 표현을 포함한 게임의 침해 가능성. “합성 디펜스라 괜찮다”, “색만 바꿨다”, “몇 %만 달라지면 된다” 모두 잘못된 안전 판정.
- 우리 02/04/05/07/11/15: 장르 참고작 비교표에서 일반 규칙(소환/합성/웨이브), 구체 표현(캐릭터·실루엣·UI/배치·레벨 진행/맵·동작·효과·소리·문구·코드·전체 결합), 차별화(마스코트/간식 신화, 직접 선택, 실제 플레이, 독립 창작 근거)를 분리. 유명 IP의 얼굴/복식/캐릭터명, 상품 포장·로고, 음원/코드/광고 카피 직접 복제 금지. 실제 원본/참조 라이선스 및 편집 파일/제작 이력 보존. 법률 판단은 전문가 확인 필요. 실제 유사작 화면/원화 전체 대조 미실시.
- 대표: 최종 이름·고유 IP 방향 및 필요 전문가 검토 비용 승인; 기존 승인된 디자인 임의 변경 금지.

### 실제 자산 권리 장부 (폰트 중, 음원 상, 신규 원화/코드 상)
src/live/SOURCE-200.SHA256SUMS (실제 236행, blob da09a859abafdbec554c525689ce75ab37693746)에서 파일 종류 분류: MP3 83, WAV 10, 총 음원 93개(8 BGM). 현재 파일 해시 장부와 과거 src/c14/diag/qa_runs/r1/rights.json(blob 9e315d3c0babd268a2274bd42acb52a3d154055e)의 audio/bgm 46개 모두 동일 해시; 기존 권리 미확인 상태 유지. 나머지 47개는 그 장부에서 출처/허가 확인되지 않음(권리침해 확정 아님, 다른 제작 장부 조사 필요). 이 숫자는 v36 장부 기준으로 바이너리 전수 재검증 또는 v39 현황 아님. LICENSE/NOTICE/OFL 이름의 파일은 해당 장부 미발견.
- Jua: src/live/index.html L15 a/f.woff2; 장부 SHA256 a032c45ef348a132aa9f4559462dd06568c6e76ace2957c65305242ec69f43af(이전 실제 폰트 검증과 일치). Google Fonts Jua 공식 OFL https://github.com/google/fonts/blob/main/ofl/jua/OFL.txt (2026-12-09 확인). 상업 사용/임베딩 가능, 폰트 파일 배포 시 저작권 및 OFL 고지 포함, 폰트 단독 판매 금지, 변경 폰트의 예약명 조건 확인. 실제 폰트 출처/버전과 패키지 고지 일치 검증 필요. 이름만으로 동일 원본 단정 금지.
- 10 Audio: 음원별 원본 제작/다운로드 URL, 작곡·녹음/실연·샘플·루프의 권리, 제작자/도구·계정 플랜·생성/다운로드 날짜, 상업 게임 내 배포/수정/반복/광고 영상/글로벌/수익화/독점 여부, 출처 표시 형식, Content ID 및 스트리밍/별도 판매 제한. 무료 다운로드/royalty-free는 무조건 자유 사용 아님. CC0/CC BY/NC/ND/SA 등의 실제 버전/조건을 개별 확인. NC는 상업 게임에 사용 금지, ND/SA는 편집·배포 의무 검토. 권리 미확인 음원은 삭제 없이 별도 교체 후보를 만들어 비용 승인 전 구매 금지.
- 05/09: 원화/파츠/모션 참조의 권리, 생성 도구/계정/원문 프롬프트/일자/출력 ID/승인·수정 원본, 실제 게임·스토어·광고·굿즈 사용 범위. 외부 위탁 계약이면 저작재산권 양도 또는 충분한 사용허락, 2차적저작물 작성권 포함 여부, 제3자 소재·보증·납품·수정·정산·저작인격권 불행사 등 법률 검토. 계약 없이 자동 귀속 단정 금지.
- 11/12: 코드·라이브러리·SDK의 LICENSE/NOTICE, MIT/Apache 등 고지/특허 조건 및 copyleft 의무, 취약점·버전, 생성 코드의 제3자 코드 유사성/의존성 확인. app signing 비밀 유출 방지.
- 최소 공용 장부 필드(기존 MANIFEST 및 기존 제작 장부에 연결, 새 반복 장부 강제 없음): path/hash/version/owner/task/원본URL·ID/실제 제작·다운로드 날짜/도구·플랜/권리 근거/허용 매체·지역/편집·재배포/광고·굿즈·ContentID/필수 고지/증거 링크/판정(허용·제한·미확인)/검수일/대체 계획. 대표는 새 지출·계약·예외 승인만.

## 3. 생성형 AI 그림·소리 권리 (상/중)
계약상 출력 사용권/귀속 ≠ 법률상 독점 저작권 ≠ 제3자 침해 없음. 한국 저작권위원회 2025-06-30 등록/분쟁 예방 안내 및 2026-04-30 안내서 모음: 인간 창작적 기여 기록, 단순 생성물이나 사소한 후보정은 등록 곤란, 인간이 실제 창작한 부분을 구분하여 권리 보호 검토. 실제 창작 기여 없이 저작권 등록에 사람 창작으로 신고 금지. 기존 원화의 편집/재작화/구성/캐릭터 설정/모션·사운드 실제 인간 기여 보존. 장르/일반 모티프와 구체 IP 유사성 별개. 법률 판단 전문가 확인 필요.
|도구/유형|판정 및 유의점|확인 근거(2026-12-09)|
|---|---|---|
|OpenAI 이미지·텍스트|서비스 제공자와 이용자 간 법 허용 범위의 출력 귀속, 유사 출력 가능, 입력 권리 책임. 독점성/비침해 보증 아님. 생성 당시 적용 약관·계정/기능 확인.|https://openai.com/ko-KR/policies/terms-of-use/ |
|ChatGPT 대화 음성|**상: 일반 출력 귀속의 예외.** ChatGPT Voice Output 비상업용 제한이 있는 서비스 약관 확인. 대화 음성을 녹음해 게임/광고 파일로 사용하지 않음. 별도 API/합성음 서비스는 정확한 약관과 표시/목소리 동의 확인. |https://openai.com/ko-KR/policies/service-terms/ 및 2026-09-29 개정본 https://openai.com/policies/service-terms/revisions/2026-09-29/ |
|Claude 코드|공식 법률센터에서 적용 계약을 확인. 개인/상업용 계약 구분 및 해당 생성 시점의 출력 조항, 제3자 코드 라이선스 확인. 모든 코드가 독점이라고 주장 금지. 이번 소비자 최신 계약 전문은 재확인 미완(공식 센터 확인).|https://www.anthropic.com/legal |
|Suno 음악(실제 사용 여부 미확인)|무료 플랜 비상업용, 유료 전환만으로 기존 무료 곡에 자동 소급 허가 없음. 공식 도움말은 생성 시 구독 및 최신 다운로드 조건을 구분하므로 곡별 당시 약관/구독·생성·다운로드 증명 확인. 구독 중 허용되는 곡의 상업권도 법정 저작권 보장 아님.|https://help.suno.com/en/articles/9601601 ; https://help.suno.com/en/articles/2425729 ; https://help.suno.com/en/articles/2416769-do-i-own-the-songs-i-create-with-suno ; https://help.suno.com/en/articles/9601665 |
|다른 이미지·음원·음성 AI|모델/플랜/기능·국가별 조건 다름. 10/05 실제 사용 서비스 목록과 증거 없이는 통과 불가. 타인 목소리·초상/유명 IP 모방/상업권 제한 확인. 음원 실제 제작 도구 미확인. 새 유료 가입 금지.|해당 제공사의 생성 시점 공식 약관 필요|
공식 안내: 한국저작권위원회 AI 안내서 4종 모음(2026-04-30) https://www.copyright.or.kr/notify/notice/view.do?brdctsno=55402 ; 등록 안내 https://www.copyright.or.kr/information-materials/publication/research-report/view.do?brdctsno=54253 ; 분쟁 예방 https://www.copyright.or.kr/information-materials/publication/research-report/view.do?brdctsno=54252 ; 인간 기여 사례 상담 https://www.copyright.or.kr/business/counsel/auto-advice-service/practice/detail.do?execution=e1s1 . 안내 웹페이지/상담 결과 확인, 첨부 PDF 전수 열람 아님.
대표: 계정/실제 제작 시기·플랜 증빙 보존(인증 비밀 공유 금지), 예외/상업권 구매만 결정. 우리가 할 일: 05/10/11/16이 기존 생산 기록과 실제 게임 파일 연결, 상업권 미확인 파일 교체 후보 및 고지 문서 준비. 새로운 지출 없음.

## 4. 개인정보 “수집 없음” 선언과 실제 코드 (상)
### 직접 확인한 정책 문서의 수정 필요 사항
대표 승인으로 만든 Pages 저장소 privacy.html (위 blob)에는 모든 개인정보/기기 식별자 수집 없음, localStorage만, 외부 서버 전송 없음, 앱 삭제시 기록 삭제, 제3자 제공·광고·분석·결제 없음, 아동에 동일 기준, 문의는 Play 이메일로라는 한영 문구가 있음. **현재 문구가 최종 앱 사실과 일치하는지는 확인되지 않음.** 실제 공개 URL 접근 및 Play 등록 이메일 확인 전 문의 경로 미확인. 이번에는 읽기만 했으며 실제 정책 게시를 수정하지 않음.
|현 문구/쟁점|실제 확인 및 보완|
|---|---|
|기기 식별자도 없음|home.js L784,788 로컬 onlineId 및 프로필 준비 데이터. 원격 전송 부재와 로컬 식별값의 존재 구분. “개발자 서버로 자동 전송하지 않는다”는 실제 AAB·호스트 확인 후만 확정|
|localStorage만/앱 삭제 즉시 삭제|game.js L54–64 localStorage, index.html L574–576 메모리 대체·sessionStorage, save.js R05 복구저널/충돌 기록, mascot.js L19/79/98 마스코트 id/stage/star/material/receipts(게임 정산, 금융 영수증 아님). 수동 내보낸 파일·운영체제 백업·TWA 브라우저 저장 별도. TWA는 브라우저 저장을 앱이 직접 지울 수 없을 수 있음. 앱 삭제만으로 모든 기록 영구삭제 문구 제거 필요|
|외부 요청 전혀 없음|index.html L624~626 자체 JS/팩, game L240/247 음원 fetch 및 자체 이미지. index L691 고정 Claude 주소/카톡 외부 브라우저 이동, 사용자 선택 시. 호스트/IP/접속 로그 및 광고/분석 삽입 미확인. TWA 원격 호스트와 Capacitor 로컬 번들 구분|
|광고·결제·분석 없음|data.js L451 PRODUCTS price:null, GACHA 무료. 이전 Android 사실 장부는 Capacitor/App 브리지, INTERNET, allowBackup=true 및 광고/분석/결제 SDK 미발견. 최종 TWA/AAB 또는 새 수익화 SDK 증거 아님. 실제 광고/결제 도입 때 다시 작성|
|아동 기준|만14세 미만 동의 필요 처리와 Families/실제 타깃 별도 확인. 무수집 선언만으로 법적 의무 면제 아님|
|제3자 제공 및 문의|Google Play 설치, 브라우저/호스팅/외부 이동·사용자 직접 공유와 실제 운영자 수집·위탁/국외이전 구분. 테스트 연락처/문의 처리, 보관/삭제, 회사명/연락처·시행일·실제 URL 확정. 서버 개인정보 처리 여부와 법적 근거/고지 필요성 확인|

### 최종 실제 빌드 체크리스트(12/13 실행, 16 문서)
- [ ] 정확한 실제 배포 AAB/패키지/서명/버전 및 웹 시작 origin, local www 대조; src/live v39 이상 확보. JS/CSS/HTML/서비스워커/동적 URL 및 SDK 목록, merged manifest 권한(AD_ID 포함), dependency tree와 WebView/TWA/네이티브 플러그인.
- [ ] 실제 최초설치·첫판·뽑기·마스코트 성장/정산·저장/복원·내보내기·백그라운드/재실행·외부 열기·광고/결제(도입시)에서 DNS/HTTP(S)/소켓 목적지 및 데이터 종류·목적·필수/선택·공유·암호화 확인. 자체 파일 다운로드와 사용자 데이터 업로드 구분. 호스트/CDN 로그·접근/보존/국외이전·사용자 통제 확인; 실제 개인 데이터/토큰은 공용 장부에 올리지 않음.
- [ ] 앱 초기화·재설치·브라우저 저장 삭제·OS backup/restore 및 exported file 검증. 로컬 프로필과 온라인 회원가입/계정 삭제 필요 여부 구분. 가족/마스터/진단 훅 노출 금지. TWA 운영 도메인 전환 시 저장의 origin 분리/이전 및 사용자 안내.
- [ ] Data safety 14개 유형·수집/공유·보안·계정·광고, 실제 앱+SDK+제어 WebView 기준. 내부 테스트만이면 양식 면제, 비공개/공개/production 전환 시 필요. 로컬 처리만은 off-device 수집 아님; 원격 분석/광고/결제/호스트 전송은 실제 정책 정의로 평가. 수집 없음은 조건부 후보. 개인정보처리방침은 무수집 앱도 실제 처리에 맞게 준비, 공개 접근 가능 비편집 URL·앱 내 접근 및 문의처. 개인정보보호법 제30조·제22조의2 등 전문가 확인 필요. 기존 한/영 정책 R03와 v28 마스코트 추가 문구를 활용해 Pages 수정 후보 작성 후 기존 권한자로 적용(이번 수정/공개 승인 아님).
- [ ] 최종 IARC/대상 연령/스토어 소재 일치. 광고·결제·분석·온라인 저장 추가 시 반드시 Data safety·정책·IARC 등 갱신. 실제 현행 보상/확률 조건이 일치하는지 검사. 제출 및 결제는 승인된 담당만.
공식 출처(2026-12-09 확인): https://support.google.com/googleplay/android-developer/answer/10787469?hl=en (수집 정의/SDK/WebView, 검색 결과 확인; 본문 직접 재열람은 접근 오류), https://support.google.com/googleplay/android-developer/answer/10144311 (사용자 데이터 정책 검색 결과 확인; 본문 직접 재열람은 접근 오류), https://www.law.go.kr/lsInfoP.do?ancYnChk=0&lsId=011357 (현행 개인정보 보호법), https://support.google.com/googleplay/android-developer/answer/10788890?hl=ko (Console 요건). 기존 R03/V28의 확인 기록과 구분. 실제 AAB/호스트·계정 현황 미확인.

## 5. 대표가 할 일 vs 우리가 할 일
|순서|대표 주형|실무(기존 지휘선)|
|---|---|---|
|당장 제출 준비 전|실제 TWA 시작 도메인·앱 ID·계정/문의·실제 타깃 결정/승인; 기존 승인/보류 확인. 인증/신고는 직접 또는 명시 승인 경로|12/16: privacy.html 위험 문구 보완 후보·DAL 실측·최종 AAB 정책 점검; 15/16: 냠냠디펜스 선행권리/상표 결과 확보·AI 소재 표시표|
|비공개 테스트 시작 전|승인된 트랙/테스터 확보, 실제 계정 인증. 실제 출원/구매/계약은 필요시 승인|13/12: 실제 사용 가능 빌드, 닫기/저장/네트워크/등급/권리 검수; 15: 테스터 안내/정확 스토어 소재; 10: 음원 출처 확보/무료 교체 후보|
|연속14일|실제 참여 유지 및 문제 제보, 권한 신청 승인|13/15: 피드백/개선/테스트 기록과 재심사 준비|
|[비공개]
관련 기존 체크리스트: design/T-20261207-008-followup/implementation-01/product/release-readiness/KR-PLAY-LAUNCH-CHECKLIST-R01-20261208.md 및 design/16-rights/20261209-V28-* . 추가 작업판/중복 발주 없음. **현재는 사용자 요청에 따라 조사·문서 등록만 수행.** 위험이 있다는 이유로 승인된 내부 개발을 멈추지 않되 외부 출시/유료/상표 확정과 분리한다.