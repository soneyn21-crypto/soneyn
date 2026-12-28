# v12 웹 정본 네트워크·데이터 보안 소스 검토 R02
2026-12-09 00:34 KST · T-20261207-008 · 16-business-rights · 기존 개인정보/데이터 보안 R01 후속. 공개/신청/유료 실행 없음.

## 판정
v12 게시 담당 보고 1796743468-ba02(2026-12-09 00:25). 정본 기준 handoff/web-claude/T-20261207-008-beta-v12/HASHES-v12-source-200.txt, Git blob 44a8cead3c9df434a49540275c764d47f82d2ab3. 200개 경로 전부 분류: JS35, HTML2, CSS1, JSON3, WebP67, MP3 76, WAV10, WOFF2 1, pack WASM5. 실제 코드/설정 바이트 SHA256 재계산 일치: **JS35/35, HTML2/2, CSS1/1, pk/index.json 1/1 = 39파일**. 이전 미검증 JS19개 모두 포함. 나머지 JSON 2개(beta-build-manifest.json, ui-polish-apply.json)는 빌드/적용 메타데이터로 로더의 실행대상이 아니며 이번 최종 바이트 재검증 안 함. 159개 바이너리의 해시/내용 전수 재계산 안 함. 라이브 서버와 최종 AAB의 동적 네트워크 검사는 미실시.

전체 35개 JS와 HTML2/CSS1에서 외부 HTTP(S) 목적지, protocol-relative URL, fetch/XHR/WebSocket/EventSource/sendBeacon, 외부 script·link·img·iframe/form, src/href·CSS url/@import·동적 생성 이미지/오디오, 분석/광고/결제 SDK 키워드 및 저장 경로를 정적 검색하고 해당 호출·해결 경로를 대조했다. 정본에 고정된 제3자 네트워크 목적지 및 외부 사용자정보 전송 호출은 발견되지 않았다. 문자열/경로 기반 정적 검사의 범위를 넘는 런타임 삽입·리디렉션·네이티브·호스트 로그는 증명하지 않는다. http://www.w3.org/2000/svg 및 URL 인코딩된 SVG namespace는 네트워크 전송 주소가 아니다.

