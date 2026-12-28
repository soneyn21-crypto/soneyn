# 게시 v10(200파일) + 기존 A/B 후보 연결

## 완료 결과

고정 커밋 `e9f66fedb772eacf1a0039c37e8a361899fe5f63`의 게시 장부와 **200개 경로·SHA256 전부 일치하는 v10 원본**을 재현했다. 원작성자의 `apply_candidate.py`를 수정 없이 실행했고, 기존 197파일 원본을 일반 복사한 뒤 그 산출물 5개를 적용했다. 기존 197 A/B 전달 묶음은 바꾸지 않았다.

그 v10 입력에 기존 A/B 변경만 결합하는 별도 `delivery/build-bridge.py`와 입력·출력 명세 3개를 만들었다. A/B 각각 200파일 출력이 해당 명세와 전부 일치했다. 원본 197파일, v10 입력 200파일, 기존 A/B 전달 묶음 11파일은 검사 후에도 바뀌지 않았다. 원격 쓰기나 공개 배포는 수행하지 않았다.

| 후보 | v10에서 바뀐 파일 | 전체 파일 | SC 항목 | 보존한 기존 v10 SC |
| --- | --- | ---: | ---: | ---: |
| A — 기존 조작 + 공통 게임 수정 | `game.js`, `beta-build-manifest.json` | 200 | 44 | 44, 순서 동일 |
| B — 기존 그립 선택 조작 + 공통 게임 수정 | 위 2개와 `index.html`, `adaptive-layout.js`, `adaptive-controls.js`, `adaptive-combat.js` | 200 | 45 | 44, 순서 동일 |

B의 추가 SC 1개는 검수된 기존 B197의 `window.NyamAgencyBetaConfig={enabled:true};` 설정이다. 기존 v10 44개를 보존하므로 B의 최종 수는 45다. B index에서 UI 삽입만 제거하면 기존 B197 index와 바이트까지 같고, B 설정만 제거하면 게시 v10 index와 바이트까지 같다. `ui-polish.js`, `ui-polish.css`, `ui-polish-apply.json`, `modal-entry-beta.js`는 두 후보 모두 v10 원문과 동일하다.

새 UI 디자인이나 게임 코드를 제작하지 않았다. 이 작업은 현재 v10 UI 원문을 보존한 전달 연결이다. 사용자가 요청한 글자·정렬·색·키비주얼·가로 로딩 개편은 별도 후속 작업이다. 브라우저 렌더링, 실제 플레이, 휴대폰 터치, 재미는 이 연결 검사에서 검증하지 않았다.

## 확인된 게시 장부 결함

게시 v10의 `beta-build-manifest.json`은 기존 197파일 원본 장부와 **동일한 바이트**였다.

`b7721a3ac7e8bd01221861328ce827db9d4e9b70e23c9b7ec9f3e953e404d198`

그 장부는 동반 파일 196개와 SC 43개를 기록하지만 실제 v10은 동반 파일 199개와 SC 44개다. `ui-polish-apply.json`, `ui-polish.css`, `ui-polish.js`가 빠져 있고, `index.html` 해시도 이전 값이다. 이는 게시 200파일 해시 장부와 별개인 **내부 manifest의 갱신 누락**이다. 게시 200파일 자체를 정확히 재현하는 입력 단계에서는 이 manifest를 그대로 보존했다.

새 A/B 출력에만 실제 동반 파일 199개를 다시 기록했다. SC 순서는 A44/B45로 정확히 반영했다. 입력의 갱신 누락을 숨기거나 게시본을 수정하지 않았다.

근거는 `v10-reproduction.json`, `bridge-verification.json`, 원격 인수 기록 `SOURCE-RECEIPT.json`이다.

## 재현 방법

### 이미 exact v10 200파일 원본이 있는 경우

`--base`에는 게시 장부와 정확히 일치하는 v10 소스 디렉터리를 넣는다. `--out`은 아직 없는 별도 디렉터리여야 한다. 아래 절대경로 예시를 작업 환경에 맞게 지정한다.

```bash
python /absolute/path/v10-bridge/delivery/build-bridge.py \
  --base /absolute/path/v10-source/www \
  --variant A \
  --out /absolute/path/new-candidate-A/www \
  --payload-delivery /absolute/path/gameplay-feedback-20261208/delivery

python /absolute/path/v10-bridge/delivery/build-bridge.py \
  --base /absolute/path/v10-source/www \
  --variant B \
  --out /absolute/path/new-candidate-B/www \
  --payload-delivery /absolute/path/gameplay-feedback-20261208/delivery
```

기존 197 A/B `delivery`와 이 `v10-bridge`를 같은 상위 폴더에 두면 `--payload-delivery`는 생략할 수 있다. 도구는 기존 전달 묶음 11파일도 전부 고정 해시로 대조한다. 기존 197용 `build-candidate.py`는 변경하지 않았고 v10 200파일을 계속 거부한다. 새 연결 도구 역시 197파일 입력을 거부한다.

### 기존 197파일에서 exact 게시 v10을 먼저 복원하는 경우

`SOURCE-RECEIPT.json`에 적힌 고정 커밋의 원작성자 파일 4개와 게시 해시 목록 1개가 `upstream-ui-r2`에 원문 그대로 있다. 아래 변수는 모두 절대경로로 바꾸고, `V10_OVERLAY`와 `V10_OUT`은 아직 없는 임시 경로를 사용한다. 원본 197은 기존 release-blockers 전달 도구로 복원한 exact 입력이어야 한다.

