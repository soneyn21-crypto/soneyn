# v18 IARC 콘텐츠 등급 예상 답변표 R01
2026-12-09 KST · T-20261207-008 · 16 사업·권리관리부 · 내부 제출 준비 후보. Play Console 실제 설문 미열람/미신청, 등급 발급/공개/지출 없음.
대상: v18 1796767950-b82f 무료 테스트 버전. 정확 복원 home ae3b299700a6818b41613102b1e27f2abc96c683dbbb356c94ad5c27a90e834d, data 49b119179feca01f335d68d98c03b76f0c812b3557e30d747ae95aa6de8f4bc7. 200파일 장부 blob 0cd57cf4612973aa432ebf3712d5e2c0c164635d. 복원 근거는 같은 폴더 V18-ODDS-COMPLIANCE-REVIEW-R03-20261209.md. game 7480fd05…는 게시 장부 식별, 전체 런타임·음원/영상·최종 AAB 검수 미실시. 문항 문구/분기는 실제 Console의 언어·버전·지역에 따라 다름; 아래는 공식 정책 기반 주제별 예상 답변(공식 설문 복제 아님).

## 답변표
|예상 문항/영문 주제|현재 무료 v18 후보|실제 소스 근거 및 조건|
|---|---|---|
|Category|Game / 게임|조합·수집·판타지 디펜스; home gachaPanel, recipePanel, 전투 진입|
|Violence|Yes / 예|data.js의 dmg, attack, stun, burn, 즉시 처치; home 전투 hurt2(), hp<=0 및 fx_puff. 반복 전투가 핵심 콘텐츠|
|Fantasy/cartoon violence|Yes / 예|간식/동물/신수, 번개·마법·브레스·타격 연출. 시각 표현 최종 검수 필요|
|Weapons / weapons used in combat|Yes 후보(무기 없는 것으로 답변 금지)|data u02 쌍권총 연사, u04 저격, 검·활·대포 계열. 실제 표현의 사실성/모델/공격 대상은 영상 확인. 사용자가 언급한 만화풍이라도 무기 존재와 폭력 존재를 숨기지 않음|
|Violence toward humans / human-like characters|미확인|인간형 영웅 및 동물형/신화 유닛 존재; 최종 적·보스·공격 대상 및 모든 연출 확인 후 실제 질문에 답변. 인간형 아바타 존재만으로 공격 대상 확정 금지|
|Realistic violence / graphic violence|No 후보, 시각·음향 확인 필수|검토한 코드에서 실사 상해 중심 표현 근거 미발견. 도철이 적을 삼키는 등 스킬과 고등급 신수 컷인 실제 영상 확인|
|Blood / gore / dismemberment|미확인(없다면 No)|텍스트/코드만으로 모든 팩·모션의 혈흔/상처·신체 절단 표현 부재 증명 불가. 검수된 최종 화면/애니메이션·보스 사망 연출 필요|
|Fear / horror|미확인|신수·괴수·보스, 갑작스러운 연출·음향 가능. 고등급 신수 위엄/공포 표현과 실제 놀람/공포 강도 확인|
|Sexual content / nudity|No 후보, 미확인|검토 텍스트에서 관련 콘텐츠 미발견, 아바타·스킨·신수 전체 그림/영상 확인|
|Strong language / crude humor|No 후보, 미확인|검토 범위 부적절 언어 미발견; 전체 문자열·음성/텍스트·효과음 확인|
|Alcohol / tobacco / drugs|No 후보, 미확인|간식·음료·독구름 판타지 효과는 실제 약물 사용과 구분. 전체 원화/스토리 확인|
|Discrimination / criminal activity|No 후보, 미확인|검토 코드의 관련 묘사 미발견; 실제 전체 콘텐츠 검수|
|Random rewards / loot box-like mechanics (including free if asked)|Yes / 예|home L289~294, data L395~396. 일반·고급 뽑기·중복 조각·20회 보장. 무료 랜덤 결과 자체는 존재|
|Real-money in-game purchases|No 후보(현재 실제 판매 없음)|data PRODUCTS price:null; home SHOP은 무료 진주/보석 소비; 실제 결제 SDK 및 최종 AAB/상품 등록 미확인. 문항이 이미 예정된 향후 기능까지 요구하면 계획을 밝히고 그 문항 범위대로 응답|
|Paid randomized items / In-game purchases includes random items|No 후보(현재 무료만 확인될 때)|실제 돈·돈으로 구매 가능한 재화의 유료 확률 상품 없음 전제. 유료 보석→고급권 등 도입 전 Yes 및 재등급 설문. 무료 랜덤 보상 유무 질문과 유료 랜덤 구매 질문 혼동 금지|
|Simulated gambling / real gambling|No 후보, 미확인|캡슐 뽑기는 게임 내 카드 무작위 획득; miniPanel 조개 짝맞추기/간식 블록 퍼즐은 점수/기술 중심. 슬롯·카지노·베팅·현금 환전은 검토 home/data에서 미발견. 모든 미니게임, 연출, 실제 현금/환전·베팅 기능 최종 확인. 무료라는 이유만으로 모의도박 부재를 단정하지 않음|
|Users interact / chat / user-generated content|No 후보|home L784 이후 local onlineId/프로필 데이터 준비, 이전 원문 L695~722의 서버 연결 없음/온라인 랭킹·시즌 아직 없음 안내. 로컬 표시명과 공개 UGC·채팅 구분. 최신 네이티브/서비스 확인|
|Shares precise location with other users|No 후보|검토 범위 위치 공유 기능 미발견. 최종 권한/SDK 확인|
|Unrestricted internet access|No 후보|일반 브라우저/검색 제공 기능 미발견; 앱 설치 안내 외부 브라우저 전환과 제한 없는 인터넷 브라우저 기능 구분. 최종 앱 내 링크/웹뷰 확인|
|Ads (별도 App content 질문)|No 후보|현재 무료 버전 실광고 코드 검토 범위 미발견; 최종 SDK/광고 확인. 향후 광고는 등급과 적합한 콘텐츠 제한|
|Target audience (별도 설문)|사용자 결정/미확인|등급과 실제 대상 연령은 별개; 어린이 대상 여부·광고/스토어 표현 사실대로. 낮은 등급을 받기 위해 답변 변경 금지|
|연령 등급 예상|확정 불가|만화풍 판타지 전투라 하더라도 폭력·공포·인간형 공격 대상 등 실제 표현에 따라 국가별 산출. 전체이용가/12세 목표는 검수 후보일 뿐이며 실제 IARC/GRAC 결과가 아님.|

