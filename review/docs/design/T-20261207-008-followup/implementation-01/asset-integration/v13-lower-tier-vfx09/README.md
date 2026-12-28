# T008 · v13 하위등급 VFX 09 · assetlink 단일 후보 R01

사용자 직접 지정: 11/Codex의 game.js QA-VIS-04/lifecycle 통합과 분리. 09는 assetlink.js 한 파일만 담당. v13 1796743863-0295 기준. 기존 원본, 승인 모션, 피해/저장/기술, 저사양 동시 효과 예산 보존.

## 정확한 입력과 적용
- handoff/web-claude/T-20261207-008-beta-v13/HASHES-v13-source-200.txt blob f369b51c2bf9103e3e9da5eb6a730f19341d51ac.
- assetlink.js: adaptive-combat-20261208/delivery/overlay/assetlink.js blob 77690f1f87b3b1e1b6f5d2adbe845cd38c40d9d7, SHA256 da7bb3e387f862a8fbf03cd2cbfc158d2bbddc71586eda8e35f3e90fb2deabf6 일치.
- 실제 v13 game.js는 총괄 common game + 원작성자 hero auto / first-A / supply R06의 텍스트 변환을 읽고 재구성하여 SHA256 73f7c5cb9951a18bc09d68fefdfcd748a2a1e6b6edd27558ed3eda15a6bb15c4 일치. 동일 데이터 재구성 SHA256 49b119179feca01f335d68d98c03b76f0c812b3557e30d747ae95aa6de8f4bc7 일치. 해당 변경들은 unitTick/hitShot/drawShots/ppos 함수에 손대지 않는다.
- adaptive-combat.js R2 + hero auto / first-A 변환을 재구성해 SHA256 25b9efa93163bbbd46f7e14bc99803eb7f76a33f1d6aecded26c640b2dc3eb77 일치. adaptive-layout.js SHA256 4ffc1a56be8226ce2cac9edf371283f97014c6b5208b00d2598e22475c3dad45 일치. 기존 로더에서 assetlink.js가 adaptive-combat.js보다 먼저 로드된다.
- 후보 assetlink.js 11151 B, SHA256 c4fd00aa5c6856af1bd2ba93029835e18c0cf425374981b4f9a5a9ac64e1bb20. commit f2d6556d776616e60f7e35a09e1c70274409f0d0.
- apply.py commit 81abf0dda0019c57cb573a637de599d2400d086b. 같은 폴더의 후보 파일과 함께 사용.
```sh
python apply.py <www>/assetlink.js <NEW-overlay>/assetlink.js
```
입력 해시와 후보 해시·길이를 검사, 신규 출력만 허용, 원본 보존. game.js, index, pack, 장부 등 다른 파일은 도구가 쓰지 않는다. game.js 해시를 가드에 묶지 않아 Codex lifecycle 변경 뒤에도 assetlink 원문이 정확히 같다면 적용 후보 생성 가능. 단 최신 게임의 hitShot 마지막 원래 contact 객체 계약 및 실제 렌더 경로를 통합자/13이 확인한 뒤 게시 담당이 장부를 재생성해야 한다. 이 채팅에서는 Python 적용기 실행이나 게시 없음.

