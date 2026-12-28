# R34 · 12월 12일 전체 콘텐츠 인수

[Gemini 전달용 단일 문서](GEMINI_PRODUCTION_MASTER.md) · [미해결 50건 표](OPEN.md) · [필터용 Excel](OPEN.xlsx) · [대표 원문](renewal-brief.md)

## 기준과 적용

[공개 s14](https://soneyn21-crypto.github.io/nyamnyam/play/?build=1212-R33b) · [공개 검수](../r33/README.md) · [게임 도구 d367c96](https://github.com/soneyn21-crypto/nyamnyam/commit/d367c96). 공개 gh-pages fe8d1a7 유지. 이번 변경은 개발 도구와 인수 자료에 한정했다. 원화 제작은 대표와 Gemini가 진행하며 개발 측은 실제 파일과 장부를 대조한다. 승인 전 신규 이미지, 계정 서버, 밸런스 실험은 공개 게임에서 비활성이다. 실결제·광고·Play 업로드를 진행하지 않았다.

- [콘텐츠](MASTER_CONTENT_CATALOG.json) · [조합 그래프](MASTER_RECIPE_GRAPH.json). 일반·연구실 합집합 173개 유닛에 재료 30개, 조리 138개, 신수 4개와 숨은 요리 1개가 포함된다. 205개 조리 합성 결과와 신수 12경로를 대조했다. 첨부 ID 41개 모두 일치, 모티브 명칭 차이 26개는 실제 게임명을 우선했다. 42번은 추가 조사 지시다. Gemini 120행 원본은 미확보여서 합치지 않았다.
- [매니페스트](MASTER_ASSET_MANIFEST.json) · [경로별 검사](asset_routes_34.json). 로컬 Chromium 일반 260경로와 연구실 660경로. 일반 ex45~48, 연구실 도감 98종과 소환 95종은 재료 조합 미리보기다. 기존 신수 4종은 2프레임 기본 공격이 공개 적용됐다. 새 시트 10장은 미리보기만 확인했다. 장부·원본 파일·실격자 확인 전 자동 승인하지 않는다. 장비·상점의 실제 렌더링은 이 검사에서 제외했다.
- [딸기](recipe/README.md). raw30 예약. 공통 풀은 유지한다. 4종 신수만 신화 표시 후보이며 기존 G3 값과 소유권은 유지한다. 태초는 독립 상위 등급 후보로 구분한다.
- [시간 초과](balance/TIMEOUT_DIAGNOSIS.json) · [체력 격리](balance/HP_SANDBOX_DIAGNOSIS.json). 전술 4개 × 300판과 체력 6조건 × 100판. 가이드·영웅·성장·교환·리롤 없는 봇이다. 동일 100시드에서 선택 합성 기준 13승, 보스 체력 절반 24승, 중장갑만 절반 40승, 둘 다 절반 74승이었다. 다음에는 실전 가이드와 중장갑 대응 조합 기회를 먼저 검증한다. 초보자 90~95%는 미검증 목표다.
- [대전](duel/README.md). 두 독립 브라우저 컨텍스트로 세로·가로 터치, 재접속 및 탈주를 검사했다. 별도 HTTP 두 세션으로 1,801틱 정상 승패와 중복 정산 방지를 확인했다. 공개 매칭·실제 계정·시즌 보상은 남아 있다.

## 조사 범위와 재개

[장부 대조](scan.json) · [파일별 근거](inventory.csv). R33·34 작업 디렉터리를 제외한 기존 운영 저장소 추적 경로와 MANIFEST.csv의 합집합 7,169경로를 조사했다. 외부 경로 14개는 원본을 열지 않았다. 15개 해시 불일치는 수정 이력 확인 대상으로 남긴다. 미등록 경로에는 문서와 테스트도 있다. 해시 일치 여부만으로 가공본의 누락이나 사용 승인을 판정하지 않는다. 두 브랜치 play 경로 합집합 153개 중 HTML과 과거 preview 영상 30개가 다르다. 기존 분기를 유지했다. 비공개 타 대화, 32MiB 초과 ZIP과 외부 원본 전체는 확인하지 못했다.

같은 상위 폴더에 nyamnyam, nyam-pages, nyam-ops를 놓고 이 폴더에서 아래 순서로 재생성한다. 생산 완료 체크는 다음 생성 전에 별도 장부로 보존한다.

```sh
python scan.py
python build_master_catalog.py ../../../../nyamnyam renewal-brief.md
python build_asset_manifest.py
python -B test_asset_manifest.py
python build_gemini.py
python report.py
```

[수신 도구 규격](https://github.com/soneyn21-crypto/nyamnyam/blob/515304d/tools/gemini_register.md)에서 검증한 뒤 별도 staging 폴더에서 등록한다. 권리·해시·외형과 실제 공격 접촉이 확인된 항목만 배포한다.

[분할 등록 515304d](https://github.com/soneyn21-crypto/nyamnyam/commit/515304d) · [29건 검사](tests.txt) · [로컬 브라우저](split-browser.txt). 장부 순서대로 여러 시트를 한 클립으로 결합하고 원본별 해시와 셀 범위를 보존한다. ex46은 분할 납품을 시험한 검사용 픽셀 도형이며 실제 배포 이미지가 아니다. 기존 신수와 ex46 모두 1·2·3배속에서 대상별 피해량이 일치했다. Gemini 장부 472개는 발주·검토 단위이고 한 항목에 여러 모션과 별도 파일이 포함된다. 미확정 타점과 콘셉트는 제작 대기 상태다. 보류 중인 성장·시즌·계정·외형 확장의 개별 원화와 신규 120행은 입고 후 갱신한다.
