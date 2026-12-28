# 원작성자 영웅 B + 최종 UI-B201 연결

## 완성한 실물

정확한 B197 입력에서 원작성자의 `build.py`를 **수정 없이 실행**해 영웅 B를 복원했다. 원작성자 `output.json`의 JS 4개와 manifest, 총5개 SHA256이 모두 일치했다. 이어 최종 UI-B201 입력에서 같은 JS 4개의 변경 전 바이트가 B197과 동일함을 확인하고, 그 4개만 새 복사본에 옮겼다. 최종 manifest는 실제 파일 목록으로 새로 만들었다.

재사용 도구는 `delivery/build-hero-ui-bridge.py`다. 실제 정상 실행 결과는 **201파일, 변경5개, 보존196개, SC45개**다. 입력 두 묶음은 그대로이며 공용 게임 정본, 기존 197용 빌더와 owner 패치를 수정하지 않았다. 원격 쓰기·공개 게시·결합본의 실제 게임 검수는 수행하지 않았다.

이 연결은 UI-only 인수와 별도로 전달하는 후보다. 기존 UI 후보의 게시·수신을 이 실험의 후속 검수와 묶지 않는다.

## 소스와 입력 경계

원작성자 인수 기준은 비공개 `soneyn21-crypto/nyam-ops`의 고정 커밋 `18b6eb640eb78f648684cb40a6758ef740f36027`, 경로 `design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/codex-home-hero-b/`다. `README.md`, `build.py`, `lane.js`, `output.json`을 원문 그대로 보존했고 Git blob SHA와 바이트·SHA256을 확인했다. 인수 근거는 `SOURCE-RECEIPT.json`이다.

| 단계 | 정확한 입력/결과 |
| --- | --- |
| B197 입력 | 기존 `gameplay-feedback-20261208/delivery` choices197. game SHA `32bb7c90471f966a536dddfb28d2ab02c78f4bd98897713fe184deef9ef69eda`, manifest SHA `b9e99cccb5475edaae278b23f8cb0705edb02431a2c0e2ddbd09342dbb32eefa` |
| UI-B201 입력 | v10 bridge B200에 최종 UI CSS를 더한 `ui-release-redesign/delivery-r3/candidate-B/www`. CSS SHA `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b`, manifest SHA `ecd141c43798fa0c7f85df6bf55589f3d7a33e8ef0d848656c94a66b74769c7a` |
| 영웅 B197 복원 | 위 B197에서 원작성자 빌더 실행. owner `output.json`의5해시 전부 대조 |
| 최종 영웅/UI201 | UI201의 변경 전 JS4개를 B197과 재대조 → 검증된 owner JS4개만 적용 → 실제 동반 파일200개 manifest 생성 |

원작성자 빌더는 B197의 game과 manifest를 고정 요구한다. 따라서 UI200/201에 직접 실행하는 순서는 허용되지 않는다. 기존 guard를 풀거나 UI201에 오래된 197 manifest/index를 덮어쓰지 않는다. 새 도구가 각 단계의 정확한 입력을 따로 받아 이 경계를 유지한다.

## 변경과 보존

| 파일 | 원작성자 변경 내용 | 최종 SHA256 |
| --- | --- | --- |
| `game.js` | 기존 영웅 x좌표를 `pilotX()`와 연결, `heroTick`에서 이동 갱신, 영웅 레인 입력 추가, 성공한 직접 드래그 합성 집계 보정 | `a71e0a6a7711088d24eb264924b4a9377def06610ab174e2741001d053006867` |
| `adaptive-combat.js` | 영웅 표시 피벗과 레인 안내를 기존 전투 투영에 연결 | `a41934e1ddbb0816de99ffd14715839f2e9171a7d180afb0fc750b7429e0e9c7` |
| `adaptive-controls.js` | 기력 보유와 기술 소모 표시 구분 | `2d590f8547200baf83345848b5cc276c643f1c7cba55a096a2c08a9e6c31fe1b` |
| `ftue.js` | 첫 환영 화면에 기존5직업 선택 추가. 기존 `M.heroJob`·외형 변경 경로 사용 | `1dfcfa9ab5fecb4c8564209509cb73dac36fc39bed0251187da059f2fb260d86` |
| `beta-build-manifest.json` | 이 결합 후보의201파일·검수 한계·소스 provenance 기록 | `fc975a5e8021acbefbd3b7e7e5cffcfd8f90acf67925cae15903afc78297b175` |

UI201의 나머지196파일은 바이트까지 동일하다. `index.html`, SC45 전체와 순서, 기존 B2 `adaptive-layout.js`, v10 UI JS/CSS/적용 기록, 모달, 최종 UI CSS, 원화·폰트·패킷을 그대로 보존한다. 새 manifest는 이전 단계의 “JS 불변” 같은 문구를 결합본의 보장으로 옮기지 않고 해당 입력 manifest 해시로 출처를 남긴다.

