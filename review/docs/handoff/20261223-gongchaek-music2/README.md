# 공책게임 2권 저승편 음악 연결 (대표 합격, "다 반영시켜" 2026-12-23 19시 23분)

music2.bundle 은 claude/night-0104 의 07125c4 위에 쌓은 커밋 하나다. 커밋: 507f26c10d54628898e8dc7a2029f43a196bc9dd

1. 07125c4 가 있는 저장소에서 `git fetch <이 파일> claude/night-0104:claude/music2` 후 작업 중인 가지에 cherry-pick 또는 병합한다. 그 뒤에 쌓은 작업은 덮어쓰지 않는다.
2. 바뀐 파일: src/main.ts(nightTrack 과 soundtrack 한 줄), src/music.ts, android/pack.mjs 한 줄, audio/music/ 12개. 결제와 용량 파일, warmPages 줄, openOneStore 줄은 그대로다.
3. 전용판을 빌드해 기존 절차대로 대표 전용 주소에 올린다. music-*.mp3 가 22개 올라가야 한다. 공개판은 그대로 둔다.
4. 확인된 것: tsc, 빌드, isolate, check(48), regression, 2권 장면별 재생. 안 한 것: 실제 폰, 배포.
