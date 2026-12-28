# Claude Code 인계 · 공개 웹판 버튼과 터치 검수

2026-12-19 기준. 새 작업은 GitHub의 최신 main에서 시작한다. Dropbox 업로드와 재시도는 사용자가 중단시켰다. 매시간 GitHub 변경분을 Dropbox에 올리던 예약은 일시중지했다. 과거 인계의 Dropbox 스크립트를 실행하거나 재활성화하지 않는다. 게임 변경은 nyamnyam, 검수 도구와 작업 기록은 비공개 nyam-ops에 남긴다.

## 현재 상태

- 웹판 https://soneyn21-crypto.github.io/nyamnyam/play/?v=buttons27
- 기존 웹판 9574b296148481ecf344c1f4268295b80c0616cc → 현재 게임 코드 fa0ae10b1a44e475c144821f606f276a2e67670a. play/index.html 앞의 buttons27 레이어와 빌드 표시 20261219.1435만 변경했다. 후속 0ac4dd4aa8c490c6f85cd934627ac01861c2c3be는 게임 저장소의 CLAUDE.md만 갱신했다. 두 브랜치에 동일하게 반영했다. test, beta와 설치 앱에는 변경이 없다.
- 루트가 play/로 리디렉션된다. 공개 웹판은 play/ 자체가 실행 가능한 소스다. 과거 Claude 작업 폴더, 개인 PC나 Dropbox에 의존하지 않는다. 전체 리빌드로 기존 작업을 덮지 않는다. 새 작업을 시작할 때 git fetch 후 main과 gh-pages, 마지막으로 play/를 바꾼 커밋을 다시 확인한다.
- UI의 최근 변경 이력은 인접 폴더 20261219-layout26, 20261219-hints25, 20261219-trade24 순으로 거슬러 읽는다. 아트·전투·스토리 작업은 HANDOFF.md의 gem23, wave22와 imperial 인계 항목을 참고한다.

## 새 PC에서 시작

동일한 상위 폴더에 두 저장소가 있고 nyam-ops 읽기 권한을 가진 계정을 사용한다. 이미 받았다면 새로 복제할 필요가 없다. 아래 명령은 두 저장소의 상위 폴더에서 실행한다. Python 3.10 이상과 Chromium이 필요하다.

```sh
git clone https://github.com/soneyn21-crypto/nyamnyam.git
git clone https://github.com/soneyn21-crypto/nyam-ops.git
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright
python -m playwright install chromium
qa=nyam-ops/handoff/20261219-buttons27
python "$qa/run_qa.py" nyamnyam --widths 640 915
python "$qa/run_qa.py" nyamnyam --suite all --widths 640 915 1280
python "$qa/run_qa.py" nyamnyam --suite review --widths 568 640 915 1280
python "$qa/run_qa.py" nyamnyam --suite scroll --widths 640 915
```

수동 확인은 nyamnyam에서 python3 -m http.server 8827 --bind 127.0.0.1 을 실행하고 http://127.0.0.1:8827/play/ 에 접속한다. 자동 검사는 임시 포트로 로컬 서버를 직접 열고 종료한다. 시스템 chromium을 우선 사용하며, 경로를 바꾸려면 CHROMIUM을 설정한다. 각 실행의 첫 줄이 결과 폴더이며 qa.log와 local/ 아래 캡처, JSONL을 확인할 수 있다. smoke는 buttons27 스타일이 로드돼야 한다. 레이어 이름 변경 시 smoke.py의 첫 검사도 갱신한다. 실행 예외와 터치 실패는 종료 코드 1, 마지막 열의 겹침 후보는 수동 대조 대상이다. 사용자의 계정과 잔고에 접근하지 않는 일회용 게스트로 임시 진행·재화를 설정한다. 시험한 Playwright 버전은 1.62.0이다.

## 변경과 검수

- CSS의 --ny-tab, --ny-bar, --ny-action은 높이에 따라 달라진다. 버튼 1개만 키우면 부모의 고정 그리드나 푸터가 잘릴 수 있다. 영웅 창은 짧은 화면에서 선택과 출전을 나란히, 넓은 화면에서는 여백에 맞춰 배치한다. 전투 설정, 교환, 뽑기, 강화, 상점, 패스, 우편, 계정과 서재의 컨트롤도 손봤다. 전투 로직, 저장, 카드 비용과 확률은 바꾸지 않았다.
- old와 ready는 640×320, 915×412, 1280×591의 127개 상태씩 수정 전후 비교다. 탭, 하위 창, 전투 시점별 상태를 포함한다. final과 last는 단계별 추가 검수다. 568×280과 세로 390×844 진입도 선별했다. 568은 극소 화면이며 긴 영웅 설명 등은 내부 스크롤을 허용한다.
- check.log에서 공개 주소의 파일을 Git blob과 대조했다. live640, live915는 공개 주소에서 22개와 30개 상태를 점검했다. 힌트 두 번 전환, 메뉴 열기, 영웅 선택, 전투 설정과 직접 교환 등 각각 9개 터치다. 첫 915 실행은 검수 스크립트의 txt 함수 누락으로 중단돼 함수를 추가하고 처음부터 다시 통과했다. scroll.log는 공개 주소에서 뽑기 버튼과 마지막 패스 수령 위치를 검증했다. portable.log는 이 폴더의 run_qa.py를 사용한 로컬 검증이다.
- nyam-buttons27.html에 전후 16쌍의 캡처가 들어 있다. matrix.tsv의 높이는 CSS 픽셀이다. hit는 버튼 수직 중앙선에서 터치를 받는 픽셀 수다. 잠금 상태 버튼은 보상을 받을 수 있다는 뜻이 아니다. 내장 스크롤 아래쪽 아이템, 그림 위 수량 배지, 비활성 뒤쪽 메뉴, 순간 골드 증가 표시는 위치 검사에서 겹침 후보로 잡힌다. 캡처를 함께 확인한다.
- 재검수 시 우선 볼 곳은 낮은 기기에서 영웅 설명과 출전 버튼, 카드 교환 창 하단, 전투 시작 버튼, 고정 푸터다. 휴대폰 실물 안전 영역과 글꼴 확대, 인증·실계정 동기화, 실결제와 광고, 서버 레이드, 설치 앱 실행은 이번 검수 대상에 포함하지 않았다.
- 변경을 되돌릴 때는 이후 변경을 보존하도록 게임 저장소에서 fa0ae10의 차이만 검토한다. 별도 요청 없이 롤백하거나 배포하지 않는다. 승인된 배포는 main 기준 fast-forward로 진행한다. 다음 작업자는 HANDOFF.md 맨 위에 새 SHA와 검수 결과, 남은 문제를 기록한다.
