#!/bin/sh
# 작업 폴더의 소스를 soneyn/src 로 복사(백업·저장소 커밋용)
cd /home/claude && mkdir -p soneyn/src && cp main.html font.css *.js build.sh split.py site.py gen_emj.py cut2.py cuts.py cutn.py cutk.py cutj*.py split_sk.py recomp_aud.py hq.py sync_src.sh CLAUDE.md soneyn/src/ 2>/dev/null; rm -f soneyn/src/chars_orig.js soneyn/src/audio_orig.js soneyn/src/sk_orig.js; ls soneyn/src | wc -l; du -sh soneyn/src
