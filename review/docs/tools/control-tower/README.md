# 컨트롤타워 PC 이전·재설치 체크리스트 (2026-12-10)
작업물은 GitHub(nyam-ops·nyamnyam)와 ChatGPT·Arena 계정(클라우드)에 있음. PC에만 있는 것:
1. 크롬 로그인: ChatGPT, Arena(arena.ai), Gemini, GitHub
2. Claude in Chrome 확장 + Claude 데스크톱 앱 로그인(컴퓨터 연결), Downloads 폴더 연결(결과 수거 경로)
3. 크롬 localStorage(chatgpt.com): __Q 대기열, __PSRC 전송 코드 → 아래 코드로 복구
4. 앱 서명 키(keystore): GitHub에 올리면 안 됨 → 반드시 USB 등 별도 백업 후 새 PC로 옮길 것
5. 절전·자동 재부팅 끄기

## __PSRC 복구 (chatgpt.com 페이지 콘솔/JS에서 1회)
localStorage.setItem('__PSRC', `(async()=>{await new Promise(r=>setTimeout(r,4000));const id=location.pathname.split('/c/')[1];let Q=JSON.parse(localStorage.getItem('__Q')||'[]');const mine=Q.filter(x=>x[0]===id);if(!mine.length)return 'none';if(document.querySelector('button[aria-label="중지"],[data-testid="stop-button"]'))return 'busy';const ed=document.querySelector('div.ProseMirror');if(!ed)return 'noed';ed.focus();document.execCommand('insertText',false,mine.map(x=>x[1]).join('\\n\\n---\\n\\n'));await new Promise(r=>setTimeout(r,1200));const b=document.querySelector('button[aria-label="보내기"],[data-testid="send-button"]');if(!b)return 'nobtn';b.click();Q=Q.filter(x=>x[0]!==id);localStorage.setItem('__Q',JSON.stringify(Q));return 'sent; left '+Q.map(x=>x[0].slice(0,8))})()`)
