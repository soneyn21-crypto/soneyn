# T008 · 카카오톡 인앱 안내 R01 (index-only)
사용자 직접 지시. R03-v13의 실제 200 적용 성공 ACK를 인수. 이 후보는 그 이후 정본 index 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d 전용이며 게임 파일 수정/게시 없음. 11 VIS 후보가 index를 보존한다는 기존 기록과 호환되는 위치이나 최종 합본 실제 검수 별도.

## 동작
- UA /KAKAOTALK/i일 때만 홈의 출발 버튼 바로 뒤에 작고 닫을 수 있는 **인라인 안내**. 고정 오버레이·모달·자동 이동 없음. 기존 출발/이어하기 핸들러, 전투 화면, 로딩 및 pack 후처리 건드리지 않는다. 홈 재생성 때 닫지 않은 안내 한 개만 재부착. 닫으면 현재 문서에서는 다시 표시하지 않는다.
- 버튼의 직접 클릭에만 `kakaotalk://web/openExternal?url=` + encodeURIComponent(공용 기존 링크). 대상은 기존 distribution-audit.md로 확인된 https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF, iframe 내부 URL이나 referrer를 전달하지 않음. 다른 링크로 바뀌면 게시 담당이 명시적으로 갱신해야 한다. OS 기본 외부 브라우저 선택은 카카오톡/OS 동작에 따름. 스킴 차단/실패 시 안내 유지, 카톡 메뉴 수동 외부 열기와 브라우저별 저장 차이 안내. 실제 외부 앱 호출 성공 보장 없음.
- 닫기 키 `fdfbqa2_kakao_external_hint_r01`: 기존 게임 저장과 별개. localStorage 우선 + sessionStorage 보조, 둘 다 막히면 현재 문서 내 닫기 유지. 기존 __PK_MEMSTORE 대체 저장과 경고는 그대로. 메모리/차단 환경에서 재로드 후 영구 기억은 보장하지 않음. 사용자 저장값/재화/계정 키 읽기·변경 없음.
- 44 CSS px 버튼, 줄바꿈 허용. 가로/세로에서 출발·이어하기와 겹치지 않도록 인라인으로 배치했으나 실제 CSS 레이아웃 검수 필요.

## 적용
```
node apply.cjs /verified/r03-v13-unsplit/index.html /work/new-overlay/index.html
```
출력 부모 폴더는 별도로 미리 생성, 출력 index는 없어야 함. SHA256 exact 입력·패치·출력, 단일 삽입 역제거 원본 일치, JS 구문 및 격리시험 검사. 기존 output/다른 index/분할 후처리/재적용 거부. index 1파일만 작성하고 원본 읽기 전용. 게임/다른 runtime 파일과 팩을 복사하거나 수정하지 않음. 빌드 장부·해시 갱신은 게시 담당의 별도 조립 절차.
- input SHA 9d3612c8f5b5fbfd14bf27582691e06e114e45d36ebf4a795831c2c05036cd9d (93783B).
- output SHA c49c54d8d287a73db74faf610cdfaa1de3902e90ac92f4fea29f93cd9886f731 (97381B).
- patch SHA 8300d6612db7c79a68cd9d5f972fffd85b043a253ce66bff191a311c261a94db.
- 실제 원본 재구성 SHA 일치, 독립 body script 1개 삽입 역제거시 전체 원본 일치, pkboot 원문 바이트 동일, 인라인 JS 구문 2/2. 13/13 격리 DOM/Storage/navigation 대역 + 입력 가드 단위 5/5. 실제 브라우저/실기기/CLI 파일 시스템 전체 실행은 미검증.
- 순서: R03 정본 index → 이 1파일 후보 → 기존 내부 장부 갱신 → 기존 선행팩 후처리(split 및 승인된 실패 복구) → web-claude 브라우저 확인. 이미 후처리한 index에 직접 덮지 않음. game.js는 현재 통합자가 선택한 정본 그대로.

## 게시 전 확인
UA Chrome/Safari: 안내 없음. KAKAOTALK UA: 812×375 / 667×375 / 375×812, 출발·이어하기 접근 및 홈→전투→홈, 닫기/재접속, 저장 차단 __PK_MEMSTORE와 기존 경고, 외부 링크 클릭만 전달/실패 시 플레이 가능. 실제 카카오톡 Android/iOS에서 외부 브라우저 열기와 iframe sandbox 가능 여부 확인. 개발자 테스트에서 실제 플레이어 저장을 지우지 않는다. 기존 로딩 속도/선행팩 장애 복구 검수는 기존 담당 그대로. 사용자 추가 결재 없음, 실제 게시/ACK 별도.
