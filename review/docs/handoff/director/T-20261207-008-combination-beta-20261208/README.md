# 조합 디펜스 베타 · 실제 통합 인수

기존 T-20261207-008의 실행 자료다. 새 task나 별도 게임을 만들지 않는다.

## 바로 가져갈 파일

- [소유자 적용 ZIP](NyamNyam_Combination_Beta_Integration_20261208.zip) — 854,170바이트. 실제 메뉴15장, 두 연결 모듈, 기존 home/game 수정 후보, 조립 도구와 검증 결과를 포함한다.
- [실행 후보 ZIP](https://chatgpt.com/library?file_id=libfile_fde3_f-050acdbb92308191bcc10bd8a4869d05_72ba745240b08191bf9189b0b467b232&account_id=personal) — 72,467,392바이트. 회수 런타임과 integration/review, 방향·인수 문서를 함께 담은 검토용 출력이다.
- [적용 내용·정확한 한계](INTEGRATE.md), [제품 판단과 시장 자료 정정](DIRECTION.md).

소유자 적용 ZIP SHA256: `627200656bcc43b91659e7c9f7df71ce75048450afbc046fe9de7a5354a98dc4`.
실행 후보 ZIP SHA256: `3f830a11f52b608dcaf8382b36e22b15070bfa77f9a842ba73f25a7720277d7a`.

## 지금 상태

v6 회수175파일의 실제 바이트를 재사용해 새 출력179파일(실행178+명세1)을 조립했다. 기존171파일·원팩4개를 보존했고, game/home/index/pk index4개와 신규모듈2개·그림팩1개를 바꿨다. ArtPack A01 메뉴15장, 과일 없는 새 일반 전투, 기존 R0 홈2e217와 기력game7b833 후보가 같은 출력에 있다. 새 Hero20 교체와 실제 게시·휴대폰/첫3판 검수는 미완료다. 원래 공식185와의10파일 차이를 임의로 채우지 않았다.

## 기존 작성/게시 흐름에서 인수

ZIP을 풀면 integration/에 적용 입력이 있다. 정확한 v6 정본을 별도 출력에 조립한다.

```bash
python3 integration/build_today_beta.py \\
  --base /path/to/complete-v6 \\
  --out /path/to/new-combination-beta \\
  --payload integration/payload-manifest.json \\
  --namespace fbqa
```

원본5JS·4팩·pack index·로더 템플릿이 다르면 멈춘다. 최신 정본의 변경을 대조하고 승인된 델타만 합치며 가드를 제거하지 않는다. 기존 friends-entry, R0, run-energy의 중복 새 후보를 적용하지 않는다. 우리 R0 대안73ce는 기본 입력에서 제외했다. 이 출력은 격리 저장fbqa이며 기존fdt/fdp를 삭제·이전하지 않는다.

codex-home은 새 전투 모듈/기력 경계를 인수하고, web-claude는 같은 기존 주소 한 곳에 게시한다. claude-code는 동일 폴더의 첫 입력·보급·조합·정산·성장·재실행·실제 메뉴 표시를 검수한다. 최신 공식 전체 폴더/전체 해시는 기존 협업 경로에 직접 남긴다. 총괄이 별도 공개 사이트를 만들거나 소유자 게시를 완료했다고 선언한 상태가 아니다.

동시에 전달된 distribution/pack-load-guard 후보(ba34b913)는 별도의 로더 오류 처리 검토다. 이번 기본 로더의 안전 변경과 혼동하거나 더 최신 소유자 로더를 이전 파일로 덮어쓰지 않는다. 같은 게시본의 담당자가 정확한 변경 경계를 대조한다.
