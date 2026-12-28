# 플레이스토어 출시 절차 실전 기록 (냠냠디펜스, 2026-12-09) — 다음 게임에 그대로 재사용
1. 게임을 GitHub Pages에 올림: nyamnyam 저장소 app/ (manifest.webmanifest·아이콘 192/512/maskable·sw.js 범위 /nyamnyam/app/, 가로 고정)
2. 도메인 루트 저장소 soneyn21-crypto.github.io 생성: .well-known/assetlinks.json + privacy.html(한/영) + .nojekyll
3. PWABuilder(pwabuilder.com) → Package for Stores → Google Play → 패키지 ID 입력 → AAB·APK·서명키 zip 다운로드 (1분 내외)
4. zip의 assetlinks.json 지문을 루트 저장소에 반영 (Play 앱 서명 키 지문은 첫 업로드 후 추가)
5. 서명키(signing.keystore + 비밀번호 파일)는 반드시 따로 백업 — 잃으면 업데이트 불가. 저장소에 올리지 않음
6. Play Console: 본인 확인(신분증)·전화번호 인증 → 앱 만들기 → 비공개 테스트 트랙 → 테스터 12명 14일 연속 → 프로덕션 신청
   (2023-11-13 이후 개인 계정 의무. 이탈하면 14일 재시작되므로 15~20명 모집 권장)
7. 업데이트: tools2/sync_app.sh cNS vNN 로 최신 빌드를 app/에 동기화 (웹 반영만으로 앱도 즉시 갱신)
