# 냠냠디펜스 변경 기록

검사를 통과한 뒤 map.mjs record 가 맨 위에 적는다.

## 2026-12-28 17:52 · 설정에 화면 120(기본)과 60(배터리 절약) 고르기. 대표 지시
- 바뀐 곳: 로비와화면틀, 본체
- 따라 확인: 요리몬그림, 전투화면, 이야기와모험, 소리, 조합과 소환, 족보연출
- 파일: play/emblems.js, play/index.html, play/kitchen.css, play/power.css, play/power.js, play/ui-meta.js
- 커밋: e889116

## 2026-12-28 17:02 · 배터리: 로비, 창, 준비 화면에서 화면 주사율로 헛돌던 루프(전투, 안내, 음악, 오라)를 필요할 때만 깨우고, 보이지 않던 소환 버튼 빛과 로비 뒤 동작을 멈춤. 보이는 것은 같음
- 바뀐 곳: 요리몬그림, 이야기와모험, 본체, 소리
- 따라 확인: 영웅과성장, 조합과 소환, 전투화면, 로비와화면틀
- 파일: play/aura.js, play/coach.js, play/index.html, play/music.js, play/power.css, play/turn.js
- 커밋: 22746e8

## 2026-12-28 16:46 · 교환 추천 보기가 말없이 안 눌리던 것: 남은 일시정지와 창 표시를 풀고, 그린 뒤 형편이 바뀌면 지금 기준으로 열고, 누르는 사이 다시 그려도 같은 버튼을 씀. 못 바꿀 때는 까닭을 알려 줌
- 바뀐 곳: 본체
- 따라 확인: 조합과 소환, 요리몬그림, 이야기와모험, 전투화면
- 파일: play/index.html, play/turn.js
- 커밋: 074cd2c

## 2026-12-28 16:20 · 요리몬 091~102의 1, 2단계를 기준 그림체로 다시 그린 그림으로 교체(키우기와 같은 그림)
- 바뀐 곳: 본체, 요리몬그림
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/art/v53/091-1-160.webp, play/art/v53/091-1-468.webp, play/art/v53/091-2-160.webp, play/art/v53/091-2-512.webp, play/art/v53/091-m1.webp, play/art/v53/091-m2.webp, play/art/v53/092-1-160.webp, play/art/v53/092-1-246.webp, play/art/v53/092-2-160.webp, play/art/v53/092-2-364.webp, play/art/v53/092-m1.webp, play/art/v53/092-m2.webp, play/art/v53/093-1-160.webp, play/art/v53/093-1-271.webp, play/art/v53/093-2-160.webp, play/art/v53/093-2-377.webp, play/art/v53/093-m1.webp, play/art/v53/093-m2.webp, play/art/v53/094-1-160.webp, play/art/v53/094-1-286.webp, play/art/v53/094-2-160.webp, play/art/v53/094-2-395.webp, play/art/v53/094-m1.webp, play/art/v53/094-m2.webp
- 커밋: f33fc20

## 2026-12-28 02:55 · 요리몬 새 그림 2차: 71종 그림과 공격 동작, 관절 부품 9종 추가
- 바뀐 곳: 요리몬그림, 본체
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/art/imperial/72.webp, play/art/imperial/73.webp, play/art/imperial/74.webp, play/art/imperial/75.webp, play/art/imperial/76.webp, play/art/imperial/78.webp, play/art/imperial/81.webp, play/art/imperial/82.webp, play/art/imperial/84.webp, play/art/imperial/86.webp, play/art/imperial/87.webp, play/art/imperial/89.webp, play/art/imperial/90.webp, play/art/v53/012-1-160.webp, play/art/v53/012-1-318.webp, play/art/v53/012-2-160.webp, play/art/v53/012-2-459.webp, play/art/v53/012-3-160.webp, play/art/v53/012-3-512.webp, play/art/v53/012-m1.webp, play/art/v53/012-m2.webp, play/art/v53/012-m3.webp, play/art/v53/013-m1.webp, play/art/v53/013-m2.webp
- 커밋: 262cce0

## 2026-12-27 18:49 · 버튼 진동(떨어진 창 안까지), 성장 강화 진동, 비상 냄비는 지기 직전에 묻기, 조커 화면 단추·설명 글씨 넘침
- 바뀐 곳: 영웅과성장, 본체, 로비와화면틀
- 따라 확인: 상점, 조합과 소환, 전투화면
- 파일: play/ads.js, play/economy.js, play/grow.js, play/index.html, play/ui-std.css, play/ui-std.js
- 커밋: 8dc989e

## 2026-12-27 18:25 · 적 처치 펑: 코드로 그린 빛을 그린 연속 그림 6칸(art/fx/pop.webp)으로 교체
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/hitfeel.js, play/index.html, play/art/fx/pop.webp
- 커밋: cbf369f

