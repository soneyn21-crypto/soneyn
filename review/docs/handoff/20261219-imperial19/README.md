# 냠냠디펜스 · 요리몬 071~100 전투 연출 인계

공개 게임 [play/](https://soneyn21-crypto.github.io/nyamnyam/play/?v=imperial19) · 빌드 20261219.0631 · [게임 변경점 39개](https://github.com/soneyn21-crypto/nyamnyam/commit/158221561f9e00b8f202ac62120cb187a4947d35) · [검수 결과와 남은 일](QA.md)

## Claude Code에서 바로 시작

이 폴더가 있는 nyam-ops와 게임 nyamnyam은 별도 저장소다. 작업 시작 전에 양쪽 최신 main과 AGENTS.md를 읽는다. 아래 명령은 두 저장소가 나란히 있는 상위 폴더에서 실행한다. 게임 개발은 최신 main에서 진행한다. 아래의 고정 커밋은 배포 당시의 화면을 재현하는 데 쓴다. 최신 파일을 과거 복사본으로 덮어쓰지 않는다.

```sh
export H="$PWD/nyam-ops/handoff/20261219-imperial19"
git -C nyamnyam fetch origin main gh-pages
git -C nyamnyam worktree add --detach ../nyam-repro19 158221561f9e00b8f202ac62120cb187a4947d35
cd nyam-repro19
sha256sum -c "$H/changed.sha256"
bash "$H/build/rebuild.sh" "$PWD" "$(mktemp -d)"
python3 -m http.server 8799 --bind 127.0.0.1
```

새 터미널에서 H를 같은 절대 경로로 지정하고 빈 작업 폴더에서 실행한다. Linux, Python 3, Playwright, /usr/bin/chromium, FFmpeg, g++ 17과 libwebp.so.7을 사용했다. QA는 별도의 게스트 컨텍스트에서 실행하고 실제 계정에 연결하지 않는다.

```sh
python3 "$H/qa/intro19.py" http://127.0.0.1:8799/play/
python3 "$H/qa/trace19.py" combat
python3 "$H/qa/test_impact_settings.py" http://127.0.0.1:8799/play/
python3 "$H/qa/view19.py"
python3 "$H/qa/perf19.py" perf-local
python3 "$H/qa/film19.py" royal
ffmpeg -f concat -safe 0 -i royal/concat -vf fps=30,format=yuv420p -c:v libx264 -crf 16 -movflags +faststart review.mp4
```

## 연출 기준과 수정 위치

- #100 황제 해물짬뽕이 사용자가 정한 최소 기준이다. #091·092는 조건부로 넘어간 상태다. 기존 요리몬의 둥근 비율과 채색을 유지한다. 실사풍 분리 원화는 거절된 시안이다. 사용자 시각 승인과 자동 검사 통과는 별개다.
- 총 30종은 6성 이상으로 전장에 놓였을 때 3단계 연출이 동작한다. 현재 도감 분류는 중상급 071~075, 상급 076~090, 최상급 091~100이다. 분류와 전투 수치는 유지했다. /test/와 /app/을 직접 수정하지 않았다. /play/를 여는 경로는 공개판 연출을 공유한다.
- play/hybrid.js에서 #091·092·100의 골격과 공통 예비동작, 방향, 명중 정지, 복귀, 지점 변환을 다룬다. play/crown.js는 #093~099의 타이밍과 입·무기 좌표, play/imperial.js는 #071~090의 개별 동작, #096 아홉 머리, #098 화로와 불길, 발밑 안개, 속성별 궤적을 다룬다. play/sovereign.js에서 전신 등장, 단축/동작 줄이기, 장면 종료를 처리한다.
- 안개는 발 아래에서 넓게 퍼지고 올라오며 사라진다. 옆에서 회전하는 띠 금지. 구절판은 달빛 궁궐에서 머리별로 충전해 한 점에 모은다. 마라 대연회는 화산에서 화로와 양손을 점화하고 입에서 분사한다. 판정은 게임이 맡는다. 연출을 위해 공격 주기나 저장 스키마를 변경하지 않는다.
- play/battlefx.js, hitfeel.js, v53.js, skill-raster.js, strip-worker.js, actors.js, aura.js에서 원거리 효과, 대미지 피드백, 경량 렌더링과 기존 효과 중복을 확인한다. play/index.html에서 스크립트 순서와 캐시 버전을 함께 확인한다. 플레이 화면에서 이름, 유닛 ID, 실제 발사점과 피격 지점을 검증한다. 도감만 보고 통과 처리하지 않는다.

## 원화와 골격을 고칠 때

build/spec에 27종의 원화 경로, 좌표계 크기, 관절 수와 각 관절의 회전축 x y, 진폭(도), 위상(라디안), 준비·복귀 예약값, 정점 수, 다각형 x y가 순서대로 들어 있다. build/skin.cpp는 다각형 경계의 가중치를 섞어 대기 동작 24장을 236px 타일 6×4 WebP로 만든다. 준비·복귀 예약값은 이 대기 계산에 사용하지 않는다. rebuild.sh는 임시 폴더에 만들고 기존 27개와 바이트 비교한다. 의도적으로 변경하면 cmp 차이를 확인하고 해당 파일만 골라 반영한다. libwebp 버전 차이도 점검한다.

동작마다 새 원화를 전부 다시 그린 작업은 아니다. play/art/v53의 기존 3단계 원화와 공격 키프레임(-m3, stage93~99), rig91·92·100을 사용한다. 27종의 대기 모션은 play/art/imperial에 미리 구워서 관절 계산을 플레이 기기에서 생략한다. 표준 동작은 원본 로드 지연 때 대체 표시로 남긴다. 실기기에서는 화면 정지, 냉간 첫 소환, 연속 소환 후 메모리, 동작 줄이기와 이펙트 끄기를 우선 확인한다.

## 보관과 배포

이 버전의 GitHub 인계에는 생성 소스, 골격, QA 코드, 검수 증거 및 변경 파일 해시가 있다. 실행 파일과 이미지 기준본은 위 게임 커밋이다. 별도 ZIP에는 이 폴더와 게임 변경 파일 39개, 재생성에 필요한 27개 원화, 무음 MP4가 있다. ZIP 단독으로 게임 전부를 실행할 수는 없다. ZIP에서 작업하면 H를 README.md가 있는 폴더로 맞춘다.

다음 변경 시 nyam-ops/HANDOFF.md 최상단에 날짜별 인계 링크를 남기고 변경 커밋과 검수 결과를 기록한다. 게임의 배포 대상은 매 작업의 사용자 지시에 따른다. 이번 공개 반영은 main에서 gh-pages로 동일 커밋을 전달했다. 되돌릴 때는 저장 파일을 건드리지 않고 대상 커밋의 변경만 검토해 revert한다. 강제 푸시 금지.

ZIP 재생성 명령은 다음과 같다. 녹화 파일을 다시 만들었으면 경로를 바꾼다. 지정한 게임 체크아웃의 변경 파일 해시가 다르면 중지한다.

```sh
python3 "$H/build/package.py" /path/to/nyam-repro19 review.mp4 NYAM_20261219_Imperial19_Handoff.zip
```

Dropbox 인계 위치는 `/NyamPrivateOps01/NYAM_20261219_Imperial19_Handoff.zip`이다. GitHub와 Dropbox 사이에는 자동 동기화가 없다. ZIP을 푼 위치에서 `sha256sum -c MANIFEST.sha256`으로 파일을 확인한다. 키, 계정, 서명 파일은 포함하지 않는다.
