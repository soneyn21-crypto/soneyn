# 에셋 팩·부트스트랩·이미지 캐시 검토

기준: 2026-12-08, private `soneyn21-crypto/nyam-ops` commit `371df245982cb228f8e6dcf14997adb29eda398e`.
범위: 이 커밋의 `tools/` 및 `src/c14/fruit/` 정적 코드와 Git 트리. 브라우저, 실기기 성능, 배포 아티팩트의 실제 응답은 측정하지 않았다. 게임 규칙·승인 모션·저장 엔진·원격 파일은 변경하지 않았다.

## 1. 판단

이미 **전투용 b/ 이미지, 이미지 지연 로딩, 디코드 이후 워밍업, 유닛 동작 시트 예산, 홈 복귀 시 일부 캐시 해제, 글자 캐시 상한, DPR 품질 조절, 성능 측정 함수**가 있다. 이를 재사용하는 것이 맞다.

그러나 현재 비공개 팩은 **a/·b/ 전체를 먼저 다운로드하고, 모든 파일의 Blob URL을 만든 다음에야 게임 스크립트를 실행**한다. 따라서 런타임 지연 로딩이 있어도 첫 네트워크 다운로드는 줄지 않는다. 수신된 원화·후보를 a/에 모두 복사하면 첫 진입 부담부터 증가한다.

현재 필요한 구현은 원화를 그대로 추가하는 작업이 아니라, **슬롯별 런타임 산출물 선정 → 기존 AOVR/AV/b 경로에 연결 → 첫 화면·현재 전투에 필요한 그룹만 준비 → 실제 장면에서 화질·메모리·입력을 확인하는 통합**이다. 이미 승인된 Codex 모션의 트리거·프레임·전투 판정은 그대로 유지한다.

## 2. 증거의 범위

- v3 `pkboot.js`에는 오류 표시, 저장 차단 시 메모리 대체, 버블링하는 합성 DOMContentLoaded가 실제로 들어 있다. 과거 버전에서 이 처리가 없었다는 지적을 현재 결함으로 반복하면 안 된다. [B2–7, B19–21]
- v3 보고서는 실제 아티팩트 game.js의 해시 앞부분을 `b1dad8c09f51`, home.js를 `ce8fd590b2d9`로 보고한다. 이 검토의 `src/c14/fruit`는 그 배포 산출물 그 자체가 아니라 **기본 소스**다. 아래 런타임 결론은 이 기본 소스의 로더 계약을 설명한다. 배포본과의 최종 동일성은 산출물로 대조해야 한다. [R7–19]
- 고정 커밋의 재귀 트리 1,715개 항목은 `truncated=false`이며, **`pk/index.json` 및 `pk/*.wasm` 실물이 없다.** v3 보고서에도 팩 크기는 없다.
- `mkprivate.sh`는 이 저장소의 a/b만 사용하는 것이 아니라 외부 체크아웃 `/home/claude/nyamnyam`의 a/b/s/av.js를 복사한다. 따라서 아래 소스 크기를 실제 v3 배포 다운로드량으로 부르면 안 된다. [F4–9]

## 3. 실제 현재 파이프라인

| 단계 | 현재 코드 | 에셋 통합에 미치는 영향 |
|---|---|---|
| 평면 빌드 | mkprivate가 기존 public 자산, mkplay 결과, 승인 교체, motion을 모음 | 외부 기본 자산 커밋과 후보 manifest까지 기록해야 재현 가능 |
| 승인 교체 | mkplay는 원본·승인 SHA256을 대조하고 AOVR을 삽입; gfx·snd_rm도 override로 연결 | 기존 승인·원본 대조를 재사용. 새로운 별도 승인 체계 불필요 |
| 팩 생성 | a/b의 모든 파일을 이름순으로 14MiB 목표 단위 묶음 | 장면·실제 사용 여부와 무관. 단일 파일이 14MiB보다 크면 그 팩도 상한을 넘음 |
| 부트 | index를 받은 뒤 모든 팩 fetch를 Promise.all로 실행 | 가장 늦은 팩까지 받은 후에 게임 스크립트 시작 |
| 리소스 등록 | 모든 파일에 slice→Blob→ObjectURL, PK/AOVR에 등록 | 선택한 장면과 무관하게 압축 데이터에 대한 URL을 전부 보유 |
| 홈 시작 | loadAll core 이미지 디코드 완료 후 go가 로딩을 제거 | 팩 다운로드 이후 또 디코드 단계가 있음. '준비 완료'는 홈 사용 가능과 같은 시점이 아님 |
| 전투/상세 | IM Proxy·prefetchUnit·b/ 우선 선택, ua 예산, 일부 해제 | 네트워크 그룹 준비만 맞추면 기존 로더를 살릴 수 있음 |