## 문제 및 수정
1. 기존 get()/명중 ready 조건은 naturalWidth>0만 확인하므로 분할 선행팩 로더의 complete 1×1 투명 대기 이미지도 성공으로 간주한다. 실제 split_first_pack.py의 BLANK/WAIT 경로와 일치하는 대역 반례를 만들었다. 1×1이면 기존 시트 유지; av() 경로가 변경될 때만 동일 Image에 재바인딩하여 실제 로드 후 전용 그림 사용. 없는/실패한 파일은 대체 그림 유지. 무한 재시도/추가 효과 큐 없음. 이 대역 반례는 v13 실사용 미관찰의 유일한 원인으로 확정하지 않는다. 실제 pack sweep가 이미 성공한 경우는 기존 코드도 정상으로 돌아올 수 있다.
2. slot-map.json의 실제 원본 검사 기록에 u14 ice shard alpha bbox 23×20/64×64, u07 52×42, u19 54×48. 기존 탄 크기 s.sz26×.8에서 u07/u19 ×1.0, u14 ×1.3(기존 원본 sheet draw ×1.3 이내). u14 좌상향 source direction과 projectAngle, centered pivot 보존. 다른 투사체 크기는 변경하지 않는다.
3. u16/u28/u29는 hitShot의 마지막 hitfx0에서 일반적으로 이미 시트 cell7을 넣은 뒤 별도 전용 효과를 추가했으며 lowfx는 추가 자체가 없었다. 원래 hitShot 1회 실행 후 같은 판, 실제 접촉 좌표, 새 마지막 객체, 정확 img/cell/t/d 계약, 실제 읽을 수 있는 이미지 확인 시 그 **한 객체만** 교체한다. 후보 전체 normal/lowfx에서 이 3종의 추가 fx() 호출 없음. 이미지/계약 불충족이면 기존 시트 유지. 기존 90 초과 시 shift하여 91 이하 유지하는 game fx 제한을 변경하지 않는다. lowfx는 원래 30 크기 및 .3s, normal은 과거 추가 그림 크기 56을 기존 한 슬롯에서 사용. 판정/웅덩이/중독/under/chain 분기 보존.
4. u16 원본 128×80 pivot(64,62), u28/u29 128×96 pivot(64,48). fitImg의 원래 중심에 놓던 u16을 실제 pivot 기준으로 그린다. 기존 어댑터가 fitImg를 billboard로 감싸므로 별도 비균등 투영/재호출 없음. 실패 시 기존 시트로 복귀.

## 이번 실제 JS 격리 검사
원문 assetlink 전체 + 실제 game unitTick/hitShot/drawShots/fx/ppos + 정확 재구성 adapter geometry/beginBillboard/endBillboard/projectAngle 및 layout.compute를 실행했다. 타깃 선정/피해 함수/DOM/Image/Canvas는 대역이며 실제 게임 전체/픽셀 시험은 아니다. 812×375 및 375×812, 각 normal/lowfx에서 6개 = 24/24 조합 통과. 발사3개: 일반탄 실제 생성 분기 img=null, 완전 투명 1×1 상태 원본은 그리기 호출이지만 보이지 않는 그림, 후보는 원본 시트 fallback, AOVR blob 도착을 모의하면 후보 전용64px 이미지 호출 확인. 원본 캐시 대기 유실 가정에서 원본 1px 그대로. 동일 중심, 두 축 uniform, context 스택 복구. 피격3개: 원래 delegate의 fixture HP/중독/웅덩이/기절 동일, fx 큐 한 자리, 기존 포화 90→91/91→91 유지, 실제 접촉 pivot 오차 <1e-8 CSSpx. 신규 JS 구문 검사 통과. 24는 조합 수로 세부 assertion 수와 다르며 기존 전체 게임 검수와 합산하지 않는다.

| 대상 | 가로 nominal 긴 변 CSSpx | 세로 nominal 긴 변 CSSpx |
|---|---:|---:|
| u07/u19 투사체 s.sz26 |20.04|26.84|
| u14 투사체 s.sz26 |26.06|34.89|
| u16/u28/u29 contact normal (box56) |43.17|57.80|
| u16/u28/u29 contact lowfx (box30) |23.13|30.96|

투사체 실제 alpha 영역은 이 box보다 작다(u14 bbox 폭 약9.37/12.54 CSSpx, 회전 전). 피격 box는 명목값이며 drawFx0의 원래 시간별 .6~1.2 확대/축소 후 실제 프레임 크기가 달라진다. 검사 fixture p=100의 ppos 접촉 앵커는 가로(186.83,92.15), 세로(119.29,116.41). 원본 디자인/피벗 근거는 slot-map.json의 이전 원본 픽셀 검사 기록(이번 원본 바이트를 직접 재디코딩한 것은 아님).
미검증: 정확한 게시 pack index/6개 압축 이미지의 현재 바이트·실제 다운로드 완료, 자연 플레이에서 해당 유닛 등장/타격, 실제 Canvas 픽셀/화면 가장자리 및 HUD 가림, 실제 전체 drawFx0와 FPS/GPU/실폰. 13은 최신 game 결합과 정확 후보에서 6개 각각 자연 발사·접촉을 캡처(기본/lowfx, 양 방향, 팩 도착 전후, 밀집, 1/3배속), drawImage 실제 키와 원본 fallback·기존 판정·큐 최대치 대조. pack에 키가 없거나 assetlink가 달라졌으면 강제 적용하지 말고 기존 게시/가공 소유자와 정확 경로를 대조한다. 수신 ACK/시각 승인/독립 QA/게시 미확인.
