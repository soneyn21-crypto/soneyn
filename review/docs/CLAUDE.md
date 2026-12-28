# 냠냠디펜스 · Claude Code 운영 인계

1. HANDOFF.md 첫 항목부터 읽고 거기서 연결한 최신 README와 검수 기록을 확인한다. 현재 재현 안내는 [카드와 족보 연출 인계서](handoff/20261220-cards28/README.md)와 [이전 버튼 검수 안내](handoff/20261219-buttons27/README.md)에 있다.
2. 게임 작업은 soneyn21-crypto/nyamnyam의 main에서 시작한다. 웹판은 play/이며 루트가 그곳으로 이동한다. app/은 별도 설치 앱이다. 현재 게임 저장소의 CLAUDE.md를 함께 읽는다.
3. GitHub의 게임 코드와 이 비공개 저장소의 검수 도구를 사용한다. 2026-12-19 사용자가 Dropbox 업로드 중단을 지시했다. 과거 자동 백업이나 업로드를 시도하지 않는다.
4. 기존 기록의 개인 PC 경로는 이력이다. 새 환경에서는 두 저장소를 나란히 두고 인계서의 run_qa.py로 로컬 맵과 전투를 확인할 수 있다. 현 작업 이후 최신 커밋과 미커밋 변경부터 확인한다.
5. 냠냠을 고칠 때는 tools/precheck/README.md 의 순서를 따른다. 고치기 전에 map.mjs log, 고친 뒤 map.mjs changed, 올리기 전에 check.mjs. 무명전은 그 저장소의 SHIP.md 를 따른다.
6. 게임을 고치거나 만들기 전에 research/20261228-게임제작-장인영상.md 의 "우리 규칙에 더하는 것"을 따른다. 특히 고치기 전에 한 판을 끝까지 자동으로 플레이해 화면으로 흐름을 본다.
