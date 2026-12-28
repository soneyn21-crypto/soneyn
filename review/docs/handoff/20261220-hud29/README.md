# 공개판 전투 통계와 조커 알림

공개 게임 커밋 [3652002](https://github.com/soneyn21-crypto/nyamnyam/commit/36520025cc334fb394e0f48d49991a6b89cdf5a1)에서 play/index.html만 변경했다. [수정 전](before.jpg)과 [수정 후](after.jpg)를 참고한다.

- buttons27의 가로 화면 준비 단계용 행 크기가 전투 중에도 적용됐다. 전투 전용 행을 분리하고 보상과 전투 통계를 내용 높이에 맞췄다. 남는 높이는 카드 뒷면 공간으로 쓴다.
- 세로 화면은 카드와 정예 배너가 같은 행을 쓰고 전투 버튼이 9행에 배치됐다. 각각 1, 2, 6행으로 정리했다. 준비 화면에서는 여러 효과가 한 줄보다 길면 좌우로 밀어 읽는다.
- 테스트판, 설치 앱, 서비스 워커, 게임 수치와 저장 형식은 그대로 유지했다.

## 검수 재현

공개 저장소 루트에서 python -m http.server 8829 --bind 127.0.0.1 을 실행한다. 이 인계 폴더에서 Python Playwright와 Chromium으로 아래를 실행한다.

```sh
export Q="$PWD/out"
python sweep.py local cases 915 > local.log && python verify.py local.log
python sweep.py prep prepcheck 915 > prep.log
cat prep.log
```

cases는 게스트로 전투를 시작하고 일시 정지 후 조커 알림, 정예 배너, 통계 숫자를 재현용 값으로 고정한다. 7개 가로 화면과 2개 세로 화면에서 보상, 긴 문구, 중첩, 빈 상태를 검사한다. verify.py는 36개 전부 통과해야 성공한다. prepcheck는 4개 화면의 알림 높이와 끝까지 스크롤 가능한지 확인한다. 8행 모두 visible True이며 FATAL과 ERROR가 없어야 한다. 실기기와 서비스 워커 캐시 동작은 이 테스트 범위 밖이다.

로컬 final.log와 공개판 live.log는 각각 36건 통과, 제목 간격 최솟값 8 CSS px. 로컬 prep3.log 8건 통과. check.log는 공개 서버에서 받은 파일과 Git blob 비교 결과다.
