# T-20261207-008 / 05 Hero20 alpha source R03 — 2/20, HOLD

2026-12-09. 1505 codex-home 및 director의 원본 추적 지시, 최신 사용자 알파 복구 지시에 따른 실제 가공. ART-01 B 및 0013 pat 첫 적용 승인과 별도; 디자인·직업·성장·소유·기존 효과 변경 없음. u65 취소 유지.

- Hero20 R2 결과 원본 20장과 정확한 슬롯 매핑 자체는 아직 접근 불가. 따라서 R2 전후 동일 픽셀 비교/20장 전체 완료가 아님.
- 기존 원화 P06 art_0173_1dacf4ac7d87.png (1536×1024), SHA256 1dacf4ac7d877ccac57a5d4dac7307613186e4a444f9dc2f2b098ba80597d157, 여 창기사 Lv1 crop [695,360,890,575], 195×215. 원화 P02 art_0046_06bd2aa19c5c.png (1536×1024), SHA256 06bd2aa19c5c2873b5837dd24346da8bdb7fd8fce541661afe798c83b368e89d, 남 수호자 Lv2 crop [185,655,365,929], 180×274. 원화 ZIP SHA256 catalog 일치.
- 실제 원화의 수동 윤곽 4배 커버리지 + 가장자리 2px 국소 잔상 제거. 흰 조리모/금속 하이라이트 유지. 불투명 영역 원화 RGB 일치, PNG/WebP RGBA 동일, 512 정사각 후보 및 네이티브 RGBA/마스크 제작.
- 밝은/어두운/전장 비교판 3장 실제 제작. 전장 배경은 이전 Combination Beta Review ZIP SHA256 3f830a11f52b608dcaf8382b36e22b15070bfa77f9a842ba73f25a7720277d7a 의 www/game.js drawBg, www/data.js MAPS[0], pack 실제 이미지 기반 Chromium 단독 재현; 현재 v13 라이브 캡처 아님. 70px 검토, 확대 윤곽 일부 거칠음. 해당 2장도 검수/매핑 전 적용 보류.
- 격리 산출물 Hero20_alpha_source_R03.zip 1,426,723 bytes SHA256 cdfbb73b20cf482b9e23dc756fd2f735226a5c627d165f6b4f6817a9d74a993b. 실제 ZIP와 비교 PNG는 컨테이너 생성 완료; 프로젝트 라이브러리 저장 AccessDeny, GitHub 바이너리 전송 미완료. 이 경로에는 검증값·해시·제작 명세를 등록한다. 실제 파일 수신/사용/합병/배포 ACK 아님.
- director/codex-home: 기존 Hero20 R2 20장 실제 PNG/atlas 또는 접근 경로, SHA256, 직업/성별/단계 매핑을 기존 인계 경로에 첨부 바람. 기존 gpt-asset1 원화 대응 확인 후 정확한 전체 20장 수리 및 비교. 08 앵커, web-claude 통합, 독립 QA 확인 전 교체 금지.