영웅 이동은 원작성자의 시험값 x30~355, 초당 최대185, 가로 레인 조작이다. `WeakMap`에 해당 런의 위치를 두며 새 판·복원된 런은 기본 위치에서 시작한다. 기존 스프라이트 선택식 `hult?3:hskT?2:hat?1:hwin?5:0`과 `heroCell`의4×2 분할은 그대로다. 새4번 피격·걷기·방향전환 프레임이나 새 소유권·마스코트 원화는 추가하지 않았다. 기존6번 투사체와7번 히트/VFX도 이 패치의 변경 대상이 아니다.

## 재현 명령

입력 경로를 해당 정확 실물로 바꾸고 `--out`에는 아직 없는 별도 디렉터리를 사용한다.

```bash
python delivery/build-hero-ui-bridge.py \
  --source-b197 /absolute/path/verified-B197/www \
  --source-ui201 /absolute/path/final-UI-B201/www \
  --out /absolute/path/new-hero-UI201/www
```

도구는 입력 전체 목록과 바이트·해시,4개 변경 전 파일 일치, owner 소스·명세 해시, owner 복원 결과5해시, 최종201출력 명세를 확인한다. owner 복원은 임시 디렉터리에서 원문 빌더로 실행한다. 최종 출력 생성 전에도 입력 불변을 다시 확인한다. 기존 출력, symlink, 입력/전달 폴더 안 출력, 다른 입력 inventory는 거부한다. 원작성자 빌더를 변경하거나 새 입력에 맞춰 guard를 느슨하게 하지 않는다.

검수한 로컬 실물은 `/workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/codex-home-hero-ui-bridge/work/final/www`다. 이 전체 실행본과 `work/owner197-bootstrap`은 납품에서 제외한다.

## 확인한 검수 근거와 한계

이번 작업은 정상 연결 실행1회와 별도 파일·해시·변경 전 원문·SC/manifest 대조를 수행했다. 명세 생성용으로 앞서 원작성자 B197 결과를 복원했고, 새 도구의 정상 실행에서도 원문 owner 빌더를 그대로 호출했다. 게임 전투 테스트를 반복한 것은 아니다. 별도 검토자가 새 연결 코드·계약·출력 명세를 읽고 차단할 중대한 문제를 찾지 않았으며, 그 검토자는 빌더나 게임을 다시 실행하지 않았다.

원작성자 README는 별도 B197의 Edge CDP에서 가로812×375/세로375×812 탭·드래그 취소·메뉴 복귀·회전 뒤 중단을 확인했다고 보고한다. `input.cjs`, `drag.cjs`, `film.cjs`, `minute.cjs`도 읽었다. 다음 범위를 혼동하지 않는다.

- `drag.cjs`는 잠긴/열린 합성 경계 검사를 위해 판의 유닛2개를 **명시 주입**하는 기능 검사다. 정상 첫판 도달 증거가 아니다.
- `minute.cjs`/`minute.jsonl`은 seed941, 직업2종,60가상초의4소환·동결1회 여부 비교다. pat 처치70→72, dragon100→104이며 재미나 직업 균형 검증으로 확대하지 않는다. 영웅 이동의 효과 비교도 아니다.
- owner `preview.html`은 MP4가 실제 내장된 파일이다. 미디어 metadata는812×376, 약6.67초, 인코딩200프레임/30fps다. README의51캡처를 시간에 맞춰 인코딩했다는 설명과 구분하며 실제 게임 FPS 측정값으로 쓰지 않는다. 이번 인수에서 동영상 전체의 시각 검수를 했다고 주장하지 않는다.
- 원작성자 검수는 새 UI201 결합본의 브라우저·폰·주손 검수로 전용하지 않는다. 이번 결합본은 실브라우저·CSS geometry·실폰·멀티터치 합격이 아니다.

## 분리해 남긴 후속

새 `candidate/t008-pilot-input-ownership-r01` 브랜치의 두 번째 손가락·회전·blur 잔여 입력 수정은 root가 별도 인수 중이며 **이번 고정 owner B에 포함하지 않았다**. 원작성자의 별도 lifecycle R3 표시 패치와 그17/17·정지3/3 결과도 포함하지 않았다. 이 버전들을 전체 덮어쓰기로 끼워 넣지 않는다.

첫 직업 select는 임시 UI이며 기존 UI 담당이 최종 첫판 화면에 연결할 범위다. 원작성자가 보고한 첫 선물 알림/제목 겹침은 이 결합본에서 해소됐는지 미검증이다. 실제폰·주손·멀티터치·동일 결합본의 로딩/직업 선택/전투 입력/저장 복원 검수는 기존 게시·클라이언트 담당에게 이어진다. 첫 g5 카드·재료·300코인·발동·저장 재사용 장벽은 이 조작 패치로 해결되지 않았다.

## 납품 파일

납품은 루트의 README, SOURCE-RECEIPT, verification과 `delivery/`의 builder·계약·입력 명세2개·출력 명세1개·owner 원문4개, 총12파일이다. `work/`, Python 캐시, 전체 www, 영상 캐시는 제외한다. 실제 원문 검수 기록은 `verification.json`에 있으며 원격 쓰기는0이다.

새 builder SHA256: `62a511e9b2b8a6652c6d946a562e5a4f55134492a6dea8aa56c779de0175d7f7`
