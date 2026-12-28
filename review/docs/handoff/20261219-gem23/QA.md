# 공개판 35072a6 검수

## 브라우저와 자산

- evidence/checkb.log는 공개 응답을 저장소의 blob과 대조한 결과다. 37개 변경 경로와 루트, 앱, 워커, 테스트 스크립트 등 추가 7건 모두 일치했다. 공개판에서 게스트 및 임시 로컬 상태만 사용했다.
- 마지막 배포는 원문, 서재의 요청 버전, index 버전만 수정했다. finalstory.log에 예고편 63초와 14컷 넘기기, 앞 장면 복귀, 극장 5장/44장 해금, 1장과 41~44장 자막, 서재 44장 확인 결과가 있다. 로컬 640×320에서 scenes.log의 44장, 1,277페이지를 순회했다. 상자 넘침과 삽화 경로 누락 0건이다. 줄바꿈은 기기 글꼴에 따라 다를 수 있다.
- 갤러리와 하이라이트는 915×412, 568×320, 390×844에서 확인했다. 웹판 팩과 모험에서 30장과 100장으로 33장과 115장을 받았다. 연속 구매, 마지막 페이지, 잔액 부족과 주방 특가 단일 차감, 교환 후보 3개와 적용을 확인했다. 현행 기본 100종에 히든 플래그가 없으므로 실제 히든 당첨을 확인한 것은 아니다.
- 로컬 저사양 모드에 100종을 1·3·6성으로 각각 넣고 시전, 피해, 피격, 등급별 효과 조건을 점검했다. 300건 이상 없음. 온라인에서는 001, 032, 052, 091, 094, 096, 098, 100의 24건을 재검했다. 첫 실행 중 052-m3.webp 응답 503으로 검사 코드의 즉시 decode가 실패했다. 다시 요청해 200 확인, replay.jsonl 24건 이상 없음. 별도 로컬 retry.py는 첫 요청 503을 재현하고 기존 v53.js의 retry=1 자동 복구로 3건 통과했다. CDN의 가용성은 보장할 수 없다.

## 반복 측정

Chromium, 915×412, 2배 CPU 감속, 게임 속도 3배, 유닛 8, 적 120~124. 시작 직후를 제외한 player.time 111~138의 lastPaintAt 갱신률을 3회 산술평균했다. 이전 35.9에서 38.6 fps, 프레임 간격 p95 평균 49.0에서 44.4ms, 100ms 초과 합계 5에서 3회. 초기 구간 rAF 최대 간격 3회 평균 255.1에서 236.2ms. 편차가 크고 실기기 수치로 볼 수 없다. old.sim과 lean.sim은 동일 시드에서 바이트 일치. 실서비스 밸런스 통계나 모든 환경의 프레임 보장은 아니다.

## 재실행

qa/에서 Python 3, Playwright 및 /usr/bin/chromium 사용. 별도 게임 체크아웃의 루트에서 로컬 127.0.0.1 8823 포트에 새 버전, 8822 포트에 이전 버전을 제공한다. 동영상 넘기기는 Range 지원 서버가 필요하다. range.py는 play/가 있는 경로에서 Flask 8845로 실행할 수 있다. 온라인 점검은 파일 변경 없이 게스트 테스트로만 실행한다.

- python units.py last 및 python retry.py recovery 52
- python scenesqa.py check > scenes.log 이후 python audit.py
- python finalstory.py final 및 python online.py replay 1 32 52 91 94 96 98 100
- python webtrade.py pub, python webrepeat.py pub, python weblooks.py live, python webshopqa.py live
- python oldbench.py old1, python pubbench.py lean1 형태로 각 1~3회 실행하고 python report.py old lean
- python oldsim.py old 및 python pubsim.py lean 이후 cmp old.sim lean.sim
