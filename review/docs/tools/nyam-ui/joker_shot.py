# 조커 선택 화면(로키 4장, 긴 설명 카드, 로키 교체·새로고침 단추)을 여러 화면 크기로 찍고 글씨가 칸 밖으로 나가는지 잰다.
# python3 joker_shot.py http://127.0.0.1:8827/play/ /tmp/joker
import sys,json
from shutil import which
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=915,height=412),has_touch=True)
    p.add_init_script("localStorage.setItem('nyamnyam.play.tutorial.v1','done')")
    p.goto(sys.argv[1]);p.wait_for_selector('#boot',state='detached')
    run=p.evaluate
    run("beginGame('solo');if(modal)close();setImpactOption('jokerReveal',false)")
    p.reload();p.wait_for_selector('#boot',state='detached')
    run("beginGame('solo',false,false,1);if(modal)close();player.coins=997;player.wave=4;player.time=108;playing=false")
    ids=sys.argv[3].split(',') if len(sys.argv)>3 else ['winterMarket','marketTicket','doublePermit','cheer']
    for w,h in [(568,320),(640,320),(844,390),(915,422),(1280,591)]:
        p.set_viewport_size(dict(width=w,height=h))
        run("ids=>{if(modal)close();player.chef=makeChef('loki');player.refreshed=false;nextOffer=s=>s.offer;const all=ids.map(i=>JOKERS.find(j=>j.id===i)).filter(Boolean);while(all.length<4)all.push(JOKERS.find(j=>!all.includes(j)));player.offer={event:{id:'wave4',label:'4웨이브 도달'},choices:all};maybeJoker()}",ids)
        p.wait_for_timeout(900)
        out=run("""()=>{const bad=[];for(const e of document.querySelectorAll('#dialog.jokerchoice button, #dialog.jokerchoice button *')){if(!e.offsetParent)continue;
          if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0)bad.push([e.className||e.tagName,e.textContent.slice(0,24),e.scrollWidth,e.clientWidth]);}
          for(const b of document.querySelectorAll('#dialog.jokerchoice .jokerUtilityR07')){const r=b.getBoundingClientRect();let m=0;for(const c of b.childNodes){const q=document.createRange();q.selectNodeContents(c);const x=q.getBoundingClientRect();m=Math.max(m,x.right-r.right,r.left-x.left)}if(m>0)bad.push(['util',b.textContent,Math.round(m)])}
          for(const k of document.querySelectorAll('#dialog.jokerchoice .jokerKeyword')){const room=k.clientWidth*.86;for(const sp of k.children){const q=document.createRange();q.selectNodeContents(sp);const w=q.getBoundingClientRect().width;if(w>room+1)bad.push(['desc',sp.textContent,Math.round(w),Math.round(room)])}}
          return bad}""")
        print(w,h,json.dumps(out,ensure_ascii=False))
        p.screenshot(path=f"{sys.argv[2]}-{w}.jpg",type='jpeg',quality=85)
    b.close()
