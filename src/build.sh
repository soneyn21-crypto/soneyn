#!/bin/sh
cd /home/claude && python3 -c "
import re
b=open('main.html').read().replace('<!--FONT-->',open('font.css').read()).replace('/*ART*/',open('art.js').read()).replace('/*COOK*/',open('cook.js').read()+open('up.js').read()+open('info.js').read()).replace('/*CARE*/',open('care.js').read()).replace('/*MORE*/',open('more.js').read()).replace('/*FUN*/',open('fun.js').read()).replace('/*TALE*/',open('tale.js').read()).replace('/*PICS*/',open('pics.js').read()).replace('/*CHARS*/',open('chars.js').read()).replace('/*NEW*/',open('new.js').read()+open('cine.js').read()).replace('/*AUD*/',open('audio.js').read()).replace('/*SPR*/',open('spr.js').read()+open('spr2.js').read()+open('spr3.js').read()).replace('/*SK*/',open('sk.js').read()).replace('/*EMJ*/',open('emj.js').read()).replace('/*HOUSE*/',open('house.js').read())
open('play/index.html','w').write(b);open('/tmp/b.js','w').write(re.findall(r'<script>(.*?)</script>',b,re.S)[-1])" && node --check /tmp/b.js && echo built