## 2026-12-27 18:02 · 적 처치 연출: 가루 대신 눌렸다 튀어 오르며 터지고 코인이 튐, 기본 피격 밀림 조금 크게
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/battlefx.js, play/hitfeel.js, play/index.html
- 커밋: f19adfd

## 2026-12-27 17:47 · 조커 12장 추가, 예전 계정 성장 기록, 뽑기권 묶음·즉시 구매, 소모품 수량 구매와 전투 전 고르기, 버튼 진동
- 바뀐 곳: 영웅과성장, 이야기와모험, 족보연출, 본체, 상점, 로비와화면틀
- 따라 확인: 전투화면, 요리몬그림, 조합과 소환, 저장
- 파일: play/economy.js, play/fun2.js, play/gacha-fx.js, play/grow.js, play/index.html, play/qa/test_joker_catalog.py, play/shop.js, play/sys-battle.js, play/sys-core.js, play/sys-ui.js, play/ui-std.css, play/ui-std.js
- 커밋: 196a129

## 2026-12-27 17:29 · 조커 12장 추가(36→48): 기존 효과 조합만 사용, 등급별 값 맞춤
- 바뀐 곳: 이야기와모험, 본체, 영웅과성장
- 따라 확인: 전투화면, 요리몬그림, 조합과 소환, 로비와화면틀, 상점
- 파일: play/fun2.js, play/index.html, play/qa/test_joker_catalog.py, play/sys-battle.js, play/sys-core.js
- 커밋: 196a129

## 2026-12-27 16:29 · 새 요리몬 7종(115~121): 그림, 표, 조합표, 전용 필살기, 투사체, 상급 부품
- 바뀐 곳: 요리몬그림, 본체, 영웅과성장, 조합과 소환, 전투화면
- 따라 확인: 상점, 족보연출, 소리
- 파일: play/art/fx/shots.webp, play/crown.js, play/data/sys-balance.js, play/data/units.js, play/data/units.json, play/finale.js, play/index.html, play/puppet-data.js, play/puppet.js, play/sovereign.js, play/v53-data.js, play/v53-motion.js, play/v53-series.js, play/volleys41.js, play/art/fx/finale/115.webp, play/art/fx/finale/116.webp, play/art/fx/finale/117.webp, play/art/fx/finale/118.webp, play/art/fx/finale/119.webp, play/art/fx/finale/120.webp, play/art/fx/finale/121.webp, play/art/v53/115-1-160.webp, play/art/v53/115-1-512.webp, play/art/v53/115-2-160.webp
- 커밋: e965765

## 2026-12-27 14:34 · 부팅: 화면 규칙 정리(stylekeys)를 한가할 때 조금씩 나눠 해서 로비 직후 0.5초 멈춤을 0.2초 아래로
- 바뀐 곳: 본체, 로비와화면틀
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/index.html, play/stylekeys.js
- 커밋: 15a1785

## 2026-12-27 14:18 · 부팅: 전투 전용 그림 요청을 첫 화면 뒤로 미룸(bootlane.js), 새 판 확인을 로비 뜬 뒤로, pieces.webp 중복 요청 제거
- 바뀐 곳: 로비와화면틀, 본체
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/freshness1216.js, play/index.html, play/bootlane.js
- 커밋: 71f0209

## 2026-12-27 13:56 · 101~114번 요리몬이 공격할 때 작아지던 것: 크기 맞춤값 42개 추가(신록 등)
- 바뀐 곳: 본체, 요리몬그림
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/index.html, play/v53-motion.js
- 커밋: bce915e

## 2026-12-27 01:13 · 보스 막대 자동 검사 추가(게임 변경 없음)
- 바뀐 곳: 없음
- 따라 확인: 없음
- 파일: 
- 커밋: bce915e

## 2026-12-27 00:26 · 보스 체력 막대 손맛(잔상, 흔들림, 낮은 체력, 한 줄)
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/enemy-sprites.css, play/enemy-sprites.js, play/index.html
- 커밋: f7808f9

## 2026-12-26 23:47 · 조합표: 덱 요리몬이 남의 레시피를 빼앗지 않게
- 바뀐 곳: 본체, 요리몬그림, 조합과 소환
- 따라 확인: 전투화면, 족보연출
- 파일: play/index.html, play/v53-series.js, play/variety60.js
- 커밋: b7fa629

## 2026-12-26 23:32 · 조합표: 요리몬 114종에 자기 음식 레시피
- 바뀐 곳: 조합과 소환, 본체, 요리몬그림
- 따라 확인: 전투화면, 이야기와모험, 소리, 영웅과성장, 족보연출, 상점, 로비와화면틀
- 파일: play/data/units.js, play/data/units.json, play/index.html, play/v53-series.js, play/v53.js, play/variety60.js
- 커밋: 9558a99

