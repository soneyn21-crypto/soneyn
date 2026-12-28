# 냠냠디펜스 | 한국 Google Play 상업 출시 한 장 체크리스트 R01

**T-20261207-008 · 16 사업·권리관리부 검토 후보 · 공식 출처 확인 2026-12-08 KST(아래 모든 링크 공통)**  
[비공개]

**일정:** 준비·신고(권장 병행) → 상용 안전 빌드/앱 콘텐츠 → Play 비공개 테스트 12명·연속 14일 → 프로덕션 권한 심사 통상 7일 이내 → 출시 심사(기간 미확인) → 출시 후 광고 심사(AdMob 통상 2~3일). 테스트 준비 완료 기준 약 3~5주 이상은 계획 추정, 출시 약속 아님. 12/07 계정 개설이나 웹 베타는 14일에 산입되지 않는다. 예: 12/14에 12명 연속 참여 시작 시 12/28 동일 시각 이후 요건 충족 가능; 심사·보완 별도.

|순서/완료|해야 할 일·마감·담당|기간(공식/추정 구별)|공식 출처(확인 2026-12-08)|
|---|---|---|---|
|01 [ ] 계정|주형: 기존 계정 본인·연락처 인증, 비루팅 Android 10+ 실기기 Play Console 앱 인증, 앱 ID 확정 전 최초 업로드 금지. 개인 계정 수익화 가능; 상업적 사업자 유형 적합성과 전환 필요 여부 Google 지원 확인(미확인). 기존 계정 유지 우선, 새 계정 구매 금지.|기기 인증 1분 미만(공식), 신원 심사 미확인|[계정 유형](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en-ID) · [인증](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en&rd=1) · [실기기](https://support.google.com/googleplay/android-developer/answer/14316361?hl=en)|
|02 [ ] 게임업 등록|주형: 영업소 관할 시군구. 게임산업법 제25조상 제작업/배급업 영위 전 등록 원칙(영리 개발이 이미 사업 영위인지 즉시 확인); 자체 제작·Play 배포 시 두 업종 각각 필요한지, 자택 용도/주소·온라인 배포 역할·예외 및 지방 수수료는 관할청 미확인. 보수적으로 양 등록 검토. 임차 시 계약서, 제작시설·장비 명세(제작), 사업계획서(배급) 준비.|정부24 각각 총 3일, 병행 가능 여부 미확인|[법 제25조](https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291207) · [시행규칙 제15조](https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=279203) · [정부24 등록](https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13700000177)|
|[비공개]
|[비공개]
|05 [ ] 빌드/권리|11·12·13: 정식 패키지와 같은 앱의 테스트용 AAB, 서명/타깃 SDK 최신 요구 확인, 가족 프로필·마스터 권한·검사 훅 제거 및 Q04 상용 가드 PASS. 16: 실제 원화·폰트·음원·SDK 권리 증빙/고지; 기존 음원 86개 권리 최종 미확인. 한국 외부 테스트도 등급분류 또는 적법한 시험용 예외 확인 전 배포 보류. 웹 베타≠Play 테스트.|개발/검수 기간 미확인|[게임산업법 제21조](https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291207) · [Play 테스트](https://support.google.com/googleplay/android-developer/answer/14151465) · [Play 정책](https://support.google.com/googleplay/android-developer/answer/18265346)|
|06 [ ] IARC/국내 표시|12·13·15/주형 승인: Play Console → 정책/앱 콘텐츠 → 콘텐츠 등급 시작 → IARC 연락 이메일, 게임 카테고리, 폭력·구매·무작위 아이템·상호작용 등 실제 답변 → 산출 등급 확인·제출 → 인증서/한국 GRAC 등급·번호 확인/보관. 일반 비19+는 Google 자체등급분류 경로; 19+ 또는 모의 도박 등은 별도 GRAC 증명 필요. 등급·상호·내용정보/번호 등 국내 게임 내 표시와 변경시 재설문 확인. 최종 등급 및 표시 위치/별도 시험용 절차 미확인.|설문 작성 시 산출 등급 표시(공식), 별도 심사 기간 미확인|[IARC 설문](https://support.google.com/googleplay/android-developer/answer/9859655?hl=ko) · [IARC 안내](https://globalratings.iarcservices.com/ko/iarc-%EC%95%88%EB%82%B4/) · [한국 예외](https://support.google.com/googleplay/android-developer/answer/6223646?hl=en-en) · [법 제33조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025570491) · [시행령 별표3](https://www.law.go.kr/lsInfoP.do?lsId=010307)|
|07 [ ] 개인정보·데이터 보안·광고|12·13·16: 최종 광고/결제 SDK·권한·전송/공유·국외이전·보관/삭제·백업·문의처 실제 조사. 개인정보처리방침 공개 접근 가능한 비편집 HTML URL(앱 내부 및 Console), Data safety 작성(비공개 테스트도 필요, 내부 테스트만 예외), 광고 포함 여부/앱 접근 지침 신고. 계정 생성시 앱 내·외부 삭제 경로와 데이터 삭제 구현. 과거 무광고/무SDK/allowBackup=true 사실을 신규 빌드 수집 없음으로 복사 금지.|작성 1~2일 계획 추정, SDK·네트워크 검수 별도 미확인|[Data safety](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en-EN) · [사용자 데이터](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) · [개인정보보호법](https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&lsId=011357)|
|08 [ ] 대상 연령|15·16/주형 결정: 실제 청소년·성인용 전략 수집 게임으로 설계·마케팅하는 경우 13~15/16~17/18+ 중 실제 대상만 신고; 18+만 실제 타깃이면 해당 항목만. 등급과 타깃은 별개. 귀여운 캐릭터만으로 아동용 확정도, 연령 체크만으로 아동 분류 회피도 불가. 어린이 대상 문구/교육·유아용 기능/광고 소재 및 실제 콘텐츠 일관성 점검; 아동을 포함하면 Families 및 인증 광고 SDK, 혼합 타깃이면 중립 연령 확인 등 적용. 한국 만14세 미만 동의 필요 개인정보는 법정대리인 동의·확인. 만13세 대상 포함시 별도 한국법 확인. 허위 연령 금지.|설문 당일 가능(추정), 정책 심사 미확인|[대상 연령](https://support.google.com/googleplay/android-developer/answer/9867159?rd=1) · [Families](https://support.google.com/googleplay/android-developer/answer/9893335?rd=1) · [개인정보보호법 제22조의2](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029331669)|
|09 [ ] 인앱결제·확률 표시|03·11·12·13·16: 상품/가격·실제 지급·중복방지·영수증·환불/복원·미성년자 거래 검수, 원칙 Play Billing 사용. 유료/간접 유료 무작위 상품의 아이템별 실효 확률을 구매 직전 가까운 위치에 공개; 덱 제한, 천장, 확률 변동·합성/강화 확률 포함 실제 로직 일치. 국내 법 제33조·시행령 제19조의2/별표3의2 게임·홈페이지·광고별 표시 적용 검토. 제작/배급/제공자 각각 정보서비스 업종 중소기업이고 연평균 매출 1억원 이하 등 법정 제외 조건 있으나 당사 해당 여부 미확인; Google 구매확률 정책에는 이 예외를 전용하지 않음. 판매 전 표시·QA 필수.|구현/검수 미확인|[Play 결제/확률](https://support.google.com/googleplay/android-developer/answer/18265346) · [국내 법 제33조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025570491) · [시행령 제19조의2/별표3의2](https://www.law.go.kr/lsInfoP.do?lsId=010307)|
|10 [ ] 비공개 테스트|12·13/주형: 앱 설정 완료→Closed testing→테스터 이메일/그룹·opt-in 링크→최소 12명 계속 참여(15~20명 모집 권장, 강제 아님), 실제 플레이 피드백·수정/기록. 12명이 14일 연속 참여 상태 유지; 탈퇴 후 재참여는 연속기간 재산정. 웹/내부 테스트 불산입. 테스트 결제·광고는 테스트 계정/테스트 광고 사용. 실제 시작일 미확인.|14일 이상 필수 + 초기 심사/준비 미확인|[Play 비공개 테스트](https://support.google.com/googleplay/android-developer/answer/14151465)|
|11 [ ] 프로덕션·출시|주형 승인, 기존 단일 게시자: 대시보드에서 권한 신청→테스트·피드백·준비 답변→승인 후 정식 AAB/등록정보/한국 배포/심사→최종 공개. 추가 테스트/거부 가능. 법정 등록·등급·권리·결제 보안·실기 검수 전 출시 금지. 광고를 이유로 앱 사용을 방해하지 않도록 검수.|권한 심사 통상 7일 이내(더 길 수 있음); 정식 심사 기간 미확인|[Play 비공개 테스트 및 권한](https://support.google.com/googleplay/android-developer/answer/14151465) · [Play 정책](https://support.google.com/googleplay/android-developer/answer/18265346)|
|[비공개]

### 주형 직접 해야 할 일(마감 순)
- [ ] 지금: Play 계정 신원·전화·실기기 인증 상태 확인; 상호·실제 사업장·공개 주소/연락처 검토, 관할 시군구에 제작·배급업/자택 가능·현재 사업영위/시험용 요건 질의, 패키지 ID 결정. 01~02 근거.
- [비공개]
- [ ] 테스트 시작 전: 실제 대상 연령·상품/광고 운영방침 승인, 앱 콘텐츠/IARC·개인정보/데이터 보안 답변 확인, 계정 정보 직접 입력, 12명 이상 실제 opt-in 확보. 05~10 근거.
- [ ] 연속 14일 충족 후: Play 프로덕션 권한 신청 및 심사 회신. 11 근거.
- [비공개]
- [ ] 영업 후: 월별 매출/광고·수수료·환불·환율 장부 보존, 세금 신고·납부. 12 근거.

**[비공개]