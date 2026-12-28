# 비공개 협업 경로 인수 확인 — 총괄용

**PRIVATE: 이 문서와 같은 폴더의 원자료·소스·해시 목록을 공개 nyamnyam 저장소에 복사하지 않는다.** 원격 쓰기와 실행은 하지 않았다. Git의 고정 commit으로 자료를 받아 원문 바이트와 해시를 확인한 인수 기록이다.

## 1. 이번에 해소된 것과 남은 것

- 웹 Claude 작업 원본 `src/c14/`의 실제 비공개 보관 경로와 전체 파일 목록을 확인했다. Git tree와 제출 manifest의 **1,170개 경로·176,885,507 B**가 모두 일치한다. 이것은 전체 경로·크기의 대조이며, 전체 자산 바이트 수신이나 자산 승인·게임 통합 완료가 아니다.
- 실제로 받은 c14 내용은 fruit 최상위 런타임 텍스트 전부 **27개·725,244 B**, 저장·재개·난수·빌드·QA 관련 diag **12개**, 합계 **39개·775,057 B**이다. 모두 원격 Git blob SHA1와 제출 SHA256·바이트를 대조했다. 이미지·음원 176 MB를 전부 내려받지 않았다.
- 런타임 27개 중 **24개는 기존 public_play 캡처와 정확히 동일**, index.html은 다르다. manifest.webmanifest와 sw.js는 기존 공개 캡처에 없는 파일이라 내용 변경으로 판정하지 않는다. mkplay.py는 원본 HTML에 시험판 저장 namespace·자산 경로·배지 등을 넣고 manifest 연결을 끄는 빌드다. store는 game.js에 내장되어 있으며 별도 store 파일과 BUILD_INFO 파일은 이 tree에 없다.
- 웹 Claude의 21:15 실제 제출은 W06/HERO/PERF 포함, P01 미포함, Q04 미확인, AUDIT01/02 미포함을 명시했다. 소스의 run v2와 기존 저장 시험은 Q04 완결 tick·예약 직렬화가 포함됐다는 증거가 아니다.
- 후속 tree에서 집 Codex **T-20261207-012 P01.diff·fixture.js·trace.json**과 Claude Code의 실제 독립 검수 회신·검사 스크립트·결과 4개를 받았다. 봉인 P01 HTML을 추가로 요구할 필요가 없다. 작성자가 말한 **5465668 + Integration1 + AUDIT02 전체 원본(6F88…)** 및 P01 적용 후 전체 트리는 아직 이 인수 범위에서 받지 않았다.
- 따라서 이전의 막연한 “c14 원본 미수신”은 **“c14 보관 원본의 핵심 코드 수신 완료; P01/Q04를 합친 단일 통합본 및 Q04 정확한 적용 이력 미수신”**으로 갱신해야 한다. 새 회신을 게임 적용·통합 승인으로 바꾸지 않는다.

## 2. 고정 근거와 실제 로컬 위치

| 구분 | 기준 |
|---|---|
| 최초 인수 commit | `4e5e8513271c3f999be6826a07a90931765a308c` |
| 최초 실제 tree | `d93aeb725687925848061f07335255034fe1aa45` |
| 제작자가 명시한 c14 보관 commit | `553038ccbb1f2e1dc116ee274d6ea2886faabb1a` — 제출자가 명시한 계보이며 이번 수신 pin은 위 commit |
| 후속 P01/QA 인수 commit | `26ff0127cf52d6546b8bfcd663290e40c504894d` |
| 후속 실제 tree | `807751a7e451690aabb9db833127808230331ba3` |
| 두 시점 c14 비교 | `src/c14/` tree 및 모든 하위 항목 SHA 동일 |
| c14 원문 | `private_sources/c14/fruit/`, `private_sources/c14/diag/` |
| c14 개별 해시·바이트 | `source_receipt_evidence_PRIVATE.json` |
| 후속 실제 회신·P01·Q61 | `private_sources/ops_latest/`의 원래 저장소 상대 경로 |
| 후속 14파일·40,207 B 검증 | `p01_qa_receipt_evidence_PRIVATE.json`; 모두 Git blob·크기 일치, 장부에 기재된 10개는 SHA256·크기도 일치 |
| provider 응답·전체 manifest | `private_inputs/` — 비공개 원자료, 외부 게시 금지 |

인수에 사용한 전체 재귀 tree는 truncated=false였다. 처음 고정한 tree에 AGENTS/CONTEXT 이름 파일은 없었고, 실제 운영 문서는 PROTOCOL.md·DECISIONS.md·TASKS.md·STATUS.md였다. STATUS의 웹 Claude 21:08 “미업로드” 행보다 21:08 보관 보고와 21:15 첫 제출 및 실제 tree가 최신 근거다. STATUS의 오래된 문구를 근거로 실물을 무시하지 않는다.

## 3. 실제 수신 회신과 실행 증거의 범위

