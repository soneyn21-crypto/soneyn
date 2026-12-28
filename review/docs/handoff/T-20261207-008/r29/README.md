# 12/12 R29 · 왼손 조작과 대전 만료 처리

[테마와 조작 지시](../../20261212-restaurant-theme/IMPLEMENT.md) · [대전 우선순위](../../20261212-restaurant-theme/PVP-PRIORITY.md) · [기존 요구 대조](../r23/audit.md) · [승인 원본 요청](../r24/art-request.md)

## 전투 조작

- [수정 전 s8](before.txt) 기준 main e31f7cf, gh-pages c548732, 운영 6152b10. 브랜치별 play/index.html의 기존 영상 차이를 유지했다. 두 브랜치 모두 전투 설정의 왼손 조작으로 재료·교환·조리를 왼쪽에 둘 수 있다. 기본은 오른쪽이다. 가로에서만 두 패널 위치를 바꾸고 지도, 20칸 배치, 손패 순서, AI 상대 전장의 내부 방향은 유지한다.
- 화면 회전 시 기존 입력 정리 함수를 재사용했다. 전환 중인 드래그와 조리 입력은 취소하고 튜토리얼 단계와 고정한 재료는 유지한다. 기존 저장과 별개로 nyamnyam.play.controls.v1에 left 또는 right를 저장한다. 잘못된 값은 오른쪽으로 처리한다. 쓰기 불가 시 이번 접속에만 반영하고 설정창에서 알린다.
- 초기 회귀 검사에서 568×320 설정창의 로비 버튼 중심이 가려졌다. 높이 370px 이하 가로 설정창을 6열로 조정하고 기존 버튼 중심 터치 검사를 다시 통과했다. [왼손 전환 검사](controls-local.txt)는 568·620·621·844·1280px, 솔로와 AI 각각 재료 고정, 조리, 유닛 이동, 회전, 진행 중인 드래그 취소, 저장 복원과 예외를 검사한다. tools/test_control_side.py를 tools/verify_play.py에 등록했다. [첫 가이드](guide-left-local.txt)는 tools/test_guide15.py에 URL과 --left를 전달한다. 조작 시간은 자동 입력 결과다.

## 로컬 대전 실험

[main 5509c98](https://github.com/soneyn21-crypto/nyamnyam/commit/5509c98) · [재현](expiry_probe.py) · [변경 전후](expiry.txt) · [회귀](lab.txt)

게임 루트에서 PYTHONPATH=tools python 경로/expiry_probe.py로 대기 시간을 0으로 설정해 만료 즉시 조회했다. 기존에는 1초 주기 정리 전까지 이미 만료된 방에 대기 중 응답을 반환했다. tools/duel_lab.py에서 매 조회 시 대기 및 결과 보관 기한을 판정한다. tools/test_duel_lab.py에서 초대, 일반 대기, 재조회, 양측 동시 이탈, 엔진 장애, 동시 참가와 취소 등을 확인했다. 엔진 경고는 고장 주입으로 양측 경기 취소를 확인한 것이다. 공개판에 실험 서버를 연결하지 않았다.

## 공개 s9 확인

[게임](https://soneyn21-crypto.github.io/nyamnyam/play/?build=1212-R29) · [main 95b5aa7](https://github.com/soneyn21-crypto/nyamnyam/commit/95b5aa7d9c945d6be6b16d72759f82846b345c1b) · [gh-pages ee351bf](https://github.com/soneyn21-crypto/nyamnyam/commit/ee351bffd8f7e05ba17879de762e8020e6cc33cc)

[설정](settings-568.png) · [작은 화면 솔로](left-solo-568.png) · [작은 화면 AI](left-ai-568.png) · [844px 솔로](left-solo-844.png) · [844px AI](left-ai-844.png)

- [main](suite-m.txt)과 [Pages](suite-p.txt)의 전체 회귀 검사 종료 코드 0. [로컬 왼손 화면 검사](screens-local.txt)는 4개 크기에서 각 38개 화면을 검사했다.
- [업데이트](update.txt)에서 기존 s8은 s9를 안내하고 기본 공개 주소는 s9를 표시한다. s10은 비교용으로 응답을 모사했다.
- [왼손 테마 검증](left-themes.txt)에서 가로 해상도 3종 × 팔레트 7종 × 기본 10개 맵 및 정원 1개를 대조했다. 각 경우의 이동 경로 41개 표본, 20개 배치 칸과 터치 대상, 전투 상태가 테마 미적용 시점과 같았다. 선택 테마 로딩을 차단해도 첫 재료를 받았다.
- [공개판 회귀](public-tests.txt)에는 14개 배포 파일의 일치 확인 후 수행한 조작·복구 검사와 양쪽 조작 방향의 튜토리얼 로그가 있다. [공개판 왼손 화면 검사](live-screens.txt) 38화면 × 4크기에서 검사기가 보고한 오류는 없었다. 실기기 및 사용자 평가와 구분한다.

## 인계

다음은 작은 화면에서 양손별 손가락 도달 거리와 설정 전환 발견성, 장시간 조작 피로도를 직접 확인할 차례다. 자동 검사는 추가로 왼손 설정을 켠 뒤 중단한 전투를 복구하고 다음 판으로 이동하는 흐름까지 확장한다. 온라인은 서버와 사용자 식별 및 월드 경계를 확인한 뒤 실험판의 연결 지연과 매칭 취소 경합을 계속 검증한다. 승인 원본 미전달분, 서버 거래 검증과 계정 기반 구매 복원은 별도 보류 상태다.