근거: [F4–9], [P18–34], [P39–52], [M9–22], [B17–21], [G27–41], [H529–533].

## 4. 기본 소스의 크기·중복

Git 트리의 blob 크기로 집계했다. 이미지 실물 디코딩이나 배포 응답 측정이 아니다.

| 범위 | 파일 수 | 바이트 | MiB |
|---|---:|---:|---:|
| src/c14/fruit/a | 440 | 45,731,664 | 43.61 |
| src/c14/fruit/b | 155 | 11,442,218 | 10.91 |
| a+b 합계 | 595 | 57,173,882 | 54.53 |
| src/c14/fruit/s | 46 | 1,603,700 | 1.53 |
| src/c14/fruit/gfx | 39 | 1,460,188 | 1.39 |

a/b 595개를 현재 mkpack 정렬·14MiB 규칙에 대입하면 payload 4개가 된다. 각 payload는 14,614,492 / 14,454,246 / 14,557,738 / 13,547,406B다. **실제 빌드를 실행한 값이 아니라 소스 트리로 계산한 모의 집계**이며 wasm 헤더, index, JS, gfx, sound, motion, 외부 기본 자산 차이는 제외했다.

### 중복의 정확한 구분

a/b 595개 사이에는 동일한 Git blob SHA가 중복되는 파일이 **0건**이다. 이것은 시각적으로 비슷한 그림·다른 크기·다른 인코딩의 중복까지 없다는 뜻은 아니다.

반면 mkpack의 KEEP 4개는 루프에서 팩에 들어간 후에도 loose 파일로 남는다. 소스 기준 이중 포함 크기는 **593,510B, 약 579.6KiB**다.

| KEEP 파일 | 소스 크기 |
|---|---:|
| a/f.woff2 | 185,532B |
| a/us_u51.webp | 291,760B |
| a/home_bg.webp | 85,464B |
| a/ui_btn_orange.webp | 30,754B |

이 파일들은 index의 CSS 직접 참조 때문에 유지된다. 팩에서 제외하되 loose 경로를 보존하는 작은 수정으로 이중 포함을 없앨 수 있다. **버튼·배경·폰트 CSS 경로까지 팩 Blob으로 바꾸는 큰 재작성은 필요 없다.** [M5, M9–22], [I15, I54, I76, I327]

### 홈 core의 크기 참고치

현재 loadAll의 기본 core는 **123개 이미지 호출**이다. 남성 pat 직업, fruit 테마, 스킨 없음, 기본 homeU 5개를 가정하고 AV의 b/ 우선 선택을 그대로 적용했을 때 123개 모두 소스 트리에 존재하며 합은 **3,336,244B = 3.18MiB**다.

이는 최소 기본 집합의 압축 파일 합일 뿐이다. idleTeam 추가 유닛, 다른 직업·스킨·테마, AOVR 교체, home 함수가 추가로 요구하는 카드/아이콘, CSS·폰트·JS 및 모션은 별도다. 실제 첫 화면 전체량으로 오인하면 안 된다. 그래도 **기본 core 3.18MiB에 대해 전체 a/b 54.53MiB를 선행 받는 구조**는 선택 로딩 개선의 구체 근거다.

재현 집계: `loader-evidence.json`, `source-tree-sizes.json`, `baseline-core-estimate.json`.

## 5. 다운로드·메모리·오류 경로

### 첫 화면

`start()`는 모든 팩을 동시에 받는다. 스트리밍 응답도 전체 chunk를 ch 배열에 모으고 Blob을 만들고 arrayBuffer로 변환해 bufs에 저장한다. 모든 팩 완료 후 전체 f 항목을 순회한다. 선택 다운로드, 동시 다운로드 제한, 최초 화면 그룹 구분은 없다. [B20–21]

`loadAll()`은 core 전체를 한 번에 요청·디코드하고, core 완료 뒤 나머지 보유 유닛을 3개씩 배경 로드한다. 기본 core123 호출은 제한 없는 동시 decode/워밍업 후보가 된다. 이미 있는 나머지 자산의 3개 큐를 core에도 재사용할 수 있다. [G35–40]