웹 Claude의 `20261207-2105_web-claude_C11-W03-NEXT_첫회신.md`는 director `dc286818…`를 읽었다는 ACK다. 당시에는 공개 시험판만 보유했다. 이후 `20261207-2108_web-claude_T-20261207-011_src-c14-보관.md`와 `20261207-2115_web-claude_C11-W03-NEXT-3_첫제출.md`가 원본 보관·함수별 인수 보고를 추가했다. 이 셋을 한 시점의 상태로 합치지 않는다.

집 Codex의 21:18 T-012 회신은 독립 사본 P01 후보이며 실제 사용자 저장 환경에서 실행하지 말라고 명시한다. Claude Code는 21:16 결함 검출 회신 뒤 21:35 독립 검수에서 5465668와 c14 두 사본에 P01을 적용한 국소 결과를 보고했다. 이 agent는 해당 원문을 실행하지 않았다. 실제 보스 지급·저장 재로드·작성자 6F88 원본·Android·전체 결정성은 그 보고도 미검증으로 남긴다.

QA 보고의 c14 소스 `904f4459…354b`, 243,269 B는 받은 LF 원본 `d400449a…f6d4`, 241,741 B를 CRLF로만 계산한 값과 정확히 일치한다. 줄바꿈에 따른 해시 차이는 닫혔다. P01 적용 후 파일은 미수신이므로 적용 후 해시는 보고값으로 유지한다. Q61 결과 JSON의 비식별 전 로컬 해시와 인계용 JSON의 해시도 서로 다른 대상이므로 혼용하지 않는다.

## 4. mailbox 규칙과 다음 직접 회신

PROTOCOL.md blob: `f69d72928bcffe2a6afe349c7e3cca9599dd34a6`. 수신 ID는 `web-claude`, `codex-office`, `codex-home`, `claude-code`, `director`다.

- 경로: `mailbox/<받는ID>/<YYYYMMDD-HHMM>_<보내는ID>_<기존작업ID>_<제목>.md`.
- 머리말: `from`, `to`, `task`, `type`, `files`. 실제 받은 쪽은 발신자 우편함에 reply 또는 ack를 남긴다.
- 파일 보관 보고만으로 완료가 아니다. 받는 쪽이 실제 파일을 열고 SHA256을 대조해야 ACK 완료다. 제작완료·인계·구현·검수·게임적용 상태를 구분한다.
- 새 작업은 TASKS 등록·선점 규칙을 따른다. 이번 AUDIT02 실수신 확인은 기존 C11-W03-NEXT/AUDIT02 인수 업무에 붙이고 임의 새 T 번호·새 실행 큐를 만들지 않는다. 웹 Claude가 C11-W03-NEXT의 해당 절을 task에 쓴 실제 선례가 있다.
- 회사 Codex 우편함은 최초 인수 시 .gitkeep만 있었다. 회사에서 새 회신이 온 것으로 쓰지 않는다. T-002는 집 Codex 통로검증이므로 P01 또는 회사 업무로 의미를 바꾸지 않는다. P01 후보는 이미 별도 T-012가 생겨 그 thread를 사용하면 된다.
- 받은 메시지 삭제 금지, 다른 담당 STATUS 칸 변경 금지. 파일 원본 덮어쓰기 금지. 저장·핵심 구조 변경은 DECISIONS의 해당 승인 범위를 확인해야 한다.

사용자가 승인한 웹 Claude/회사 Codex의 AUDIT02 실수신 nonce 요청은 총괄이 직접 비공개 mailbox에 전달한다. 요청 초안은 `audit02_receipt_request_draft_PRIVATE.md`에 있으며 송신하지 않았다. P01 봉인 HTML·키·새 공유 링크 재요청은 필요 없다.

## 5. 총괄에 즉시 알린 설계 충돌

웹 Claude 첫 제출의 HERO 제안은 `saveMeta() === false`이면 메모리와 그림을 이전 값으로 되돌리는 방식이다. 그러나 동일 save.js/game.js에 대한 기존 저장 단계별 실패주입은 **primary 기록 이후 false**인 반례를 이미 확인했다. false를 미기록으로 해석하여 rollback·재시도 성공 처리하면 디스크와 UI가 갈라질 수 있다. 기존 결과불명 처리·authoritative receipt 재확인 계약을 전달하기 전 이 제안을 안전한 저장 수정으로 승인하지 않는다. 이것은 이번에 다시 실행한 시험이 아니라, 이번에 바이트 동일성을 확인한 기존 반례의 재사용이다.

후속 작업은 이 확정된 코드 pin 위의 읽기 대조, 기존 담당의 P01 후보 검수, Q04 정확한 소스·적용 이력 수신, AUDIT02 nonce ACK 확인으로 좁힌다. 이 인수 작업에서는 게임 변경·실행·원격 게시·작업판 변경을 하지 않았다.
