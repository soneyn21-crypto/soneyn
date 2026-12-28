# R34 로컬 순위 대전 검증

게임 저장소 루트에서 Python, aiohttp, Playwright, Chromium을 사용한다.

```sh
python tools/duel33/test_rules.py
python tools/duel33/test_browser.py /tmp/duel34
python tools/duel33/test_ranked.py 8 /tmp/duel34/match.json
```

- 브라우저 검증은 844×390과 390×844의 독립 Chromium 컨텍스트에서 기존 duel_client.html 화면을 열어 실제 터치로 조작했다. 2배 시험 시계에서 양쪽 준비와 첫 패 일치, 한쪽 고정 및 다시 돌리기, 양쪽 조리, 상대방 오프라인 안내와 새로고침 복귀를 확인했다. 중복 및 건너뛴 순번, 배속·승패·좌석 지정은 거부됐다. 첫 좌석이 나가기를 선택한 40틱 시점에 양쪽 보드와 최종 승패가 일치했고 976점과 1024점으로 정산됐다. browser.json, browser.txt, 가로·세로 PNG 참조.
- 별도 HTTP 두 세션은 8배 시험 시계에서 1,801틱까지 플레이하여 정상 승패를 확인했다. 동일 입력 재연산과 DB 재접속 후 정산 중복 방지도 통과했다. network.txt, match.json 참조.
- rules.txt의 정산 및 시간 경계 테스트 4건을 통과했다.

그래픽 데스크톱에서 직접 두 창으로 연습하려면 게임 저장소에서 `python tools/duel33/local.py`를 실행하고 두 창 모두 준비를 누른다. 기본 1배속이며 양쪽 창을 닫으면 임시 DB가 삭제된다. 자동 검증은 같은 좌석 진입 함수를 사용한 헤드리스 브라우저로 수행했다. 데스크톱 창 조작 및 실기기 검수는 남아 있다.

127.0.0.1 한정이다. 공개 매칭, 운영 계정, 상품 및 보상과 연결하지 않았다. 상용 온라인 서버의 신뢰성이나 실제 인터넷 지연은 이 결과로 판단할 수 없다.