## 2026-12-26 23:04 · 조합: 같은 요리몬과 레시피 조합은 손해 없이 합쳐짐, 판이 차면 한 칸 냄
- 바뀐 곳: 본체
- 따라 확인: 전투화면, 요리몬그림, 이야기와모험, 조합과 소환
- 파일: play/index.html
- 커밋: b18bec9

## 2026-12-26 21:16 · 성장 2판: 주방 100단계, 깬 단계만큼 열림, 값은 버는 골드에서
- 바뀐 곳: 본체, 영웅과성장
- 따라 확인: 조합과 소환, 전투화면, 상점
- 파일: play/data/sys-balance.js, play/grow.js, play/index.html, play/sys-core.js, play/terms.html
- 커밋: 72f12b8

## 2026-12-26 20:10 · 이용약관과 사업자 정보 페이지, 공지 화면의 약관 링크, 성장 공지
- 바뀐 곳: 영웅과성장, 본체, 로비와화면틀
- 따라 확인: 상점, 조합과 소환, 전투화면
- 파일: play/delete.html, play/index.html, play/portrait1216.css, play/portrait1216.js, play/privacy.html, play/sys-core.js, play/sys-ui.js, play/terms.html
- 커밋: 57b583b

## 2026-12-26 19:24 · 전용 필살기 13, 31, 46번: 114종 전부 전용 필살기
- 바뀐 곳: 전투화면, 본체, 이야기와모험
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/13.webp, play/art/fx/finale/31.webp, play/art/fx/finale/46.webp
- 커밋: 8b4fb35

## 2026-12-26 19:16 · 전용 필살기 47~55번
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/47.webp, play/art/fx/finale/48.webp, play/art/fx/finale/49.webp, play/art/fx/finale/50.webp, play/art/fx/finale/51.webp, play/art/fx/finale/52.webp, play/art/fx/finale/53.webp, play/art/fx/finale/54.webp, play/art/fx/finale/55.webp
- 커밋: bf5ef3b

## 2026-12-26 19:01 · 전용 필살기 37~40, 42~45번
- 바뀐 곳: 전투화면, 본체, 이야기와모험, 요리몬그림
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/37.webp, play/art/fx/finale/38.webp, play/art/fx/finale/39.webp, play/art/fx/finale/40.webp, play/art/fx/finale/42.webp, play/art/fx/finale/43.webp, play/art/fx/finale/44.webp, play/art/fx/finale/45.webp
- 커밋: 16b036a

## 2026-12-26 18:50 · 전용 필살기 32~36번
- 바뀐 곳: 전투화면, 본체, 이야기와모험
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/32.webp, play/art/fx/finale/33.webp, play/art/fx/finale/34.webp, play/art/fx/finale/35.webp, play/art/fx/finale/36.webp
- 커밋: cd3cd49

## 2026-12-26 18:42 · 전용 필살기 27~30번
- 바뀐 곳: 전투화면, 본체, 요리몬그림, 이야기와모험
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/27.webp, play/art/fx/finale/28.webp, play/art/fx/finale/29.webp, play/art/fx/finale/30.webp
- 커밋: 72ad81f

## 2026-12-26 18:31 · 전용 필살기 19~26, 56번. 분홍 바탕으로 받은 그림의 빛 번짐 색 보정
- 바뀐 곳: 이야기와모험, 요리몬그림, 본체, 로비와화면틀, 전투화면, 족보연출
- 따라 확인: 조합과 소환, 소리
- 파일: play/art/fx/finale/1.webp, play/art/fx/finale/11.webp, play/art/fx/finale/14.webp, play/art/fx/finale/15.webp, play/art/fx/finale/16.webp, play/art/fx/finale/17.webp, play/art/fx/finale/18.webp, play/art/fx/finale/3.webp, play/art/fx/finale/65.webp, play/finale.js, play/index.html, play/art/fx/finale/19.webp, play/art/fx/finale/20.webp, play/art/fx/finale/21.webp, play/art/fx/finale/22.webp, play/art/fx/finale/23.webp, play/art/fx/finale/24.webp, play/art/fx/finale/25.webp, play/art/fx/finale/26.webp, play/art/fx/finale/56.webp
- 커밋: 65fe1a0

## 2026-12-26 18:17 · 전용 필살기 14~18, 65, 68번
- 바뀐 곳: 전투화면, 본체, 이야기와모험
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/14.webp, play/art/fx/finale/15.webp, play/art/fx/finale/16.webp, play/art/fx/finale/17.webp, play/art/fx/finale/18.webp, play/art/fx/finale/65.webp, play/art/fx/finale/68.webp
- 커밋: 7440b45