```bash
BRIDGE_DIR=/absolute/path/gameplay-feedback-20261208/v10-bridge
PAYLOAD_DIR=/absolute/path/gameplay-feedback-20261208/delivery
BASE197=/absolute/path/original197/www
V10_OVERLAY=/absolute/path/new-v10-overlay
V10_OUT=/absolute/path/new-v10-source/www

python "$BRIDGE_DIR/upstream-ui-r2/apply_candidate.py" \
  --source-index "$BASE197/index.html" \
  --output "$V10_OVERLAY"

python - "$BASE197" "$V10_OVERLAY" "$V10_OUT" "$PAYLOAD_DIR/expected-input.json" "$BRIDGE_DIR/delivery/expected-v10-input.json" <<'PY'
from pathlib import Path
import hashlib, json, shutil, sys
base, overlay, out, old_spec, new_spec = map(Path, sys.argv[1:])
def inventory(folder):
    assert folder.is_dir() and not folder.is_symlink()
    result = {}
    for p in sorted(folder.rglob('*')):
        assert not p.is_symlink()
        if p.is_file():
            b = p.read_bytes()
            result[p.relative_to(folder).as_posix()] = {
                'bytes': len(b), 'sha256': hashlib.sha256(b).hexdigest()}
    return result
before = inventory(base)
assert before == json.loads(old_spec.read_text())
assert not out.exists() and not out.is_symlink()
assert base.resolve() not in out.resolve().parents
overlay_files = inventory(overlay)
assert set(overlay_files) == {
    'index.html', 'modal-entry-beta.js', 'ui-polish.js',
    'ui-polish.css', 'ui-polish-apply.json'}
shutil.copytree(base, out)
for name in overlay_files:
    shutil.copyfile(overlay / name, out / name)
assert inventory(out) == json.loads(new_spec.read_text())
assert inventory(base) == before
print('Published v10: exact 200 paths and hashes; original 197 unchanged.')
PY
```

이 복원 단계에서 기존 manifest를 재계산하면 게시 200파일의 정확한 바이트와 달라진다. 정확한 v10 복원을 끝낸 뒤 위 A/B 연결 도구를 실행하면 새 출력에만 올바른 200파일 manifest가 생성된다.

### 구조와 원문 보존 검사 재실행

```bash
python /absolute/path/v10-bridge/verify-bridge.py \
  --original197 /absolute/path/original197/www \
  --v10 /absolute/path/v10-source/www \
  --candidate-A /absolute/path/new-candidate-A/www \
  --candidate-B /absolute/path/new-candidate-B/www \
  --payload-delivery /absolute/path/gameplay-feedback-20261208/delivery
```

검사 파일은 입력·출력의 실제 목록과 해시, 변경 허용 범위, SC 순서, B index 양방향 원문 보존, manifest 내용, 원본 불변을 대조한다. 기존 197 도구가 200입력을 거부하는지와 새 도구가 197입력을 거부하는지만 추가 확인했다. 이미 수행한 기존 전체 거부 검사를 반복하지 않았다.

## 고정 해시

| 항목 | SHA256 |
| --- | --- |
| 새 연결 도구 `delivery/build-bridge.py` | `c2c15cf9887da2309ef394b8101b95bc7eb095753accaaae08b529693be27169` |
| 기존 197 도구 `../delivery/build-candidate.py` — 불변 | `fc769fee4fef9f3749d82a408d6736f29f3031f6db0620cdb4ff71f97f10517a` |
| 공통 `game.js` — 기존 전달 원문 | `32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda` |
| A200 출력 manifest | `ee2b56a959c301f2dc57cef90cb527c6596f6f456b57b16e471d2911109375cb` |
| B200 출력 manifest | `324b82d4342ff3745609cfe735553b9295b656b3e491a1cd0516b02e846a287d` |
| exact v10 200파일 입력 명세 | `3b50c26afbd8bbfde36028ddb34962092d490e78102c36a4701a3e2b6abb1db8` |
| A200 출력 명세 | `107e39f390f9106ff3feb867b451fd3e34255cbcccefeaecbe9a0201009d6055` |
| B200 출력 명세 | `2d0dcfd4e33bc7d6baedcbc56dfc371be2fc03f3256fdb042eb54b265ed268a1` |

B의 3개 view 파일 전체 해시는 `delivery/bridge-contract.json`에 있다. 새 도구는 계약 자체와 명세 3개를 고정 해시로 확인한다.

## 전달 범위와 다음 담당

전달 대상은 이 README, `SOURCE-RECEIPT.json`, `v10-reproduction.json`, `bridge-verification.json`, `verify-bridge.py`, `delivery/`의 5파일, `upstream-ui-r2/`의 원문 5파일이다. `work/`의 전체 실행본·임시 비교·중간 파일과 Python 캐시는 전달 대상에서 제외한다. 원문 5파일은 이미 저장소에 존재하는 고정 커밋 자료이며, 새 디자인 산출물이 아니다.

로컬 확인에 쓴 실물은 `/workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/v10-bridge/work/` 아래 `v10-rebuilt/www`, `candidate-A/www`, `candidate-B/www`에 있다. 이 전체 복사본은 저장소 납품에서 제외한다.

다음 담당은 기존 게시·실제 UI 검수 담당 `web-claude`다. 선택된 동일 후보에서 홈·전투 전환, 모달, 글자·정렬, 양손 조작, 저장값 유지, 로더와 오류를 실제 브라우저/휴대폰으로 확인해야 한다. 이 문서와 해시 검사는 실제 플레이 검수를 대체하지 않는다. 사용자에게 추가 결정이나 수동 전달을 요청하지 않았다.
