# 08 몽젤 · 기본 pat 몸 연결 후보

T-20261207-008 · 총괄 산하 08 구현 · 2026-12-09 KST

**기본 프로필에서 실제 시작 버튼을 눌러 몽젤 몸이 그려지는 격리 후보를 완성했다.** 저장값이나 새 보유권을 넣지 않았다. 새 몸은 기존 기본 `pat` 외형에만 연결되며, 구매·선택한 코디와 다른 직업은 원래 그리기를 유지한다.

**게시 원본은 계속 갱신되고 있다. 이 후보의 205개 전체 파일을 최신 v13 등으로 덮어쓰면 안 된다.** 입력 계약은 v11 source200, game `e76130df…`에 한정된다. 기존 11/codex-home와 web-claude가 최신 정본에 아래 몸 호출 네 곳과 도구를 인수한다. 최신본에 들어온 이동·lifecycle·게시 선행팩 수정은 보존한다. 입력 해시 가드를 없애 현재 게시본에 강제로 적용하지 않는다.

## 완성한 실물

- `delivery/mongjel-pat-runtime.js`: 원본 PNG 다섯 장을 별도 몸 프레임으로 읽는 실행 모듈. 5장 모두 준비된 뒤 한 번에 활성화한다.
- `delivery/build-candidate.py`: 정확한 source200과 원본 PNG만 받아 별도 source205를 생성한다. 원본·기존 후보는 덮어쓰지 않는다.
- `delivery/pose-map.json`: 몸 프레임 0/1/2/3/5의 원본 경로·SHA256·치수·측정한 알파 경계·접지 후보 좌표. 공격은 꼬리를 오른쪽으로 교정한 `frame1_attack_r02`를 선택했다.
- `validation/native-first-normal.png`: 실제 기존 첫판 흐름의 native Canvas 렌더. 브라우저·폰 캡처는 아니다.
- `validation/native-body-connection.png`: 동일 모듈의 다섯 포즈 2배/기존 70×79 논리 표시 비교. 연속 동작이 아니다.

`work/candidate/www`는 로컬 재현 출력이다. Git 납품에는 전체 www, 원본 200파일, PNG 개별 중복 복사, decoder-rgba 임시파일을 넣지 않는다. `persistence-files.json`이 최소 도구·실행 근거 목록이다. 전투 원본 3장은 기존 05 ZIP 한 개, 대기·승리 2장은 기존 R02 ZIP에서 회수한다.

## 실제 기본 외형 가드

원래 `defMeta()`에는 직업·look이 없고, 원래 `avaInit()`가 `{v:2,outfit:'job',slots:{}}`를 만든다. `myJob()`의 기본은 pat이다. 아래 조건이 모두 맞을 때만 새 몸을 그린다.

| 확인 항목 | 활성 조건 |
|---|---|
| 실행 범위 | test / fbqa, 후보 설정 enabled |
| 직업 | pat |
| 현재 자동 외형 | 선택값 `job`, `avaResolve().id === job_pat`, 정확한 `hero_m_pat` 또는 `hero_f_pat` 그림 키 |
| 사용자 코디 보호 | 부품 없음, blocked/fallback 없음, lost 외형 보관값 없음 |
| 정상 전투 | 기존 normal 모드 |
| 몸 준비 | 원본 5장 모두 실제 로드 완료 |

`base`, `job_pat`, 유료/고유 ID처럼 **명시적으로 선택한 다른 외형**, 상위 자동 외형 `pat_t*`, 부품, 다른 직업, legacy tower/daily는 원래 함수로 돌아간다. 기존 코디 미리보기·확정·취소 로직을 그대로 읽는다. 성별, 직업, 무기, 장비, 부품, XP, 보유권, 저장 형식은 바꾸지 않는다. `NYAM_MONGJEL_PAT.enabled=false`면 기존 몸으로 즉시 돌아간다. 후보 기본 연결은 이미 승인된 범위로 켜져 있다.

## 변경 경계와 판정

기존 `heroCell`, `heroSheet`, `heroTick`, `heroShots`, `ava.js`, `look.js`, `tb.js`는 그대로다. `game.js`의 정상 전투 몸 호출 1곳, `home.js`의 홈·승리 몸 호출 2곳, `char.js`의 캐릭터 몸 호출 1곳만 `heroBodyCell`로 연결한다. SC44와 index, 기존 조작·주손·저장 코드는 보존한다.

