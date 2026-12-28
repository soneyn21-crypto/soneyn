# 냠냠디펜스 · 최상급 일곱 종 원화 및 전투 연출

[온라인 테스트판](https://soneyn21-crypto.github.io/nyamnyam/test/?trial=1&v=imperial20) · [마라](https://soneyn21-crypto.github.io/nyamnyam/test/?trial=1&unit=098&v=imperial20) · [구절판](https://soneyn21-crypto.github.io/nyamnyam/test/?trial=1&unit=096&v=imperial20) · [원화 비교](evidence/nyam-royal-art20.png) · [검증 기록](QA.md)

## 작업 기준

- 게임 저장소 soneyn21-crypto/nyamnyam의 [d4cf521](https://github.com/soneyn21-crypto/nyamnyam/commit/d4cf52145e0959cc6ab3fbcddd9051951c4448c9)이 테스트판 기준이다. main과 gh-pages에 같은 커밋을 적용했다. test/ 아래 68개 파일만 변경했다. play/ 및 app/은 158221561f9e00b8f202ac62120cb187a4947d35 상태를 유지했다. 새 전설 원화 확정 및 공개판 전환 전에 대표 확인이 필요하다.
- 대표가 언급한 기준은 원화 자체다. #100 황제 해물 짬뽕을 최소선으로 보고 #091·092·100은 유지한다. 실사풍은 피하고 가장 높은 단계의 전신 실루엣, 각자의 무기, 재료와 색이 작은 크기에서도 구별되는지 확인한다. 하위 진화형은 이번 교체 범위 밖이다.
- 093 해산물 갑각왕은 양 집게와 촉수, 094 웨딩 케이크는 장미 방패와 지팡이, 095 그리핀은 날개와 창, 096 구절판은 여덟 보조 머리와 중심 머리, 097 피자 전차는 화덕과 톱날, 098 마라 대연회는 고추 갈기와 가슴 화로, 099 태양 재규어는 깃장식과 발톱을 중심으로 만들었다.
- src의 PNG가 교체 원본이다. 각 원화를 바탕으로 마스크가 겹치는 부위의 영향을 가중 합성했다. 대기 24프레임과 공격 8키를 구웠다. 모든 프레임을 따로 그리거나 관절 뒤쪽의 가려진 살을 복원한 방식은 아니다. 096의 측면 머리와 098의 입 좌표는 test/imperial.js와 test/crown.js에 있다. 액션 원화를 추가할 경우 발사점도 함께 재조정한다.
- 마라 화염과 폭발은 두 장의 4컷 원화에서 배경을 분리한다. 준비 시간에 소형 비트맵을 만든다. 마라와 구절판의 고유 경로 위에 공통 직선 효과를 그리지 않는다. 회전 장식은 사용하지 않는다. 전장 이동·공격 판정과 보상 수치는 유지한다.
- 카드 및 도감, 족보와 전장 렌더러가 같은 3단계 스프라이트를 읽는다. 기존 시리즈 카드에 단일 편성 기준 사거리 표시를 추가했다. 실제 배치 시 연결 레시피와 성급에 따라 바뀔 수 있다.

## 다음 개발자용 재현

nyamnyam 저장소에서 해당 커밋을 별도 작업 트리에 체크아웃한다. 아래의 H는 이 README가 있는 절대 경로다. 게임 전체를 상위 인계 ZIP에 포함하지 않았다. Chromium, Python Playwright, Node, FFmpeg, ImageMagick, g++ 및 libwebp.so.7 환경에서 작업했다.

1. 기준 게임 루트에서 `python -m http.server 8820 --bind 127.0.0.1`을 실행한다. `/test/?trial=1&unit=098`처럼 093~099 중 하나로 열면 해당 유닛의 6성 합성 후 전투 준비로 들어간다. 이 경로는 메모리 게스트이며 실계정에 저장하지 않는다.
2. 별도 빈 폴더에서 `cp -r "$H/src" . && bash src/build.sh`를 실행하면 그 폴더 안에 play/art가 만들어진다. **테스트판에 필요한 경로는 test/art**다. 결과 중 변경 예정인 자산만 게임의 test/art 경로로 옮긴다. 원본 게임 트리의 play/에서 빌드하지 않는다.
3. `python "$H/qa/smoke20.py" http://127.0.0.1:8820/test/ 98 96 93 94 95 97 99`로 직접 합성·전투를 검사한다. `python "$H/qa/on20.py" forms 93 94 95 96 97 98 99`로 1·3·6성 공격과 피격을 추가 점검한다. `python "$H/qa/intro20.py" http://127.0.0.1:8820/test/`로 30개 소환을 표본 검사한다.
4. `python "$H/qa/bench.py" retest`로 저사양 전투를 측정한다. 이전 버전의 play/를 서버 루트의 before/로 연결하면 perf20.py original4로 이전 상태 재현이 가능하다. 결과는 실행 위치에 남는다. `D="$PWD" python "$H/qa/poster.py" http://127.0.0.1:8820/test/`로 비교표를 만든다. 영상을 다시 찍으려면 빈 디렉터리로 capture.py와 film.sh를 복사하고 `D="$PWD" bash film.sh`를 실행한다.
5. 기존 회귀검사 재현은 아래 QA.md를 따른다. 테스트용 변경을 공개판으로 자동 배포하지 않는다.

## 백업

두 저장소 main의 새 커밋을 확인하는 자동화가 등록됐다. 미커밋 작업은 대상에 포함되지 않는다. 다음 작업자는 승인된 작업을 GitHub에 커밋하고 push한 뒤 백업을 확인한다.

- Dropbox 폴더는 /NyamPrivateOps01/ 이다. 파일 이름은 NYAM_저장소명_40자리SHA.zip 규칙을 따른다. 이미 저장된 같은 SHA를 덮어쓰지 않는다.
- 폴더 목록에서 업로드 완료된 파일명들을 JSON 문자열 배열 names.json으로 내보낸다. 전체 이력이 포함된 로컬 저장소에서 `python sync_nyam.py nyamnyam /path/to/nyamnyam/.git names.json /path/to/out --head origin/main`을 실행한다. nyam-ops도 같은 방식이다. bare 저장소라면 해당 저장소 자체를 지정한다. SHA가 확인된 main만 사용한다. 생성기가 Dropbox 권한을 저장하거나 직접 통신하지 않는다.
- 새 백업은 이전 백업 이후 변경 파일 및 삭제 목록, RESTORE.md, SHA-256과 파일 모드를 담는다. 처음 기준은 v19 커밋 두 개다. 파일 복원은 해당 기준 커밋이 필요하다. 비밀정보 검사 결과가 있는 경우 manifest의 excluded 항목을 별도 확인한다. 동기화는 GitHub에서 Dropbox로 단방향이다.