### 압축 바이트와 디코드 픽셀은 별도

팩은 기존 WebP 등 파일 바이트를 wasm custom section으로 감싼 것이다. 영상·이미지를 더 압축하거나 더 작은 텍스처로 만드는 과정은 아니다. 14MiB는 파일 사이에서 flush하는 기준이며 단일 대형 파일을 쪼개지 않으므로 hard cap이 아니다. 새 원화를 그대로 복사하면 이 기준보다 큰 팩도 생길 수 있다. [M16–20, M33–38]

팩 전개 중에는 전체 팩 ArrayBuffer와 파일별 slice/Blob이 겹쳐 존재할 수 있다. **전체 팩 bufs가 페이지 수명 내내 유지된다고 단정할 수는 없다.** 비동기 체인 종료 후 참조가 없어지면 회수 대상이 된다. 반면 모든 Blob URL은 전역 PK/AOVR에 저장되며, pkboot에는 URL.revokeObjectURL 경로가 없다. 장면에서 쓰지 않는 파일도 압축 Blob 리소스는 남는다. 복사 횟수·최대 RSS·GPU 메모리의 실제 크기는 브라우저 구현과 실측이 필요하다. [B8, B17, B20–21]

decode 후 warm은 8×8 임시 캔버스에 그리는 작업이다. **원래 Image가 작은 파일이나 작은 디코드 이미지로 교체되는 것은 아니다.** 런타임 해상도를 줄이려면 원화와 분리된 실제 축소 산출물이 필요하다. [G30, G38–40]

픽셀 비용은 RGBA 한 벌을 가정한 추정치로 `width × height × 4`를 쓸 수 있다. 2160×3840 한 장은 약 **31.64MiB**다. 압축 WebP가 수백 KiB여도 이 추정치는 별개다. Canvas/GPU 복제·드라이버 패딩·오디오 버퍼는 이 식에 포함되지 않는다.

### 실패 표시와 불완전 성공

v3의 error/unhandledrejection 표시 및 15초 지연 안내는 유효한 개선이다. 다만 fetch 응답의 `r.ok`, 팩 길이, index 범위, 내용 해시를 검사하지 않는다. 404/다른 버전 바이트도 arrayBuffer까지는 통과할 수 있다. 각 Image의 onerror는 loadAll 완료로 처리하므로, **홈 진입만으로 모든 자산 정상 로드라고 판정하면 안 된다.** [B2–4, B20–21], [G38–39]

외부 script onerror도 메시지 후 다음 스크립트로 진행한다. 핵심 스크립트 실패는 시작 실패 상태로 분리하고, 선택 에셋 실패만 기존 fallback을 허용하는 것이 적절하다. [B19]

index에는 n/hd/sz/f만 있고 내용 해시·그룹·픽셀 크기가 없다. `pk/index.json`, `pk/p0.wasm` 같은 고정 이름에 대한 현재 호스트 cache header는 확인하지 않았다. **오래된 응답이 실제로 섞였다고 주장하지 않는다.** 다만 원자적 배포나 content hash를 확인할 근거가 현재 코드 안에 없으므로, 다음 팩 산출물에는 pack/content hash가 필요하다. [M38], [B10, B20–21]

## 6. 기존 캐시·로더에서 재사용할 것

| 기존 기능 | 실제 근거 | 유지·보완 방향 |
|---|---|---|
| 원본 a/와 전투용 b/ | imgSrc는 us/ms/ua에 b/가 AV에 있으면 먼저 사용 | 승인된 런타임 변형만 b/에. 카드·도감과 전투 해상도를 구분 |
| IMRAW와 IM Proxy | 필요한 us/ms/uc/sk/hero/mt/ps/ua가 조회될 때 Image 생성 | 키를 그대로 유지하고 팩 준비 promise를 연결 |
| decode/warm | 로드 뒤 decode 후 warm | 큐·오류 집계 보강; 원본 디코드 비용을 숨기지 않음 |
| prefetchUnit | uc 및 유닛별 SKPRE 미리 조회 | 선택 유닛·현재 덱의 scene group 요구 목록에 재사용 |
| evictBig | sk/uc/ps/ua, GLOW, UA_USE, 글자 캐시 해제 | 홈 복귀 경계 재사용. PK Blob이나 모든 us/ms/hero까지 해제하는 것은 현재 동작이 아님 |
| UA_BUDGET | hi48/mid32/lo16MiB, 오래된 비전투 유닛 제거 | 현재 값을 시작점으로 유지; 아직 decode 중인 시트와 신규 시트 예상 크기도 예약 계산 |
| 글자 캐시 | LB_MAX9e6B, LB_IDLE800, pool16개 | 새 엔진 불필요. 기존 측정에 합산 |
| 품질 제어 | QCAP3/2/1.4, 자동 DPR·효과 조절 | 물리 픽셀 수 상한과 논리 레이아웃을 분리 |
| 성능 함수 | perfOn/perfStats/imgMB/devInfo/benchRun | 실제 같은 빌드·장면·기기에서 비교 측정 |

