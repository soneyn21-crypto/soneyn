# 전달 빌더 독립 검수

## 결과

**최종 빌더 repair 13/13, choices 정상 재현 1/1 통과.** 지정한 수정 전 `final-candidate/www`에서 격리된 새 출력으로 각197파일을 재현했다. 빌더의 성공 문구 외에 별도 inventory를 만들어 `expected-repair.json` / `expected-choices.json`과 모든 경로·크기·SHA256을 대조했고, 출력 manifest의 내부 파일 목록도 독립 대조했다. repair의 입력 대비 변경은 `game.js`와 `beta-build-manifest.json` 두 개다.

최종 검수 빌더 SHA256: `fc769fee4fef9f3749d82a408d6736f29f3031f6db0620cdb4ff71f97f10517a`.

최종 공통 game.js SHA256: `32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda`.

원본 입력 197파일과 검수 대상 전달 원본 5파일은 전후 해시가 같았다. 빌더를 수정하지 않았으며 원격 쓰기도 하지 않았다. 정상 실행 1회 이후의 거부 검사는 원본과 다른 일반 복사 파일·격리 경로만 사용했다. 하드링크가 아닌 점도 확인했다.

## 검사 목록

| 검사 | 결과 |
|---|---|
| 정상 repair 재현 | 197파일 exact, manifest 일치 |
| 기존 출력 경로 | 거부, 기존 표식 파일 불변 |
| 입력 디렉터리 내부 출력 | 복사/출력 생성 전에 거부 |
| 전달 디렉터리 내부 출력 | 복사/출력 생성 전에 거부 |
| 입력 game.js 해시 변조 | 거부 |
| 입력 루트 디렉터리 symlink | 거부 |
| 입력 안의 파일 symlink | 거부 |
| 입력 안의 디렉터리 symlink | 거부 |
| 공통 overlay game.js 변조 | 거부 |
| manifest 바이트 변조 | 거부 |
| expected-input 사양 변조 | 고정 SHA256 검사에서 거부 |
| expected-repair의 출력 파일 해시 변조 | 실제 출력 대조에서 거부 |
| manifest 내부 목록 변조, 바깥 expected 해시는 갱신 | 실제 파일 목록과 불일치하여 거부 |

출력 사양·manifest 내부 목록 검사는 복사 후 실행되므로 거부된 격리 출력 폴더가 남는다. 해당 경로는 결과 JSON의 `outputExists`에 기록했다. 성공한 출력은 `verifiedRepairOutput` 한 경로이며, 거부 시험의 출력은 통합 대상으로 사용하지 않는다.

이 검수는 전달 재현성과 위 거부 조건의 검수다. 브라우저, 실제 기기, 게임플레이, 재미 또는 배포 완료를 판정하지 않는다. 빌더의 허용 overlay에 adaptive-combat.js가 추가되고 공통 게임/예상 출력이 갱신된 뒤 repair 13개를 한 번 재실행했다. choices는 정상 exact 재현 1회만 추가했고 거부 검사를 다시 반복하지 않았다.

## 증거와 재현

- `verify-delivery.py`: 독립 검수 스크립트. 실행할 때마다 새 `isolated-*` 폴더를 사용한다.
- `repair-delivery-results.json`: 실행 명령·종료 코드·오류 문구·원본 불변·빌더/사양 해시·검수 결과.
- `repair-actual-files.json`: 정상 repair 출력 197파일의 독립 inventory.
- `verify-choices.py`: choices 정상 복원 1회의 별도 독립 검수 스크립트.
- `choices-delivery-results.json` / `choices-actual-files.json`: choices 실행 결과·원본 불변·197파일 독립 inventory.

```bash
python /workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/delivery-qa/verify-delivery.py
python /workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/delivery-qa/verify-choices.py
```

`isolated-*`와 `choices-isolated-*`의 전체 실행본과 변조 사본은 재생성 가능한 로컬 중간물이다. 전달 저장소에는 스크립트와 JSON/README 증거를 남기고 해당 폴더들은 포함하지 않는다.
