# T008 기존 play 요리몬 고해상도 복구 R07

대표 실플레이 화질/화풍 불일치 수정. 승인된 기존 원화 재추출, 재제작 없음. 15계열 45프레임 256×256; WebP 256×768, 3단계 수직 배치, 안전 여백 35px 이상. 달걀은 원본 가장자리 접촉 위험으로 기존 아트 유지, 나머지 14계열 42프레임만 연결. 픽셀 스킨·저장·경제·레시피·전투 수치 변경 없음. 확장 레시피 모드 범위 유지.

## 실제 원격 실물
- main ec1d9e7e4bba6db1935fb66af82a9f4221e2fae6
- gh-pages 5a54ef6cb7041eb169f2caa00cddfda4714a1b31
- actors.js b253f3c58ea63b0f19cace717ab204a4af70860a / index.html c80826a993c9b6de315fd0afa79d7dbbcc0ac2c8
- 양쪽 원격 파일 14/14 Git blob 일치. 기존 preview Pages workflow 해당 SHA completed/success. 실기 플레이 및 독립 검수 미확인.
- [실제 play 소스](https://github.com/soneyn21-crypto/nyamnyam/tree/5a54ef6cb7041eb169f2caa00cddfda4714a1b31/play)

## 가공본 장부
| play 경로 | SHA256 | bytes |
|---|---|---:|
| evo-hq-r07-roastCarrot.webp | 34cc07d6f2dd4c143f9b43f1773ef511223e3eac259f4d76142e2a50670e6145 | 53786 |
| evo-hq-r07-steak.webp | cb2e03dbee9926be7de8b19f457bf884794f5366af47eaee4a1c270199c30254 | 48808 |
| evo-hq-r07-grilledFish.webp | 2f01dd2dbe85b3153720cb67d64961c698befe33c8145860343faf6082ec7d9e | 61158 |
| evo-hq-r07-riceBowl.webp | 83df5a17bf0364f6255e84c2b0bf87085a545cb5708e52c9c6b5de253c4ff72b | 55206 |
| evo-hq-r07-onionRoast.webp | fbc69bbeea7d08e1d1bd529fa398bca2c732c4c9fe16b24622819d02e6b46979 | 52846 |
| evo-hq-r07-tomatoSoup.webp | a1d954b568c434856ba12663904dbe38c087c72f0cd8be20c7a824787f13c3d5 | 48508 |
| evo-hq-r07-seaweedRoll.webp | b1c6eb4b5632dc57948e914c18d59b868747b2310eb5bbbd14e8ce85f023d44c | 49196 |
| evo-hq-r07-grilledTteok.webp | 1525f8a8fb24b87c538047a1013f5b644dc9c26c2f619b8dcd2b2eeeae95a591 | 52668 |
| evo-hq-r07-curryStew.webp | 99a0d87a71d15e413d2a8c429f960eee516810175ef3df6ff8fd97ef567ba745 | 50070 |
| evo-hq-r07-salmonGrill.webp | 38483840b5debb94e5ff4c305bfb2d45c41a7e2a2d3b6df4dcbce7d43a8fcafe | 38100 |
| evo-hq-r07-ramen.webp | cfc38e31b10630e62f600eee6f59d808c1d0e95d8654b870ae01e17b7bf310cc | 50856 |
| evo-hq-r07-pantry24.webp | c67655cf2cd5b57bee1c763f194c2b5ee7383f93fee822b0fe3cc770e96d80ec | 56712 |
| evo-hq-r07-pantry27.webp | 24f90efcefbf066d067d655fe1fc8b08e77dd21e3c8b96e9a7a4c5ffc17ba54e | 52004 |
| evo-hq-r07-pudding.webp | c3ab8fedb6abdf5de16ba3c0821827b7eca4285f2d9636aef4996e7c8c9af36d | 52240 |

## 검수
- 가공 파일 15/15 WebP 재개봉, 알파 여백 45/45, 밝고 어두운 배경 및 60/120px 축소 비교.
- 각 브랜치 현재 소스에 고유 앵커만 삽입, 1,071개 표시/이름/비대상 보존 검사, 인라인 script 3개 구문 검사. force 없음, 최신 SHA lease 사용.
- 이전 프레임 드로잉 모션은 이번 변경에서 통합하지 않음. 일부 원화에 연결된 효과는 보존.
- 기존 04 지적 재료 미리보기 오표시도 함께 수정.
- 다음: 기존 04/08 원화·모션, 11-2 통합 및 13-2 독립 QA에서 실제 소환·합성·등급·해상도·모션 검수. 미등록 발신자 mailbox 생성 안 함. 실제 ACK 및 실기 완료로 간주하지 않음.