## 2026-12-26 18:09 · 전용 필살기 9~12번, 받은 필살기 그림 전부를 빛 번짐이 초록빛으로 남지 않게 다시 따냄
- 바뀐 곳: 요리몬그림, 전투화면, 조합과 소환, 영웅과성장, 이야기와모험, 족보연출, 본체, 로비와화면틀
- 따라 확인: 소리, 상점
- 파일: play/art/fx/finale/2.webp, play/art/fx/finale/4.webp, play/art/fx/finale/41.webp, play/art/fx/finale/5.webp, play/art/fx/finale/6.webp, play/art/fx/finale/61.webp, play/art/fx/finale/62.webp, play/art/fx/finale/63.webp, play/art/fx/finale/64.webp, play/art/fx/finale/66.webp, play/art/fx/finale/67.webp, play/art/fx/finale/69.webp, play/art/fx/finale/7.webp, play/art/fx/finale/70.webp, play/art/fx/finale/71.webp, play/art/fx/finale/72.webp, play/art/fx/finale/73.webp, play/art/fx/finale/74.webp, play/art/fx/finale/75.webp, play/art/fx/finale/8.webp, play/finale.js, play/index.html, play/art/fx/finale/10.webp, play/art/fx/finale/11.webp
- 커밋: 2b41ecf

## 2026-12-26 17:55 · 전용 필살기 1~8번
- 바뀐 곳: 전투화면, 본체, 이야기와모험, 요리몬그림, 로비와화면틀, 조합과 소환, 영웅과성장, 족보연출
- 따라 확인: 소리, 상점
- 파일: play/finale.js, play/index.html, play/art/fx/finale/1.webp, play/art/fx/finale/2.webp, play/art/fx/finale/3.webp, play/art/fx/finale/4.webp, play/art/fx/finale/5.webp, play/art/fx/finale/6.webp, play/art/fx/finale/7.webp, play/art/fx/finale/8.webp
- 커밋: f819d9f

## 2026-12-26 17:39 · 전용 필살기 네 종(72~75), 적 그림 18장의 얇은 흰 띠 정리
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/art/mob/axolotl.webp, play/art/mob/bee.webp, play/art/mob/bfairy.webp, play/art/mob/cloud.webp, play/art/mob/cryhedge.webp, play/art/mob/csheep.webp, play/art/mob/g_soup.webp, play/art/mob/g_trufflePasta.webp, play/art/mob/g_u44.webp, play/art/mob/g_u53.webp, play/art/mob/g_u59.webp, play/art/mob/hpony.webp, play/art/mob/jelly.webp, play/art/mob/mbear.webp, play/art/mob/mosq.webp, play/art/mob/pbear.webp, play/art/mob/rabbit.webp, play/art/mob/swhale.webp, play/finale.js, play/index.html, play/art/fx/finale/72.webp, play/art/fx/finale/73.webp, play/art/fx/finale/74.webp, play/art/fx/finale/75.webp
- 커밋: 5877146

## 2026-12-26 17:29 · 전용 필살기 여덟 종(61~64, 67, 69~71)
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/61.webp, play/art/fx/finale/62.webp, play/art/fx/finale/63.webp, play/art/fx/finale/64.webp, play/art/fx/finale/67.webp, play/art/fx/finale/69.webp, play/art/fx/finale/70.webp, play/art/fx/finale/71.webp
- 커밋: 40f9a2a

## 2026-12-26 16:54 · 성장 수단(주방, 손맛, 족보 숙련)과 그에 맞춘 적 체력 곡선, 41번 필살기
- 바뀐 곳: 본체, 영웅과성장
- 따라 확인: 조합과 소환, 전투화면, 상점
- 파일: play/data/sys-balance.js, play/index.html, play/sys-battle.js, play/sys-core.js, play/art/fx/finale/41.webp, play/grow.js
- 커밋: 8f5af58

## 2026-12-26 16:15 · 66번 금물결 피시 전용 필살기
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/66.webp
- 커밋: 0372472

## 2026-12-26 16:01 · 풀코스 등 높은 족보에서 원재료 ★1이 후보에 나오지 않게
- 바뀐 곳: 본체
- 따라 확인: 전투화면, 이야기와모험, 조합과 소환, 영웅과성장, 요리몬그림, 로비와화면틀
- 파일: play/index.html
- 커밋: ded8e8f