근거: [G27–41], [G888–892], [G1144–1152], [G1282–1289], [G1510–1528], [H59].

UA의 cap은 현재 **전체 에셋 메모리 상한이 아니다.** 이미 UA_USE에 있는 키는 바로 허용되고, 새 시트 크기는 decode 전에는 계산되지 않는다. 여러 신규 요청을 시작하면 예약되지 않은 비용이 뒤늦게 더해질 수 있다. 현재 화면 유닛은 eviction에서 제외되어 있어 이를 hard ceiling으로 표현해서도 안 된다. [G1282–1289]

imgMB는 IMRAW의 naturalWidth×naturalHeight와 일부 글자 캔버스를 계산한다. PK Blob, pack buffer, 메인 캔버스, GLOW, 카드 ucv 캔버스, 오디오, 브라우저 GPU 복제까지 포함하는 전체 메모리 측정기가 아니다. 단위를 포함한 **추정 내역**으로 제시해야 한다. [G1516–1517]

### 캐시 경로

일반 소스의 service worker는 NSX가 없을 때만 등록된다. mkplay는 SAVE_NS=p를 넣는다. 따라서 이 비공개 팩에 일반 fruit 서비스워커 캐시가 보장된다고 할 수 없다. sw.js 자체도 /fruit/ 경로를 조건으로 삼는다. 현재 팩 재방문은 호스트 HTTP 캐시와 페이지 Blob 수명에 의존하며 실제 응답 헤더는 미검증이다. [H533], [P10–11], [S2–8]

음향 s/, gfx/, snd_rm/, motion/은 mkpack의 a/b 수집 범위 밖이다. 특히 첫 AudioContext 이후 loadSnd는 효과음들을 동시에 받아 decode하고 BGM은 곡별로 저장한다. 후속 비용 조사에서 누락하면 안 되지만, 이미지 팩에 새로 합치는 작업은 우선 필요하지 않다. [M9–11], [F8], [P39–52], [G232–247]

## 7. 4K와 논리 크기

### 전투 화면

전투 논리는 W=400, H=760~900, S=min(viewport/W,viewport/H)이며, backing canvas는 CSS viewport 크기×DPR이다. 그리기는 DPR×S로 변환한다. 입력/논리 좌표를 유지하며 해상도를 조절하는 기반은 있다. [G2–11, G1425–1426]

다만 이 식은 기본적으로 세로 보드를 유지한다. **3840×2160 가로 레이아웃에 맞춰 HUD·보드·버튼을 재배치하는 증거는 없다.** index의 가로 규칙도 높이500 이하에서 회전 안내를 보이는 조건이다. 넓은 canvas만 확보한 것과 가로 대응 레이아웃 완성은 구분해야 한다. [I353]

4K는 우선 **실제 출력 픽셀** 기준으로 기록해야 한다. 예를 들어 CSS1080×1920·DPR2는 backing2160×3840이다. 반대로 CSS2160×3840에 DPR3을 다시 곱하면6480×11520이며 RGBA 한 벌만 약284.77MiB다. 이는 전자의 9배다.

제안: logicalWidth/logicalHeight, cssWidth/cssHeight, deviceDPR, effectiveDPR, backingWidth/backingHeight를 따로 기록한다. 기존 fit에 `min(기존 DPR, sqrt(maxRenderPixels / (cssW*cssH)))` 형태의 시각 품질 상한을 검토할 수 있다. hi의 목표 물리 상한8,294,400픽셀은 4K 한 화면과 같지만 **아직 적용·성능 검증된 값이 아니다**. 중간/낮음은 기기 측정 후 결정한다.

