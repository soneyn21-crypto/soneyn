# 이야기·병원을 빨리감기로 끝까지. 조작 순간마다 사진
import asyncio,sys,time,glob,os
from playwright.async_api import async_playwright
from PIL import Image
W,H=int(sys.argv[1]),int(sys.argv[2]);ids=sys.argv[3].split(',');tag=sys.argv[4];SP=6
FAST="""(()=>{const k=%d,st=setTimeout,si=setInterval,d0=Date.now(),dn=Date.now.bind(Date);window.setTimeout=(f,t,...a)=>st(f,(t||0)/k,...a);window.setInterval=(f,t,...a)=>si(f,Math.max(4,(t||0)/k),...a);Date.now=()=>d0+(dn()-d0)*k;window.__nomis=1})()"""%SP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();cx=await b.new_context(viewport={'width':W,'height':H},has_touch=True);pg=await cx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.add_init_script(FAST);await pg.goto('file:///home/claude/play/index.html');await pg.wait_for_timeout(2000);await pg.evaluate("document.getElementById('go').click()");await pg.wait_for_timeout(300)
    for gg in ids:
      g,_,hc=gg.partition(':')
      if hc: await pg.evaluate(f"window.__hc={hc}")
      await pg.evaluate("document.querySelectorAll('.conf,.cf,canvas.conf').forEach(e=>e.remove())");er.clear();await pg.evaluate(f"__dbg.S.clear={{}};__dbg.open('{g}')");F=[];t0=time.time();last='';ok=False;lt=time.time()
      while time.time()-t0<70:
        await pg.wait_for_timeout(60)
        if await pg.evaluate("document.getElementById('win').classList.contains('on')"): ok=True;break
        q=await pg.evaluate("""()=>{const S=document.getElementById('stage'),lk=S.querySelector('.cnlock');if(lk&&lk.style.display!=='none')return null;const c=e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width,r.height]};
          const tx=(S.querySelector('.cncap .cnt span')||{}).textContent||'';const tg=S.querySelector('.cntgt');if(tg)return{m:'torch',a:c(tg),tx};
          const a=[...S.querySelectorAll('.cnhot,.cne.todo,.cna.todo')].filter(e=>e.getClientRects().length);if(!a.length)return null;const e=a[0];return{m:e.dataset.m||'pick',a:c(e),b:e.cnT?c(e.cnT):null,tx,n:a.length}}""")
        if not q:
          if time.time()-lt>12: break
          continue
        lt=time.time();key=q['m']+q['tx']
        if key!=last:
          last=key;await pg.wait_for_timeout(170);f=f'/tmp/st_{tag}_{g}{hc}_{len(F)}.jpg';await pg.screenshot(path=f,type='jpeg',quality=80);F.append(f)
          x,y,w,h=q['a']
          if x<0 or y<0 or x>W or y>H or x-w/2<-w*.35 or x+w/2>W+w*.35 or y+h/2>H+h*.3: print('  밖',g,q)
        x,y,w,h=q['a']
        if q['m'] in('tap','pick'): await pg.mouse.click(x,y)
        elif q['m']=='hold':
          await pg.mouse.move(x,y);await pg.mouse.down();await pg.wait_for_timeout(700);await pg.mouse.up()
        elif q['m']=='drag' and q['b']:
          await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(q['b'][0],q['b'][1],steps=5);await pg.mouse.up()
        elif q['m']=='torch':
          await pg.mouse.move(x-60,y);
          for i in range(16): await pg.mouse.move(x+(i%3),y)
        else:
          await pg.mouse.move(x,y);await pg.mouse.down()
          for i in range(24): await pg.mouse.move(x+w*.4*(1 if i%2 else -1),y+(i%5-2)*h*.08,steps=2)
          await pg.mouse.up()
      print(g+hc,'완료' if ok else '못끝냄 '+last,len(F),'장',round(time.time()-t0),er[:3],flush=True)
      if not ok: await pg.screenshot(path=f'/tmp/stfail_{g}{hc}.jpg',type='jpeg')
      if F:
        k=8 if W<H else 4;w=1900//k;h=int(w*H/W);P=Image.new('RGB',(k*w,-(-len(F)//k)*h))
        for i,f in enumerate(F): P.paste(Image.open(f).resize((w-4,h-4)),((i%k)*w,(i//k)*h))
        P.save(f'/tmp/sts_{tag}_{g}{hc}.jpg',quality=80)
    await b.close()
asyncio.run(main())