## 2026-12-26 15:34 · 흰 찌꺼기 정리, 꼬마게 기사 3단계
- 바뀐 곳: 본체, 요리몬그림
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/art/v53/041-3-160.webp, play/art/v53/041-3-512.webp, play/art/v53/057-m3.webp, play/art/v53/061-m2.webp, play/art/v53/061-m3.webp, play/art/v53/066-m3.webp, play/art/v53/067-m2.webp, play/art/v53/068-m3.webp, play/art/v53/088-m3.webp, play/art/v53/091-2-160.webp, play/art/v53/091-2-512.webp, play/art/v53/091-m2.webp, play/art/v53/092-2-160.webp, play/art/v53/092-2-364.webp, play/art/v53/092-m2.webp, play/art/v53/097-2-160.webp, play/art/v53/097-2-385.webp, play/art/v53/097-m2.webp, play/art/v53/099-2-160.webp, play/art/v53/099-2-389.webp, play/art/v53/099-m2.webp, play/index.html, play/v53.js
- 커밋: 4513782

## 2026-12-26 15:09 · 영웅 장비 제거(능력치는 레벨에 합침, 시너지의 장비 조건 삭제, 상점 표시는 스킨으로), 영웅 선택 창 뒤로 단추에 X가 겹치던 것
- 바뀐 곳: 영웅과성장, 본체, 로비와화면틀, 상점
- 따라 확인: 이야기와모험, 요리몬그림, 조합과 소환, 전투화면, 저장
- 파일: play/economy.js, play/hero-split.js, play/index.html, play/kitchen.css, play/portrait1216.css, play/portrait1216.js, play/shop.js, play/sys-core.js
- 커밋: 851672e

## 2026-12-26 14:52 · 높은 족보인데 맞는 요리가 없으면 원재료 ★1로 나오던 것: 가장 많이 든 재료가 들어가는 요리로 소환 (index.html options, nearestDishes)
- 바뀐 곳: 본체
- 따라 확인: 전투화면, 이야기와모험, 조합과 소환, 영웅과성장, 요리몬그림, 로비와화면틀
- 파일: play/index.html
- 커밋: c08faba

## 2026-12-26 14:25 · 친구 초대: 초대 링크, 환영 선물, 고마워 코드, 열 명 한도 (invite.js, sys-core INVITE)
- 바뀐 곳: 본체, 영웅과성장
- 따라 확인: 조합과 소환, 전투화면, 상점
- 파일: play/index.html, play/sys-core.js, play/invite.js
- 커밋: 3ddef97

## 2026-12-26 13:56 · 만능 재료 버튼이 재료 교환 위에 겹치던 것: 교환 추천 줄 오른쪽 칸으로
- 바뀐 곳: 본체, 로비와화면틀
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/index.html, play/portrait1216.css, play/portrait1216.js
- 커밋: df057d7

## 2026-12-26 10:20 · 스킨 설명 한 줄로
- 바뀐 곳: 요리몬그림, 본체, 상점, 영웅과성장
- 따라 확인: 조합과 소환, 전투화면, 저장
- 파일: play/celestial45.js, play/divinity41.js, play/index.html, play/shop.js, play/sys-core.js, play/yoriskin.js, play/art/four/t8bitters-parts45.webp, play/art/four/t8bitters.webp, play/art/four/t8saltys-parts45.webp, play/art/four/t8saltys.webp, play/art/four/t8spicys-parts45.webp, play/art/four/t8spicys.webp, play/art/four/t8sweets-parts45.webp, play/art/four/t8sweets.webp, play/art/fx/skill/lite/t8bitter_cast.webp, play/art/fx/skill/lite/t8bitter_impact.webp, play/art/fx/skill/lite/t8bitter_residue.webp, play/art/fx/skill/lite/t8salty_cast.webp, play/art/fx/skill/lite/t8salty_impact.webp, play/art/fx/skill/lite/t8salty_residue.webp, play/art/fx/skill/lite/t8spicy_cast.webp, play/art/fx/skill/lite/t8spicy_impact.webp, play/art/fx/skill/lite/t8spicy_residue.webp, play/art/fx/skill/lite/t8sweet_cast.webp
- 커밋: 658242b

## 2026-12-26 10:17 · 8성 신수 스킨 넷: 은하수 멜리아르, 단풍노을 아마르가, 청양 하바니르, 분홍소금 할로스. 효과 색, 등장, 미리보기, 고래 꼬리 벌어짐
- 바뀐 곳: 요리몬그림, 본체, 상점, 영웅과성장
- 따라 확인: 조합과 소환, 전투화면, 저장
- 파일: play/celestial45.js, play/divinity41.js, play/index.html, play/shop.js, play/sys-core.js, play/yoriskin.js, play/art/four/t8bitters-parts45.webp, play/art/four/t8bitters.webp, play/art/four/t8saltys-parts45.webp, play/art/four/t8saltys.webp, play/art/four/t8spicys-parts45.webp, play/art/four/t8spicys.webp, play/art/four/t8sweets-parts45.webp, play/art/four/t8sweets.webp, play/art/fx/skill/lite/t8bitter_cast.webp, play/art/fx/skill/lite/t8bitter_impact.webp, play/art/fx/skill/lite/t8bitter_residue.webp, play/art/fx/skill/lite/t8salty_cast.webp, play/art/fx/skill/lite/t8salty_impact.webp, play/art/fx/skill/lite/t8salty_residue.webp, play/art/fx/skill/lite/t8spicy_cast.webp, play/art/fx/skill/lite/t8spicy_impact.webp, play/art/fx/skill/lite/t8spicy_residue.webp, play/art/fx/skill/lite/t8sweet_cast.webp
- 커밋: 658242b

