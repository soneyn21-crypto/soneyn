# R39 · 원재료 전투 모션

[17개 원본 검수](intake/README.md) · [4×4 배경 분리](rows.png) · [공개판 844](raw-844.png) · [타격 검사](bank-deck.log)

- s16 main 02cba1c, gh-pages f54768d. 기본판 당근 raw3·달걀 raw1, 요리 연구판 감자 raw22, 식재료 덱에서 딸기 raw30까지 네 종류를 표시한다. 슬롯은 식재료 그대로다. 원본 512² 셀의 외곽 연결 흰색만 제거하고 발을 맞춰 128² 네 프레임을 10fps로 재생한다. 0부터 대기 0, 준비 1, 타격 2, 회수 3이다. 기존 판정과 첫 즉발 공격은 유지한다.
- tools/battle-ledger.json을 사용한다. 재빌드할 때 play/guardian-actions.webp와 원본 ZIP 안 raw_ingredients_4x4.webp의 사본을 원본 장부에 적힌 Gemini_Generated_Image_l3kmwwl3kmwwl3km.webp 이름으로 같은 입력 폴더에 둔다. tools/gemini_register.py로 새 경로에 생성하고 play/motions/ASSET_MANIFEST.json과 8개 WebP를 대조한다.
- play/index.html은 검증된 모션의 대기 자세를 사용한다. tools/test_motion_bank.py 및 test_raw_delivery.py는 1·2·3배속 피해 일치, 접촉 시점, 잘못된 해시 대체와 슬롯 분리를 검증한다. 신수 4종의 기존 모션은 유지했다. 복구는 두 브랜치에서 각각 변경 커밋을 역순으로 되돌리고 새 버전을 부여해 검증한다.
- transfer/split.html은 기기 내에서 ZIP을 28MiB 단위로 나누는 선택 도구다. join.py NEW.zip 조각들로 복원 후 인수 검사를 거친다. test_split.py는 33MiB 시험 파일을 브라우저에서 나눠 역순 복원과 누락·중복 검사를 통과했다. R40은 개별 ZIP으로 직접 수령했다.
