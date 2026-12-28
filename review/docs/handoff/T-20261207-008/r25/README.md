# 12/12 R25 · 두 클라이언트 친선 실험실

[최신 지시](../../20261212-restaurant-theme/PVP-PRIORITY.md) · [이전 기준](../r24/README.md) · [main 9826ac7](https://github.com/soneyn21-crypto/nyamnyam/commit/9826ac7eadd0c87b0042d637cb7f061fd59fbfb8) · [검증 결과](tests.txt)

공개 안정판은 gh-pages c89de4f s7 유지. 변경 전 main 3763046의 대전 테스트 통과. 변경은 tools 안에만 있다. 결제·회원 DB·게임 세이브·보상과 분리했다.

- tools/duel_lab.py와 tools/duel_client.html 구현·로컬 통합. Python 3.12, aiohttp, Playwright, Chromium 환경에서 게임 저장소 루트의 `python tools/duel_lab.py` 실행 후 출력된 루프백 주소를 독립 브라우저 세션 두 개에서 연다. 같은 컴퓨터 전용이다.
- 일반 대기열 또는 코드 초대 후 양쪽 준비를 기다린다. 준비 전 이탈과 만료는 무효, 전투 중 단독 이탈은 패배, 동시 탈락은 무승부다. 양쪽 준비 요청의 시간 차이로 동시 단절이 한쪽 패배가 되던 현상을 공통 시작 시각으로 수정했다. 대기 60초·무응답 15초·종료 후 회수 30초는 실험 설정이다.
- [가로](landscape.png) · [세로](portrait.png) · [합성 예고](pairs.png) · [좁은 화면](compact.png) · [결과](result.png). 게임의 전장·적 모션과 재료·요리 자산을 재사용했다. 서버가 양측의 step을 진행하고 상대에게 손패를 공개하지 않는다. 재료 받기, 최대 4칸 고정, 다시 돌리기, 조리와 합성은 서버가 검증한다.
- `python tools/test_duel_lab.py`로 선후 순서, 중복·오류 입력, 재접속, 취소 경쟁, 이탈, 동시 전멸, 대기 만료, 종료 방 회수 확인. `python tools/test_duel_ui.py`로 Chromium 두 컨텍스트에서 터치와 새로고침 복귀, 합성 후 양쪽 표시, 승패를 검사했다. 합성 검사는 서버에서 쌀 두 개를 추가한 조건이다. 실제 안드로이드 기기 검수는 남았다.

다음 우선순위는 대전 중 사용 가능한 조커와 교환 수단 연결, 전투 중 보드 이동, 지연과 응답 손실 시 복구다. 서버가 매치마다 Chromium 페이지를 쓰고 메모리에만 보관하므로 운영 환경에 그대로 쓰지 않는다. 안정적인 계정, 영속 결과, 운영 서버와 부하 검수 후에 공개 매칭과 시즌 랭킹을 연결한다. 대표 원화 요청과 기존 핵심 작업은 [이전 요청](../r24/art-request.md)과 [통합 대조표](../r23/audit.md)를 유지한다.
