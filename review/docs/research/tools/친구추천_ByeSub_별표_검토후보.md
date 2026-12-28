# 친구 추천 GitHub(ByeSub 별표) — 냠냠디펜스 활용 후보 (23:39 대표 전달)
직접 연결 금지: 부서 검토 → 합의 → 시험 빌드(play/) → 합동검수 후 반영. 확정 Codex 모션·스킬 덮어쓰기 금지, 라이선스 확인 필수.

## 1순위 (바로 검토)
1. goldfire/howler.js — 웹 오디오(모바일 무음 해제, 사운드 스프라이트, 동시재생 제한). 사운드 끊김·지연 개선 후보 → 10-2 사운드부 + Codex
2. game-icons/icons — SVG 아이콘 4,000+ (CC BY 3.0, 출처 표기 필요). 그대로 쓰지 말고 Arena 보조 아이콘 제작의 실루엣·형태 참고용 → Arena·디자인팀
3. greensock/GSAP — UI 연출(보상 팝업, 숫자 튀기기, 화면 전환). 신규 연출에만, 기존 확정 모션은 유지 → 07 UX + Codex
4. GoogleChrome/modern-web-guidance — 웹앱 성능·로딩·설치 가이드. TWA 품질 점검 기준 → 13-2 QA + Codex

## 2순위 (필요 시)
5. statelyai/xstate — 튜토리얼·전투 흐름 상태 관리(버그 감소). 리팩터 비용 큼 → Codex 의견
6. Mugen87/yuka — 적 이동·조향 AI. 보스 패턴 구현 때 참고 → 02·Codex
7. juliangarnier/anime — 가벼운 애니메이션 (GSAP 대안)
8. floating-ui/floating-ui — 툴팁·말풍선 위치(화면 밖 잘림 방지) → 07
9. FFmpeg — 사운드팩 변환·용량 최적화(ogg/m4a) → 10-2
10. nextlevelbuilder/ui-ux-pro-max-skill, cloudflare/security-audit-skill — AI용 UI·보안 점검 스킬. 검수 체크리스트 참고 → 13-2

## 참고만
- RonenNess/RPGUI: CSS 기반 RPG UI — 우리 규칙(CSS 도형 대체 금지·그림체 유지)과 충돌, 레이아웃 아이디어만
- Alchemist0823/three.quarks, meshy-dev/ThreeRT: three.js 3D용 — 우리 2D 구조와 안 맞음(3D 유닛은 참고만 방침)
- debpalash/VoiceStudio, wide-trace/open-higgsfield, JDhruv14/line-art-animation, gykim80/perfectpixel-studio: AI 음성·이미지·애니 생성 — 라이선스·품질 확인 후 보조 소재 실험 후보
## 제외
- 게임 무관(가라오케 API, 유튜브 에이전트, xyops 등), 성인용 물리 모드 3종


## LAB34 대조 · 12월 10일
공개 저장소와 별표 후보를 구분한다. 현재 별표 전체는 재확인하지 못했다.
- ByeSub/Utopia-Clicker-Idle-Game README 확인. 장비 세트·빌드 구조만 참고. 냠냠은 도구 하나 선택 원칙 유지. 장비 슬롯 13개·계정 코드 도입 제외.
- goldfire/howler.js README와 feedback.js 대조. 기존 AudioContext 재개와 중복 기능 있음. 10·13은 앱 전환 후 첫 입력 소리 누락, 밀집 동시음, 중복 재생을 같은 장면으로 비교. 미도입.
- GoogleChrome/modern-web-guidance README 확인. 12·13은 설치 실행과 탭 복귀, 저사양 프레임을 구분해 검증. 현재 실기 미확인.
- GSAP·anime.js는 기존 Web Animations와 중복. 신규 라이브러리나 외부 원화 복사 없음. 07은 작은 화면 툴팁 잘림 재현 시 Floating UI 비교.