## 2026-12-26 09:59 · 요리몬 스킨 셋: 설화 백봉황, 백자 청화룡, 단청 현무. 1~3단계, 관절판, 투사체, 필살기, 상세 창과 전투 미리보기
- 바뀐 곳: 요리몬그림, 전투화면, 본체, 상점
- 따라 확인: 조합과 소환, 소리, 영웅과성장, 저장
- 파일: play/crown.js, play/finale.js, play/index.html, play/puppet.js, play/shop.js, play/sovereign.js, play/v53.js, play/volleys41.js, play/art/fx/finale/103s.webp, play/art/fx/finale/104s.webp, play/art/fx/finale/106s.webp, play/art/v53/103s-1-160.webp, play/art/v53/103s-1-512.webp, play/art/v53/103s-2-160.webp, play/art/v53/103s-2-512.webp, play/art/v53/103s-3-160.webp, play/art/v53/103s-3-512.webp, play/art/v53/103s-m1.webp, play/art/v53/103s-m2.webp, play/art/v53/103s-m3.webp, play/art/v53/104s-1-160.webp, play/art/v53/104s-1-512.webp, play/art/v53/104s-2-160.webp, play/art/v53/104s-2-512.webp
- 커밋: b5ea29d

## 2026-12-26 09:30 · 상품 안내: 첫걸음 꾸러미, 매일 도시락, 시즌 패스 프리미엄, 신수 조각 안내, 소환권 그림 구분, 7성 속도 확인
- 바뀐 곳: 영웅과성장, 본체, 조합과 소환
- 따라 확인: 로비와화면틀, 상점, 전투화면, 요리몬그림, 족보연출
- 파일: play/daily.js, play/economy.js, play/index.html, play/sys-core.js, play/sys-ui.js, play/sys.css, play/v60.css, play/art/ui/icon-summon.webp, play/offers.js
- 커밋: 36a07dd

## 2026-12-26 09:09 · 허점 막기: 뽑기권 지갑 하나, 서버 시각, 미션과 패스 한 벌, 하루 한도, 창 두 개
- 바뀐 곳: 영웅과성장, 본체, 상점, 조합과 소환
- 따라 확인: 이야기와모험, 소리, 요리몬그림, 족보연출, 전투화면, 로비와화면틀, 저장
- 파일: play/ads.js, play/daily.js, play/economy.js, play/hero-grade.js, play/index.html, play/shop.js, play/sys-core.js, play/sys-ui.js, play/variety60.js, play/clock.js
- 커밋: 049bdc7

## 2026-12-26 08:45 · 8성 신수 소환: 공용 조각, 미션 소환권, 주간 꾸러미, 뽑기에서 바로 가기
- 바뀐 곳: 영웅과성장, 본체
- 따라 확인: 상점, 조합과 소환, 전투화면
- 파일: play/daily.js, play/index.html, play/sys-battle.js, play/sys-core.js, play/sys-ui.js, play/sys.css
- 커밋: 437576a

## 2026-12-26 04:27 · 6성 이상 상급을 부품 관절로. 메모리 새로 잡지 않게
- 바뀐 곳: 요리몬그림, 전투화면, 본체
- 따라 확인: 조합과 소환, 소리
- 파일: play/actors.js, play/art/v53/057-3-160.webp, play/art/v53/057-3-512.webp, play/art/v53/058-3-160.webp, play/art/v53/058-3-512.webp, play/battlefx.js, play/crown.js, play/hybrid.js, play/imperial.js, play/index.html, play/scene35.js, play/sovereign.js, play/v53.js, play/art/v53/rig101.webp, play/art/v53/rig102.webp, play/art/v53/rig103.webp, play/art/v53/rig104.webp, play/art/v53/rig105.webp, play/art/v53/rig106.webp, play/art/v53/rig107.webp, play/art/v53/rig108.webp, play/art/v53/rig109.webp, play/art/v53/rig110.webp, play/art/v53/rig111.webp
- 커밋: 26ea50a