## 최종 제출 직전 확인
1. 최종 Android AAB와 일치하는 게임 전체, 희귀 신수/영웅/모든 컷인/보스·사망·효과음·미니게임·장비·유료/광고 기능 실물 확인. 가족 전용/마스터/진단 경로 상용 가드 검사. 현재 v18 home/data 코드만으로 비시각 항목 일부 및 그래픽 표현 전수 확정 불가.
2. Play Console → App content → 콘텐츠 등급 → 시작 → 연락 이메일(사용자 입력) → Game → 실제 분기별 설문 작성 → 산출 등급 검토 → 승인 후 제출. 본 예상표는 문항 원문이 아니라 답변 준비용. 국내 Google Play 공식 추가요건의 GRAC 별도 증명 대상(19+ 등 해당 기준)을 실제 산출 및 콘텐츠 기준으로 확인. 등급/내용정보 표시의 실제 방법 및 번호는 최종 인증서 기준.
3. 광고/유료 구매/유료 랜덤 상품, 폭력·공포 표현, 온라인 상호작용 등 답변에 영향을 주는 변경 시 등급 설문 갱신. 일부 등급권역(예: PEGI 2026-06 이후 유료 랜덤 아이템 관련 기준)은 유료 전환 시 별도 재확인.
4. 15/12/13: 같은 출시 후보의 시각·음향, native SDK, 네트워크, 실제 상품 및 권한 검수. 16: 공식 정책/법령과 답변 검수. 사용자가 실제 이메일·타깃·상품 범위·제출 권한 결정 전 제출 금지.

## 공식 근거 (확인 2026-12-09)
- Google 콘텐츠 등급/설문/변경 시 재제출 https://support.google.com/googleplay/android-developer/answer/9859655?hl=en ; https://support.google.com/googleplay/android-developer/answer/18265346
- Google 한국 추가 요건 https://support.google.com/googleplay/android-developer/answer/6223646?hl=en-en
- ESRB 공식 interactive elements: 실제 돈 구매 및 돈으로 살 수 있는 재화로 무작위 상품을 구매하는 경우 https://www.esrb.org/ratings-guide/ ; https://www.esrb.org/blog/in-game-purchases-includes-random-items/ . IARC 모든 지역 문항과 동일하다고 단정하지 않음.
- PEGI 공식 표시 기준 https://pegi.info/what-do-the-labels-mean (2026-06 이후 유료 랜덤 등 일부 구매 요소의 등급 영향 명시). 실제 IARC 산출 확인.
- 국내 게임산업법 제33조 표시 https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025570727
