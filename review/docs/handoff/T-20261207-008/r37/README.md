# R37 · 교환 전에 조리 가능 변화 표시

[공개 s15](https://soneyn21-crypto.github.io/nyamnyam/play/?build=1212-R37) · [가로 568](qa/exchange-568.png) · [844](qa/exchange-844.png) · [검증](public.txt)

- N22·N28. 기존 교환 버튼에서 실제 options 결과의 ID 차집합으로 가능한 요리와 사라지는 요리를 표시한다. 추가 확인·아이템 차감 없음. 기존 요리 등록·전투 계산 유지.
- 두 브랜치 검사 중 도착한 08d4a13 / 8b3d8af의 실전 가이드와 첫 발견 기록을 보존했다. 초반 안내가 불리한 합성을 권하는 회귀를 재현하고 수정했다. main b43e75c → 856c848, gh-pages fb820f9 → dc7e719. 이전판 복구 시 해당 두 변경만 최신순으로 revert한다.
- play/index.html 및 tools/test_exchange_recipes.py, test_trade_matrix.py, test_trade_discovery.py, verify_play.py. 로컬 두 브랜치 회귀 통과. 26,334+278,256 손패의 조리 조건 대조 완료. 공개 25개 자동 검사와 왼손 가로 4종 각 38화면, 회전 후 복귀와 5가지 교환 방식 취소·차감, 조리 후 새로고침 발견 1회 유지 확인. 세로는 기존 회전 안내다. 실기기·실제 만족도는 별도다.
- N20은 후속 R38의 별도 식재료 덱 실험으로 진행한다.
