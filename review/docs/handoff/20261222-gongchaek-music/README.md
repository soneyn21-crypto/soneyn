# 공책게임 배경음악 연결 (대표 합격, "다 좋네 반영해")

music.bundle 은 claude/battle-next 의 fb567dd 위에 쌓은 커밋 하나다. 커밋: bc0bca12ca4c732bb7f85e758bb5ee78195af163

1. 게임 저장소에서 fb567dd 가 있는 상태로 `git fetch <이 파일> claude/battle-next:claude/music` 후 작업 중인 브랜치에 cherry-pick 또는 병합한다. 그 뒤에 쌓은 작업이 있으면 덮어쓰지 말고 합친다. 바뀐 소스는 main.ts(soundtrack 부근), audio.ts, score.ts, pwa.mjs, android-pack.mjs, 새 파일 music.ts 와 audio/music/ 이다.
2. 전용판을 다시 빌드해 기존 절차대로 대표 전용 미리보기에 올린다. dist 의 music-*.mp3 10개가 함께 올라가야 한다. 빠지면 예전 합성음이 나온다.
3. 확인된 것: tsc, isolate, check(48), regression 통과, 브라우저 재생. 안 한 것: perf, 실제 휴대폰, 배포.