몸 선택 순서는 기존 `hult → hskT → hat → hwin → idle` 그대로다. 공격은 실제 원래 투사체 생성·충돌 코드, 자동/기력 기술은 원래 시점에 판정한다. 이 모듈에는 피해·보상·자원·난수·타이머 쓰기가 없다. 포즈가 끝나는 시점에 새 피해를 만들지 않는다.

frame6/7은 각각 현재 성별의 **원래 pat 이미지와 원래 320×320 좌표를 직접 읽는다**. 새 PNG로 합성·재인코딩하지 않았다. 원본 m/f 파일 SHA256과 6/7 decoded RGBA SHA256 네 개가 기존 계약에 일치한다(`input/source-measurements.json`). frame4는 legacy `tb.js` 사망 표시에서 실제 사용하므로 그대로 두었다. 새 걷기·피격 그림은 만들지 않았다.

새 몸은 원본 PNG 전체를 uniform `drawImage`로 줄여 그린다. 소스 PNG 픽셀 편집은 0회다. 기존 70×79 논리 박스와 세계 좌표는 유지하며, 기준 셀의 [160,310]을 발축으로 사용한다. X축은 발 지지점에 대한 수동 후보이며 실제 리그 앵커가 아니다. 승리 원화의 뜬 발은 원래 대기 접지선과의 간격을 유지한다. 기존 gearRig의 날개·탈것·펫 호출과 기존 흔들림은 유지했으나 새로운 장비 접합 품질을 검수한 것은 아니다.

## 검증 결과와 정확한 한계

`validation/VALIDATION.json`: 구현 담당 자체 검사 **12/12 PASS**, 독립 QA 아님.

- 원래 fresh profile → `fw_go` → 실제 정상 첫 `drawHero`에서 body-0를 `drawImage`로 읽었다. M/G·보유·코인·유닛·스킬 상태를 주입하지 않았다.
- 자연 경과 3.6초에 공격1, 6초에 자동기술2가 관측됐다. 원본 pat의 투사체6과 명중7도 실제 호출됐다. 기력3·승리5는 모듈의 실물 포즈 연결 검사이며 이 자연 관측 구간에서 사용했다고 쓰지 않는다.
- 기존 코디 UI `h_hero → ct_job → lk_job_boba → lk_ok`는 원래 코디를 유지했다. 기존 `lk_job` 선택·확정으로 자동 외형으로 돌아오면 몽젤이 복귀했다.
- 몸 그리기 전후 M/G/난수/진행 상태 동일, 기능 OFF 원본 복귀, 미완료 이미지 전부 fallback, guard 15개 경계, 원문 보호를 검사했다.

**원본 PNG는 Pillow 구조 검사·전체 RGBA 디코드에 성공했지만 설치된 @napi-rs/canvas PNG 디코더는 다섯 장을 `Invalid SVG image`로 거절했다.** 검수 호스트에서만 Pillow가 읽은 RGBA를 native Canvas에 공급하는 메모리 어댑터를 썼다. 파일·게임 소스의 PNG는 바꾸지 않았다. 따라서 이 결과는 브라우저의 원본 PNG 디코드, 모바일 GPU/메모리/프레임, 실제 터치·폰 검수로 승격할 수 없다.

총괄이 두 렌더 실물을 직접 확인했다. **작은 몸의 장식 밀도와 가독성 때문에 최종 품질 합격은 보류이며, 이번 결과는 연결 확인이다.** 연속 애니메이션, 리그, 자연스러운 고급 동작, 재미 통과가 아니다. 홈의 작은 CSS 초상과 코디 목록 썸네일은 기존 시트를 그대로 쓴다. 전체 아바타 화면 완료로 표기하지 않는다. 5장 원본은 약 31.45MB의 RGBA 디코드 크기이며 배포 최적화 성능은 미검수다.

## ZIP에서 정확히 재현하기

공통 자료의 원문을 준비한다.

