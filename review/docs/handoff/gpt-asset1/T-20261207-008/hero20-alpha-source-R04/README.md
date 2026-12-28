# T008 / 05 Hero20 source alpha R04 — HOLD
2026-12-09 KST. 기존 1505 Hero20 및 director 원화 추적 업무 후속. 정확한 R2 20장/슬롯표 미확보로 R03의 실제 원화 crop 2종만 재검수/재가공. R03 ZIP SHA256 cdfbb73b20cf482b9e23dc756fd2f735226a5c627d165f6b4f6817a9d74a993b 대조.
- 여성 창기사 Lv1 195×215, 남성 수호자 Lv2 180×274. 이전 알파 실루엣 2 native px 경계에서 제한 GrabCut 및 국소 foreground/background 혼합 추정. 내부 불변, 불투명 RGB 원화 동일, 512 PNG/무손실 WebP 재개봉 RGBA 동일. bbox 동일. 알파 면적 변화 -0.12%/-0.29%. 배경 근접 경계 제거 99/97픽셀(검출 기준).
- 밝은/어두운/이전 실제 drawBg 재현 배경 3종에서 원화/R03/R04 확대 및 60/70px 직접 대조. 모자, 금속 내부 유지. 확대 시 점상 잔여와 창끝/검/머리/모자 외곽 거칠음 여전; 실제 크기 차이 미미. 최종 품질 통과 아님. 현재 v14+ 실제 캡처 아님.
- 격리 ZIP Hero20_alpha_source_R04.zip 2,559,224B / SHA256 9bbd5fd9a9a7d581a8f9f4493ad19d3d805fc4287391caf066ac09c7eb30bd3b / 20파일 CRC 통과. 실제 PNG/WebP, 비교 3장, 입력 crop/이전 RGBA/배경 및 재현기 포함. GitHub에는 이번 검증·해시 기록만 등록. 바이너리 전송, 수신 및 적용 미확인. 로컬 원본 보존.
- R2 전량 적용 보류 유지. 기존 director/codex-home에게 정확한 20장 RGBA/atlas, 해시, 직업/성별/단계 슬롯표 요청 유지. 08/11 및 13 QA 이후 web-claude 통합. worker 유료 호출 우려로 이번 보류 후보는 web-claude 새 메일 직접 등록하지 않음. 기존 메일 및 총괄 경로 유지. 신규 직업/스킬/외형 재설계/저장/소유/ID 변경 0, u65 취소 유지, 추가 유료 호출·본편 병합·배포 없음.