### 카드/캐릭터 캔버스

bigcv는 먼저 n×PR로 ucv를 부르고, ucv는 다시 max(64,입력×1.5)×RS로 backing을 만든다. 비카드의 CSS 크기도 RS를 곱해 결정한다. [H4–5, H39–44]

실제 alertUnit 호출은 bigcv(k,70)이다. DPR1이면 CSS210px / backing210px, DPR3이면 CSS315px / backing945px가 된다. DPR3의 backing 한 벌 RGBA 추정은 약3.41MiB다. **같은 함수 인수인데 표시 크기도 DPR에 따라 달라지는 경로**다. 카드 상세는 CSS100%를 별도 적용하므로 실제 보이는 슬롯 크기와 backing이 또 다를 수 있다. [H358], [I169–171]

이는 전투 fit의 DPR 적용과 별도로 살펴야 한다. 해결 방향은 호출자가 실제 CSS 슬롯 크기를 주고, backing에만 effectiveDPR을 한 번 적용하는 것이다. 승인 그림·모션은 그대로 두고 크기 계산만 격리 수정하는 범위가 맞다.

## 8. 통합 계획과 최소 변경 범위

### A. 현재 인벤토리·승인 manifest 재사용

총괄이 수신 ZIP의 SHA·픽셀·투명 여백·중복을 집계하는 결과를 사용한다. 별도 원화 인벤토리 시스템을 만들 필요가 없다.

런타임 선택 항목에는 최소한 logical ID, 기존 슬롯, 원본SHA, 승인SHA, runtime SHA, 출력폭/높이, cols/rows/frame order, 앵커, a/b 또는 gfx/motion 경로, 예상 RGBA, scene group을 남긴다. 기존 mkplay의 approved_sha256/original_sha256 및 AOVR 검증과 연결한다.

원화·전체 검토판·이미 반영된 동일 파일은 runtime allowlist 밖에 둔다. 픽셀 크기만 바뀐 같은 그림과 실제 새 디자인도 구분한다.

### B. 즉시 가능한 작은 포장 변경

대상은 `tools/mkpack.py`와 검증 스크립트다.

1. KEEP 네 파일을 팩 수집에서 제외하고 loose 파일은 유지한다.
2. runtime allowlist와 장면 group을 읽도록 확장하되 기존 wasm custom section 및 f 오프셋 형식은 재사용한다.
3. 산출물 index에 pack 해시·파일 크기·폭/높이·그룹을 추가한다. 기존 필드는 유지한다.
4. 검증기는 missing path, hash mismatch, 시트 격자 불일치, 원화 유입, 중복 payload, index bounds, 전체 artifact 파일수512 상한을 보고한다.
5. 실행한 flat build의 commit/SHA와 실제 pk/index.json을 함께 보관한다. 현재 소스 트리 모의 수치에서 실제 산출물 수치로 교체한다.

### C. 선택 다운로드는 로더 계약과 함께

**Promise.all에서 일부 팩만 빼는 수정만으로는 안 된다.** 현재 loose a/b 대부분을 지웠으므로, 아직 PK에 없는 키는 원래 경로로 요청되어404가 난다. IM의 동기 접근, AOVR, DOM 이미지·inline style 소비자까지 '팩 준비 전 요청'을 처리해야 한다. [M21–25], [B10–17], [G29–31]

기존 PK/index/map에 팩별 공유 promise와 `ensureAssets(keys)` 정도의 작은 준비 계층을 추가하고, 로딩되는 asset key를 기존 Image 요청과 연결하는 것이 최소 범위다. 같은 팩은 한 번만 요청한다. 실패한 optional 그림은 기존 fallback을 사용한다.

그룹 순서는 다음이 적절하다.

- **boot/home**: CSS KEEP, 기본 UI, 현재 영웅·홈 배치, 실제 첫 홈에 보이는 카드.
- **battle/current**: 현재 맵, 현재 덱 b/ 이미지, 해당 적·보스, 필요한 승인 모션과 스킬.
- **detail/current**: 사용자가 연 카드의 uc/원화·상세 연출.
- **next/background**: 다음에 실제 등장할 맵·보스. 전투 입력을 막지 않는 제한 큐.

