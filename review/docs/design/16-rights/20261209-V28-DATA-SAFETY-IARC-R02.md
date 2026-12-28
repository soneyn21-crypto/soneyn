# v28 데이터 보안 및 IARC 답변표 R02
2026-12-09 KST · T-20261207-008 · 16 사업·권리관리부 · 내부 후보, 제출 금지
기존 R03-V14-INTERNAL-TEST-DATA-SAFETY 및 V18-IARC-QUESTIONNAIRE 후속. 법률 판단은 전문가 확인 필요. 회사/개발자명, 앱 ID, 연락처, 시행일: __________ (사용자 결정). heeya 혼동 관련 기존 보류 유지.
## 1. 실제 변경 및 코드 확인
src/live/README.md v28 1796775462-f329(blob f616fc68267383406e999ea1fe9f4fe3f433043f). 직접 읽은 파일: home.js 5a7849e0787e87ea99842f5ab8e5d6f2a068c41c; data.js 97660a814086a6bb8d05225a3fa63acafef674cf; game.js 2a9ecdbeda1de412ec21371772de5ae2b4692ef1; save.js 38342c0953559ea8ce0a73d332e94f37d33f6a41; index.html 67dc7ccebd1f071d73c0d8fc3bce698e7893b451; mascot.js 5a85d5acc4b9bda4daa877e5f4ae9164ef00a0cb; core60.js 204b5e0b8096e0e82bd9424cd3a9049367dccf24; evo.js d9f02f1b4432b9b14db994b93770c7b0291ae40f; skill60.js f4fd1cd1a2c8d8fac9720f647b010a94bfb56797; enemy-motion-r2.js 57f541dfacd353d7b7356ae706931c1fe3a6a7da; art-r1.js 02d00c37025a74a50e857377b8fbd35eb204a0ac; fxsheet.js 65962e4939ffd267b41e645054fbd0e6013e252d; adaptive-controls.js dce0f77d6414d38de3ccde82ca5fb7a9cd272e83; first-journey-beta.js b2555ac76c17a622f70f3249f02f4e1dfd1b68da; fruitless-beta.js 1fbf8228f5c0309a09832d0189d28fe44606cb29. 최신 장부 SOURCE-200.SHA256SUMS blob bc7c8a3fee14327a1b63e41901cb21088c607500. 이전 v12 35JS 감사 및 v14/v18 델타 근거 참고, 이번 변경 모듈 소스 직접 확인; 전체 51 실물 전수 재검사/해시 재계산, 라이브 201/전체 자산/AAB 실물 미실시. 이전 README 파일수/축약 해시는 현재 전체 장부의 실제 수치와 다를 수 있음. 게시 후처리 실물 미확인.

