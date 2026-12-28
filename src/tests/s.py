import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];ids=sys.argv[4].split(',');ms=int(sys.argv[5]) if len(sys.argv)>5 else 2500;mis=len(sys.argv)>6
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();cx=await b.new_context(viewport={'width':W,'height':H},has_touch=True);pg=await cx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
    if not mis: await pg.add_init_script("window.__nomis=1")
    await pg.goto('file:///home/claude/play/index.html');await pg.wait_for_timeout(1500);await pg.evaluate("document.getElementById('go').click()");await pg.wait_for_timeout(400)
    L=ids if ids[0]!='all' else [g for g,n in await pg.evaluate("__dbg.G()")]
    F=[]
    for g in L:
      n=len(er);await pg.evaluate("__dbg.S.clear={};__dbg.S.barn={carrot:9,potato:9,strawberry:9,tomato:9}");await pg.evaluate(f"__dbg.open('{g}')");await pg.wait_for_timeout(ms);f=f'/tmp/s_{tag}_{g}.jpg';await pg.screenshot(path=f,type='jpeg',quality=82);F.append((g,f))
      if len(er)>n: print(g,er[n:])
    await b.close()
    k=6 if W<H else 3;w=1900//k;h=int(w*H/W);per=k*(2 if W<H else 4)
    for s in range(0,len(F),per):
      P=Image.new('RGB',(k*w,-(-len(F[s:s+per])//k)*h))
      for i,(g,f) in enumerate(F[s:s+per]): P.paste(Image.open(f).resize((w-4,h-4)),((i%k)*w,(i//k)*h))
      P.save(f'/tmp/sheet_{tag}_{s//per}.jpg',quality=80)
asyncio.run(main())
