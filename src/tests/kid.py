# 손가락 안내(HD)만 따라 하는 가상 아이. kid.py W H ids tag [LIM]
import asyncio,sys,time,random,math
from playwright.async_api import async_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);ids=sys.argv[3].split(',');tag=sys.argv[4];LIM=int(sys.argv[5]) if len(sys.argv)>5 else 80;SP=3
FAST="""(()=>{const k=%d,st=setTimeout,si=setInterval,d0=Date.now(),dn=Date.now.bind(Date);window.setTimeout=(f,t,...a)=>st(f,(t||0)/k,...a);window.setInterval=(f,t,...a)=>si(f,Math.max(8,(t||0)/k),...a);Date.now=()=>d0+(dn()-d0)*k;window.__nomis=1;window.__kid=1})()"""%SP
Q="""()=>{const w=document.getElementById('win').classList.contains('on');if(w)return{w};const h=window.__hd&&window.__hd(),S=document.getElementById('stage'),c=e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width,r.height]};
 let f=[...S.querySelectorAll('*')].filter(e=>(e._h||e.onclick||e.onpointerdown)&&e.getClientRects().length&&!e.dataset.lock&&!e.matches('.hstar,.say,.pinfo')).map(e=>[...c(e),(e.className.baseVal??e.className)+'']).filter(r=>r[0]>0&&r[1]>0&&r[0]<innerWidth&&r[1]<innerHeight);
 let gh=null;if(!(h&&h.el.isConnected)){const g=[...S.querySelectorAll('.ghand,.ffh')].filter(e=>e.getClientRects().length).pop();if(g){const P=g.matches('.ffh')?g:g.parentNode;gh={t:'tap',a:c(P),b:null,k:'손|'+(P.className.baseVal??P.className)}}}
 const n=document.querySelector('#cfm.on,.modal.on:not(#win)');
 return{tx:(S.querySelector('.say')||{}).textContent||'',h:h&&h.el.isConnected?{t:h.type,a:c(h.el),b:h.b?[h.b.x,h.b.y]:null,k:(h.el.className.baseVal??h.el.className)+'|'+h.type}:gh,f,n:n?n.id||n.className:null}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();er=[]
    for g in ids:
      cx=await b.new_context(viewport={'width':W,'height':H},has_touch=True);pg=await cx.new_page();er.clear();pg.on('pageerror',lambda e:er.append(str(e)[:160]))
      await pg.add_init_script(FAST);await pg.goto('file:///home/claude/play/index.html');await pg.wait_for_timeout(1500);await pg.evaluate("document.getElementById('go').click()");await pg.wait_for_timeout(200)
      await pg.evaluate(f"__dbg.S.clear={{}};__dbg.S.barn={{carrot:9,potato:9,strawberry:9,tomato:9}};__dbg.open('{g}')")
      t=time.time();ok=False;fb=0;seq=[];rep=0;last=None;nh=time.time();m=pg.mouse
      while time.time()-t<LIM:
        await pg.wait_for_timeout(90);s=await pg.evaluate(Q)
        if s.get('w'): ok=True;break
        h=s['h']
        if h:
          nh=time.time();k=h['k']+s['tx'];rep=rep+1 if k==last else 0;last=k
          if rep==0: seq.append(h['k'][:28])
          x,y,w,hh=h['a'];ty=h['t']
          if ty=='tap' and rep%6==4: ty='hold'
          if ty=='tap' and rep%6==5: ty='rub'
          if h['b']:
            await m.move(x,y);await m.down();await m.move(*h['b'],steps=6)
            if rep>1 and 'mme' not in h['k']:
              for i in range(26): await m.move(h['b'][0]+(20+i*4)*math.cos(i*.8),h['b'][1]+(20+i*3)*math.sin(i*.8))
              await m.move(*h['b'])
            await pg.wait_for_timeout(50);await m.up()
          elif ty=='tap': await m.click(x,y)
          elif ty=='hold': await m.move(x,y);await m.down();await pg.wait_for_timeout(1500);await m.up()
          elif ty in('down','up'):
            d=1 if ty=='down' else -1;await m.move(x,y-d*70);await m.down();await m.move(x,y+d*70,steps=10);await m.up()
          else:
            await m.move(x,y);await m.down()
            for i in range(40):
              r=(.15+.3*(i%10)/10);await m.move(x+w*r*math.cos(i*.7),y+hh*r*math.sin(i*.7))
            await m.up()
        elif time.time()-nh>4 and s['f']:
          fb+=1;nh=time.time()-3.4;f=random.choice(s['f'])
          if fb in(1,8,20): seq.append('?'+f[4][:14]+'('+s['tx'][:18]+')')
          await m.move(f[0],f[1]);await m.down();await m.move(f[0]+random.randint(-60,60),f[1]+random.randint(-40,40),steps=4);await m.up()
      er=[e for e in er if 1];print(('O ' if ok else 'X ')+g,round(time.time()-t),'초','헤맴%d'%fb if fb else '',er[:2] or '', '' if ok and not fb else ' > '.join(seq[-7:]),flush=True)
      if not ok: await pg.screenshot(path=f'/tmp/kid_{tag}_{g}.jpg',type='jpeg')
      await cx.close()
    await b.close()
asyncio.run(main())