## 호출 분류
|경로/근거|요청·처리|판정|
|---|---|---|
|index.html L550–577, SC 35 상대 JS + 9 inline|fetch(x.s), 실패 시 script.src=x.s; fetch('pk/index.json'), fetch('pk/p'+i+'.wasm')|동일 출처 상대 경로 GET. ASSET_BASE='' 및 AOVR 상대 경로/팩 Blob 확인|
|index.html CSS 및 link|a/f.woff2, a/us_u51.webp, a/home_bg.webp, a/ui_btn_orange.webp, ui-polish.css, apple-touch-icon.png; x-manifest-off 링크는 비활성 명칭|자체 리소스. 아이콘/manifest가 정본에 없는 경우 실제 HTTP 응답 미확인|
|pk/index.json (87e98d4b…) |5팩·636 엔트리: image/webp 635, font/woff2 1; 절대/상위/스킴 경로 0, 실행형 MIME 0|색인 확인. 로더가 byte slice→Blob URL로 처리; 실제 pack 바이트/임의 추가 데이터 미검증. WASM 확장자만으로 실행 모듈이라고 가정하지 않음|
|game.js L29–47,240,247,1550–1554|av()/src()/imgSrc()의 상대경로 및 AOVR/Blob, BGM/SFX fetch(av('s/'+…+'.mp3')), motion 이미지|자체 리소스; JS와 pk/*.wasm만 요청한다는 결론은 부정확|
|motion/presentation.js L191/196|motion/*.webp, fetch('motion/audio/'+n+'.wav')|자체 이미지·음원|
|assetlink.js L6–8/20/51/78, hall.js L15–16, look.js L6–24, menu-assets-v1.js L38–51, beta-brand-guide.js L33, ui-polish.js L82|이미지 src 및 CSS background; av/resolve/PK 또는 내부 경로|외부 호스트 리터럴 미발견, 리소스 경로는 상태 의존|
|ui.js L58–68|data:image/svg+xml 아이콘, SVG namespace와 url(#id)|네트워크 아님|
|home.js L16–20/553|이용자 설치 안내에서 kakaotalk:// 또는 intent://로 현재 URL을 외부 브라우저에 전달; test에서 isApp true로 설치 버튼 숨김. !NSX && https일 때 sw.js 등록 조건|자동 원격 분석 송신이 아님. 외부 앱 전환/서비스워커는 실제 사용자 동작·가드 검수 필요. fbqa 정본에서 sw 등록 조건 false; 기존 브라우저에 남아 있는 SW는 미확인|
|giant/index.html L16–25|../../av.js, ../data.js, ../../a/*.webp|동일 origin 상대경로지만 일부는 정본 폴더 밖일 수 있음. 별도 진단 페이지, 접근/404/포장 제외 여부 검수; 외부 호스트 아님|
|save.js, sec_save.js, play.js, game.js, home.js, ftue.js|localStorage, 로컬 잠금·백업·복원·수동 파일/클립보드 내보내기. test에서 SAVE_NS=fbqa|원격 전송 아님. 실사용자의 복사·공유 행동 및 OS 백업 별개|
|game.js devGq/devInfo + home.js perfPanel|메모리/코어/UA/해상도/성능 측정, 로컬 표시 및 수동 복사|검토 소스 내 자동 외부 전송 미발견|
|ftue.js L19–27|Capacitor.Plugins.App 뒤로가기/종료 연결|네이티브 브리지 존재, 웹 소스로 전체 Android SDK 부재 증명 불가|
|data.js PRODUCTS price:null, 기존 SHOP|무료 재화 교환/권한 설정; 실제 광고·결제·분석 SDK/네트워크 송신 연결 미발견|향후 상용 IAP/광고 추가 시 전면 재검수|

fetch 호출은 로더의 자체 JS/팩/색인, game.js의 s/*.mp3, motion/presentation.js의 WAV. XHR/WebSocket/EventSource/sendBeacon 및 외부 광고/분석 script는 검색·호출 대조 결과 발견 0. 정본과 게시 후처리(201파일)는 구분: 기존 v10 split/index.html a214988e… 및 tools/split_first_pack.py의 같은 origin 선행팩 요청 구조 참고 확인. v12 실제 배포 후처리 바이트는 직접 확보하지 못했다. post-process p5가 적용되었다고 가정하여 정본 결과로 합산하지 않는다.

## JS 전체 대조 근거
고정 해시 장부의 SHA256과 각 실제 UTF-8 원문의 SHA256을 독립 재계산(abc 표준 벡터 일치). 같은 파일명을 근거로 통과시키지 않음. 소스 후보를 조회한 Git blob은 아래. 상대 경로 기준 D=design/T-20261207-008-followup/implementation-01, P=D/product, S=src/c14/fruit, A=P/adaptive-combat-20261208/delivery/overlay, B=P/beta-polish-20261208/delivery/overlay. 모든 아래 30개는 v12 해당 항목과 일치.

|파일|원본 경로 또는 blob|검토|
|---|---|---|
|adaptive-layout.js|A/adaptive-layout.js · dfea0d21e8433dc6a844e8c50eedd055517b30fb|PASS|
|assetlink.js|A/assetlink.js · 77690f1f87b3b1e1b6f5d2adbe845cd38c40d9d7|PASS|
|av.js|S/av.js · 936e338b62cdaff2610535e6286e9a162b5e4fdd|PASS|
|ava.js|S/ava.js · 08376d02ceae42b2a585c5472b34d6549800573d|PASS|
|beta-brand-guide.js|B/beta-brand-guide.js · a38ed7a536ff258d66b2408eecbf624b106bddbc|PASS|
|char.js|S/char.js · fb2041b9d991940951865d293d08f79c29e320da|PASS|
|data.js|S/data.js · 501621ec56798f0a1c32e80263bea274fb8a1876|PASS|
|eq.js|S/eq.js · 521f7be674dcdf360d510e84433932b2fa8a5a24|PASS|
|fin_core.js|S/fin_core.js · 80d18a9d10439f7095e2cbd51ae6c62839409d1b|PASS|
|forge.js|B/forge.js · aff6957a50b741ca7f3e78c2008875866200f623|PASS|
|fruitless-beta.js|handoff/web-claude/T-20261207-008-beta-v7/changed/fruitless-beta.js · f581f3a1b0da2e4a6e15b06788ed31abdf4dfd3c|PASS|
|ftue.js|P/onboarding-20261208/copy-fix/candidate/ftue.js · 6fe3c45c2b7dce9699271d8e506e097e9cb1d29c|PASS|
|grow.js|S/grow.js · 14e25de9771dc93d2669a1b24533cc4c20f01d5e|PASS|
|hall.js|D/inputs/audit02-on-c14/hall.js · 209b3f20e943028c1e3e18bd1895424e16338618|PASS|
|look.js|S/look.js · 65be01ee332c4c5662e207827c8ac8e9e1c37752|PASS|
|menu-assets-v1.js|B/menu-assets-v1.js · d23d9f16bdd6594ae7a31bdf6e48f3431cac3c66|PASS|
|modal-entry-beta.js|P/release-blockers-20261208/delivery/overlay/modal-entry-beta.js · fa0d4c110ad7840a6a74aa246e1341ca2c4d4443|PASS|
|motion/presentation.js|A/motion/presentation.js · 7b8ba2c21c909b42d612e48b8557ede21568e2fc|PASS|
|play.js|S/play.js · 291262fda66f7c63f6aa1c8375e563570207e5ff|PASS|
|save.js|S/save.js · bfbdcbe074ca574e511be415723fc564eed8ccc8|PASS|
|sec_save.js|S/sec_save.js · e5c58f118cbadaf4a760aec0d43bc8f95b3de438|PASS|
|tb.js|S/tb.js · 8554412dfdcb909e5b3e7c377040af884ba689cc|PASS|
|ufx.js|S/ufx.js · 31b02e4177e7a6d88d300cd010b2b96b8c26f90b|PASS|
|ui-polish.js|D/asset-integration/ui-repair-20261208/candidate-r2-compat/ui-polish.js · a1ec8eb2855645b232ea8cedbab33516e187e9dc|PASS|
|ui.js|S/ui.js · 577bc63f2ca41468f8ff862e0e34811f92cf5700|PASS|
|ult_adapter.js|S/ult_adapter.js · 010f48ec58cd14a7f0c9c1340f7af238771c1f44|PASS|
|ult_registry.js|D/inputs/audit02-on-c14/ult_registry.js · 9e624a4a70bcca471704f2a5cd5df7509e2c672d|PASS|
|ult_remaster.js|S/ult_remaster.js · a8f8c8841d01cb07a2c8803927fefe6fc9e42c0c|PASS|
|ult_six.js|S/ult_six.js · e3ec9da63e7e2c855f083ca0e7f4e1fc64e76848|PASS|
|ult_six_registry.js|S/ult_six_registry.js · 948aa27dec1298d61cdc990c0d757eef890ccfe4|PASS|

변경 5개는 P/gameplay-feedback-20261208/v10-hero-auto/apply_hero.py (blob f2c90743271ebe0969ffbd6817570b6210d118e9) 및 first-merge-A/apply_first.py (blob 566bc45ba8960e54db4dbea4d81f7f1df534e22b)의 문자열 치환을 JS에서 재현. 원본/중간/최종 SHA256 확인. 전체 Python 빌드 실행 및 게임 재생이 아님.
|파일|기준→v11→v12 SHA256(최종 전체)|결과|
|---|---|---|
|game.js|P/gameplay-feedback-20261208/delivery/common/game.js 32bb7c90…→e76130df…→265b4ca5a2dc8738b9d104477b939b4f3b23b7cc7387ab101fb296c3f3a23ab7|PASS|
|home.js|handoff/web-claude/T-20261207-008-beta-v7/changed/home.js 2e217ac9…→동일→71b9df6ad9c0e21d1e80f40b4834005a254e6541c319c8c7d5af1843b572608a|PASS|
|adaptive-combat.js|A b42b19f9…→832b54c8…→25b9efa93163bbbd46f7e14bc99803eb7f76a33f1d6aecded26c640b2dc3eb77|PASS|
|adaptive-controls.js|A a3b206f7…→819a15f7…→6bf93ce68535e36019e844697573780fced67068635a651f81e15d18e81b2e74|PASS|
|first-journey-beta.js|A b6f2d28b…→동일→619aa95dce4044df1204fef7fe892989d27926ed4a3dfe07526a1877b4c2c279|PASS|

index.html 재구성: P/release-blockers-20261208/delivery/overlay/index.html blob 99bb6d7999abbd1a028fe8ef6978dda26125956b, apply_candidate.py의 SC 삽입 및 CSS link 삽입 동일 적용, c2208e77d2bfebfc1cca96d9f2005858a3c6519cdbdda4c1905abc91594f1133 일치. giant/index.html S blob 8be2515cfd910f82c0ae653e108c5373ac6b1622, 06fd5a264fa0080f7bcbe73c67ea74289cdd2b8a5cfe995db0afb3d3a83a95a2 일치. ui-polish.css blob 7c1a73e9f1e7bd1062abdcdf27a78d1d1ab618a5, fda7672e… 일치. pk/index.json handoff/web-claude/T-20261207-008-beta-v7/changed/pk/index.json blob b2ac1f8caf77cb643698061ce0c108c723fb76d1, 87e98d4b… 일치.

## 데이터 보안 답변 R02 갱신(기존 R01의 미확인 축소)
- PLAY-DATA-SAFETY-V10-R01-20261209.md 및 PRIVACY-POLICY-V10-R01-20261209.md 보존. 웹 코드 검토 상태를 16/35→35/35 + HTML/CSS/팩 색인으로 갱신. 웹 소스의 자동 외부 전송 미발견은 확인 범위 확대. '수집 없음' 최종 선택은 유지 보류.
- 앱 활동·금융·개인정보·파일/문서·앱 정보/성능·기기 ID: 웹 소스에서 로컬 처리/수동 복사만 확인, 자동 외부 전송 미발견. 위치·건강·메시지·사진·사용자 오디오·캘린더·연락처·웹 탐색 기록: 웹 소스에서 해당 데이터 자동 수집/전송 연결 미발견. 웹 접속/IP·UA 등 호스트·CDN 로그와 최종 Android/SDK/실통신 전체는 모든 관련 유형에서 미확인.
- 현재 웹 코드상 실제 광고/결제/분석 SDK 연동 미발견, 앱 내 로컬 프로필과 원격 계정 생성은 구분. 실제 AAB/트랙 확인 전 Console 수집/공유/암호화/삭제/광고 Yes/No를 확정하지 않음. 향후 상용 수익화 변경 시 재검수.
- 12/13 및 기존 web-claude/claude-code: 같은 정식 ID(조건부 승인 com.heeya.nyamnyamdefense; Play 등록/업로드 승인 별도) 최신 AAB, dependency tree, merged manifest, WebView/redirect/CSP/서비스워커, 실제 첫 실행→뽑기→전투→저장→복원 및 광고/결제 도입 시 각 흐름의 네트워크 캡처와 접속 목적지·payload 범주/암호화 확인. 호스팅 로그·위탁·국외이전·보존/삭제 및 OS backup 확인. 16은 해당 근거 수신 후 정책 갱신. 개인정보 원문이나 인증정보를 공용 장부에 기록하지 말 것.
- 기존 공식 정책 근거: https://support.google.com/googleplay/android-developer/answer/10787469 및 https://support.google.com/googleplay/android-developer/answer/10144311 (R01에서 2026-12-09 확인 기록; 이번은 내부 코드 재검토, 공식 정책 변경 재조회 아님).
