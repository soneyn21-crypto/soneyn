# Google Play 내부 테스트 데이터 보안 답변표 R03 — v14 저장 R03 후보
2026-12-09 KST · T-20261207-008 · 16 사업·권리관리부
비공개 내부 검토용. 사용자 승인 전 Play 등록/업로드, 공개 게시, 유료 서비스 가입 금지. 기존 R01/R02 보존.

회사/개발자명: __________
앱 ID: __________
개인정보 문의 이메일/전화: __________
개인정보처리방침 URL: __________
최종 Android AAB SHA-256 / versionCode: __________
대상 연령 / 출시 국가: __________

## 1. 실제 코드 확인 결과
기준은 사용자 지정 game fba506d8…의 **저장 R03-v13 적용 후보**. 확인 시점 STATUS.md에는 v13 1796743863-0295 게시, v14 해시 장부 조회 404. v14 게시/업로드 완료로 표현하지 않는다. 후속 save-r03-vis 후보 game 4434d671…은 이번 지정 대상과 다르므로 검토 결과를 자동 전용하지 않는다.
- 이전 V12-NETWORK-DATA-SAFETY-AUDIT-R02-20261209.md: v12 JS35/35, HTML2/2, CSS1/1, pk/index.json1/1 직접 SHA 일치 및 정적 검사. 200개 전수 바이트 검사/동적 통신은 아님.
- v12→v13 장부 직접 대조: 변경 beta-build-manifest.json, data.js, first-journey-beta.js, game.js, home.js. 나머지 동일 해시로 R02 소스 근거 재사용. 실제 기존 입력과 Codex 문자열 치환을 이번 실행에서 재현하여 아래 네 JS와 R03 3파일의 최종 바이트 SHA를 검증했다. SHA256 abc 표준벡터 일치.
|대상|직접 복원 SHA-256|판정|
|---|---|---|
|v13 data.js / R03 동일|49b119179feca01f335d68d98c03b76f0c812b3557e30d747ae95aa6de8f4bc7|v13 장부 일치|
|v13 home.js / R03 동일|26c531465c2fe2a4e716b51a41652832a69a6fa19541b178c997857990b19aa9|일치|
|v13 first-journey-beta.js / R03 동일|9b5c79406d4e899957083ed854eb9d704588915f6349e11824232ff100c7f85f|일치|
|v13 game.js|73f7c5cb9951a18bc09d68fefdfcd748a2a1e6b6edd27558ed3eda15a6bb15c4|일치|
|R03 game.js|fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f|공식 후보 출력 일치|
|R03 save.js|371e7af3f20123dc826ddc44032ae2b7fc836455908afd5226e9b173e01fb7d1|일치|
|R03 index.html|9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d|일치|
장부 SHA256 40c6494b16fdc16bf439dabb757393d4966f01b57507252e35145862442b2760, Git blob f369b51c2bf9103e3e9da5eb6a730f19341d51ac. 이전 R02 감사 Git blob e6902820b739fbc6609d55cb958ba147b7970777. R03 patch SHA256 b44e3431e8d48c3a635cf711928940b8909ac960f40975c552d8299639e4db13; blob c78cafd594aa31dc5a5a890506d2ea9585bf11d5. 전체 빌드 스크립트 실행이 아니라 해당 함수의 치환을 재현·해시 대조한 결과.

