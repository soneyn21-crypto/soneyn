# 냠냠디펜스 · 고성급 피격 효과와 진화 원화 · 2026-12-20

[공개판](https://soneyn21-crypto.github.io/nyamnyam/play/?v=gold38) · [전체 변경](https://github.com/soneyn21-crypto/nyamnyam/compare/5a6638b...ce87776) · [로컬 3배속 전투 녹화](qa/full37.mp4)

기준 커밋은 5a6638b1b587a7e50838920f17bf6eca252490af다. main과 gh-pages에 같은 변경을 올렸다. 공개 play/ 158개 파일만 바꿨다. 앱, 루트, 서비스워커, test와 beta는 그대로다. play/install.js에서는 로비 전체화면 바로가기만 제거했다. 되돌릴 때는 최신 main 위에서 git revert ce87776, git revert 14ea5bc, git revert be12893 순으로 적용 후 충돌과 변경 내용을 검토하고 배포 절차를 따른다. source/game.diff.gz가 실제 변경 전체다. source의 작업용 보조 스크립트는 중간 단계여서 재배포용으로 실행하면 안 된다.

## 다음 작업자가 먼저 볼 부분

- play/battlefx.js에서 signatureHit(q,e)에 유닛 번호가 두 번째 인자로 전달됐다. 실제 적의 이동 거리 e.d가 없어 피격 위치와 각도가 깨졌다. 기존 baseFX.log의 #100과 #092에서 각각 잘못된 피격 그리기 101회와 33회, 수정 후 nowFX.log의 #100은 정상 258회, 오류 0회다. 수치는 그린 프레임 횟수다. 발동 횟수는 r100hit 등 별도 항목이다.
- 6성 이상을 합성한 경우에도 전장 성급을 반영한다. 전용 연출이 있는 6·7성의 화면 배율을 각각 1.19와 1.30으로 높이고 3배속에서도 최소 710ms와 810ms를 보여 준다. 혼잡 시 핵심 연출 두 개까지 허용하고 후속 피격에 여유를 둔다. 원래 전용 연출이 없는 일반 요리에는 전용 원화를 새로 붙이지 않았다. 판정·피해·스킬 충전은 유지한다. 스프라이트를 끈 설정을 존중한다.
- scene35.js, hybrid.js, v53.js, crowd-gpu.js에 관절 부품과 발광 텍스처 캐시, 변환 행렬 전송, 저부하 대체 처리를 추가했다. CPU에서 매 프레임 새로 합성하던 일부 유닛을 WebGL2로 직접 그린다. 모든 스킬을 GPU로 전환한 것은 아니다. GPU 오류나 특수 연출에서는 Canvas를 쓴다. 전투 중 알림을 카드 쪽으로 이동하고 콤보가 생길 때마다 drawPanel 위치를 다시 계산하는 CSS를 제거했다. qa/causes와 causesFix 비교에서 해당 노드의 :has() 무효화가 20회에서 사라졌다. 상위 kitchen의 재계산은 남아 있다.
- 로비에서 트레일러와 전체화면 버튼을 제외하고 오늘의 주문을 상단에 올렸다. 스토리 보관함과 설정은 유지한다. 이전 lobby.log는 첫 배포의 중간 결과다. 최종 화면은 pub38.log와 pub38915.jpg를 참고한다.
- 원화 수정은 요리몬에만 적용한다. 기존 음식 정체성·채색을 유지하면서 실루엣, 표정, 무기와 행동에 수집 욕구를 살린다. 카드 테두리를 다른 작품처럼 바꾸지 않는다. 24종의 1·2단계 중 46점은 2094137에서 복원하고 #035 치즈탄 전차, #098 마라귀왕 염호의 2단계 2점은 새로 제작했다. 3단계와 #093·094·096은 이번에 바꾸지 않았다. 도감 100종 300칸의 단계·ID와 렌더 영역을 스크립트로 확인했다. 전부 새로 그리거나 300점의 미술 품질을 모두 승인한 것은 아니다.

## 재현

별도 폴더에 공개 저장소 해당 커밋을 www로 두고 qa 폴더의 내용을 그 옆 작업 폴더에 복사한다. Python Playwright, chromium, ffmpeg, node가 필요하다. www에서 python -m http.server 8896 --bind 127.0.0.1 을 실행한다. 작업 폴더에서 다음을 실행한다. 이 테스트는 임시 게스트와 고정 시드를 사용한다. 개인 계정 저장을 사용하지 않는다.

```sh
export Q="$PWD" TMPDIR="$PWD" URL=http://127.0.0.1:8896/play/
bash run contacts impact 915
MODE=highTeam bash run team impact 915
LOW=1 bash run oneByOne fx36 915
bash run denseTest dense 915
bash run warmTest warmDense 915
bash run cpuTest throttle 915
python reuse_wave.py "$URL"
bash makeMovie
```

원화 재생성 시 별도 작업 폴더에 art/ 내용과 www를 두고 mkdir -p prior base 후 git -C www archive 2094137 play/art/v53 | tar xf - -C prior 로 원본을 준비한다. sharp와 libwebp를 설치하고 g++ -std=c++17 -O2 -o skin skin.cpp -l:libwebp.so.7 후 node redraw.cjs 로 생성한다. meta.json의 프레임 규격과 모션 폭을 따른다. 실제 공개 결과물과 비교 후 사용한다.

## 검증과 한계

- 915×412, 저사양 모드, 3배속 게스트로 5-29를 재현했다. CPU 2배 지연에서 19.45→23.86fps, p95 183→133ms, 최장 417→233ms, 100ms 초과 24→25회였다. 일반 전투는 51.51→50.92fps, 100ms 초과 0→2회였다. 고정 적 125마리 전투에서는 32.57→48.67fps였지만 최장 167→217ms, 100ms 초과 2→3회였다. 별도 299마리에서는 42.97fps였다. 모두 가상 환경 단일 실행 비교이며 이전에도 125마리에서 52~57fps로 나온 적이 있다. 테스트별 편차가 크며 실기기 개선폭을 보장할 수 없다.
- gpu36.log는 SwiftShader를 강제로 켠 렌더링 경로 검사다. 직접 그린 포즈 548회, 부품 4,977개, GPU 오류 0, 컨텍스트 손실 복구 확인. off36.log는 300마리와 체력 표시의 3개 해상도 오프스크린 비교다. 실제 모바일 GPU와 발열은 미검증이다. 다음에는 안드로이드에서 첫 타격 전후 장시간 프레임을 기록하고 kitchen 영역 레이아웃과 부품 첫 업로드를 분리 측정한다.
- 코어 검사와 3개 크기의 콤보·알림 검사는 통과했다. 선별 회귀 21개 중 12개가 통과했다. 수정 전후 동일한 9건이 실패했다. guardian_paths, culinary_import, pantry_registry, joker_balance, pantry_data, commerce, simulate-play, world-save는 guardians, nyamUnits, window 등 로딩 가정에서 오류가 난다. play_battle은 legacy grant에서 멈춘다. regOld.log와 reg.log 참고. 이 검사들은 여전히 미통과이며 실제 게임의 해당 기능이 정상이라는 뜻으로 해석하면 안 된다.

## 두 번째 반영 · 14ea5bc

6성 #076~090은 play/crown.js의 elite()에서 기존 sigil 텍스처를 공유한다. 파도, 쌍검, 삼단 철권, 분출, 삼지창, 깃털, 관통 등 15종의 크기·방향·타이밍을 따로 설정했다. 상단과 하단에서 잔여 효과는 전장 안쪽으로 보내고 충돌 좌표는 그대로 쓴다.

6·7성 혼합 재현에서 #079가 여섯 번 연속 echo만 보인 기록이 edge37.log에 남아 있다. battlefx.js의 handoffTail은 본 연출이 최근 1.35초 동안 없었던 차지 스킬에 한해, 먼저 그린 연출이 57% 이상 지나갈 때 한 자리만 먼저 넘긴다. 혼잡 시 주 연출 두 개에 잔여 연출 한 개까지 잠시 허용한다. 일반 피격은 추가 자리를 쓰지 않는다. flow37.log는 #079, #086, #092, #100 모두 본 연출을 그린 적 125마리, 3배속, 저사양 로컬 결과다. 약 7.2초간 46.44fps, p95 33.4ms, 최장 150ms, 100ms 초과 2회로 순간 지연이 남았다. 같은 시드에서도 동시 브라우저 수에 따라 결과가 달라진다. 첫 배포 때 준비 구간을 0.8초 둔 125마리 반복 실행은 기존 55.1·43.8, 변경 50.2·51.3fps로 분산이 컸다. 이를 기기 성능 상승의 근거로 단정하지 않는다.

첫 배포 자료는 check.log, game.log, team.log, liveCast.log다. 두 번째 배포는 check37.log, public37.log, finalCast.log를 본다. 판정은 python validate.py public37.log finalCast.log 로 재확인한다. public37은 공개 주소에 접속한 임시 게스트에 재현용 유닛 네 종과 내구도를 높인 적을 배치하고 전투를 진행한다. finalCast는 #076~100의 피격을 한 종씩 강제 호출해서 투명하지 않은 픽셀과 좌표를 점검한다. 재현용으로만 쓰고 두 테스트의 FPS를 비교하지 않는다. 로컬 영상은 첫 5.6초가 최종 네 종 혼합, 후반이 첫 배포의 여덟 종 혼합이다. 무음 녹화이며 추가한 6성 연출은 첫 구간에서 확인한다.

### 공개판 최종 확인

GitHub Pages의 실행 50633197659와 50633875215가 각각 성공했다. 최종 main·gh-pages는 14ea5bca85882232f5d09a066ce1f41b20305b8e. 공개 응답을 Git 객체와 비교한 결과 변경 파일 158개와 대조 요청 7개가 모두 일치했다. 두 번째 배포에서 #076~100 개별 피격의 화면 그리기와 좌표가 모두 통과했다. qa/finalCast에서 캡처를 확인할 수 있다. 혼합 전투는 public37.log에서 r079cast 등 발동 횟수와 79cast 등 실제 본 연출이 그려진 횟수, 79ecast 등 축약된 횟수를 구분해서 본다. 혼잡 시 모든 스킬을 매번 가장 큰 크기로 표시하지는 않는다.

## 최종 시작 화면 · ce87776

휴대폰이 어떤 방향이든 실행 즉시 가로로 표시한다. 세로 레이아웃과 회전 안내는 만들지 않는다. 기존 landscape.js가 세로 기기에서 wide.html로 넘기고, 회전된 iframe 안에서 실제 가로 화면 좌표로 그린다. manifest의 landscape와 orient1216.js의 잠금 요청도 유지한다. 초기 화면 폭 지정을 landscape.js 바로 앞에 옮겨 첫 화면에서 방향을 결정한다. '오늘의 주문'에 별도로 덮어쓴 보라색 CSS와 세로 전용 배치를 제거했다. 앱 설치와 같은 press.css의 art/press/4.webp를 같은 글꼴 크기로 쓴다. top38.css는 index.html의 최종 상단 레이아웃이다.

audit38.log에 5a6638b 대비 결과가 있다. 이전 검수본 2094137과 같은 138개 파일은 46개 원화의 크기별 정지 이미지와 모션이다. 나머지 6개는 #035·098의 두 번째 진화다. 3단계는 그대로다. 1cfecde의 다른 작업자가 추가한 QA 문서는 보존하고 인계용 패치에서 제외했다. 최신 커밋은 그 위로 play/index.html만 변경했다. 재현은 URL을 공개판이나 로컬 /play/로 설정하고 python layout38.py 로 한다. 기존 lobby.py는 세로 창을 직접 테스트하는 중간판 검사이므로 최종 기준으로 쓰지 않는다.

GitHub Pages 실행 50634456300, 최종 ce877765741ccd1326e3b1fa3260ddfeea7fac2a. check38.log의 공개 파일 158개와 추가 대조 요청 7개가 일치했다. pub38.log에서 첫 진입·회전 포함 11개 화면 조건의 가로 비율, 공통 버튼 원화, 주문명과 설명의 가로 넘침, 터치로 열기와 닫기를 확인했다. battle38.log는 같은 주소의 혼합 전투 기능 검사다. 병렬로 띄운 브라우저 간 성능 경합이 있으므로 부하 성능은 별도 실행한 flow37.log와 구분한다.
