# C11 u25 R11 — 실물 제작 증거 / 복구 계약

2026-12-08. T003/C11 기존 범위, gpt-asset2. u25 선인장 건슬링거 g2, 기존 normal hitfx0 cell7만. R4 ZIP의 a/b WebP Git blob이 c14 기준과 일치. 두 원본 모두 cell7 왼쪽에 잘린 중복 모양, 오른쪽에 온전한 본체 모양 존재. 기존 v5-fix HIT에 u25 없음; 최신 Q04/게시 실물 미확인. 본체/발사 cell6/판정/공용 키 유지. 기존 원본 보존.

| tier | 원본 / Git blob | crop (x0,y0,x1,y1 배타) | 원본 알파 bbox (crop 내부) | 배치 / 피벗 |
|---|---|---|---|---|
| a | 1280×640 / 372aea6b104f3eb2aa6dd0c3022ce93585cc941a | 1048,384,1268,568 | 6,15,211,173 | 256×256, (25,49), pivot (128,128) |
| b | 768×384 / 87a0223754a2b924de639141a3bf4f62f065f1ee | 628,230,760,338 | 4,8,128,105 | 160×160, (18,31), pivot (80,80) |

원본 위치 src/c14/fruit/{a,b}/us_u25.webp (R4 내부 www/{a,b}/us_u25.webp). 원본 SHA256 a fd627b817b89a99bfb176b7206783475aa7b867d3ec92853e5954880fd57843b, b 679cd8ff0eef0f6c3a0797c9514de10ae39c77b5c4e5de604ccd1c7728ca418d.

정확한 가공 순서: Pillow Image.open(src).convert('RGBA').crop(box); crop.getchannel('A').getbbox() 대조; crop.crop(bbox); 투명 RGBA 캔버스에 paste(cut, offset), 마스크 인자 없음. 확대/리샘플/색보정 없음. PNG optimize=True, WEBP lossless=True, exact=True, method=6. 아래 SHA256은 실제 파일 바이트 기준이며 다른 인코더에서는 픽셀 일치하더라도 인코딩 해시가 달라질 수 있음.

| 파일 | bytes | SHA256 |
|---|---:|---|
| u25_hit_clean_a_256.png | 43247 | f1030b13edb0f2790873fa7917e91849de2ca9f0ec24dfac8a6541e24272cdb7 |
| u25_hit_clean_a_256.webp | 32342 | 2193a0f74f03e004d0ee98f3fc56ef98fa9669549ff62e15c5ebefaca68d4772 |
| u25_hit_clean_b_160.png | 20644 | 6d6719a55003f9990a34d8ed377b4d97aec5536800f390d0789c58214a0675bd |
| u25_hit_clean_b_160.webp | 16464 | 5345ce4720cc74ba438ab7641111904221a67f689421ab5609142f8b1d0002e9 |

기술: PNG/WebP RGBA 디코드 픽셀 일치 2/2, alpha>0 bbox a(25,49,230,207) b(18,31,142,128), 최소 여백 25/18px. 화면 정면, 회전 불필요. 중심 피벗 추정. 밝고 어두운 배경 128/56/28px 축소 직접 확인, 작은 표시에서 단순 녹색 덩어리로 보일 수 있어 기존 contact 타격 가독성은 실기 재검수. 네이티브4K 아님. 4파일, manifest.json, README.txt를 포함한 실제 NyamNyam_LowerTier_VFX_R11_u25.zip 114290B SHA256 69cd4b89505a2648320665c71a317a155435f9409136b24c2ee25c9f80c04877, ZIP CRC 정상. 비공개 라이브러리 upload AccessDeny, 실물 저장·수신 미완료. 이 문서는 복구 명세/검사 증거이며 ZIP 자체나 ACK가 아니다. 별도 64px 축소 시험은 ZIP에 포함하지 않음. 게임 코드·판정·배포 변경 없음. 새 원본 수신/최신 교정 여부 확인 전 반복 제작 금지.