### 소스별 근거
- 기준 경로 P=design/T-20261207-008-followup/implementation-01/product/.
- v13 장부: handoff/web-claude/T-20261207-008-beta-v13/HASHES-v13-source-200.txt. P/gameplay-feedback-20261208/delivery/common/game.js→v10-hero-auto/apply_hero.py→first-merge-A/apply_first.py→first-A-supply-R06/apply_bundle.py(블롭 3a00079f06925a155a34b3155f89c706457db2d2). data 원본 src/c14/fruit/data.js, home 원본 handoff/web-claude/T-20261207-008-beta-v7/changed/home.js, journey 원본 P/adaptive-combat-20261208/delivery/overlay/first-journey-beta.js.
- R03: P/platform12-save-safety-r03-v13/patch.cjs, README.md 및 source-evidence.json(블롭 43877f813e20b4e192f4bdbb6f263ee193ff0633), save 원본 src/c14/fruit/save.js, index 원본 P/release-blockers-20261208/delivery/overlay/index.html + 기존 UI 2삽입. 입력/출력 직접 검증. 
- game.js L54–64 store/localStorage, r02CanWrite·r02MayCopy·r02Put. R03 save.js L23,37–40,135–137: 로컬 get/set/remove, __r02txn 복구 저널, __r02previous 이전 원문/헤더/판, __h, __bk1/__bk2/__boot/__pre/__broken 복구 정보, 저장 소유권 lease. index.html L554–556/585–592: 저장 불가 환경에 메모리 대체 localStorage/sessionStorage, navigator.locks 브라우저 내 잠금. 저장 코드 복사/내보내기/가져오기 및 OS 백업은 별도. FNV/Base64는 암호화 아님.
- R06 traceRound는 console.info('[round-probe]',JSON.stringify({tag,r,wt,ph,sl,coins,paused,ms})) 로컬 진단. 자동 서버 업로드나 원격 분석 연동 없음. 성능 진단(devInfo)도 로컬 표시/사용자 수동 복사.
- R03 index L599–601: fetch(x.s), pk/index.json, pk/p*.wasm. game L240/247 음원 fetch(av(...)), motion WAV, 자체 이미지/폰트/CSS. av/src/AOVR/ASSET_BASE='' 및 팩 Blob. 외부 HTTP(S) API·XHR·WebSocket·EventSource·sendBeacon·외부 script/광고/분석 태그 미발견. 웹 호스트 접속 자체와 접속 로그·CDN·실행 중 리디렉션/주입은 별도. test fbqa에서 설치 안내/서비스워커 조건 가드; 기존 SW 상태 미확인. ftue.js Capacitor.Plugins.App 종료/뒤로가기 브리지 존재. giant/index.html 별도 상대 경로 참조; 상용 포장 제외/404 확인 필요. 바이너리 및 메타데이터는 R02 범위와 동일한 한계.
- data.js PRODUCTS price:null, 실제 현금 판매가 아닌 기존 게임 재화 SHOP 및 권한 구조. 웹 코드에 광고·결제·분석 SDK 연동 미발견. 최종 Android SDK 부재를 이 코드만으로 확정하지 않는다.
- 과거 native 장부 design/claude-code/android/ANDROID-FACTS-AND-FIRSTRUN-QA-20261208.md blob f1ef6b4f935bd8831f70712da4e6a04157661cf3: Capacitor/@capacitor/app, INTERNET, allowBackup=true, 광고/결제/분석 SDK 미발견. 이전 빌드 근거이지 v14 최종 AAB 증거 아님.

## 2. Console 실제 입력 후보
내부 테스트 트랙만 활성화된 앱은 Data safety 제출 면제(공식 Google). 비공개/공개/정식 트랙 전환 전 작성. 내부 테스트는 선택적이며 신규 개인 계정의 12명·14일 비공개 테스트를 대신하지 못한다. 아래는 **최종 AAB가 동일한 로컬 www를 포함하고 기기 외 사용자 데이터 송신/공유 및 추가 SDK 없음이 입증된 경우**의 답변 후보. 현재 웹 코드 감사로 해당 가정을 상당 부분 확인했으나 Android 최종본은 미확인; 제출 버튼 누르지 않음.

|항목|조건 충족 시 답변 후보|현재 판정/확정 조건|
|---|---|---|
|필수 공개 사용자 데이터 수집/공유?|No / 아니요|웹 코드 자동 외부 전송 미발견. 최종 AAB, SDK/실통신·호스팅/로그 확인 후 확정|
|수집 데이터 유형/공유 유형|없음|off-device 전송이 없다면 로컬 정보는 수집으로 분류하지 않음|
|전송 중 암호화|해당 없음 (No가 확정돼 관련 질문 미표시 시)|TLS 보안 인증을 받았다는 뜻 아님. 실제 송신이 있으면 모두 암호화 여부 확인|
|사용자 원격 계정 생성|No 후보|로컬 프로필만 확인. 최종 앱/서비스 확인|
|계정 삭제 URL|해당 없음 후보|계정 생성이 없는 경우. 향후 생성 제공 시 앱 내·외부 삭제 구현/URL 필요|
|데이터 삭제 요청/삭제 방법|실제 지원 방식 확정 전 미확인|기기 앱 데이터/별도 백업의 삭제와 서버 삭제 요청 기능 구별. 지원 연락처 __________; OS 자동 복원 검증|
|광고 포함(App content 별도)|No 후보|웹 코드 실 광고 없음. 최종 SDK 및 광고 없음 확인|
|인앱결제(상품 설정 별도)|없음 후보|현재 price:null 및 무료 재화. 실제 Billing 연결 확인|
|개인정보처리방침 URL|__________|공개·비편집형·로그인 불필요 HTML 및 앱 내부 접근, 사용자 승인 후|
|대상 연령(App content 별도)|__________|실제 타깃/홍보 일치, 사용자 결정. 콘텐츠 등급과 별개|

