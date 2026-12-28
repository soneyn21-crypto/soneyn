# 업무 분담 — 웹 Claude(기존 대화) ↔ 프로젝트 Claude(새 프로젝트)

2026-12-13 23:30 대표 지시: "너 혼자 힘들어 보여서 프로젝트 하나 열어서 업무 시켜놨으니까 걔랑 서로 업무 안 겹치게 잘 나눠서 일해."
이 파일이 두 Claude의 분담 기준. 새 작업을 시작하기 전에 여기서 담당을 확인하고, 맡는 쪽이 자기 이름을 적고 커밋한다(먼저 적은 쪽이 담당). 끝나면 [완료]로 바꾼다.

## 공통 규칙
- 게임 저장소 soneyn21-crypto/nyamnyam: play/ 만. 루트 공개판·app/·beta/ 금지. push 전 fetch+rebase, -f 금지.
- 저장 키 nyamnyam.play.* 유지, localStorage.clear·캐시 전체 삭제 금지.
- 이미지 = Arena 우선, 기능 = Codex 우선. Claude는 주문·검수·반영.
- 판정 기준 = 유저 체감(보이고·들리고·숫자로 확인되는가). 전후 플레이 화면 없이 통과 금지.
- 같은 파일을 동시에 고치지 않도록, 직접 코드 수정은 아래 '파일 잠금'에 적고 한다.

## 프로젝트 Claude 담당 (23:31 대표 확인 후 확정)
- 사운드 전체: 출처 미확인 46개 교체 + 웹 Claude가 넣은 play/s/px(Pixabay 37개) 연결·선별. Codex sound-match 스레드 결과도 프로젝트 Claude가 이어받아 검수(겹치면 프로젝트 Claude 기준).
- 권리 미확인 에셋 657건 정리(출시 차단 요소): 교체 후보·삭제 목록. 단 그림 교체는 Arena로 새로 그리는 쪽이 원칙(픽셀아트 팩은 그림체 불일치로 보류).
- 무료 자료 사이트 큐레이션(Kenney, OpenGameArt, itch.io 등) — 이펙트·UI·모션 기법.
- 출시 목록·플레이스토어 일정 관리.
- 대표 지시 요약: library/00_스튜디오_운영/웹Claude_대표지시요약_20261213.md 먼저 읽기.

## UI 디자인 주의
- 웹 Claude가 Codex에 이미 발주: codex/card-fit(카드·전체 창 전수점검·공통 컴포넌트·덱 제거·맵 키우기), codex/ui-art(art/ui 키트 적용). 프로젝트 Claude는 같은 화면을 따로 다시 만들지 말고, 이 두 PR의 '필요 에셋 목록'을 받아 Arena 발주·검수를 맡거나 PR 리뷰를 맡을 것.

## 웹 Claude 담당 (진행 중)
- Arena 상시 가동·회수·잘라 넣기: 진화 시트 6장(쿵푸 actor 요리몬 24종 교체), 음흉한 조커 딜러 포즈, 몬스터·보스 걷기/공격 모션 시트
- Codex 스레드 관리(이미 발주한 것): auto-merge, board-drag+미반영검수, reveal-fx(조커 딜러·등급 연출), meeting-fixes(난이도), ui-art, trailer-fullscreen, 시나리오 바이블+장기 로드맵, card-fit(카드·전체 UI·덱 제거·맵 키우기), all-recipes, joker-feel(조커 체감·밸런스), sound-match(컨셉·스킬·사운드·BGM)
- (사운드는 프로젝트 Claude로 이관)

## 프로젝트 Claude 담당 후보 (가져가면 이름 적기)
- [ ] 폭식 대작전 재작업: GPT 기획안(12/10 대표 채택 "먹고 커지며 쫓아오던 적을 역으로 제압", MCT4 3컷 시안) 찾기 → 조이스틱 조작·모션·완성도 기획 → Codex 발주
- [ ] Codex PR 리뷰·테스트·머지(웹 Claude가 발주한 PR들 중 완료된 것부터) — 가져가면 어떤 PR인지 적기
- [ ] 영웅 스토리 삽화 Arena 발주(시나리오 바이블 기준)
- [ ] 맵 배경 재작업 Arena 발주(지역별, 장기 로드맵 지역과 매칭)
- [ ] 트레일러(롤·메이플 수준) 키아트·콘티
- [ ] 평론 회의(Arena) 진행 및 지적사항 목록화
- [ ] AetherAI 무료 에셋 큐레이션(픽셀 스킨은 현재 숨김)
- [ ] UI/UX 22개 항목 점검표 진단

## 파일 잠금 (직접 코드 수정 시)
- 웹 Claude 00:08~: codex/meeting-fixes, joker-feel, card-fit, reveal-fx, ui-art 브랜치를 main에 병합 중(play/index.html·ui-std·battle 관련). 이 브랜치들은 프로젝트 Claude가 따로 병합하지 말 것.

## 기록
- 23:30 웹 Claude 작성.
