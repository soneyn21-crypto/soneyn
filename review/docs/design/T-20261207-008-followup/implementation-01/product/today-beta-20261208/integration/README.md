# R0 안전 안내 + 기력 저장 후보 통합 확인

**36/36 통과.** 기존 R0/UI 검사 35개를 새 game 후보에 그대로 재사용하고, 같은 fixture에 R1 기력 왕복 1개만 추가했다. 브라우저·폰·게시본 검수가 아니라 실제 함수의 Node VM 국소 통합 검사다.

| 통합 입력 | SHA256 |
|---|---|
| r0-safety/candidate/home.js | `2e217ac9a4b35d1c3fc8d6defa31fe6e856d701b16728a9496ca11f988f868cb` |
| run-energy/candidate/game.js | `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235` |

추가한 한 사례의 결과: **R1 기력49.25 → pausePanel의 저장 성공 안내 → 홈 이동1회 → snapshot en49.25 → 실제 loadRun 후 en49.25/round1**. 기존 35개는 R0 미저장·확인·취소, R1 정상/쓰기실패/메타실패·임시 보관·잠금, 중간 정산 홈 우회와 오래된 컨텍스트를 포함하며 같은 새 game 입력에서도 모두 통과했다.

`../r0-safety/verification/verify-r0-safety.cjs`에 선택적인 `--game` 및 `--output`만 추가했다. 기본 실행은 원래 원본 game의 35개 검사를 유지한다. 명시적 game 입력은 별도 출력 경로가 필수이며 기존 결과 두 파일 경로에는 쓰지 못한다. 새로운 프레임워크는 없다.

실행 명령(프로젝트 workspace 루트 기준):

```bash
node beta_dev/today_beta_20261208/r0-safety/verification/verify-r0-safety.cjs \
  --game beta_dev/today_beta_20261208/run-energy/candidate/game.js \
  --output beta_dev/today_beta_20261208/integration/integration-result.json
```

`integration-result.json`과 `stdout.json`이 일치한다. 원래 r0-safety의 `verification/result.json` 및 `stdout.json`은 덮어쓰지 않았고 둘 다 기존 SHA256 `3af6c71d7f9cf9451bca76189cfbe18be245e58a89987fa96c78dee261780709` 그대로임을 확인했다.

DOM/show·메타 지속 저장·기력에 무관한 배치/전투 서비스는 fixture 대역이다. 실제 화면 렌더·터치·폰·내구 저장·게임 루프 재개는 이 검사로 보장하지 않는다. 두 실제 후보 해시를 하나의 결과에 묶었으며 정본·원격·배포 변경은 없다.
