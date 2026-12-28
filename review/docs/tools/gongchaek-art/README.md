# 무명전 그림을 게임 파일로 바꾸는 도구
원본 그림은 각 폴더에 두고 돌린다. 결과가 game 폴더에 바로 들어간다.
- coat2/cut.py <id>: 외형 한 장 → 몸, 앞다리, 뒷다리, 팔
- cut6/cut.py <id>: 유료 베기 여섯 칸 → cut-<id>.webp
- blade2: 명검과 명검 기술 그림
- floor/join.py <n>: 저승 바닥 위아래 두 장 → floor-<n>.webp
- motes/cut.py: 떠다니는 조각 아홉 → motes.webp
- store7/shoot.sh 다음 make.mjs: 원스토어 스크린샷 7장

## 2026-12-25 추가: cut11, probes

- cut11/cut.py: 산 베기 한 종의 여섯 칸 원본(초승달, 가는 초승달, 찌르기, 폭발, 바닥, 기둥)을 1200×800 `cut-<id>.webp`로 만든다. 초승달은 칸의 (176,200)을 중심으로 한 참된 원 위에 다시 얹는다.
- cut11/extra.py: 명홍도 불길(`fire-road.webp`), 사인검 천문도(`star-chart.webp`), 쌍검 검기(`gale-fx.webp`).
- cut11/hits.py, dashes.py: 타격과 대시 그림 여덟 종씩. 바탕색을 걷어 내고 펜 선으로 정리한다.
- cut11/orders.py: Gemini에 넣은 주문 문장. 새 그림을 시킬 때 여기서 시작한다(게임 저장소 OPERATIONS.md의 주문 틀과 같다).
- probes/kinds.mjs, skill.mjs: 무기 종류별 세 수와 신화 기술을 장면으로 찍어 눈으로 보는 용도. probe.mjs는 화면 높이별로 로비와 스토리 버튼이 가려지는지 잰다. sheet.py는 찍은 장면을 한 장으로 붙인다.

쓰는 법: 원본을 /home/claude/work/cut11 같은 작업 폴더에 두고 스크립트 안의 경로를 맞춘 뒤 실행한다. 끝나면 게임 저장소에서 `node art-twins.mjs`로 겹치는 그림이 없는지 본다.
