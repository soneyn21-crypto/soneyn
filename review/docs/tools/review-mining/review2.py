from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(4500);pg.evaluate("()=>{const M=__D.M();M.tut=1;M.evt1=1;M.tk.n=30;M.tk.g=5;hide();home()}")
    for n,js in [('v1',"deckPanel(0)"),('v2',"codexPanel('u')"),('v3',"towerPanel()"),('v4',"themePanel()")]:
        pg.evaluate("()=>{hide();home();"+js+"}");pg.wait_for_timeout(350);pg.screenshot(path='/tmp/%s.png'%n)
    pg.evaluate("()=>{hide();home();gachaPanel()}");pg.wait_for_timeout(300);pg.click('#gn10');pg.wait_for_timeout(3400);pg.screenshot(path='/tmp/v5.png')
    pg.evaluate("()=>{hide();home();newTower();HOME.classList.remove('on');state='play';paused=false;speed=1;calcBuffs();const G=__G();G.coins=3000;for(let i=0;i<12;i++)__D.summon();G.wt=0}");pg.evaluate("()=>__D.step(200,1/30)");pg.screenshot(path='/tmp/v6.png')
    pg.evaluate("()=>{const G=__G();G.mons.forEach(m=>m.hp=0);}");pg.evaluate("()=>__D.step(30,1/30)");pg.screenshot(path='/tmp/v7.png')
    print(errs);b.close()
