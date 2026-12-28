# KEEP 중복 포장 제거 후보

기준: `soneyn21-crypto/nyam-ops@371df245982cb228f8e6dcf14997adb29eda398e`, `tools/mkpack.py` Git blob `ceac3f05aa887564bdf3d7071eadbc99f03120f4`.

`mkpack-keep-once.diff`는 KEEP 네 파일을 팩 수집 목록에서 제외한다. `copytree`가 만든 loose 파일은 유지한다. 팩 형식, 원본 pkboot, 원본 스크립트 실행 순서, 게임/저장/승인 모션은 바꾸지 않는다.

## 산출물

- `mkpack-keep-once.diff`: 기존 `tools/mkpack.py`에 적용할 최소 diff.
- `tools/mkpack.py`: 격리 수정본.
- `tools/pkboot.js`: 고정 커밋 원본의 동일 바이트 복사. 수정 없음.
- `tests/smoke_keep_once.py`, `tests/boot-smoke.cjs`: 실제 패커 및 로컬 HTTP/Blob 경로 검사.
- `smoke-results.json`: 실행 결과.

## 실행

이 README의 상위 asset-integration 폴더에서 다음 명령으로 재현한다. Python 3와 Node.js가 필요하며 외부 네트워크를 사용하지 않는다.

```sh
python keep-once/tests/smoke_keep_once.py
```

이 검사는 상위 `source/tools/`에 저장된 고정 원본을 기준으로 삼고 임시 폴더만 생성·삭제한다. 기준 원본의 SHA256도 검사한다. 실제 생성된 wasm의 오프셋/내용, KEEP 바이트, MIME/format, 상대·절대·query URL, AOVR, src setter, 0개 팩 부트 및 원래 외부 스크립트 1회 실행을 확인한다. Node DOM harness이므로 실제 브라우저의 이미지·폰트 decode와 CSS 시각 검사는 포함하지 않는다.

## 결과와 적용 조건

smoke PASS. 기본 fixture의 KEEP 2,893B가 팩에서 정확히 제거됐고, 나머지 두 파일은 기존 Blob 경로로 원본 바이트를 읽었다. KEEP만 있는 입력도 0개 팩으로 시작했다. `git apply --check`도 고정 소스 사본에서 통과했다.

KEEP가 PK에 없을 때 `__pkMap`은 원래 URL과 query를 그대로 반환한다. 출력의 loose 파일이 실제로 존재해야 한다. 별도의 404 대체 경로가 생기는 것은 아니다.

c14 기준 KEEP 합계 593,510B는 소스 크기다. 실제 v3의 `pk/index.json`과 pack을 확보하지 못했으므로 현재 배포 링크의 절감량으로 보고하지 않는다. 검증한 변경은 같은 지원 커밋의 비공개 저장소 루트 tools/mkpack.py에 반영한다. 실제 베타 재빌드·배포 적용은 별도다. smoke-results의 canonical_source_modified=false는 격리 검사 실행 당시 원본 사본을 변경하지 않았다는 뜻이다. 실제 flat 빌드 적용 후 해당 산출물의 바이트·첫 화면·폰트·배경·버튼을 확인해야 배포 검수가 끝난다.