- 05 `Mongjel_Pat_Combat_Poses_R01.zip`: SHA256 `8c5ef8c98306bd6d3f0e582ea3aae94d4781255db2512936205226d5dd7be180`. 사용할 멤버는 `outputs/mongjel_pat_frame1_attack_r02.png`, `outputs/mongjel_pat_frame2_auto_skill_r01.png`, `outputs/mongjel_pat_frame3_energy_skill_r01.png` 세 개다.
- 기존 `NyamNyam_Art_Batch_20261208_R02.zip`: SHA256 `02395c6540b68fadbd92039d533fc6d1deaf2bf201fad69a43df7c3959e37e92`, Dropbox `id:BRlhtdXx19oAAAAAAAAASQ`. `01_몽젤_동작포즈/01_몽젤_대기.png`와 `03_몽젤_점프_정점.png`만 재사용한다. 원본은 이미 등록돼 있으므로 동일 ZIP을 다시 Git에 넣지 않는다.
- v11 **source200**은 기존 `v11-display-bridge` 재현 입력이다. 공개 게시의 split201이나 최신 게시본을 이 빌더의 입력으로 쓰지 않는다.

아래 첫 네 인수를 실제 도구 경로·별도 재현 작업 경로·원문 ZIP 경로로 지정한다. 이는 이미지 편집이 아닌 ZIP 멤버의 원문 바이트 회수다.

```bash
python - /path/to/mongjel-pat-runtime /path/to/repro-workspace /path/to/Mongjel_Pat_Combat_Poses_R01.zip /path/to/NyamNyam_Art_Batch_20261208_R02.zip <<'PY'
from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256
import json,sys
tool,workspace,combat,r02=map(Path,sys.argv[1:])
assert sha256(combat.read_bytes()).hexdigest()=='8c5ef8c98306bd6d3f0e582ea3aae94d4781255db2512936205226d5dd7be180'
assert sha256(r02.read_bytes()).hexdigest()=='02395c6540b68fadbd92039d533fc6d1deaf2bf201fad69a43df7c3959e37e92'
poses=json.loads((tool/'delivery/pose-map.json').read_text())['poses']
for frame,p in poses.items():
    rel=Path(p['source_path'])
    assert not rel.is_absolute() and '..' not in rel.parts
    is_r02=frame in ('0','5')
    member=rel.as_posix().split('/input/r02/',1)[1] if is_r02 else 'outputs/'+rel.name
    with ZipFile(r02 if is_r02 else combat) as z: data=z.read(member)
    assert len(data)==p['bytes'] and sha256(data).hexdigest()==p['sha256']
    dst=workspace/rel
    if dst.exists(): assert dst.read_bytes()==data
    else:
        dst.parent.mkdir(parents=True,exist_ok=True)
        dst.write_bytes(data)
print('5 exact original pose files ready; no PNG pixel edits')
PY

python /path/to/mongjel-pat-runtime/delivery/build-candidate.py \
  --source /path/to/v11-source200 \
  --workspace /path/to/repro-workspace \
  --output /path/to/new-isolated-output/www
```

출력은 205파일이고 원문 196파일이 동일하다. 변경은 game/home/char/manifest 4개, 추가는 몸 PNG5개다. `delivery/output-contract.json`은 이번 출력의 변경·추가 해시를 기록한다.

동일 native 검수 재현이 필요하면 기존 harness와 원문 PNG를 준비한 환경에서 다음을 사용한다. 보고서의 디코더 한계를 함께 유지한다. 현재 추가 반복 검사는 총괄 지시에 따라 진행하지 않았다.

```bash
NYAM_WORKSPACE=/path/to/repro-workspace \
NYAM_QA_HARNESS=/path/to/existing/whole-run/runtime-harness.cjs \
node /path/to/mongjel-pat-runtime/verify-runtime.cjs \
  /path/to/v11-source200 /path/to/new-isolated-output/www
```

다음 인계는 기존 11/codex-home·web-claude의 최신 소스 통합, 13/claude-code의 실제 브라우저 원본 PNG 로드·첫 기본 몸·코디 보존·폰 확인이다. 최신본에 같은 국소 변경을 인수할 때 기존 게시/통합 권한을 따른다. 이 산출물 자체에서 원격 쓰기·게시·저장 변경은 0회다.