### 데이터 유형별 판단
각 행의 수집/공유 '없음'은 위 AAB 조건 충족 시 답변 후보이고 현재 제출 확정은 아님.
|Google Play 데이터 유형|웹 코드 근거|조건부 수집/공유|
|---|---|---|
|위치|위치 데이터 수집/전송 미발견; 호스트 IP 처리 별도|없음/없음|
|개인정보|로컬 표시 프로필; 외부 로그인 없음|없음/없음|
|금융정보|게임 재화·보유 기록 로컬, 현금 결제 미발견|없음/없음|
|건강 및 피트니스|관련 송신 미발견|없음/없음|
|메시지|관련 송신 미발견; 사용자가 직접 복사한 자료 별도|없음/없음|
|사진 및 동영상|게임 자체 이미지 요청; 사용자 사진 송신 미발견|없음/없음|
|오디오|게임 자체 음원 요청; 사용자 녹음 송신 미발견|없음/없음|
|파일 및 문서|로컬 저장 파일 가져오기/내보내기|없음/없음|
|캘린더|관련 송신 미발견|없음/없음|
|연락처|관련 송신 미발견|없음/없음|
|앱 활동|로컬 게임 진행/뽑기/설정/round-probe|없음/없음|
|웹 탐색|브라우저 전환 안내, 외부 탐색 기록 송신 미발견|없음/없음|
|앱 정보 및 성능|로컬 UA/코어/메모리/해상도/성능·수동 복사|없음/없음|
|기기 또는 기타 ID|로컬 탭 잠금 ID; 광고 ID SDK 미발견|없음/없음|

테스터 이메일(Play 관리), 사용자가 자발적으로 보내는 문의/파일, 호스팅 로그 등은 앱 자동 수집과 구분해 실제 운영자 처리·위탁/국외이전·보존기간을 정책에 반영. 앱 제어 WebView의 데이터 송신은 양식 범위에 포함. 유료 IAP/광고/분석 도입 시 즉시 재감사, 이 무료 테스트 답변을 그대로 제출하지 않음.

## 3. 사용자 및 담당자 최종 게이트
- 12/13/기존 Android 담당: 정확한 AAB 및 www 해시, 최종 merged AndroidManifest/permissions/allowBackup/dataExtractionRules, Gradle dependency tree/플러그인, WebView 시작 URL/redirect, 앱 자체 DNS/HTTP(S)·소켓/로그 확인. 신설치/회전/뽑기/조합/저장·복원/수동 내보내기/재실행/백그라운드 실측. OS 백업·완전 삭제와 가족/마스터/QA 경로 상용 가드 확인. 네이티브 및 실제 호스트 미검증.
- 16/사용자: 실제 회사/문의/앱 ID/시행일/연령/테스터·문의 및 호스팅 처리 사실 확정. 허가·등록·게시·결제는 주형 결정. 기존 앱 ID 조건부 승인 기록과 별개로 이 문서의 입력칸은 사용자 요청에 따라 공란.
- **브랜드 혼동 메모(내부 전용):** Google Play 공개 목록의 다른 개발자명 Heeya Tech Studio를 2026-12-09 확인(https://play.google.com/store/apps/details?hl=en&id=com.youtubenew). 명칭 유사성으로 검색/사업자 식별 혼동 가능, 상표 침해/동일 사업자/패키지 등록 가능 여부 확정 아님. heeya 관련 확정 명칭·상표/도메인/앱 ID 조건은 주형 및 기존 director 승인·선행조사로 해결. 다른 업체의 이름·주소·연락처를 본 정책에 넣지 않음. 선행 상표 전수조사 미실시.

## 4. 공식 정책(확인 2026-12-09 KST)
- Google Data safety 및 내부 테스트 면제·기기 밖 전송 정의: https://support.google.com/googleplay/android-developer/answer/10787469
- 사용자 데이터/개인정보 정책: https://support.google.com/googleplay/android-developer/answer/10144311
- 내부/비공개 트랙 구분: https://support.google.com/googleplay/android-developer/answer/9845334
- 신규 개인 계정 테스트 요건: https://support.google.com/googleplay/android-developer/answer/14151465
- 심사 준비 및 정책 URL: https://support.google.com/googleplay/android-developer/answer/9859455
- 기존 개인정보/확률 문서와 최신 사용자 결정은 보존. 공개·신청·유료 가입 없음.
