# 첫 60초 감사 인수

완료 범위: 수정 전 최종 후보의 신규 test/fbqa 첫 판을 3 seed × 3 정책, 총 9회 정상 주행했다. 실제 게임 함수를 실행한 가상 시계 호스트 결과이며 브라우저·휴대폰·재미 검증은 아니다. 게임 정본과 원격 파일을 수정하지 않았다.

## 핵심 결과

- 무입력도 모두 60초·5R 생존: 31~33처치, 잔적35~45, 최대위험43~54/100. 잔적이 쌓였으므로 이후에도 무입력 생존이 가능하다는 뜻은 아니다.
- 자연 소환만 해도 75~80처치, 잔적0, 최대위험7~9/100. 첫4소환 후 다음소환까지9.5~11.5초. 첫수동기술 준비는 약24.4~24.6초.
- 직접합성·사거리 배치·수동기술은 실제 작동했지만, 해당 묶음 정책으로 첫60초 생존 결과가 더 좋아지지는 않았다. 더 많은 입력이 더 재미있다는 결론은 내리지 않는다.
- 정상 강화 버튼은30코인을 차감하고 Lv.1을 표시하지만 실제공격력/전투력 변화0(3/3). 이 감사는 복구 전 기준이다.
- 직접 드래그 저등급 합성은 판이 변해도 `G.st.merges`에 기록되지 않았다. 실제행동 계측은 유닛 셀 전후 비교로 보존했다. 정산·퀘스트 연계가 있는 별도 결함이며 임의로 수정하지 않았다.
- 기존 성장 프로필과 신규 프로필 사이 격차, 60초 이후 실패 시점, 실제 사용자의 재미는 이 감사 범위 밖이다.

## 파일

| 파일 | 용도 |
|---|---|
| `AUDIT.md` | 짧은 결론, 정책·수치, 한계, 세 가지 수정 접점, 좁은 소스 근거 |
| `summary.json` | 9회 집약 결과·최초사건·핵심해시 |
| `first-minute-results.json.gz` | 원본 결과 압축: 각행동 전후 셀·피해·기력·적·코인, 5초 스냅샷. gzip mtime=0 |
| `evidence-sha256.json` | 압축·해제한 원본의 정확한 크기와 SHA256 |
| `source-hashes.json` | 실행 입력 전체파일 해시와 R2 기준 대비 덮어쓸 파일 목록 |
| `audit-first-minute.cjs` | 실제 DOM/포인터로 실행하는 9회 재현 스크립트 |

로컬 `baseline-runtime/`, `baseline-overrides/`, `materialize-baseline.py`는 임시 재현용 중간물이다. 전달 파일에 전체 197파일을 중복 포함하지 않는다. 정식 기준 후보의 재현 경로는 기존 `release-blockers-20261208/delivery/build-candidate.py`와 연결한다.

원시 증거 해제:

```bash
gzip -dk first-minute-results.json.gz
sha256sum first-minute-results.json first-minute-results.json.gz
```

SHA256은 `evidence-sha256.json`과 대조한다. 실행 후 다시 생성한 결과에는 실제시각 run tag 등으로 바이트 차이가 날 수 있다. 인수한 원시 증거를 교체하는 명령은 아니다.

## 재현

원본 `final-candidate/www`가 후속 A/B 작업으로 변할 수 있으므로 당시 입력을 별도 `baseline-runtime/www`에 복원하고 전체 197파일 해시를 검증했다. 현재는 아래 명령으로 바로 재현할 수 있다.

```bash
node /workspace/scratch/0913dbec75df/work/release-20261208/first-minute-audit/audit-first-minute.cjs /workspace/scratch/0913dbec75df/work/release-20261208/first-minute-audit/baseline-runtime/www
```

실행본을 새로 복원해야 하면 `materialize-baseline.py <새 로컬 목적지>`를 쓴다. 기존 폴더를 덮어쓰지 않는다. R2 기준은 이미 해시 검증한 `../base-r2/www`이며, 다른 입력 3개만 `baseline-overrides/www`에 보존했다.

재현 실행은 같은 폴더의 `first-minute-results.json`을 다시 쓴다. 기존 수신 결과를 그대로 보존할 때는 감사 폴더 복사본에서 실행한다. 동일 seed라도 행동에 따라 RNG 소비가 갈라지므로 서로 다른 정책의 후반 처치수는 완전한 동일적 비교가 아니다. 외형 난수와 실제시각 기반 run tag는 고정하지 않았다.

다음 담당: root의 A 기존 조작 / B 분리 조작 후보 비교와 독립 QA. 이 자료는 기존 기준의 관측을 제공하며 아직 첫60초 개선 완료를 판정하지 않는다.