기존 loadAll·prefetchUnit·warmTower를 이 그룹의 key 생산에 사용한다. 영구 성장 수치, 유닛 전투 규칙, 승인 모션을 바꾸는 작업이 아니다.

### D. 초기 예산 제안

다음은 **통합용 임시 목표**이며 현 기기에서 PASS한 수치가 아니다.

| 항목 | 시작 제안 | 근거/검증 |
|---|---|---|
| 첫 홈 네트워크 자산 | 압축8MiB 이하 목표 | 기본 core3.18MiB에 CSS·직업·홈 추가 여유. 최종 manifest로 전체 의존성을 집계 |
| 팩 전송 | 동시2개, 장면별4MiB 내외 chunk 검토 | 전체 동시 fetch와 피크 중첩을 줄임. artifact512 파일 상한 함께 검사 |
| 이미지 decode | 동시3개부터 비교 | 기존 rest 큐의3개 동작 재사용 |
| UA 시트 | 기존48/32/16MiB | 신규·대기 중 디코드 비용도 예약해야 상한에 가까워짐 |
| hi 메인 backing | 물리4K 8,294,400픽셀 상한 검토 | CSS·DPR 두 배 적용을 방지; 가로 레이아웃은 별도 |
| 전체 이미지/GPU | 숫자 미확정 | ZIP 실제 폭·높이 집계와 기기 실측 후 정함. 압축ZIP크기로 정하지 않음 |

### E. 해제는 현재 경계부터

evictBig/home 경계를 이용한다. 우선 불필요한 팩을 아예 받지 않는 것이 안전하고 효과적이다. Blob 해제를 추가할 때는 IMRAW·DOM·CSS·AOVR가 해당 URL을 더 이상 참조하지 않는 것을 먼저 확인해야 한다. AOVR에 Blob URL을 영구 대입한 현재 구조에서 URL만 revoke하면 다음 접근이 깨질 수 있다.

첫 변경에서 새로운 저장 엔진·전체 캐시 프레임워크를 만들지 않는다. 원본 asset path와 Blob URL의 대응을 유지하고 장면별로 안전하게 복원할 수 있는 범위로만 수정한다.

## 9. 완료 판정에 필요한 증거

정적 검증과 브라우저 검증을 구분한다.

정적 검증:
- 생성된 index와 실제 모든 pack bytes가 맞음; 모든 scene key가 경로·크기·SHA와 연결됨.
- 원화·미사용 후보가 runtime payload에 들어오지 않음.
- KEEP 중복 없음; 코드·loose·motion 포함 artifact 파일 상한 확인.
- 승인 시트의 cols/rows/frame order/alpha/pivot 보존.
- 기존 저장 스키마와 전투 판정 변화 없음.

실행 검증:
- 정확한 빌드 해시에서 빈 캐시 첫 홈, 재방문, 저장 차단 상태를 각각 확인.
- 첫 홈까지 전송량·시간, 요청 개수·오류, core decode 시간, 첫 입력 가능 시점 기록.
- 홈→전투→카드→홈 반복 후 decoded/Blob/canvas 추정량 변화 확인.
- perfStats의 같은 전투 장면 p50/p95 frame/draw와 기존 benchRun을 비교.
- 2160×3840 및3840×2160의 **출력픽셀/CSS/DPR 조합을 함께 기록**하고 텍스트, 버튼 입력, 잘림, 시트 가장자리를 확인.
- 저사양 기기에서 같은 장면을 실제로 재생하고 큰 시트·여러 궁극기 동시 상황도 점검.

이 검토에서는 위 실행 항목을 수행하지 않았다. 따라서 성능·4K·첫3판·게임 전체 완성에 PASS를 부여하지 않는다.

## 10. 읽은 파일·라인 앵커

모든 링크는 위 고정 commit 기준이다. Git blob SHA 전체는 `loader-evidence.json`에 있다.

