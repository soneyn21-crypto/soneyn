from playwright.sync_api import sync_playwright
shots=[]
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True);pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto('http://localhost:8765/index.html');pg.evaluate("()=>localStorage.clear()");pg.reload();pg.wait_for_timeout(700);pg.screenshot(path='/tmp/r00.png')
    pg.wait_for_timeout(4000);pg.screenshot(path='/tmp/r01.png')
    pg.click('#p_주형');pg.wait_for_timeout(600);pg.screenshot(path='/tmp/r02.png')
    pg.click('#x');pg.wait_for_timeout(800);pg.screenshot(path='/tmp/r03.png')
    for name,js in [('r04',"codexPanel('u')"),('r05',"cardPanel('u01','codex')"),('r06',"questPanel()"),('r07',"decoPanel()"),('r08',"miniPanel()"),('r09',"startPanel()"),('r10',"howPanel()"),('r11',"codexPanel('m')"),('r12',"codexPanel('b')")]:
        pg.evaluate("()=>{hide();home();"+js+"}");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/%s.png'%name)
    pg.evaluate("()=>{hide();home()}");pg.evaluate("()=>{store.del(KR());newRun(1);play()}");pg.wait_for_timeout(300)
    pg.evaluate("()=>__D.step(90,1/30)");pg.screenshot(path='/tmp/r13.png')
    pg.evaluate("()=>{for(let i=0;i<4;i++)__D.summon()}");pg.evaluate("()=>__D.step(600,1/30)");pg.screenshot(path='/tmp/r14.png')
    S,OX,OY=pg.evaluate("()=>[S,OX,OY]")
    i=pg.evaluate("()=>__G().cells.findIndex(c=>c)");
    if i>=0:
        x,y=pg.evaluate("i=>cellC(i)",i);pg.touchscreen.tap(OX+x*S,OY+y*S);pg.wait_for_timeout(400);pg.screenshot(path='/tmp/r15.png');pg.evaluate("()=>{hide();paused=false}")
    pg.evaluate("()=>{const G=__G();G.coins=3000;for(let k=0;k<12;k++)__D.summon();G.r=9;G.wt=0;G.phase='wave'}");pg.evaluate("()=>__D.step(240,1/30)");pg.screenshot(path='/tmp/r16.png')
    pg.evaluate("()=>recipePanel()");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/r17.png');pg.evaluate("()=>{hide();paused=false;upgPanel()}");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/r18.png')
    pg.evaluate("()=>{hide();paused=false;endRun(false)}");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/r19.png')
    print(errs[:10]);b.close()