## 2026-12-26 04:21 · 상급 부품 움직임 가볍게
- 바뀐 곳: 요리몬그림, 전투화면, 본체
- 따라 확인: 조합과 소환, 소리
- 파일: play/actors.js, play/art/v53/057-3-160.webp, play/art/v53/057-3-512.webp, play/art/v53/058-3-160.webp, play/art/v53/058-3-512.webp, play/battlefx.js, play/crown.js, play/hybrid.js, play/imperial.js, play/index.html, play/scene35.js, play/sovereign.js, play/v53.js, play/art/v53/rig101.webp, play/art/v53/rig102.webp, play/art/v53/rig103.webp, play/art/v53/rig104.webp, play/art/v53/rig105.webp, play/art/v53/rig106.webp, play/art/v53/rig107.webp, play/art/v53/rig108.webp, play/art/v53/rig109.webp, play/art/v53/rig110.webp, play/art/v53/rig111.webp
- 커밋: 26ea50a

## 2026-12-26 04:09 · 6성 이상 36종을 머리·팔·다리·날개·꼬리 부품으로 나눠 관절로 움직이게. 빠지면 걸리는 검사 추가. 빈 그림이 굳는 문제 수정
- 바뀐 곳: 요리몬그림, 전투화면, 본체
- 따라 확인: 조합과 소환, 소리
- 파일: play/actors.js, play/art/v53/057-3-160.webp, play/art/v53/057-3-512.webp, play/art/v53/058-3-160.webp, play/art/v53/058-3-512.webp, play/battlefx.js, play/crown.js, play/hybrid.js, play/imperial.js, play/index.html, play/scene35.js, play/sovereign.js, play/v53.js, play/art/v53/rig101.webp, play/art/v53/rig102.webp, play/art/v53/rig103.webp, play/art/v53/rig104.webp, play/art/v53/rig105.webp, play/art/v53/rig106.webp, play/art/v53/rig107.webp, play/art/v53/rig108.webp, play/art/v53/rig109.webp, play/art/v53/rig110.webp, play/art/v53/rig111.webp
- 커밋: 26ea50a

## 2026-12-26 01:13 · 모험 수첩 탭 글씨가 금테에 깔리던 것과 위쪽 두 버튼 여백
- 바뀐 곳: 로비와화면틀, 요리몬그림, 본체
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/emblems.css, play/identity53.css, play/index.html
- 커밋: 5572937

## 2026-12-26 01:08 · 새 요리몬 여덟 추가(사마귀, 불곰, 아귀, 고릴라, 코브라, 멧돼지, 산양, 해룡마), 전용 투사체와 필살기, 물 타격 색
- 바뀐 곳: 요리몬그림, 본체, 전투화면
- 따라 확인: 조합과 소환, 소리
- 파일: play/art/fx/shots.webp, play/crown.js, play/data/sys-balance.js, play/finale.js, play/index.html, play/sovereign.js, play/v53-data.js, play/v53-series.js, play/volleys41.js, play/art/fx/finale/107.webp, play/art/fx/finale/108.webp, play/art/fx/finale/109.webp, play/art/fx/finale/110.webp, play/art/fx/finale/111.webp, play/art/fx/finale/112.webp, play/art/fx/finale/113.webp, play/art/fx/finale/114.webp, play/art/v53/107-1-160.webp, play/art/v53/107-1-512.webp, play/art/v53/107-2-160.webp, play/art/v53/107-2-512.webp, play/art/v53/107-3-160.webp, play/art/v53/107-3-512.webp, play/art/v53/107-m1.webp
- 커밋: 46ee46d

## 2026-12-25 23:36 · 새 요리몬 여섯(빙하룡, 신록, 흑봉황, 뇌룡왕 다시 그림, 고대빙하 매머드, 갈비성채 현무 추가), 필살기 여섯, 타격 조각 색
- 바뀐 곳: 요리몬그림, 본체, 전투화면
- 따라 확인: 조합과 소환, 소리
- 파일: play/art/fx/finale/101.webp, play/art/fx/finale/102.webp, play/art/fx/finale/103.webp, play/art/fx/finale/104.webp, play/art/fx/shots.webp, play/art/v53/101-1-160.webp, play/art/v53/101-1-512.webp, play/art/v53/101-2-160.webp, play/art/v53/101-2-512.webp, play/art/v53/101-3-160.webp, play/art/v53/101-3-512.webp, play/art/v53/101-m1.webp, play/art/v53/101-m2.webp, play/art/v53/101-m3.webp, play/art/v53/102-1-160.webp, play/art/v53/102-1-512.webp, play/art/v53/102-2-160.webp, play/art/v53/102-2-512.webp, play/art/v53/102-3-160.webp, play/art/v53/102-3-512.webp, play/art/v53/102-m1.webp, play/art/v53/102-m2.webp, play/art/v53/102-m3.webp, play/art/v53/103-1-160.webp
- 커밋: 71eeb8e