### 데이터 흐름
|범주|근거 및 실제 처리|확정/미확인|
|---|---|---|
|로컬 메타/런|game.js L54–82 localStorage, KM/KR, fbqa test 분리. 카드·재화·설정·진행·기기 로컬 프로필. home L784–801 onlineId 생성(로컬 uid/생성시각 및 향후 프로필 준비), 온라인 랭킹·시즌 없음 안내.|웹 로컬 확인, 원격 계정/전송 미발견. 로컬 uid를 앱에 식별자가 전혀 없다고 표현 금지|
|**마스코트 추가**|mascot.js L19 fresh(): {id:null,stage:1,star:1,material:0,receipts:{}}. L73–99 정산의 runTag별 재료 수령액 receipts, M.mascot 저장 및 실패 처리. L103–126 선택·성장·비용·별·단계. 별도 네트워크/새 storage key 없음; 기존 M.saveMeta를 통해 동일 프로필 저장. WeakMap/전투 상태는 실행 메모리. export/import는 전체 메타를 포함하므로 마스코트도 백업에 들어감.|앱 활동/게임 진행 로컬. 개인정보처리방침 처리 항목에 추가. receipts는 내부 정산 기록이지 실제 결제 영수증 아님. 실제 v28 4종/3단계 별5, 7단계 미래안은 아직 미구현|
|저장 R05|save.js L12–14/R04·R05, r04 claim/draft, journal, conflict keep, localStorage get/set/remove, 15초 재시도, 기존 백업/손상 원문/이전 pair 및 Web Locks/메모리 fallback. |기기 내부 복구·충돌 증거 보관. 자동 삭제·동시성 완전 보장 금지; 최종 앱 삭제/OS 백업 검증|
|리소스 요청|index L599–601 fetch 자체 JS, pk/index.json 및 pk/*.wasm; game L240/247 자체 s/*.mp3; core60 L35 sfx/c60/*.mp3; art-r1, evo, mascot, skill60, fxsheet 내부 이미지/VFX 경로. |동일 출처/로컬 웹뷰 상대경로. 네트워크 요청 0이라는 표현 금지|
|**외부 이동 신규 확인**|index.html L659–663 고정 https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF 를 사용자가 “브라우저로 열기” 버튼 누를 때 kakaotalk://web/openExternal?url= 으로 전달. 닫기 L665–669 localStorage/sessionStorage 플래그. home 기존 설치 안내 딥링크도 존재.|자동 분석 전송 아님. 사용자가 여는 외부 링크이며 실제 도착 서비스 로그는 미확인. 정식 Android에서는 공개 베타 링크/카톡 안내 노출 필요성을 검토하고 도메인/동작 승인. “외부 연결 전혀 없음” 문구 사용 금지|
|진단|기존 devInfo/console round-probe/성능·기기 정보 표시/수동 복사. |자동 송신 미발견. 최종 호스트·로그/실통신 확인|
|광고·결제·분석|data.js PRODUCTS 가격 null, SHOP 게임 재화. 직접 검토한 신규 모듈에서 외부 광고·Billing·분석 연동 미발견. 기존 ftue Capacitor.App 브리지 존재.|최종 Android SDK/Gradle/Manifest 및 앱 네트워크 미확인. 향후 광고/IAP 계획은 현재 설치본과 분리|

## 2. Data safety 예상 답변
공식 Google 기준 내부 테스트 트랙에서만 활성인 앱은 Data safety 작성 면제, closed/open/production은 필요. 기기 내 처리만 하면 off-device 수집에 해당하지 않으나 앱 제어 WebView/SDK의 전송 포함. 아래 No는 최종 AAB와 해당 기능이 실제 일치하고 기기 밖 수집/공유 없음을 확인할 때의 후보. 현재 자동 수집/공유 부재 확정 금지.
|질문|답변 후보/상태|
|---|---|
|필수 공개 사용자 데이터 수집 또는 공유?|No 후보, 미확인: 최종 AAB·호스트/CDN 로그·웹뷰 및 실제 네트워크|
|수집/공유 유형|조건 충족 시 없음; 아래 매트릭스|
|전송 중 암호화|수집 없음 확정 시 해당 없음, 그 외 실제 모든 전송 검증|
|원격 계정 생성|No 후보: 로컬 프로필/uid만 확인|
|계정 삭제 URL|원격 가입 없음 확정 시 해당 없음. 데이터 삭제 지원 방식 미확인|
|광고 포함 / IAP (별도)|No/없음 후보, 최종 Android SDK/상품 확인|
|정책 URL, 문의, 대상연령|__________ 사용자 결정, 기존 초안 갱신 후 공개 승인|

|데이터 유형|소스 근거|조건부 수집/공유|
|---|---|---|
|위치|위치 전송 미발견, IP/호스트 로그 별도|없음/없음 후보|
|개인정보|로컬 프로필 표시값, 외부 회원가입 미발견|동일|
|금융정보|재화·정산·마스코트 재료 내부 기록, 실제 구매 미발견|동일|
|건강/피트니스|관련 송신 미발견|동일|
|메시지|관련 송신 미발견, 수동 파일/클립보드 공유 별개|동일|
|사진/영상|자체 이미지 요청, 이용자 사진 업로드 미발견|동일|
|오디오|자체 음원 요청, 녹음 업로드 미발견|동일|
|파일/문서|수동 저장 내보내기·가져오기, 자동 업로드 미발견|동일|
|캘린더|관련 송신 미발견|동일|
|연락처|관련 송신 미발견, 테스트 이메일/문의 운영 별개|동일|
|앱 활동|진행·뽑기·마스코트 선택/성장/정산 로컬|동일|
|웹 탐색|카톡 외부 브라우저 전환 링크; 탐색기록 수집 미발견, 호스트 로그 미확인|동일|
|앱 정보/성능|로컬 성능·기기 정보·수동 복사·console 진단|동일|
|기기/기타 ID|로컬 uid·잠금 토큰, 원격 송신/광고 SDK 미발견|동일|

### 개인정보처리방침 한/영 추가 문구 후보(기존 R03의 공란/전제 유지)
KO: “게임 진행 유지 및 복구를 위해 선택한 마스코트의 식별값, 진화 단계, 별 등급, 재료 수량과 플레이 정산 기록을 기기 내 게임 저장에 포함합니다. 중단·충돌 복구용 기록과 사용자가 직접 내보낸 백업에도 이 정보가 포함될 수 있습니다. 외부 브라우저 열기를 선택하면 별도 웹서비스로 이동할 수 있으며 해당 서비스의 정책이 적용될 수 있습니다.” 
EN: “To maintain and recover game progress, the on-device save includes the selected mascot identifier, evolution stage, star rank, material balance and gameplay settlement records. Recovery records and user-exported backups may include this information. If you choose to open the game in an external browser, you may be directed to a separate web service subject to its own policies.”
최종 앱이 외부 베타 링크를 제거했다면 해당 문구를 실제 동작에 맞게 바꿈. 기기 데이터 초기화/OS backup·수동 내보낸 파일 별도. 보유기간·위탁·국외이전·로그·문의·테스터 정보 확인 전 공란 유지. 실제 공개/정책 등록 없음.

## 3. IARC 예상 답변(실제 Console 질문/분기 미열람)
|주제|v28 현재 답변 후보|근거 및 미확인|
|---|---|---|
|Category|Game|판타지 디펜스|
|Violence / fantasy/cartoon violence|Yes / Yes|game 공격·처치, skill60 AoE/기절, mascot 파동/브레스, enemy-motion hit/death, core60 첫 진화 및 evo/VFX|
|무기|Yes 후보|data 쌍권총·검·활·대포. 무기 없는 게임으로 답하지 않음|
|인간/인간형 대상 폭력|미확인|실제 공격 대상 및 컷인 검수|
|사실적/잔혹한 폭력|No 후보|만화풍 코드, 검수 실물 필요. 초코 흑룡 대체 자산 포효 및 붉은 갑주를 피/잔혹 표현으로 자동 분류하지 않음|
|혈흔·신체훼손|미확인|전체 원화/7단계 및 신수·보스 사망 연출 확인 필요|
|공포/놀람|미확인|보스 경고·포효·마스코트/신수 진화, 실제 음향/연출 강도|
|성적 콘텐츠·노출|No 후보, 실물 미확인|전체 아바타/스킨/신수 확인|
|욕설·저속 유머|No 후보, 미확인|텍스트·음성 전체 확인|
|술·담배·약물|No 후보, 미확인|간식/판타지 독구름과 실제 사용 구분|
|차별·범죄|No 후보, 미확인|실물 전체 확인|
|무료 무작위 아이템|Yes|일반/고급권, 장비/펫, 첫판 랜덤 결과/보정|
|마스코트 무작위 획득|No(현재 확인)|사용자 1회 직접 선택, 확정 비용 성장·조건부 정산. 미래 육해공/7단계 후보 미적용|
|실제 돈 구매|No 후보|PRODUCTS price:null, 현재 게임 재화만. 최종 AAB·상품 확인|
|유료 무작위 구매|No 후보|현재 실제 돈으로 구매 가능한 재화 없음 확인 시. 미래 IAP 시 재설문|
|실제/모의 도박|No 후보, 미확인|캡슐 수집과 퍼즐/짝맞추기, 현금 베팅/환전 미발견. 전체 콘텐츠 확인|
|사용자 간 상호작용/UGC/채팅|No 후보|로컬 onlineId/준비 데이터, 온라인 랭킹 미구현 안내. 최종 서비스 검증|
|정밀 위치 공유|No 후보|관련 기능 미발견|
|제한 없는 인터넷 접속|No 후보|외부 브라우저 열기 고정 게임 링크는 자유 브라우징 제공과 구분. 최종 Android 노출 확인|
|광고(별도)|No 후보|실 광고 미발견, 최종 SDK 확인|
|대상 연령(별도)|사용자 결정|귀여운 외형만으로 아동 여부 확정/회피 금지. 실제 콘텐츠/광고/대상과 일치|
|국내 등급|미확정|전체/12세 목표 검토 가능하나 IARC/GRAC 산출과 실물에 따라. 폭력·공포/향후 수익화 반영|

## 4. 남은 최소 검증
12/13 최종 AAB·www 일치, merged manifest, dependency tree, 네이티브 SDK·실제 통신/호스트 로그 및 WebView 리디렉션, 백업/완전삭제·복원/내보내기·마스코트 상태, 카톡 링크 제거/노출, 가족/마스터/진단 상용 가드. 05 실제 7단계 원화/연출/공포·잔혹 표현, 15 실제 광고/대상 연령, 16 사업자·정책 공란 및 유료화 전 변경 검수. 이전 무광고/무결제 문구를 상용 수익화 빌드에 복사 금지. 법률 판단 전문가 확인 필요. 
공식 출처(2026-12-09 확인): Google Data safety https://support.google.com/googleplay/android-developer/answer/10787469?hl=en-en ; 사용자 데이터 https://support.google.com/googleplay/android-developer/answer/10144311?hl=ko-KR ; IARC https://support.google.com/googleplay/android-developer/answer/9859655/content-ratings-for-apps-and-games 및 https://support.google.com/googleplay/android-developer/answer/9898843?hl=ko ; 한국 요구 https://support.google.com/googleplay/android-developer/answer/6223646?hl=en-en ; ESRB 유료 랜덤 구매 https://www.esrb.org/blog/in-game-purchases-includes-random-items/ . 실제 제출 및 신규 과금/게시 없음.
