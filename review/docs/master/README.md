# 냠냠디펜스 대표 전용

공개 게임과 분리된 비공개 실험판이다. 배포 주소는 이 저장소 HANDOFF.md에만 기록한다. Vercel의 기존 소유자 로그인으로 접속한다. 공유 링크, 보호 우회, 운영 배포, GitHub Pages 사용 금지. 팀원을 추가하면 보호 범위도 바뀌므로 먼저 배포를 내린다.

- 월드 1~40, 단계 1~10, 난이도 3종을 선택한다. 신수 한 마리를 고르고 바로 출전을 누르면 8성 슬롯에 편성한 뒤 해당 전장에 들어간다. 전투 중 메뉴는 로비로 돌아오면 나타난다.
- 신규로 초기화는 신규 기록만 지우고 첫 화면으로 돌아간다. 신규 화면 왼쪽 아래 대표 메뉴에서 마스터 복귀를 누른다. 기기와 브라우저, 배포 호스트별로 별도 저장한다. 로컬 저장소 삭제 시 기록은 사라진다.
- 모의 구매는 비공개 shop1221의 15개 상품으로 진행한다. 실제 승인·서버 기록은 없다. 수령과 주문 취소를 게임에 연결한다. 외형과 도구는 게임 내 상점 등록분을 지급하며 모의 주문과 VIP 내역은 별도로 시작한다.
- 게임의 로그인·서비스 워커·외부 통신을 제외한다. 신규 테스트와 마스터 프로필의 로컬 및 세션 저장은 각각 nyam.owner.v1.fresh. 및 nyam.owner.v1.full. 앞글자를 사용한다. 게임 원본은 고정된 공개 커밋의 play/만 읽는다.

## 로컬 재현

비공개 저장소의 master/에서 Python 3.9 이상과 Git으로 실행한다. 같은 파일시스템일 때 빌드 결과의 정적 에셋은 원본과 하드 링크이므로 결과물을 직접 편집하지 않는다.

```sh
work=$(mktemp -d)
python3 build.py "$work/site"
python3 -m http.server 8974 --bind 127.0.0.1 --directory "$work/site"
```

다른 터미널에서 Playwright와 Chromium으로 `python3 qa.py 8974` 실행. 시스템 Chromium은 CHROME 환경변수로 지정한다. 로컬 주소는 http://127.0.0.1:8974/ 이며 외부 망에 열지 않는다.

## 보호 미리보기 재현

기존 nyam-owner-lab에서 무료 계정 소유자 1명, 미리보기 로그인 보호, 비공개 소스, 비어 있는 운영 배포를 먼저 재확인한다. 프로젝트를 새로 만들면 최초 배포가 운영 배포가 될 수 있다. 대상 지정 없이 미리보기만 만들고 preview 환경 외 빌드 거부를 유지한다.

API 빌드 입력은 이 폴더의 build.py, vercel.json, isolate.js, owner.js, fitting.js, hat-slots.json, eyes.json, caps58.js, hats.json, hats/*.png 23개와 handoff/20261221-onestore41/shop1221의 index.html을 lab.html로, src/bridge.js를 bridge.js로 넣은 총 34개다. 프레임워크 없음, 브랜치 owner-qa, 빌드 명령 `python3 build.py`, 출력 output/. 인증 없는 새 요청으로 루트, JS, 모의 상점, 신수 이미지가 모두 로그인으로 이동해야 한다. 운영 주소에는 이 파일을 절대 배포하거나 승격하지 않는다.

[모자 맞춤 안내](HATS.md) · [모자 착용 전후 기록](../codex_out/nyam_launch/release58/README.md)
