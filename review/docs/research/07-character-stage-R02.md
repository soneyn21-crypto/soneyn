# 07 캐릭터 무대 재설계 R02 — 대표 반려 반영
T-20261207-008 / 2026-12-09 KST / 사용자 직접 위임.
**R01의 액자형 이미지 및 시트 절단 아이콘을 반려 처리하고 이후 인수에서 제외한다.** 기존 반려본 기록은 삭제하지 않는다. R02는 04 신규 화풍 확정 전 UI 배치·규격 후보이며 새로운 캐릭터 승인이나 게임 적용이 아니다.

## 제작 실물
대화의 Nyam07_Character_Stage_R02.zip: character-390x844.png, character-844x390.png, body-source.png, body-preview.png, icons/의 독립 PNG 8종 및 SVG 원본8종, render.py, validation.json, README.md. 원화는 독립 생성한 임시 투명 전신(낮은 알파 프린지만 정리한 파생본), 장비는 각각 새로 그린 독립 벡터 목업 아이콘으로 시트 크롭 없음. 실제 승인 캐릭터·장비 원화는 이 후보로 교체하지 않는다. PNG/ZIP은 대화에 제공, 저장소 바이너리 미등록. 
확인한 최신 공개 코드 app/eq.js blob 521f7be6… EQS 8개, app/char.js c93f5989… 기존 heroPanel/es_*/ct_*/eup/ew_* 동작, app/ava.js 08376d02… 기존 avaNow/avaPreview/avaConfirm. 공용 STATUS 18:15 v62 통합 보고, src/live v36으로 지연. 현재 게임에 손대지 않았다.

## 배치
- 세로 390×844: 실제 독립 전신 알파 영역 높이509px(60.31%), 가로 844×390: 245px(62.82%). 프레임 없이 배경·전신·바닥·받침대 별도. 가로 이름/전투력을 헤더로 이동해 발끝 가림 제거. 세로 큰 pose의 폭 때문에 좌3/우3 슬롯 세로 시작점은 다르게 배치(가림 방지); 04의 좁은 기본 pose가 확정되면 좌우 대칭 검토. 장갑·목걸이는 보조2로 분리하되 삭제하지 않음. 하단 6탭 동일 폭, 8px 간격, 세로 55.67px/가로 131.33px. 화면 실제 수치·레벨·등급은 예시이며 기존 계산 바인딩.
- 8슬롯 ID: helm, shield, shoes, gloves, cape, ring, brace, neck. 좌 투구/방패/신발, 우 망토/반지/팔찌, 보조 장갑/목걸이. 능력치/장비/펫/탈것/날개/직업 탭 보존. 이름·효과·현재→다음·실제 비용과 강화 1개, 기존 추천/정리/잠금/세트/일괄은 보조. 새 능력·장비·등급·재화 금지.
- 04/05 아이콘 생산: 한 물체 한 파일, 256×256 RGBA PNG 이상 독립 원본. 물체의 긴 변이 캔버스 76~80%, 모든 돌출부 포함, 최소 여백10~12%, 반대 축은 원 비례대로 더 여유. 글자/등급 띠/레벨/배경 합성 금지. 장착 파츠와 아이콘 별도 제작. 그림의 alpha bbox로 contain, 강제 crop/cover 금지. 카드 상단 등급 띠 13~18px, 이미지 전용 영역, 하단 이름/+Lv 15~18px. 기존 9등급 색·명칭·상태 유지. 새 SSR 체계 금지.
- 이번 원본 8개 PNG 모두 256² RGBA, 최소 알파 여백 29px=11.33%, 256px 확대 육안 확인. 2개 화면 모두 실제 슬롯 8개/방향, 3배 렌더에서 alpha≥16 전신 픽셀과 슬롯 교차 0, 화면 내부/48 CSS px 이상/슬롯 상호 교차 없음. 두 방향 최종 이미지를 직접 열어 확인. 실제 폰 dp·터치·모션·장착·저장 검증은 아님.

## 04·05·08 제작 계약 (신규 규격 제안)
1. 04 확정 캐릭터 방향 이후, 정면 3/4 전신 투명 PNG 1024×1536 이상 권장(비례 맞춰 캔버스 선택), 머리/무기/발끝 전체, 발 pivot와 body/직업/pose 공통 좌표. 글자·받침대·배경·그림자·장비 슬롯 굽지 않음. 승인 원화/모션 보존. 별도 바닥·무대·그림자.
2. idle 1.6~2.4초, 독립 머리/눈/상체/팔/무기/망토 리그 또는 동일 캔버스·pivot의 개별 프레임(12~24 제안); 탭 반응 anticipation/contact/recover 0.5~0.9초 및 자연 복귀. 단순 전체 확대/축소로 완료 금지. 08 실물 모션/기술 연결; 감소모션·저사양 대안.
3. 착용 파츠 파일은 해당 body·직업·pose/frame별 공통 viewBox. anchors head, neck, shoulderL/R, handL/R, wristL/R, back, hip, footL/R, saddle. depth ground→shadow→mountRear→wingRear/capeRear→body→equipmentFront/weapon/wingFront→mountFront→pet→UI. 실제 안장/탑승 자세와 날개 등 부착 좌표; 프레임별 가림/마스크. 장비 아이콘을 몸에 확대 붙이지 않음. 장비별 외형 미지원은 '외형 미리보기 준비 중'으로 명시, 효과만 바뀌는 기존 규칙 임의 변경 금지.
[비공개]
5. 04/05: 최종 아이콘 24/32/48/64px 실제 표시, 원본 확대, 각 모서리와 알파 확인. 08: 대기/반응/착용 전환·동일 pivot/접지. 07: 그림 전용 영역, 등급·가격 겹침 0, 실제 몸체와 8칸 교차 0, 844/390 및 667/375·노치·큰글자. 13 독립 QA 및 web-claude 단일 통합/게시. 실제로 없는 모션/장착을 완성했다고 주장 금지.

CSS 계약(실제 노드 확인 후 연결):
```css
.ny07-equip-slot{display:grid;grid-template-rows:16px minmax(0,1fr) 18px;min-width:48px;min-height:48px;}
.ny07-equip-art{min-width:0;min-height:0;display:grid;place-items:center;}
.ny07-equip-art img{width:100%;height:100%;object-fit:contain;display:block;}
.ny07-equip-grade,.ny07-equip-level{position:static;z-index:auto;}
.ny07-character-stage{position:relative;isolation:isolate;}
.ny07-stage-body{position:absolute;object-fit:contain;pointer-events:none;}
```
CSS는 예시 계약이며 실제 game code 미변경. 04 확정 파츠/08 실제 모션 미확보, 실제 기능·게임 적용·수신 미확인. 기존 결정과 단일 게시자·저장·전투·경제 보호 유지.