| 표기 | 파일 | 직접 검토 구간 |
|---|---|---|
| B | [tools/pkboot.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/tools/pkboot.js#L1-L23) | 1–23 전체 |
| M | [tools/mkpack.py](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/tools/mkpack.py#L1-L55) | 1–55 전체 |
| F | [tools/mkprivate.sh](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/tools/mkprivate.sh#L1-L13) | 1–13 전체 |
| G | [src/c14/fruit/game.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/game.js#L2-L48) | 2–48, 74–79, 232–247, 888–892, 1144–1152, 1282–1295, 1425–1426, 1510–1528 |
| H | [src/c14/fruit/home.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/home.js#L1-L59) | 1–10, 35–59, 105, 231, 358, 466, 511, 525–534, 607, 631, 695 |
| I | [src/c14/fruit/index.html](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/index.html#L15-L76) | 15–19, 36, 52–54, 76, 169–171, 245, 327, 348–353 |
| A | [src/c14/fruit/av.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/av.js#L1) | 1의 경로→짧은 해시 객체, 전체 JSON 집계에 사용 |
| D | [src/c14/fruit/data.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/data.js#L398-L402) | 398–402 테마 기본 경로 |
| P | [src/c14/diag/tools/mkplay.py](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/diag/tools/mkplay.py#L1-L53) | 1–53 전체 |
| S | [src/c14/fruit/sw.js](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/src/c14/fruit/sw.js#L1-L8) | 1–8 전체 |
| R | [RESULT-web-claude-beta-v3.md](https://github.com/soneyn21-crypto/nyam-ops/blob/371df245982cb228f8e6dcf14997adb29eda398e/design/T-20261207-008-followup/implementation-01/RESULT-web-claude-beta-v3.md#L1-L32) | 1–32 전체; 발신자 보고로만 인용 |

상세 SHA·통계 파일은 이 보고서와 같은 폴더의 JSON에 있다. 패커 재현에 필요한 고정 원본2파일은 source/tools에 보존했고, 나머지 원문은 위 고정 커밋 링크로 확인한다. 기본 리뷰는 소스 복사, Git 트리 크기 집계, 상수의 결정적 계산에 근거한다. 아래 추가 작업은 격리 fixture의 실제 패커 및 로컬 HTTP 검증이며 브라우저·실기기 성능 검증이 아니다.

## 11. 완료한 작은 최적화 후보: KEEP 한 번만 포장

추가 지시에 따라 `keep-once/mkpack-keep-once.diff`와 수정본 `keep-once/tools/mkpack.py`를 작성했다. 바뀐 내용은 수집 단계에서 KEEP 네 파일을 `files` 목록에 넣지 않는 것뿐이다. copytree가 만든 loose 파일은 유지하고, pkboot·전투 소스·저장·모션·팩 형식은 그대로다. 원본 소스 SHA256은 `250adffbbcb7d1ebc195c38333dd367cffe5fc1cbd3e5d18491c86858e6cf3df`, 후보는 `261ee0d8f174cf8afd7bafad22c5481969f037ddec8e367ec2cb283c86b29000`다.

`keep-once/tests/smoke_keep_once.py`가 baseline/candidate 패커를 실제 실행하고, 출력 wasm/index를 바이트 단위로 해석한 뒤 변경 없는 pkboot를 Node DOM harness와 실제 로컬 HTTP 서버에서 실행했다. 결과는 `keep-once/smoke-results.json`이다.

- 같은 index 필드·오프셋·mime·원본 바이트 보존, KEEP loose 바이트 보존 확인.
- 4개 KEEP 각각의 상대경로·./경로·동일 origin 절대경로와 query를 보존하고 HTTP200·원본 바이트를 확인(12경로).
- 승인 AOVR의 `a/home_bg.webp?approved123` 유지, src setter·setAttribute의 query 유지 확인.
- non-KEEP 두 파일은 loose404인 기존 구조에서도 PK Blob URL로 정확한 바이트를 읽음.
- KEEP만 있는 입력도 n=0, hd/sz=[], f={}로 원래 외부 스크립트를 한 번 실행함(추가 12경로 확인).
- 없는 파일은 원래 경로로 남고 HTTP404. **현재 로더에 404 대체 경로가 있다고 주장하지 않는다.** KEEP loose 파일이 출력에 있어야 한다.

fixture에서는 payload 5,232B→2,339B로 KEEP fixture의 2,893B가 정확히 제거됐다. **593,510B는 c14 소스 KEEP의 기준 합계이지 실제 v3 배포 절감 실측값이 아니다.** 이미지·폰트 디코더, 실제 브라우저 CSS, 프레임률, 4K, 게임 전체는 이 smoke의 검증 범위 밖이다.

원격 반영은 하지 않았다. 후보 적용 전후의 실제 flat 산출물에서 같은 검사와 첫 화면 시각 확인을 실행하면 된다.

