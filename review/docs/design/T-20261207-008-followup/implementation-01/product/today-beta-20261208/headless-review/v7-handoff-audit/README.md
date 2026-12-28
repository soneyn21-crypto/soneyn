# v7 인계 장부 대조 — 2026-12-08

**결론: 공통 실행 파일 178개는 모두 일치한다. 게시자 빌드 명세의 game 항목 1건만 이전 단계에 머물러 있다.** 원격·정본·검수용 `www/`·ZIP은 수정하지 않았다. 이 폴더에 검사 결과와 미적용 수정안만 작성했다.

## 기준과 범위

- 고정 커밋: `7b0259872d8f419d61fe8bef713f122a50a16e98`.
- 게시자 보고 버전: `1796716711-c713`.
- [게시 회신](https://github.com/soneyn21-crypto/nyam-ops/blob/7b0259872d8f419d61fe8bef713f122a50a16e98/mailbox/director/20261208-1705_web-claude_T-20261207-008_beta-v7-published.md).
- [공식 해시 장부](https://github.com/soneyn21-crypto/nyam-ops/blob/7b0259872d8f419d61fe8bef713f122a50a16e98/handoff/web-claude/T-20261207-008-beta-v7/HASHES-v7-1796716711-c713.txt).
- 로컬 대조 대상: `/workspace/scratch/0b998c409f11/beta_dev/today_beta_20261208/headless-review/www`.

이번 검사는 Git 인계 파일·게시자 해시 장부와 로컬 바이트의 정합성 검사다. 실제 서비스 URL이 반환하는 바이트나 게시 화면의 정상 동작은 총괄의 별도 실물 검수 범위다.

## 파일 수와 해시

| 항목 | 결과 |
|---|---:|
| 공식 장부 전체 행 / 고유 파일 / 유효 해시 | 189 / 189 / 189 |
| 공식 실행 파일 / 빌드 명세 | 188 / 1 |
| 로컬 전체 / 실행 파일 / 빌드 명세 | 179 / 178 / 1 |
| 공통 파일 | 179 |
| 공통 중 동일 SHA256 | 178 |
| 공통 중 다른 SHA256 | 명세 1개 |
| 공식 장부에만 있는 파일 | 10 |
| 로컬에만 있는 파일 | 0 |

실행 파일의 불일치는 없다. 189행은 게시 회신의 188개 실행 파일+명세 1개 보고와 맞으며 중복 경로·잘못된 해시 행도 없다. 각 공통 파일의 SHA256과 크기는 `audit-result.json`의 `common_files`에 기록했다.

## 이번에 확정한 로컬 회수 누락 10개

1. `a/f.woff2`
2. `a/home_bg.webp`
3. `a/ui_btn_orange.webp`
4. `a/us_u51.webp`
5. `giant/index.html`
6. `motion/audio/drop.wav`
7. `motion/audio/fire.wav`
8. `motion/audio/sea.wav`
9. `motion/audio/stone.wav`
10. `motion/spiral.webp`

이번 검사는 위 파일의 이름과 공식 장부상 해시를 확정했다. 파일 본문을 추가 회수하거나 기존 폴더에 채워 넣지는 않았다. `manifest.webmanifest`와 `apple-touch-icon.png`는 과거 요청 실패 항목이지만 **이번 공식 v7 장부에도 없다**. 위 10개와 섞어서 집계하지 않는다.

## 실제 game 입력은 de685

공식 장부와 게시 회신의 game SHA256은 아래와 같다.

`de685eaa2b09771b0b662612d8de734c8327d96fbe035ed8305ce4b0cfdee6ba`

로컬 game 바이트로 계산한 Git blob ID는 `8d92809563f205187b8ce0e95a6d61dfbaf30370`, 크기는 **246,977바이트**다. 고정 커밋의 `changed/game.js` 디렉터리 메타데이터가 같은 blob ID·크기를 가리킨다. 따라서 대용량 game 본문을 중복 다운로드하지 않고도 Git 인계 game과 로컬 de685 바이트가 같은 객체임을 대조했다.

## 오래된 명세 1건과 최소 수정안

게시자 `changed/beta-build-manifest.json`은 SHA256 `3696ebd3e08c32c8206dddd16bcb3646fbe0617c99e1712887305fd7fb9d4372`이며, 공식 해시 장부의 해당 파일 항목과는 일치한다. 그러나 내부 `changed["game.js"]`는 다음 이전 단계 값을 유지한다.

| 필드 | 현재 게시자 명세 | 실제 game에 맞는 값 |
|---|---|---|
| `sha256` | `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235` | `de685eaa2b09771b0b662612d8de734c8327d96fbe035ed8305ce4b0cfdee6ba` |
| `bytes` | 246455 | 246977 |

**최소 수정은 위 두 값뿐이다.** `manifest-game-fields.patch`와 `manifest-minimal-correction.json`은 미적용 제안이며, 고정된 원본 명세의 Git blob·SHA256이 맞는 경우에만 사용한다. 수정 후 게시자 전체 HASHES에서 명세 자신의 해시도 다시 계산해야 한다. 제공한 텍스트 패치 그대로 적용했을 때의 명세 예상 SHA256은 `17a981dc3ad21674e84cafc83409c0d646066b7cb7217887bb23e399145e3db1`이다.

로컬 `www/beta-build-manifest.json`은 이미 de685 및 `post_builder_patch`를 기록하므로 여기에 이 수정안을 적용하거나 게시자 명세로 덮어쓰지 않는다. `base`는 기존 원본 출처이므로 수정 대상이 아니다. 조립 시점의 `published:false`·`browser_verified:false`는 이번 최소 수정에서 임의 변경하지 않으며, 게시·화면 검수 범위는 별도 회신으로 구분한다.

총괄이 전달한 Dropbox `nyam-combination-review-20261208-ms1.zip`은 로컬 검토 묶음의 별도 배포 참조로만 기록했다. 이 감사에서 재다운로드하지 않았으며, 게시자가 별도로 보고한 v7 전체 ZIP과 같은 파일이라고 주장하지 않는다.

## 결과물

- `audit-result.json`: 전체 공통 파일 대조, 공식 전용 10개 해시, Git 객체 증명, 출처와 검사 한계.
- `manifest-minimal-correction.json`: 원본 확인 조건과 두 필드의 JSON Patch 제안.
- `manifest-game-fields.patch`: 같은 두 필드만 변경하는 텍스트 패치 제안.

기존 기능 테스트를 재실행하거나 새로운 실기기 합격을 기록하지 않았다.