## 2026-12-25 22:43 · 유닛마다 전용 공격 그림 106장, 스킬 색을 겉모습에 맞춤, 새 요리몬 넷, 6성 필살기 넷, 생김새로 등급 조정
- 바뀐 곳: 전투화면, 요리몬그림, 본체, 영웅과성장
- 따라 확인: 소리, 조합과 소환, 상점
- 파일: play/battlefx.js, play/crown.js, play/data/sys-balance.js, play/finale.js, play/index.html, play/sovereign.js, play/sys-core.js, play/v53-data.js, play/v53-series.js, play/volleys41.js, play/art/fx/finale/101.webp, play/art/fx/finale/102.webp, play/art/fx/finale/103.webp, play/art/fx/finale/104.webp, play/art/fx/finale/57.webp, play/art/fx/finale/58.webp, play/art/fx/finale/59.webp, play/art/fx/finale/60.webp, play/art/fx/shots.webp, play/art/v53/101-1-160.webp, play/art/v53/101-1-512.webp, play/art/v53/101-2-160.webp, play/art/v53/101-2-512.webp, play/art/v53/101-3-160.webp
- 커밋: d157471

## 2026-12-25 13:26 · 뽑기권 1장=1마리(수입·가격 1/10), 옛 저장 전환, 교환으로 만든 풀코스도 연회 연출, 옛 띠 컷인 제거
- 바뀐 곳: 영웅과성장, 전투화면, 이야기와모험, 본체, 상점, 로비와화면틀
- 따라 확인: 요리몬그림, 족보연출, 조합과 소환, 소리, 저장
- 파일: play/ads.js, play/daily.js, play/economy.js, play/feedback.js, play/fun2.js, play/hero-grade.js, play/index.html, play/shop.js, play/ui-std.js
- 커밋: 4faaabe

## 2026-12-24 19:45 · 6성 열다섯 마리 모두 전용 필살기 그림(이로써 6·7성 스물다섯 전부)
- 바뀐 곳: 전투화면, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/finale.js, play/index.html, play/art/fx/finale/76.webp, play/art/fx/finale/78.webp, play/art/fx/finale/80.webp, play/art/fx/finale/81.webp, play/art/fx/finale/82.webp, play/art/fx/finale/83.webp, play/art/fx/finale/84.webp, play/art/fx/finale/85.webp, play/art/fx/finale/86.webp, play/art/fx/finale/87.webp, play/art/fx/finale/88.webp, play/art/fx/finale/89.webp, play/art/fx/finale/90.webp
- 커밋: e70cece

## 2026-12-24 19:38 · 7성 열 마리 전부와 6성 둘(77, 79)에 전용 필살기 그림
- 바뀐 곳: 전투화면, 본체, 조합과 소환
- 따라 확인: 소리, 요리몬그림, 족보연출
- 파일: play/art/fx/finale/92.webp, play/art/fx/finale/93.webp, play/art/fx/finale/99.webp, play/finale.js, play/index.html, play/art/fx/finale/100.webp, play/art/fx/finale/77.webp, play/art/fx/finale/79.webp, play/art/fx/finale/91.webp, play/art/fx/finale/94.webp, play/art/fx/finale/95.webp, play/art/fx/finale/96.webp, play/art/fx/finale/97.webp, play/art/fx/finale/98.webp
- 커밋: 766ba04

## 2026-12-24 19:25 · 6·7성 스킬을 크게: 7성 전용 필살기 그림(불사조, 크라켄, 재규어)과 기술 이름, 나머지 6·7성은 이펙트를 키우고 화면 밖으로 잘리지 않게
- 바뀐 곳: 전투화면, 요리몬그림, 본체
- 따라 확인: 소리, 조합과 소환
- 파일: play/battlefx.js, play/crown.js, play/index.html, play/art/fx/finale/92.webp, play/art/fx/finale/93.webp, play/art/fx/finale/99.webp, play/finale.js
- 커밋: e0098c2

## 2026-12-24 19:01 · 풀코스·한상차림·수라상 족보 연출을 상차림으로 새로 만들고, 모든 족보 이름을 화면 한가운데로 옮김
- 바뀐 곳: 족보연출, 본체, 로비와화면틀
- 따라 확인: 조합과 소환, 전투화면
- 파일: play/rankfx.js, play/art/fx/rank/course.webp, play/art/fx/rank/hall.webp, play/art/fx/rank/royal.webp, play/art/fx/rank/spread.webp
- 커밋: cf496ab

## 2026-12-24 18:08 · 조합을 소환 즉시로 되돌리고, 다른 요리몬 그림이 잘려 뜨던 것과 풀코스 족보 연출을 고침
- 바뀐 곳: 본체, 족보연출, 요리몬그림
- 따라 확인: 이야기와모험, 조합과 소환, 로비와화면틀, 전투화면
- 파일: play/index.html, play/rankfx.js, play/turn.js, play/yorimon.js
- 커밋: cf496ab
