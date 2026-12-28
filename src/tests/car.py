import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();er=[]
    cx=await b.new_context(viewport={'width':390,'height':844},has_touch=True);pg=await cx.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    await pg.add_init_script("window.__nomis=1");await pg.goto('file:///home/claude/play/index.html');await pg.wait_for_timeout(1500);await pg.evaluate("document.getElementById('go').click()")
    await pg.evaluate("__dbg.open('car')");await pg.wait_for_timeout(800);await pg.click('.vp4 button');await pg.wait_for_timeout(1500)
    m=pg.mouse;down=False;lt=''
    for i in range(400):
      s=await pg.evaluate("(()=>{if(document.getElementById('win').classList.contains('on'))return 'win';const f=document.querySelector('.wf4.todo');const t=(document.querySelector('#stage .say')||{}).textContent;if(f){const r=f.getBoundingClientRect();return ['f',r.x+r.width/2,r.y+r.height/2,t]}const p=document.querySelector('.pdl');if(!p)return ['w',0,0,t];const r=p.getBoundingClientRect();return['p',r.x+r.width/2,r.y+r.height/2,t]})()")
      if s=='win': print('WIN',i*.25);break
      if s[3]!=lt: lt=s[3];print(round(i*.25),lt);await pg.screenshot(path=f'/tmp/car_{len(er)}_{i}.png') if 0 else None
      if s[0]=='f':
        await pg.screenshot(path='/tmp/carf.png')
        if down: await m.up();down=False
        await m.click(s[1],s[2])
      elif s[0]=='p' and not down: await m.move(s[1],s[2]);await m.down();down=True
      elif down and i%9==8: await m.up();down=False
      await pg.wait_for_timeout(250)
    print(er);await b.close()
asyncio.run(main())
