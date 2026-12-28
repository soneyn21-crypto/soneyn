# 2026-12-20 공개 웹 719fa0f · 진화, 일괄 강화, 전투 효과

[공개판](https://soneyn21-crypto.github.io/nyamnyam/play/?v=719fa0f) · [커밋](https://github.com/soneyn21-crypto/nyamnyam/commit/719fa0ff8d06146a2281b8e7cbb004089bfce64b) · [전투 녹화](qa/battle32.mp4)

원본은 nyamnyam 2094137. play/ 안에서만 168개 파일 변경. 기존 인증, 저장 구조, 확률, 공격 판정, 피해, 쿨타임은 유지. 루트와 app, 설치 파일, test, beta, 서비스 워커는 수정하지 않았다. 기존 앱이 공유하는 play/index.html은 웹에서 갱신될 수 있다. Dropbox 업로드 금지.

## 그림과 표시 경로

도감에서 100종 × 3단계를 대조했다. 3단계 원화를 기준으로 종, 얼굴, 날개, 무기, 재료의 연결이 약한 27종을 골라 1단계와 2단계를 교체했다. 크기 2종씩 108개의 초상, 54개의 공격 시트(276프레임). 3단계 원본 파일은 변경하지 않았다. 미술 판단은 주관적이므로 새로 검토할 때 qa/post0.jpg~post4.jpg와 qa/evo94.jpg를 함께 본다.

- 025 027 030 031 035 038
- 044 050 053 056 058
- 061 065 067 068 070 073
- 091~100 전부

실제 배포 데이터는 play/index.html의 window.yori53. 001~011은 YORIMON_ART의 세로 시트를 쓴다. v53.js의 draw, warm, warmBoard, stripSource에 동일한 버전과 아트가 적용되어야 한다. 월드 및 덱 연결은 art53.resolve로 확인. 094는 케이크 인형 대신 장미와 뿔, 날개가 있는 어린 용으로 시작한다.

## 일괄 강화

도감과 강화의 필터 첫 위치에 일괄 강화가 있다. 도감 상단의 모두 받기는 보상 기능이다. 필터와 관계없이 전체 카드에서 1장을 남기며, 합성은 하지 않는다. levelPreview와 upgradeAll이 같은 저장 스냅샷을 요구한다. 레벨 최대치 5. 중복이 부족하면 버튼이 비활성화된다. 12종 각 125장에서 취소 후 확정하여 420장 소모, 각 90장과 5레벨이 새로고침 후 유지됨. 640×320, 915×412 및 390×844 확인. 세로 화면 재시작 시 iframe 재탐색이 필요해 card2.log의 세로 재시작 실패는 card3.log로 다시 검증했다.

## 전투

기존에는 저성급으로 나온 상위 레시피의 효과가 차단되고 평타로 먼저 사망한 적에는 범위 스킬이 발동하지 않았다. #071~100의 전용 효과는 카드 ID로 결정한다. 실제 범위 스킬에 우선권을 주고, 적중 확정 후 이미 죽은 적의 위치에서도 시각 연출을 제한적으로 재생한다. contactOnly는 대미지나 스킬 충전을 발생시키지 않는다. 적 타격 연출을 실제 스킬 횟수로 계산하면 안 된다. #071~075는 축소한다. 저사양과 80마리 이상에서는 같은 유닛의 보조 연출 간격 최소 1850ms, 전체 간격 510ms. #087과 #098의 불꽃을 준비하고 상단 경로에서는 폭발 방향을 안쪽으로 바꿨다.

- qa/base.log와 last.log에서 915×412 저사양 3배속 첫 165킬까지 rangeCast 호출은 1회와 6회. 추가 연출 포함. qa/film2.log는 별도 저성급 편성의 녹화다. qa/verify2.log는 실제 #094 단독 전투 후 30종의 이펙트 호출 시험.
- qa/before-low.log와 performance.log는 각각 9.6초의 로컬 Chromium 단일 측정. 232킬 동일, 평균 38.2 → 35.4fps, 최장 217 → 233ms. 실기기 수치로 사용하지 말 것. 효과를 없애지 말고 긴 프레임과 대량 출현을 추가 프로파일링할 것. 보상 표시 중 cfxGain은 골드 제목을 잠시 대체해 자동 겹침 탐지에 잡힌다.

## 재현

코드를 볼 때는 배포 커밋을 체크아웃한다. 그림 재생성은 별도 임시 폴더에 source 안 파일들을 복사하고 www/play에 해당 게임의 play/ 폴더를 복사해 실행한다. Node sharp와 g++, libwebp.so.7이 필요하다.

    mkdir -p base
    g++ -O3 -std=c++17 skin.cpp -o skin -l:libwebp.so.7
    node build.cjs && node validate.cjs
    python sheet.py post

게임 검사는 qa/ 폴더에서 Playwright와 Chromium으로 실행한다. URL은 로컬 정적 서버의 /play/로 지정한다. 테스트용 게스트 저장소와 유닛 편성 주입이 포함되어 있다. 사용자 계정으로 실행하지 않는다.

    export Q=$PWD TMPDIR=$PWD URL=http://127.0.0.1:8893/play/
    bash run gallery-check gallery 1280
    bash run bulk-check bulk 915 640 390
    LOW=1 bash run combat-check probe 915
    LOW=1 bash run cast-check fxall 915
    END=86 LOW=1 TEAM='[[71,3,0]]' bash run groupA rotation 915
    FIRST=86 LOW=1 TEAM='[[86,3,0]]' bash run groupB rotation 915
    bash run perf-check low 915

재배포 시 양쪽 브랜치의 원격 HEAD 확인 후 fast-forward. 공개판 용량이 1GiB에 근접해 있으므로 여분 리소스를 공개 저장소에 넣지 않는다. 생성 원본은 이 비공개 인계 폴더에 보관한다.

실전 교체 검수는 qa/rotation.csv에 모았다. 저사양 모드 3배속 전투에 한 번에 한 종류씩 ★3으로 배치하고 각 ID의 전용 연출이 실제로 그려질 때까지 진행했다. 연출이 찍힌 프레임 수는 유닛 성능을 뜻하지 않는다. 첫 전투는 웨이브 전환 팝업이 열려 #086부터, 두 번째 전투는 #098부터 다시 실행했다. 3개 로그의 1웨이브 결과로 #071~100 전체를 확인했다. 재현 시에도 전환 팝업이 뜨면 해당 ID부터 FIRST와 TEAM을 바꿔 재시작한다.

공개 페이지에서 대조한 qa/check.log 175건에는 변경 파일 168건과 원본 경로 확인 7건이 포함된다. qa/publicGallery.log는 공개 페이지의 새 게스트 브라우저로 도감 100개와 #094, #098, #100의 실제 파일명 확인.

공개 URL에서 publicBatch.log로 저장과 재시작, publicFight.log로 3배속 저사양 전투 165킬 동안 전용 연출 호출 6회를 재확인했다. qa/public94.jpg와 publicAlbum.jpg가 공개 화면이다. 코드 변경분은 source/game.diff.gz에 포함했다. #098~100만 따로 시작하려면 FIRST=98과 TEAM='[[98,3,0]]'을 함께 지정한다.
