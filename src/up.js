
/* ---------- 받은 그림(12/2 저녁) 반영: 씻기·김밥·쿠키·케이크·도시락 ---------- */
{const st=document.createElement('style');st.textContent=`
.jws{position:absolute;left:50%;aspect-ratio:293/610;transform:translateX(-50%)}
.jsink{position:absolute;left:50%;transform:translateX(-50%);border-radius:30px;background:linear-gradient(#e6edf3,#b9c6d2);box-shadow:inset 0 10px 20px rgba(0,0,0,.15),0 8px 0 #8f9cab}
.jws img{position:absolute;inset:0;width:100%;height:100%;transition:opacity .35s;pointer-events:none}
.jws .tapk{left:13.7%;top:0;width:70.2%;height:33%;aspect-ratio:auto;background:none;border:0;box-shadow:none;border-radius:20px;opacity:1}
.jws .ingw{left:48.8%;top:84%;width:125%;height:36%;border-radius:0}
.jws.rin{animation:jwr .25s 4}@keyframes jwr{50%{transform:translateX(-50%) rotate(2deg)}}
.tapk.jf{left:40.9%;top:-4%;bottom:auto;width:24%;aspect-ratio:209/180;border:0;border-radius:0;box-shadow:none;background:top center/100% auto no-repeat}
.water.jfw::before{display:none}.water.jfw{top:23%;height:41%}
.ingw .bub{transition:transform .8s ease-in,opacity .8s}.ingw .bub.fall{transform:translateY(160%);opacity:0}
.dish.jkd{aspect-ratio:440/350}.dish.jkd img,.dish.jkp img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dish.jkp{aspect-ratio:432/278}.dish.jkp::before{content:"";position:absolute;inset:14% 2% 6%;border-radius:50%;background:#b9c8f5;box-shadow:inset 0 0 0 10px #a9baf0,0 6px 0 #93a6e0}
.kfly{position:fixed;height:14px;border-radius:8px;transform:translate(-50%,-50%);z-index:80;transition:left .45s,top .45s;box-shadow:0 3px 0 rgba(0,0,0,.15);pointer-events:none}
.jkr{width:100%;display:block}.jkr.w2{animation:wig .4s}
.pdl{width:min(20vmin,96px)}
.ckw{position:absolute;left:50%;top:54%;width:min(90vw,62vh,600px);aspect-ratio:4/3;transform:translate(-50%,-50%);touch-action:none}
.ckbd{position:absolute;inset:6% 2%;border-radius:26px;background:linear-gradient(#f0c894,#e2b47c);box-shadow:0 10px 0 #b98a52,inset 0 0 0 6px rgba(255,255,255,.25)}
.ckd{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 40% 35%,#fff6de,#f4dfae);border-radius:50%;box-shadow:inset 0 -8px 0 #e5cd92,0 8px 12px rgba(0,0,0,.18);transition:width .15s,height .15s}
.ckpin{position:absolute;left:50%;top:50%;width:14%;height:78%;transform:translate(-50%,-50%);pointer-events:none;transition:opacity .4s;z-index:4}
.ckpin::before{content:"";position:absolute;left:36%;right:36%;top:-9%;bottom:-9%;background:#c98d5b;border-radius:10px}
.ckpin::after{content:"";position:absolute;inset:6% 0;background:linear-gradient(90deg,#e9b77e,#f6d3a2 45%,#d9a064);border-radius:16px;box-shadow:0 4px 0 rgba(0,0,0,.15)}
.ckt{position:absolute;width:24%;aspect-ratio:1;transform:translate(-50%,-50%);background:none;border:0;padding:0}
.ckt svg{width:100%;height:100%;overflow:visible}.ckt path{fill:rgba(255,255,255,.25);stroke:#c9a45c;stroke-width:3;stroke-dasharray:7 6}
.ckt.cut path{fill:#fbe8bd;stroke:#b98e45;stroke-dasharray:none;stroke-width:4}.ckt.todo{animation:pulse2 .8s infinite}
.cktl{position:absolute;width:26%;aspect-ratio:1;transform:translate(-50%,-160%);pointer-events:none;transition:transform .2s ease-in;z-index:5;opacity:0}
.cktl.dn{transform:translate(-50%,-50%);opacity:1}.cktl path{fill:none;stroke:#9aa7b4;stroke-width:9;stroke-linejoin:round}
.cktr{width:100%;display:block;pointer-events:none}
.cak{position:absolute;left:50%;top:57%;width:min(70vw,42vh,430px);aspect-ratio:338/420;transform:translate(-50%,-50%);touch-action:none}
.cak>img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:opacity .5s}
.cak.sq>img.a{animation:caksq .3s infinite}@keyframes caksq{50%{transform:scale(1.02,.985)}}
.cak .dl{position:absolute;width:15%;aspect-ratio:1;transform:translate(-50%,-70%);animation:pop2 .3s;z-index:2}
.cak .tp{position:absolute;transform:translate(-50%,-85%);font-size:min(9vmin,50px);z-index:3;animation:pop2 .3s;line-height:1}
.cak.fin{aspect-ratio:322/361;width:min(80vw,48vh,470px)}
.lbx{position:absolute;left:50%;top:50%;width:min(92vw,62vh,560px);aspect-ratio:450/370;transform:translate(-50%,-50%)}
.lbx img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:opacity .4s}
.lbz{position:absolute;border-radius:50%;border:4px dashed rgba(255,255,255,.0)}.lbz.hl{border-color:rgba(255,255,255,.9);animation:pulse2 .8s infinite}
.it.lock{opacity:.35;filter:grayscale(.6)}
.tub.jt{background:center bottom/100% auto no-repeat;border:0;box-shadow:none;border-radius:0;left:-26%;right:-26%;bottom:-54%;height:auto;aspect-ratio:384/300}
.tub.jt b{position:absolute;left:56%;top:6%;width:24%;height:32%}
.ghost.spg img{width:min(24vmin,120px);display:block}
.crib{position:absolute;left:-33%;right:-33%;bottom:-25%;aspect-ratio:387/384;background:center/100% 100% no-repeat;z-index:-1;pointer-events:none}
.crib.f{z-index:4;clip-path:polygon(0 100%,0 50%,25% 60%,55% 66%,80% 60%,100% 48%,100% 100%);transition:clip-path .5s}.crib.f.on{clip-path:polygon(0 100%,0 50%,25% 56%,42% 47%,70% 44%,100% 44%,100% 100%)}
.baby.incrib{top:48%}.baby.incrib .bw{transform:translate(-20%,-6%) scale(.9)}
.dmat{position:absolute;left:50%;top:59%;width:min(92vw,76vmin,560px);aspect-ratio:3.2;transform:translate(-50%,-50%);border-radius:36px/50%;background:#fff3b8;box-shadow:inset 0 0 0 12px #fffbe6,0 8px 0 #ecd98c}
.dc img.jo,.sk2 b img.jo{height:1.12em;width:auto;display:block;pointer-events:none;margin:auto}
.dc img.isl{-webkit-mask-image:linear-gradient(#000 62%,transparent 86%);mask-image:linear-gradient(#000 62%,transparent 86%)}
.ckt.dg img{width:100%;display:block;opacity:.6;filter:brightness(1.12) saturate(.6);transition:opacity .2s,filter .2s}.ckt.dg.cut img{opacity:1;filter:drop-shadow(0 3px 0 #d9b25e)}.cktl img{width:100%;display:block;filter:grayscale(1) brightness(1.2) contrast(.8) drop-shadow(0 4px 0 rgba(0,0,0,.2))}
.f2sol{position:absolute;left:33%;bottom:4%;height:min(26vmin,150px);z-index:5;pointer-events:none}.f2sol img{height:100%;display:block}.f2truck img.vf{height:1em;display:block}
.rsv img.vimg{width:auto;max-width:100%;height:min(15vh,150px);display:block;object-fit:contain}.rsme img.vimg{width:78%;display:block;margin:auto}
.rspark img.vimg{width:100%;display:block}.rsu{position:absolute;left:calc(4% + min(33vmin,190px));bottom:3%;height:min(27vmin,155px);z-index:3;pointer-events:none}.rsu img{height:100%;display:block}.rshouse img{width:1em;display:block}
.m2belt.b2{left:0;right:0;top:50%;height:11%}.m2belt.b2.go{animation:m2bl .45s linear infinite}@keyframes m2bl{to{background-position:44px 0}}
.m2it.m2on{transition:left 1.4s linear,top .5s,scale .5s;pointer-events:none}.m2it.m2on.todo{animation:pulse2 .7s infinite}
.m2reg{position:absolute;left:62%;top:calc(50% - min(40vmin,216px));translate:-50% 0;background:#1f2a3a;color:#7fffa0;border-radius:14px;padding:4px 18px;font-size:min(13vmin,64px);z-index:3;display:flex;align-items:baseline;gap:6px;box-shadow:0 5px 0 #0d1420;line-height:1.1}.m2reg small{font-size:.42em;color:#bfffd0}.m2reg b{font-weight:400}
.m2gun{position:absolute;left:62%;top:calc(50% - min(14vmin,76px));width:min(13vmin,70px);height:min(8vmin,44px);translate:-50% -50%;background:#5a6272;border-radius:12px 12px 5px 5px;z-index:6;transition:translate .15s;box-shadow:0 4px 0 #3a4050}.m2gun i{position:absolute;left:8%;right:8%;top:100%;height:min(15vmin,80px);background:linear-gradient(rgba(255,50,50,.75),rgba(255,50,50,0));clip-path:polygon(32% 0,68% 0,100% 100%,0 100%);opacity:0}.m2gun.beep{translate:-50% -20%}.m2gun.beep i{opacity:1}
.m2cash.c2{right:2%;top:calc(50% - min(37vmin,205px));height:min(38vmin,210px)}
.m2big{position:absolute;left:30%;top:24%;translate:-50% 0;font-size:min(42vmin,230px);color:#ff5b9c;-webkit-text-stroke:8px #fff;paint-order:stroke fill;z-index:20;animation:m2bg .95s forwards;pointer-events:none;line-height:1}@keyframes m2bg{0%{scale:.3;opacity:0}25%{scale:1.15;opacity:1}70%{scale:1;opacity:1}100%{scale:1.2;opacity:0}}
.m2bag.b2{right:auto;left:50%;top:auto;bottom:3%;translate:-50% 0}
.m2slots{position:absolute;left:50%;top:70%;translate:-50% 0;display:flex;gap:10px;z-index:3}.m2slots i{width:min(17vw,96px);aspect-ratio:1.9;border:4px dashed #b9a88e;border-radius:10px;position:relative;display:flex;align-items:center;justify-content:center;font-style:normal}.m2slots u{position:absolute;left:50%;top:-1.35em;translate:-50% 0;text-decoration:none;font-size:min(7vmin,34px);color:#a8987e}.m2slots i.ok{border-color:transparent}.m2slots i.ok u{color:#ff5b9c}.m2slots .m2bill{width:100%}
.m2bill{display:flex;align-items:center;justify-content:center;width:min(15vw,90px);aspect-ratio:1.9;background:linear-gradient(#d2f3c9,#9fdc94);border:4px solid #5fae58;border-radius:10px;color:#2f7a2c;font-size:min(4.6vw,24px);box-shadow:inset 0 0 0 3px rgba(255,255,255,.6)}.m2bill b{font-weight:400}
.m2bill.fly{position:fixed;translate:-50% -50%;z-index:80;transition:left .4s,top .4s;pointer-events:none}
.m2wal .it{width:auto;height:auto;padding:8px;font-size:inherit}.m2wal .it.used{opacity:.25}
.cbar:has(i:nth-child(7)){scale:.86;transform-origin:50% 50%}.cbar:has(i:nth-child(8)){scale:.76}
.jpw{position:absolute;left:80%;top:64%;width:min(17vmin,92px);translate:-50% -50%;background:none;border:0;padding:0;z-index:8;transition:left .45s,top .45s,rotate .3s}
.jpw img{width:100%;display:block}.jpw.todo{animation:pulse2 .8s infinite}.jpw.go{rotate:118deg;scale:.85}.jpw.shk{animation:jps .22s 6}@keyframes jps{50%{translate:calc(-50% + 8px) calc(-50% + 9px)}}
`;document.head.appendChild(st)}
const jimg=(k,cls)=>{const m=document.createElement('img');m.src=SP[k];m.alt='';if(cls)m.className=cls;return m};
const jmask=(el,g)=>{el.style.maskImage=el.style.webkitMaskImage=g||'linear-gradient(transparent,transparent)'};

// 씻기: 당근은 받은 4단계 그림(흙→거품→헹굼→반짝), 다른 재료는 같은 수도꼭지 그림 + 거품→헹굼
STEP.wash=function(c,st,sc,done,k){sc.dataset.g='rub';ctip(sc,'수도꼭지를 눌러 물을 틀어요');const wk=work(sc),sink=E('div','sink',null,wk);let on=false,fin=false,cnt=0;
  const hiss=()=>c.every(()=>{if(on&&!fin)noise(0,.25,.03,2500)},250);
  if(SP.jwC&&SP.jwD&&(k==='carrot'||SP['ig_'+k])){sink.remove();return washCarrot(c,st,sc,done,k)}
  if(k==='carrot'&&SP.jw0){sink.remove();const tp=sc.querySelector('.say')||document.querySelector('#stage .say'),T0=tp?Math.max(120,rc(tp).bottom-rc(sc).top+2):Math.min(218,H()*.33),hh=Math.max(150,Math.min(H()-T0-16,W()*.86*2.08,900)),ww=hh*293/610;E('div','jsink',null,sc,{top:T0+hh*.6+'px',height:hh*.4+6+'px',width:Math.min(W()*.94,ww*1.67)+'px'});const bx=E('div','jws',null,sc,{top:T0+'px',height:hh+'px'}),im=[0,1,2,3].map(i=>bx.appendChild(jimg('jw'+i))),im0=bx.appendChild(jimg('jwS'));im.forEach(m=>m.style.opacity=0);
    const show=i=>{im0.style.opacity=0;im.forEach((m,j)=>{m.style.opacity=j==i?1:0})},tapk=E('button','tapk todo','',bx),h=E('div','ingw','',bx);let ph=0;
    tapk.onclick=()=>{if(on)return;on=true;tapk.classList.remove('todo');show(0);S.splash();ctip(sc,'당근을 쓱쓱 문질러 흙을 씻어요');hiss()};
    rub(h,p=>{if(fin||!on)return;cnt++;if(cnt%3==0){S.scrub();(ph?bubs(p.x+R(-24,24),p.y-10,2):wdrops(p.x+R(-24,24),p.y-10,3))}
      if(!ph&&cnt>=24){ph=1;show(1);S.pop();ctip(sc,'뽀글뽀글! 거품으로 더 문질러요')}
      else if(ph==1&&cnt>=52){fin=true;show(2);bx.classList.add('rin');S.splash();ctip(sc,'물로 깨끗이 헹궈요');c.after(()=>{show(3);[0,200,400].forEach((t,j)=>c.after(()=>{const q=cen(h);fx(q.x+(j-1)*50,q.y-30,'✨',50);tone(880+j*200,0,.12,'triangle',.15)},t));c.after(done,700)},1100)}},c);return}
  const wt=E('div','water off jfw',null,wk),tapk=E('button','tapk todo','',wk),h=E('div','ingw',ingSVG(k),wk,{width:ING[k][3]==='round'?'46%':'74%',left:'50%',top:'62%'});if(SP.jw3){tapk.classList.add('jf');tapk.style.backgroundImage=`url(${SP.jw3})`}
  let left=5;for(let j=0;j<5;j++)E('div','mud',null,h,{left:R(12,74)+'%',top:R(24,60)+'%'}).hp=6;
  tapk.onclick=()=>{if(on)return;on=true;tapk.classList.remove('todo');wt.classList.remove('off');S.splash();ctip(sc,eul(ING[k][0])+' 물에 쓱쓱 문질러 씻어요');hiss()};
  rub(h,p=>{if(fin||!on)return;cnt++;const r=rc(h);if(cnt%3==0){S.scrub();wdrops(p.x+R(-20,20),p.y-10,4)}h.style.rotate=(cnt%2?2:-2)+'deg';
    if(cnt%2==0&&h.querySelectorAll('.bub').length<26){const s=R(16,36);E('div','bub',null,h,{width:s+'px',height:s+'px',left:(p.x-r.left-s/2)+'px',top:(p.y-r.top-s/2)+'px',zIndex:6})}
    h.querySelectorAll('.mud').forEach(m=>{if(m.hp>0&&dst(p,cen(m))<rc(m).width*1.3){m.hp--;m.style.opacity=m.hp/6;if(m.hp%2==0){const w=rc(wk),q=cen(m),d=E('div','drop mudd',null,wk,{left:(q.x-w.left)+'px',top:(q.y-w.top)+'px'});c.after(()=>d.remove(),700)}
      if(m.hp<=0){m.remove();if(--left==0){fin=true;h.style.rotate='';ctip(sc,'물로 거품을 헹궈요');S.splash();h.querySelectorAll('.bub').forEach((b,j)=>c.after(()=>b.classList.add('fall'),j*25));
        c.after(()=>{wt.classList.add('off');h.querySelectorAll('.bub').forEach(b=>b.remove());h.classList.add('shine');[0,200,400].forEach((t,j)=>c.after(()=>{const q=cen(h);fx(q.x+(j-1)*60,q.y-30,'✨',50);tone(880+j*200,0,.12,'triangle',.15)},t));c.after(done,500)},1300)}}}})},c)};

// 김밥: 김발 위 김 → 밥 펴기 → 속 올리기 → 김발 말기 → 접시
{const _sp=STEP.spread,_tp=STEP.top,_rl=STEP.roll,_pl=STEP.plate,_et=STEP.eat;
STEP.spread=function(c,st,sc,done,kind){if(kind!=='kimbap'||!SP.jkS)return _sp(c,st,sc,done,kind);sc.dataset.g='rub';ctip(sc,'주걱으로 김 위에 밥을 쓱쓱 펴요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'88%'}),d=st.dish=document.createElement('div');d.className='dish jkd';w.appendChild(d);d.appendChild(jimg('jkS'));const r=d.appendChild(jimg('jk0')),f=d.appendChild(jimg('jk1'));jmask(f);
  const hit=new Set(),pd=E('div','ghost','<svg class="pdl" viewBox="0 0 100 150"><rect x="42" y="70" width="16" height="76" rx="8" fill="#e8c9a0"/><ellipse cx="50" cy="42" rx="34" ry="40" fill="#fff8ea" stroke="#e3cfae" stroke-width="4"/><g fill="#fff"><circle cx="38" cy="30" r="5"/><circle cx="56" cy="24" r="5"/><circle cx="60" cy="46" r="5"/><circle cx="40" cy="52" r="5"/></g></svg>',document.body,{display:'none'});c.stops.push(()=>pd.remove());let fin=false;
  const m=()=>jmask(r,[...hit].map(k=>{const [x,y]=k.split(',');return `radial-gradient(13% 13% at ${16+x*14.2+7.1}% ${27+y*11.8+5.9}%,#000 80%,transparent 100%)`}).join(','));m();
  rub(d,p=>{if(fin)return;pd.style.display='block';pd.style.left=p.x+'px';pd.style.top=p.y+'px';const b=rc(d),x=((p.x-b.left)/b.width-.16)/.71,y=((p.y-b.top)/b.height-.27)/.59;if(x<0||x>=1||y<0||y>=1)return;const key=(x*5|0)+','+(y*5|0);if(!hit.has(key)){hit.add(key);S.scrub();m()}
    if(hit.size>=20){fin=true;jmask(r,'none');pd.remove();S.ding();done()}},c)};
STEP.top=function(c,st,sc,done,list,need){const d=st.dish;if(!d.classList.contains('jkd'))return _tp(c,st,sc,done,list,need);ctip(sc,'속 재료를 톡톡 눌러 올려요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'88%'});w.appendChild(d);const tr=E('div','tray',null,sc),f=d.children[2],on=[];let n=0;
  const m=()=>jmask(f,on.map(([a,b])=>`linear-gradient(transparent ${a}%,#000 ${a}% ${b}%,transparent ${b}%)`).join(','));
  [['🥕','#ff8a2a',40,48.5],['🥒','#3f9b4b',46.5,53],['🍳','#ffd84a',53,61.5],['🥓','#f08a8a',61.5,72]].forEach(([e,col,a,b])=>{const it=E('div','it',e,tr);it.onclick=()=>{if(it.classList.contains('used'))return;it.classList.add('used');const s=cen(it),r=rc(d),fl=E('div','kfly',null,document.body,{background:col,left:s.x+'px',top:s.y+'px',width:r.width*.58+'px'});c.stops.push(()=>fl.remove());S.pop();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{fl.style.left=r.left+r.width/2+'px';fl.style.top=r.top+r.height*(a+b)/200+'px'}));c.after(()=>{fl.remove();on.push([a,b]);m();S.drum();if(++n==4){jmask(f,'none');tr.remove();c.after(done,350)}},480)}})};
STEP.roll=function(c,st,sc,done){const d=st.dish;if(!d.classList.contains('jkd'))return _rl(c,st,sc,done);sc.dataset.g='up';ctip(sc,'김발을 아래에서 위로 쓱 밀어 돌돌 말아요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'88%'});w.appendChild(d);let n=0;
  swipe(w,c,(dx,dy)=>{if(dy>-20||n>=3)return;n++;S.pop();
    if(n==1){d.style.transformOrigin='50% 15%';d.style.transform='perspective(700px) rotateX(40deg) scaleY(.82)'}
    else if(n==2){w.innerHTML='';w.appendChild(jimg('jk2','jkr pop2'));S.scrub()}
    else{const im=w.firstChild;im.classList.remove('pop2');void im.offsetWidth;im.classList.add('w2');S.scrub();c.after(()=>{w.innerHTML=`<div class="rolled pop2">${ingSVG('kimbap')}</div>`;const q=cen(w);fx(q.x,q.y,'✨',70);S.ding();done()},480)}})};
STEP.plate=function(c,st,sc,done,kind){if(kind!=='row'||!SP.jk3)return _pl(c,st,sc,done,kind);ctip(sc,'김밥을 접시로 옮겨요');const wk=work(sc),d=st.dish=document.createElement('div');d.className='dish jkp';const im=d.appendChild(jimg('jk3')),w=E('div','dishw pdst',null,wk,{left:'70%',width:'58%'});w.appendChild(d);
  const P=[[31,52],[44,38],[60,27],[53,66],[66,54],[80,43]],on=[],m=()=>jmask(im,on.map(([x,y])=>`radial-gradient(12.5% 19% at ${x}% ${y}%,#000 88%,transparent 100%)`).join(','));m();
  const src=E('div','board psrc',`<div style="position:absolute;left:8%;right:8%;top:28%;display:flex;gap:4%">${[0,1,2].map(()=>`<span class="pmini" style="width:30%">${pieceSVG('kimbap')}</span>`).join('')}</div>`,wk);Object.assign(src.style,{inset:'auto',top:'24%',height:'52%',left:'2%',width:'38%'});let n=0;
  tdrag(src,`<span class="pmini">${pieceSVG('kimbap')}</span>`,{ok:()=>n<3,drop:p=>{if(!inR(p,w,10))return false;on.push(P[n*2],P[n*2+1]);m();n++;S.pop();src.querySelector('.pmini')?.remove();
    if(n>=3){jmask(im,'none');[523,659,784].forEach((f,i)=>tone(f,i*.1,.2,'triangle'));const q=cen(w);fx(q.x,q.y,'✨',90);src.style.opacity=.35;done()}return true}})};
STEP.eat=function(c,st,sc){if(!st.dish||!st.dish.classList.contains('jkp'))return _et(c,st,sc);const rcp=st.rcp;sc.style.background='linear-gradient(#ffeaf3 0 62%,#ffd9e8 62%)';const x=hchair(sc),tipf=t=>ctip(sc,t);let i=0;
  const nx=()=>{if(i++>=3)return wipeMouth(c,x,tipf,()=>{talk(x.b,'맛있어요!');win(rcp.name+' 완성! 냠냠',c)});handEat(c,x,{node:jimg(SP.kb_pc?'kb_pc':'jks'),n:2,name:'김밥',tip:tipf},nx)};nx()}}

// 쿠키: 밀대로 밀기 → 모양 틀 찍기 → 오븐 → 구워진 쿠키
const CKS={bear:'M50 30a16 16 0 1 0-27-3a30 30 0 1 0 54 0a16 16 0 1 0-27 3z',star:'M50 8l12 27 30 3-23 20 7 30-26-16-26 16 7-30-23-20 30-3z'};
function cookie2(c){if(!SP.jb0)return cookie(c);E('div','kitchen');const set=sbar(['🍪','⭐','🔥','😋']);set(0);setTip('밀대로 반죽을 쓱쓱 밀어요');
  const wk=E('div','ckw');E('div','ckbd',null,wk);const dough=E('div','ckd',null,wk),pin=E('div','ckpin',null,wk);let p=0,ph=0;const sz=k=>{dough.style.width=34+46*k+'%';dough.style.height=40+36*k+'%'};sz(0);wk.classList.add('rubme');
  rub(wk,q=>{if(ph)return;const r=rc(wk);pin.style.left=Math.max(10,Math.min(90,(q.x-r.left)/r.width*100))+'%';pin.style.top=Math.max(30,Math.min(70,(q.y-r.top)/r.height*100))+'%';if(++p%5==0)S.scrub();const k=Math.min(1,p/70);sz(k);if(k>=1){ph=1;wk.classList.remove('rubme');S.ding();pin.style.opacity=0;c.after(stamp,500)}},c);
  function stamp(){set(1);setTip('모양 틀로 콕콕 찍어요');const tl=E('div','cktl','',dough);let n=0;
    const DG=!!SP.jd_star;(DG?[['bear',30,36],['star',68,34],['heart',36,70],['moon',72,68]]:[['bear',30,36],['star',68,34],['bear',36,70],['bear',72,68]]).forEach(([s,x,y],i)=>{const t=E('button','ckt todo'+(DG?' dg':''),DG?`<img src="${SP['jd_'+s]}" alt="">`:`<svg viewBox="0 0 100 100"><path d="${CKS[s]}"/></svg>`,dough,{left:x+'%',top:y+'%'});t.onclick=()=>{if(t.classList.contains('cut')||tl.classList.contains('dn'))return;tl.innerHTML=DG?`<img src="${SP['jd_'+s]}" alt="">`:`<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible"><path d="${CKS[s]}"/></svg>`;tl.style.left=x+'%';tl.style.top=y+'%';tl.classList.remove('dn');void tl.offsetWidth;tl.classList.add('dn');
      c.after(()=>{S.chop();t.classList.remove('todo');t.classList.add('cut');const q=cen(t);fx(q.x,q.y,'✨',40)},200);c.after(()=>{tl.classList.remove('dn');if(++n==4)c.after(tray,350)},420)}})}
  function tray(){set(2);setTip('쿠키 판을 끌어서 오븐에 쏙 넣어요');wk.innerHTML='';const ov=E('div','oven','<div class="win"></div><b></b>',wk,{inset:'10% 0 10% 54%'}),w=E('div','dishw bsrc pop2',null,wk,{left:'26%',width:'50%'});w.appendChild(jimg('jb0','cktr'));let inn=false;S.pop();
    tdrag(w,`<img src="${SP.jb0}" style="width:min(40vmin,200px)">`,{ok:()=>!inn,drop:q=>{if(!inR(q,ov,10))return false;inn=true;w.remove();const im=jimg('jb0','cktr');E('div','dishw',null,ov.firstChild,{width:'84%'}).appendChild(im);ov.classList.add('on');setTip('맛있게 구워져요');let k=3;const b=ov.querySelector('b');b.textContent=3;say('셋');S.sizzle();
      c.every(()=>{if(k<=0)return;k--;S.sizzle();if(k>0){b.textContent=k;say(NUMS[k-1])}else{b.textContent='';ov.classList.remove('on');im.src=SP.jb1;S.ding();c.after(out,700)}},1000);return true}})}
  function out(){set(3);wk.innerHTML='';const w=E('div','dishw pop2',null,wk,{width:'86%'});w.appendChild(jimg('jb1','cktr'));setTip('바삭바삭 쿠키 완성!');S.cheer&&S.cheer();c.every(()=>{if(!w.isConnected)return;const r=rc(w);fx(r.left+r.width*R(.25,.75),r.top+r.height*.2,'♨️',34)},500);
    c.after(()=>eatAfter(c,['jbc0','jbc1','jbc0'].map(k=>({node:jimg(k),n:2,name:'쿠키'})),'쿠키 냠냠! 맛있어요','쿠키다!'),2200)}}

// 케이크: 짤주머니 꾹 눌러 크림 → 딸기 → 초 → 촛불 불기
function cake2(c){if(!SP.jb2)return cake(c);E('div','kitchen');const set=sbar(['🍰','🍓','🕯️','😋']);set(0);setTip('케이크를 꾹 눌러 크림을 짜요');
  const ck=E('div','cak'),a=ck.appendChild(jimg('jb2','a'));ck.classList.add('rubme');const DL='<svg viewBox="0 0 60 60"><path d="M30 4c6 8 20 12 20 28a20 16 0 0 1-40 0c0-16 14-20 20-28z" fill="#ffb3cf"/><path d="M18 34q12 8 24 0M22 22q8 6 16 0" stroke="#ff8fb5" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  let n=0,dn=false,ph=0;const A=[270,300,240,330,210,355,185];const up=()=>{dn=false;ck.classList.remove('sq')};ck.addEventListener('pointerdown',e=>{if(!ph){dn=true;ck.classList.add('sq');e.preventDefault()}});addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up));
  c.every(()=>{if(!dn||ph)return;const t=A[n]*Math.PI/180;E('div','dl',DL,ck,{left:41+27*Math.cos(t)+'%',top:45-6.5*Math.sin(t)+'%',zIndex:Math.sin(t)<0?3:1});S.pop();tone(500+n*60,0,.1,'triangle',.12);if(++n>=A.length){ph=1;up();ck.classList.remove('rubme');S.ding();c.after(berry,400)}},330);
  function berry(){set(1);setTip('딸기를 끌어다 케이크에 올려요');const tr=E('div','tray'),it=E('div','it','🍓',tr);let k=0;tdrag(it,'🍓',{ok:()=>k<3,fly:()=>cen(ck),drop:q=>{if(!inR(q,ck,10))return false;E('div','tp','🍓',ck,{left:[28,41,54][k]+'%',top:[45,47,45][k]+'%'});S.pop();if(++k==3){tr.remove();c.after(candle,300)}return true}})}
  function candle(){set(2);setTip('초를 톡톡 눌러 꽂아요');const tr=E('div','tray'),it=E('div','it','🕯️',tr);let k=0;it.onclick=()=>{if(k>=3)return;E('div','tp','🕯️',ck,{left:[33,41,49][k]+'%',top:'41%'});S.drum();if(++k==3){tr.remove();c.after(light,500)}}}
  function light(){ck.innerHTML='';ck.classList.add('fin','pop2');const im=ck.appendChild(jimg('jb3'));setTip('생일 축하합니다~');playSeq(BDAY,110);const q=cen(ck);[0,300,600].forEach(t=>c.after(()=>fx(q.x+R(-80,80),q.y-R(40,120),'✨',60),t));
    c.after(()=>{const bl=E('button','big','후~ 불기',stage,{bottom:'8%'});bl.onclick=()=>{bl.remove();noise(0,.6,.2,300);im.src=SP.jb3n;const r=rc(ck);[.36,.5,.62].forEach(x=>fx(r.left+r.width*x,r.top+r.height*.14,'💨',40));S.cheer();set(3);c.after(()=>eatAfter(c,[{spoon:1,node:jimg('jb3n'),n:4,cols:['#ffb3cf','#fff3d6','#f6c58a'],name:'케이크'}],'생일 축하해요! 케이크 냠냠','와, 케이크!'),1100)}},6500)}}

// 도시락: 곰 주먹밥 → 반찬 → 방울토마토·별 장식
function lunch2(c){if(!SP.jl0)return lunch(c);E('div','kitchen');setTip('곰돌이 주먹밥을 도시락에 담아요');const bx=E('div','lbx'),im=[0,1,2,3].map(i=>bx.appendChild(jimg('jl'+i)));jmask(im[1]);jmask(im[2]);im[3].style.opacity=0;
  const Z={rice:[32,62,27,27],tr:[62,31,18,20],br:[73,62,16,13]},zs={},m2=[];for(const k in Z){const [x,y,rx,ry]=Z[k];zs[k]=E('div','lbz',null,bx,{left:x-rx+'%',top:y-ry+'%',width:rx*2+'%',height:ry*2+'%'})}
  const g=k=>{const [x,y,rx,ry]=Z[k];return `radial-gradient(${rx}% ${ry}% at ${x}% ${y}%,#000 85%,transparent 100%)`};let n=0;const tr=E('div','tray');
  const L=[['🍙','rice','반찬도 담아요'],['🍤','tr',''],['🥦','br',''],['🍅','rice','']],its=[];
  const hl=()=>{its.forEach((it,i)=>it.classList.toggle('lock',!it.classList.contains('used')&&((i==3&&n<3)||(i>0&&i<3&&n<1))));for(const k in zs)zs[k].classList.remove('hl');const nx=L.findIndex((x,i)=>!its[i].classList.contains('used'));if(nx>=0)zs[L[nx][1]].classList.add('hl')};
  L.forEach(([e,z],i)=>{const it=E('div','it',e,tr);its.push(it);tdrag(it,e,{ok:()=>!it.classList.contains('used')&&!it.classList.contains('lock'),fly:()=>cen(zs[z]),drop:q=>{if(!inR(q,zs[z],24))return false;it.classList.add('used');n++;S.pop();const p=cen(zs[z]);fx(p.x,p.y,'✨',50);
    if(i==0){jmask(im[1],'none');setTip('새우튀김과 브로콜리도 담아요')}else if(i<3){m2.push(g(z));jmask(im[2],m2.join(','));if(n==3){jmask(im[2],'none');setTip('방울토마토로 예쁘게 꾸며요')}}
    else{im[3].style.opacity=1;tr.remove();for(const k in zs)zs[k].remove();bx.classList.add('pop2');S.ding();[523,659,784].forEach((f,j)=>tone(f,j*.1,.2,'triangle'));setTip('도시락 완성! 소풍 가서 먹어요');
      c.after(()=>eatAfter(c,[['🍙','주먹밥'],['🍤','새우튀김'],['🥦','브로콜리'],['🍅','토마토']].map(([f,nm])=>({html:f,name:nm})),'도시락 냠냠! 다 먹었어요','도시락이다!'),1900);return true}
    hl();return true}})});hl()}

// 받은 배경(아기 방 낮·밤, 욕실, 부엌)
{const s=document.createElement('style');s.textContent=`
.kitchen{--kw:max(100vw,134vh);background:url(${SP.bgkit}) 12% calc(58vh - var(--kw)*.444)/var(--kw) auto no-repeat,#fdca8d!important}
.kitchen::before{display:none!important}
.bgr{background:url(${SP.bgroom}) center bottom/max(100vw,160vh) auto no-repeat,#f7c9a0!important}
.bgb{background:url(${SP.bgbath}) center bottom/cover no-repeat!important}
.night.bgn{background:url(${SP.bgnight}) center bottom/max(100vw,160vh) auto no-repeat,#5a4a8a}
.night.bgn .star,.night.bgn~.star{display:none}
`;document.head.appendChild(s)}

// 받은 그림(K·J·I2): 해·구름 얼굴, 완료 화면 무지개
{const s=document.createElement('style'),f=(p,a)=>a.map(([t,i])=>`${t}%{background-image:url(${SP[p+i]})}`).join('');s.textContent=`
.sun{background:url(${SP.ws0}) center/contain no-repeat;box-shadow:none;border-radius:0;width:min(26vmin,160px);animation:sunf 6s steps(1) infinite}
@keyframes sunf{${f('ws',[[0,0],[62,1],[74,2],[86,3]])}}
.cl::before,.cl::after{display:none}.cl{background:url(${SP.wc0}) center/contain no-repeat;background-color:transparent;height:min(15vmin,96px);border-radius:0;opacity:1;animation:drift 26s linear infinite,clf 7s steps(1) infinite}
@keyframes clf{${f('wc',[[0,0],[70,1],[80,2],[90,3]])}}
.wrb{position:absolute;left:50%;top:0;width:min(64vmin,340px);aspect-ratio:300/86;translate:-50% -78%;background:center/contain no-repeat;pointer-events:none;z-index:0}
#win.on .wrb{animation:rbf 1.6s steps(1) .2s both}@keyframes rbf{${f('rb',[[0,0],[30,1],[55,2],[80,3]])}100%{background-image:url(${SP.rb3})}}
`;document.head.appendChild(s);const wb=document.querySelector('#win .wbox');if(wb&&SP.rb0){const r=document.createElement('div');r.className='wrb';wb.insertBefore(r,wb.firstChild);if(getComputedStyle(wb).position==='static')wb.style.position='relative'}}

// v2 세로 배경(방 낮·밤, 욕실, 부엌) + 앞뒤로 나눈 욕조·침대
{const s=document.createElement('style');s.textContent=`
@media(orientation:portrait){
.bgr,.bgb,.night.bgn,.kitchen{--pw:max(100vw,66.67vh)}
.bgr{background:url(${SP.pbroom}) center calc(61vh - var(--pw)*.9225)/var(--pw) auto no-repeat,#fdd4ab!important}
.night.bgn{background:url(${SP.pbnight}) center calc(61vh - var(--pw)*.9225)/var(--pw) auto no-repeat,#e8b498}
.bgb{background:url(${SP.pbbath}) center calc(59.5vh - var(--pw)*.8955)/var(--pw) auto no-repeat,#cae5fd!important}
.kitchen{background:url(${SP.pbkit}) center calc(58vh - var(--pw)*.87)/var(--pw) auto no-repeat,#f8b772!important}
}
.tub.jt2{aspect-ratio:353/276;bottom:-50%}.tub.jt2 img{position:absolute;left:0;width:100%;display:block;pointer-events:none}.tub.jt2 img.f{bottom:0}.tub.jt2 img.fo{left:17%;width:66%;top:18%}
.tub.jt2.bk{z-index:-1}.tub.jt2.bk img{top:0}
.crib.b2{left:-30%;right:-30%;bottom:-24%;aspect-ratio:358/354}
.crib.f.b2,.crib.f.b2.on{aspect-ratio:358/245;clip-path:none}
.bdblk{position:absolute;left:-19%;right:-19%;bottom:-29%;z-index:3;opacity:0;transform:translateY(-35%);transition:.5s;pointer-events:none}.bdblk img{width:100%;display:block}
.baby.tuck .bdblk{opacity:1;transform:none}
.baby.incrib.inbed .bw{transform:translateY(-22%) scale(.8)}
`;document.head.appendChild(s)}

// ---------- 바다 지킴이: 상어가 오면 톡톡 눌러 물고기를 지켜요 ----------
{const s=document.createElement('style');s.textContent=`
.gsea{position:absolute;inset:0;background:linear-gradient(#a8e9ff 0,#57bdf0 45%,#2f86cf 100%);overflow:hidden}
.gsea::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(105deg,rgba(255,255,255,.14) 0 6%,transparent 6% 19%);animation:gray 7s ease-in-out infinite alternate}
@keyframes gray{to{transform:translateX(6%)}}
.gsea::after{content:"";position:absolute;left:-5%;right:-5%;bottom:-6%;height:20%;background:#ffe2a8;border-radius:50% 50% 0 0/38% 38% 0 0;box-shadow:inset 0 10px 0 #fff0cc}
.gfish{position:absolute;width:min(24vmin,130px);translate:-50% -50%;pointer-events:none;z-index:3;transition:scale .3s}.gfish img,.gshark img{width:100%;display:block}
.gfish.scared{animation:gsh .22s infinite}.gfish.scared::after{content:"";position:absolute;inset:-14%;border-radius:50%;border:5px dashed #fff;opacity:.8}
@keyframes gsh{50%{translate:calc(-50% + 5px) -50%}}
.gfish.joy{animation:gjoy .5s 3}@keyframes gjoy{50%{translate:-50% calc(-50% - 22px);rotate:10deg}}
.gshark{position:absolute;width:min(46vmin,250px);translate:-50% -50%;background:none;border:0;padding:0;z-index:6;touch-action:none}
.gshark::before{content:"";position:absolute;inset:-8%;border-radius:50%;background:radial-gradient(rgba(255,255,255,.55),rgba(255,255,255,0) 68%);animation:gpl .7s infinite;pointer-events:none}
@keyframes gpl{50%{transform:scale(1.18);opacity:.55}}
.gshark.away::before,.gshark.away .ghand{display:none}
.gshark.hit{animation:ghit .28s}@keyframes ghit{40%{scale:.82 1.12}}
.ghand{position:absolute;left:50%;top:-34%;font-size:min(13vmin,68px);translate:-50% 0;animation:ghd .6s infinite;pointer-events:none;line-height:1}@keyframes ghd{50%{translate:-50% 16px}}
.ghp{position:absolute;left:50%;bottom:-14%;translate:-50% 0;display:flex;gap:5px}.ghp i{width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid #ff7fae}.ghp i.x{background:#ff7fae}
.ghearts{position:absolute;left:4%;top:calc(max(214px,26%));font-size:min(8vmin,40px);z-index:8;letter-spacing:2px;line-height:1}.gfish.hurt img{filter:saturate(.6) brightness(.95)}.gbd{position:absolute;left:50%;top:14%;font-size:min(8vmin,40px);translate:-50% 0;line-height:1;z-index:2}.gflash{animation:gfl .35s}@keyframes gfl{30%{filter:brightness(1.25) saturate(1.4) hue-rotate(-18deg)}}
.gwarn{position:absolute;top:42%;font-size:min(18vmin,96px);z-index:7;animation:pulse2 .45s infinite;pointer-events:none;line-height:1}
.gban{position:fixed;left:50%;top:30%;translate:-50% 0;z-index:90;background:linear-gradient(#fff6a8,#ffd23f);color:#8a5a00;font-size:clamp(28px,8vmin,52px);padding:10px 34px;border-radius:999px;border:5px solid #fff;box-shadow:0 8px 0 #e0a400;animation:pop2 .35s;pointer-events:none;white-space:nowrap}
`;document.head.appendChild(s)}
function guard_v2(c){const L=lv('guard',4),need=4+Math.min(3,L),set=sbar(Array(need).fill('🦈'));set(0);E('div','gsea');setTip('물고기 친구들이 놀고 있어요');
  [['sd_sand',50,60],['sd_rock1',10,26],['sd_kelp',90,16],['sd_coral1',24,18],['sd_reef',70,26]].forEach(([k,x,w])=>{if(!SP[k])return;const m=E('img','f3dc',null,stage,{left:x+'%',bottom:'-1%',width:w+'%'});m.src=SP[k];m.alt=''});
  const fish=[],K=['fsh_clown','fsh_tang','fsh_butterfly','fsh_goldfish','sea2_rainbow','fs2_puff','fs2_stripe','sea2_angler'].map(k=>SP[k]?k:'fs_lion').slice(0,5+Math.min(2,L)),hb=E('div','ghearts','💗💗💗');
  K.forEach((k,i)=>{const e=E('div','gfish',`<img src="${SP[k]}" alt="">`);fish.push({e,x:14+i*(72/(K.length-1)),y:R(34,70),vx:(i%2?1:-1)*R(4,7),ph:R(0,6),sc:0})});
  let sharks=[],wave=0,t=0,fin=false,hearts=3,left=0;const pos=o=>{o.e.style.left=o.x+'%';o.e.style.top=o.y+'%'};
  const ban=tx=>{const b=E('div','gban',tx,document.body);c.stops.push(()=>b.remove());c.after(()=>b.remove(),1300)};
  const cheer=()=>{fish.forEach((f,i)=>{f.e.classList.remove('joy');void f.e.offsetWidth;f.e.classList.add('joy');c.after(()=>{const q=cen(f.e);fx(q.x,q.y-20,'💕',40)},i*90)});[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.2,'triangle',.16))};
  const waveEnd=()=>{wave++;set(wave);cheer();ban(['잘했어요!','최고예요!','멋져요!','대단해요!'][wave%4]);say('잘했어요! 물고기를 지켰어요');fish.forEach(f=>{f.sc=0;f.e.classList.remove('scared')});
    if(wave>=need){fin=true;c.after(friend_,1700)}else{setTip(wave>=2?'이번엔 더 빨라요! 준비!':'잘했어요! 또 올지 몰라요');c.after(spawn,2600)}};
  const mk=(left_,tg,hp,sp)=>{const e=E('button','gshark',`<img src="${SP.sk_ang}" alt=""><span class="ghand">👆</span><span class="ghp">${'<i></i>'.repeat(hp)}</span>`),s={e,x:left_?-20:120,y:Math.max(30,Math.min(74,tg.y)),tg,hp,max:hp,flee:0,dz:0,sp};sharks.push(s);pos(s);tg.sc=1;tg.e.classList.add('scared');
    e.addEventListener('pointerdown',ev=>{ev.preventDefault();if(s.flee||fin)return;S.pop();const q=cen(e);for(let i=0;i<5;i++)fx(q.x+R(-60,60),q.y+R(-40,40),'🫧',34);fx(q.x,q.y-30,'💥',60);e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');s.hp--;[...e.querySelectorAll('.ghp i')].forEach((d,i)=>d.classList.toggle('x',i<s.max-s.hp));s.x+=(s.x<s.tg.x?-8:8);
      if(s.hp>0){s.dz=34;e.firstChild.src=SP.sk_dz;tone(300,0,.12,'square',.08)}else{s.flee=s.x<50?-1:1;e.classList.add('away');e.firstChild.src=SP.sk_sc;S.ding();if(!sharks.some(o=>o!==s&&!o.flee&&o.tg===s.tg)){s.tg.sc=0;s.tg.e.classList.remove('scared')}if(--left<=0)waveEnd()}})};
  const spawn=()=>{if(fin)return;const cnt=1+(wave>=2?1:0)+(wave>=4&&L>=1?1:0),hp=2+(wave>=1?1:0)+(L>=2?1:0),sp=8+wave*2.4+L*2,lf=Math.random()<.5;left=cnt;
    const w=E('div','gwarn','❗',stage,{[lf?'left':'right']:'3%'}),w2=cnt>1?E('div','gwarn','❗',stage,{[lf?'right':'left']:'3%'}):null;S.boing();setTip(cnt>1?`앗, 상어가 ${cnt}마리나 와요!`:'앗, 상어가 와요!');say(cnt>1?'상어가 여러 마리 와요!':'앗, 상어가 와요!');
    c.after(()=>{w.remove();w2&&w2.remove();if(fin)return;const pool=shuf(fish.filter(f=>!f.big));for(let i=0;i<cnt;i++)mk(i%2?!lf:lf,pool[i%pool.length],hp,sp*(i?R(.75,.95):1));setTip('상어를 톡톡 눌러 쫓아요!');say('상어를 톡톡 눌러 쫓아요!')},1000)};
  const hurt=(s)=>{const f=s.tg;hearts--;hb.textContent='💗'.repeat(Math.max(0,hearts))+'🤍'.repeat(3-Math.max(0,hearts));S.boing();tone(200,0,.3,'sawtooth',.1,-80);say('아야!');const q=cen(f.e);fx(q.x,q.y-30,'😢',56);f.e.classList.add('hurt');if(!f.e.querySelector('.gbd'))E('span','gbd','🩹',f.e);stage.classList.remove('gflash');void stage.offsetWidth;stage.classList.add('gflash');
    f.x=f.x<50?R(66,90):R(10,34);f.y=R(34,70);f.sc=0;f.e.classList.remove('scared');s.flee=s.x<50?-1:1;s.e.classList.add('away');s.e.firstChild.src=SP.sk_hap||SP.sk_ang;setTip('아야! 물고기가 다쳤어요. 더 빨리 쫓아 줘요');
    if(hearts<=0){fin=true;c.after(fail,900)}else if(--left<=0)c.after(()=>{if(!fin){setTip('다시 한번 지켜 줘요!');spawn()}},2200)};
  const fail=()=>{setTip('물고기들이 다쳤어요. 다시 지켜 줄까요?');say('다시 한번 지켜 줄까요?');sharks.forEach(s=>s.e.remove());sharks=[];const b=E('button','big','🔄 다시 지켜 주기',stage,{bottom:'12%'});b.onclick=()=>{S.tap();open('guard')}};
  const friend_=()=>{setTip('상어도 친구가 됐어요!');say('상어도 친구가 됐어요!');fish.forEach(f=>{f.e.classList.remove('hurt');f.e.querySelector('.gbd')?.remove()});const e=E('div','gfish',`<img src="${SP.sk_hap}" alt="">`,stage,{width:'min(46vmin,250px)'});fish.push({e,x:-20,y:50,vx:14,ph:0,sc:0,big:1});confetti(120);cheer();c.after(()=>win('바다 지킴이! 상어도 친구가 됐어요',c),2600)};
  c.after(spawn,2200);c.every(()=>{const r=rc(stage);fx(r.left+r.width*R(.1,.9),r.top+r.height*.92,'🫧',26)},900);
  c.loop(dt=>{const d=dt/60;t+=d;fish.forEach(f=>{if(f.big){if(f.x<50)f.x+=f.vx*d}else{f.x+=f.vx*d*(f.sc?.3:1);if(f.x<8){f.x=8;f.vx=Math.abs(f.vx)}if(f.x>92){f.x=92;f.vx=-Math.abs(f.vx)}}f.e.style.left=f.x+'%';f.e.style.top=f.y+Math.sin(t*1.6+f.ph)*2.2+'%';f.e.firstChild.style.transform=f.vx>0?'scaleX(-1)':''});
    for(let i=sharks.length-1;i>=0;i--){const s=sharks[i];if(s.flee){s.x+=s.flee*46*d;s.e.firstChild.style.transform=s.flee<0?'scaleX(-1)':'';if(s.x<-30||s.x>130){s.e.remove();sharks.splice(i,1);continue}}
      else if(!fin){if(s.dz>0){s.dz-=dt;if(s.dz<=0)s.e.firstChild.src=SP.sk_ang}else{const dx=s.tg.x-s.x,dy=s.tg.y-s.y,m=Math.hypot(dx,dy)||1;s.x+=dx/m*s.sp*d;s.y+=dy/m*s.sp*d*.6;if(m<11)hurt(s)}s.e.firstChild.style.transform=s.tg.x>s.x?'scaleX(-1)':''}
      pos(s)}})}

// ---------- 양치하기 v3: 치약 짜기 연출 → 세균·찌꺼기 날리기 → 물 받아 가글하고 뱉기 ----------
function teeth3(c){room('#ffd9e4');const set=sbar(['🧴','🪥','🥤','✨']);set(0);setTip('치약을 꾹 눌러 짜요');
  const pt=H()>W()*1.05,n=pt?4:6,ar=pt?.94:1.45,mw=Math.min(W()*.99,(H()-(pt?300:H()<560?96:240))*ar,pt?640:980),mh=mw/ar,box=E('div','mth',null,stage,{width:mw+'px',height:mh+'px'});
  box.innerHTML='<i class="mlip"></i><i class="min"></i><i class="muv"></i><i class="mtg"></i>';const ts=[],gs=[],fm=[];let ph=0,cl=0,gl=0,last=0,k=0;
  for(let r=0;r<2;r++)for(let i=0;i<n;i++){const t=E('div','tth '+(r?'lo':'up'),'<i class="plq"></i><i class="shn"></i>',box,{left:(10+i*80/n)+'%',width:(80/n-.4)+'%',marginTop:(r?-1:1)*Math.pow(Math.abs((i+.5)/n-.5)*2,2)*(-mh*.045)+'px'});t.d=1;for(let f=0;f<2;f++)if(Math.random()<.55)E('i','fd',null,t,{left:R(12,62)+'%',top:R(18,62)+'%',background:pick(['#6fbf4a','#8a5a36','#ff9f43','#3f8f3a'],1)[0]});ts.push(t)}
  const tw=mw*.84/n,put=(g,t)=>{g.t=t;g.style.left=(parseFloat(t.style.left)+84/n/2-.7)+'%';g.style.top=t.classList.contains('lo')?'62%':'38%'};
  shuf(ts.slice()).slice(0,pt?5:7).forEach((t,i)=>{const g=E('div','grm',germSVG(['#7ed957','#b06bff','#ff8a3d','#3dc7b8','#ff6fa8','#9aa0ff','#e0c13a'][i]),box,{width:(84/n*.92)+'%'});g.hp=2;g.lt=0;put(g,t);gs.push(g);gl++});
  const BRS=p=>`<span class="tbart">${AI('toothbr')}<i class="pst${p?' on':''}"></i></span>`;
  const tb=E('div','t2tools'),bs=E('div','t2br',BRS(0),tb),tube=E('button','t2tb todo',AI('ptube')+'<span class="ghand">👆</span>',tb);
  const br=E('div','ghost t2gh',BRS(1),document.body,{display:'none'});c.stops.push(()=>br.remove());
  tube.onclick=()=>{if(ph||tube.classList.contains('sq'))return;tube.classList.remove('todo');tube.classList.add('sq');S.pop();c.after(()=>{bs.querySelector('.pst').classList.add('on');noise(0,.5,.05,900);tone(520,0,.4,'sine',.08,-120)},520);
    c.after(()=>{tube.classList.add('bye');bs.classList.add('todo','hnt');bs.dataset.hto='.tth:not(.cln),.grm:not(.out)';bs.style.pointerEvents='auto';S.ding();ph=1;set(1);box.classList.add('rubme');setTip('칫솔로 쓱쓱! 세균과 찌꺼기를 날려요');say('세균이다! 쓱쓱 닦아서 쫓아내자!')},1500)};
  const fin=()=>{set(3);setTip('우와! 반짝반짝!');ts.forEach((t,i)=>c.after(()=>{t.classList.add('shine');tone(660+i*70,0,.14,'triangle',.16);const q=cen(t);fx(q.x,q.y,'✨',52)},300+i*110));c.after(()=>{E('div','mhd',HEAD(),stage);say('뽀득뽀득! 이가 반짝반짝해!');confetti(90)},400+ts.length*110);c.after(()=>win('반짝반짝 이가 깨끗해요!',c),2400+ts.length*110)};
  const rinse=()=>{ph=2;box.classList.remove('rubme');br.remove();tb.remove();set(2);setTip('수도꼭지를 눌러 컵에 물을 받아요');say('수도꼭지를 눌러 컵에 물을 받아요');S.cheer&&S.cheer();
    const rs=E('div','t2rs'),fc=E('button','t2fc todo',`${AI('faucet')}<span class="ghand">👆</span>`,rs),st=E('i','t2st',null,rs),cup=E('div','t2cup','<svg viewBox="0 0 100 120"><defs><clipPath id="t2c"><path d="M14 10h72l-8 100H22z"/></clipPath></defs><path d="M14 10h72l-8 100H22z" fill="#eafaff" stroke="#6fb7e6" stroke-width="5"/><rect class="wl" x="0" y="118" width="100" height="120" fill="#7fd0ff" clip-path="url(#t2c)"/><path d="M14 10h72l-8 100H22z" fill="none" stroke="#6fb7e6" stroke-width="5"/></svg>',rs);let full=false,inm=false;
    fc.onclick=()=>{if(full||fc.classList.contains('on'))return;fc.classList.remove('todo');fc.classList.add('on');st.classList.add('on');S.splash();const wl=cup.querySelector('.wl');wl.style.transition='y 1.3s linear';requestAnimationFrame(()=>wl.setAttribute('y',26));c.every(()=>{if(fc.classList.contains('on'))noise(0,.2,.03,2500)},200);
      c.after(()=>{fc.classList.remove('on');st.classList.remove('on');full=true;cup.classList.add('todo');cup.dataset.hto='.mth';S.ding();setTip('물컵을 끌어다 입에 넣어 줘요');say('물컵을 끌어다 입에 넣어 줘요')},1450)};
    tdrag(cup,`<div class="t2cup" style="position:static;width:min(22vmin,110px)">${cup.innerHTML.replace('y="118"','y="26"').replace(/t2c/g,'t2d')}</div>`,{ok:()=>full&&!inm,fly:()=>cen(box),drop:q=>{if(!inR(q,box,30))return false;inm=true;rs.remove();S.gulp();const w=E('i','t2w',null,box);requestAnimationFrame(()=>w.classList.add('in'));
      let g=0;ph=3;c.after(()=>{box.classList.add('rubme');setTip('입 안을 문질러 오글오글 가글해요');say('오글오글 가글해요')},700);
      rub(box,p=>{if(ph!==3||!w.classList.contains('in'))return;const now=Date.now();if(now-last<70)return;last=now;g++;w.style.translate=(g%2?4:-4)+'px 0';if(g%2==0){bubs(p.x+R(-30,30),p.y+R(-20,20),3);tone(200+R(0,120),0,.07,'sine',.07)}
        if(g>=16){ph=4;box.classList.remove('rubme');setTip('퉤! 물을 뱉어요');say('퉤! 물을 뱉어요');const sp=E('i','t2sp',null,stage),b=rc(box),s=rc(stage);Object.assign(sp.style,{left:(b.left-s.left+b.width/2)+'px',top:(b.bottom-s.top-b.height*.12)+'px',height:(s.bottom-b.bottom+b.height*.12)+'px'});E('div','t2bs',null,stage);
          c.after(()=>{w.classList.remove('in');w.classList.add('out');sp.classList.add('on');S.splash();fm.forEach(x=>x.remove())},500);c.after(()=>{sp.remove();w.remove();const r=rc(stage);wdrops(r.left+r.width*.5,r.top+r.height*.93,10);fin()},1700)}},c);return true}})};
  const chk=()=>{if(ph!==1)return;if(gl>0){setTip(`쓱쓱! 세균 ${gl}마리를 쫓아내요`);return}if(cl<ts.length){setTip('남은 찌꺼기도 쓱쓱 닦아요');return}rinse()};
  rub(box,p=>{if(ph!==1)return;bs.style.visibility='hidden';br.style.display='block';br.style.left=p.x+'px';br.style.top=p.y+'px';const now=Date.now();if(now-last<40)return;last=now;const b=rc(box);if(++k%3===0)S.scrub();
    if(k%2===0){const s=R(mw*.05,mw*.11),f=E('i','fm',null,box,{left:(p.x-b.left+R(-20,20))+'px',top:(p.y-b.top+R(-20,20))+'px',width:s+'px',height:s+'px'});fm.push(f);if(fm.length>50)fm.shift().remove()}
    ts.forEach(t=>{if(t.d>0&&dst(p,cen(t))<tw*.8){t.d-=.2;t.firstChild.style.opacity=Math.max(0,t.d);if(t.d<.7)t.querySelectorAll('.fd:not(.fly)').forEach(x=>{x.classList.add('fly');x.style.setProperty('--fx',R(-90,90)+'px');x.style.setProperty('--fy',(t.classList.contains('lo')?-1:1)*R(60,130)+'px');S.pop();c.after(()=>x.remove(),450)});if(t.d<=0){t.d=0;t.classList.add('cln');tone(620+cl*55,0,.12,'triangle',.16);const q=cen(t);fx(q.x,q.y,'✨',56);cl++;chk()}}});
    gs.forEach(g=>{if(g.hp>0&&now-g.lt>240&&dst(p,cen(g))<tw*.75){g.lt=now;g.hp--;scare(g);const q=cen(g);if(g.hp>0){S.squeak();wdrops(q.x,q.y-20,6);const o=ts.filter(t=>t!==g.t&&!gs.some(x=>x.hp>0&&x.t===t));put(g,(o.length?pick(o,1):pick(ts,1))[0])}else{g.classList.add('out');S.pop();tone(1500,0,.25,'sine',.16,260);fx(q.x,q.y-20,'💥',70);gl--;c.after(()=>g.remove(),520);chk()}}})},c)}
{const s=document.createElement('style');s.textContent=`
.t2tools{position:absolute;left:0;right:0;bottom:3%;height:min(24vh,170px);pointer-events:none}
.t2br{position:absolute;left:6%;bottom:8%;width:min(58vw,330px)}.t2br svg,.t2gh svg{width:100%;display:block;overflow:visible}.t2br .pst{transition:stroke-dashoffset .8s linear}
.t2br.todo{animation:pulse2 .7s infinite}
.t2gh{width:min(56vmin,300px);translate:38% -30%;rotate:-18deg}
.t2tb{position:absolute;right:8%;bottom:4%;width:min(15vw,82px);background:none;border:0;padding:0;pointer-events:auto;transition:right .5s,bottom .5s,rotate .5s,opacity .4s}.t2tb svg{width:100%;display:block}
.t2tb.todo{animation:pulse2 .7s infinite}.t2tb.sq{right:calc(94% - min(58vw,330px)*.2 - min(15vw,82px)*.5);bottom:calc(8% + min(58vw,330px)*.17);rotate:155deg}.t2tb.sq svg{animation:t2sq .5s .55s 2}@keyframes t2sq{50%{transform:scale(.82,1.06)}}
.t2tb.sq .ghand,.t2fc.on .ghand,.t2fc:not(.todo) .ghand{display:none}.t2tb.bye{opacity:0}
.t2rs{position:absolute;left:0;right:0;bottom:1.5%;height:min(18vh,150px)}
.t2fc{position:absolute;left:50%;top:0;width:min(20vw,84px);aspect-ratio:209/180;translate:-62% 0;background:none;border:0;padding:0;overflow:visible}.t2fc img{position:absolute;left:0;top:0;width:100%;display:block;clip-path:inset(0 0 65.4% 0);pointer-events:none}.t2fc.todo{animation:pulse2 .7s infinite}
.t2st{position:absolute;left:calc(50% - min(20vw,84px)*.24 - 5px);top:calc(min(20vw,84px)*.8);width:10px;height:0;background:linear-gradient(90deg,#bfe9ff,#7fd0ff);border-radius:5px;transition:height .2s}.t2st.on{height:46%}
.t2cup{position:absolute;left:50%;bottom:0;width:min(15vw,64px);translate:-74% 0;touch-action:none}.t2cup svg{width:100%;display:block}.t2cup.todo{animation:pulse2 .7s infinite}
.t2w{position:absolute;left:11%;right:11%;bottom:13%;height:0;background:linear-gradient(rgba(150,220,255,.75),rgba(90,180,250,.8));border-radius:40% 40% 46% 46%/18% 18% 60% 60%;transition:height .6s,translate .08s;z-index:6;pointer-events:none}.t2w.in{height:50%}.t2w.out{height:0;transition:height .9s}
.t2sp{position:absolute;width:16px;margin-left:-8px;background:linear-gradient(90deg,#bfe9ff,#7fd0ff);border-radius:8px;transform-origin:top;transform:scaleY(0);z-index:7}.t2sp.on{animation:t2spa 1.1s forwards}@keyframes t2spa{0%{transform:scaleY(0)}30%,75%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}
.t2bs{position:absolute;left:50%;bottom:-3%;width:min(70vw,360px);height:9%;translate:-50% 0;background:linear-gradient(#f4f8fb,#c9d6e2);border-radius:50% 50% 0 0/100% 100% 0 0;box-shadow:inset 0 8px 0 #fff;z-index:5}
.fd.fly{transition:transform .42s ease-out,opacity .42s;transform:translate(var(--fx),var(--fy)) rotate(260deg) scale(1.5);opacity:0;z-index:9}
`;document.head.appendChild(s)}

// ---------- 굽기 v2: 서서히 익는 표현 + 뒤집개로 뒤집기 (팬케이크·고기 공통) ----------
{const s=document.createElement('style');s.textContent=`
.fry.fr2{overflow:hidden;transition:filter .3s}.fry.fr2 .edge{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 calc(var(--ck)*10px) rgba(176,104,30,.8),inset 0 0 calc(var(--ck)*26px) rgba(200,130,50,.7);z-index:2}
.fry.fr2 .bb{position:absolute;width:7%;aspect-ratio:1;border-radius:50%;background:rgba(150,100,40,.4);box-shadow:inset 0 2px 0 rgba(255,255,255,.55);z-index:2;opacity:calc((var(--ck) - var(--d))*6)}
.fry.fr2.s1::after{opacity:0}.fry.fr2.s1 .edge,.fry.fr2.s1 .bb{display:none}.fry.fr2.s1{filter:brightness(calc(1.14 - var(--ck2,0)*.16));background:radial-gradient(circle at 40% 35%,#e9a64a,var(--done) 70%)}
.fry.fr2.patty.s1{background:radial-gradient(circle at 40% 35%,#8a4c28,var(--done) 70%)}
.fry.flp2{animation:flp2 .7s}@keyframes flp2{45%{translate:0 -95%;scale:1 .06;rotate:10deg}}
.spat{position:absolute;right:-3%;bottom:0;width:34%;z-index:6;opacity:0;transition:opacity .3s,right .3s,bottom .3s,rotate .3s;touch-action:none;pointer-events:none}.spat svg,.spatg svg{width:100%;display:block}
.spat.on{opacity:1;pointer-events:auto}.spat.todo{animation:pulse2 .7s infinite}.spat.under{right:26%;bottom:26%}.spat.lift{bottom:66%;rotate:-28deg}
.spatg{width:min(34vmin,170px)}
`;document.head.appendChild(s);
const SPV=SP.a_spatula?`<div style="aspect-ratio:520/223;position:relative;pointer-events:none"><img src="${SP.a_spatula}" alt="" style="position:absolute;left:50%;top:50%;width:42.9%;translate:-50% -50%;rotate:-90deg;filter:drop-shadow(0 4px 0 rgba(0,0,0,.15))"></div>`:'<svg viewBox="0 0 220 90"><rect x="96" y="36" width="120" height="18" rx="9" fill="#ff8fbd" stroke="#c94c80" stroke-width="4"/><path d="M6 20q0-10 10-10h70q12 0 12 12v46q0 12-12 12H16q-10 0-10-10z" fill="#dfe6ee" stroke="#8f9cab" stroke-width="4"/><g stroke="#8f9cab" stroke-width="6" stroke-linecap="round"><path d="M28 28v34M50 28v34M72 28v34"/></g></svg>';
STEP.flip=function(c,st,sc,done,what){const pk=what==='pancake',nm=pk?'팬케이크':'고기';ctip(sc,nm+(pk?'가':'가')+' 서서히 익어 가요');const wk=work(sc),v=vessel(wk,'pan',{items:[]}),f=E('div','fry fr2 '+what,'<i class="edge"></i>'+[...Array(7)].map((_,i)=>`<i class="bb" style="left:${R(16,74)|0}%;top:${R(16,74)|0}%;--d:${(.22+i*.09).toFixed(2)}"></i>`).join(''),v),set=meter(wk),sp=E('div','spat',SPV,wk);let side=0,t=0,wait=false,fin=false,said=0,busy=false;
  c.every(()=>{if(wait||fin||busy)return;t+=.03;set((side+Math.min(1,t))/2);f.style.setProperty(side?'--ck2':'--ck',Math.min(1,t));if(Math.random()<.3)S.sizzle();if(Math.random()<.22){const q=cen(f);fx(q.x+R(-40,40),q.y-20,'♨️',26)}
    if(!side&&!said&&t>.5){said=1;ctip(sc,'가장자리가 노릇노릇해져요')}
    if(t>=1){if(side==0){wait=true;ctip(sc,'뒤집개를 끌어다 '+nm+' 밑에 쏙 넣어요');say('뒤집개로 뒤집어요');sp.classList.add('on','todo')}else{fin=true;st.fried=what;S.ding();sp.remove();const q=cen(f);fx(q.x,q.y,'✨',70);done()}}},120);
  tdrag(sp,`<div class="spatg">${SPV}</div>`,{ok:()=>wait,fly:()=>cen(f),drop:p=>{if(!inR(p,v,24))return false;wait=false;busy=true;sp.classList.remove('todo');sp.classList.add('under');S.pop();c.after(()=>{f.classList.add('flp2');sp.classList.add('lift');S.boing()},320);c.after(()=>f.classList.add('s1'),640);
    c.after(()=>{f.classList.remove('flp2');sp.classList.remove('under','lift','on');side=1;t=0;busy=false;ctip(sc,'반대쪽도 노릇노릇 구워요');S.sizzle()},1080);return true}})}}

// ---------- 볶음밥: 볶을 때 팬 안이 들썩이고, 접시에는 진짜 밥을 소복하게 담아 꾸미기 ----------
{const s=document.createElement('style');s.textContent=`
.dish.jrp{aspect-ratio:1;position:relative}.jrp .pl{position:absolute;inset:3%;border-radius:50%;background:radial-gradient(#fff 0 57%,#eef2f8 58% 100%);box-shadow:0 9px 0 #d3dbe7,inset 0 0 0 7px #fff}
.jrp img.m{position:absolute;left:50%;top:49%;width:74%;translate:-50% -50%;scale:var(--s,0);transition:scale .4s cubic-bezier(.3,1.6,.5,1);filter:drop-shadow(0 6px 0 rgba(160,110,30,.25));pointer-events:none}
.jsp{position:relative;width:min(22vmin,120px);height:min(13vmin,70px)}.jsp i{position:absolute;left:0;top:18%;width:52%;height:78%;border-radius:50%;background:radial-gradient(#f7f9fc,#c9d2de);box-shadow:0 0 0 2px #9aa6b5}.jsp i::after{content:"";position:absolute;left:92%;top:38%;width:96%;height:22%;border-radius:0 8px 8px 0;background:linear-gradient(#e9eef4,#b7c1ce);box-shadow:0 0 0 2px #9aa6b5}.jsp img{position:absolute;left:3%;top:0;width:46%;filter:drop-shadow(0 2px 0 rgba(160,110,30,.3))}
.jrp .gx{position:absolute;translate:-50% -50%;animation:pop2 .3s;pointer-events:none}.jrp .gxe{left:50%;top:44%;width:44%;z-index:3}.jrp .gxk{left:50%;top:43%;width:17%;z-index:5}
.geg{display:block;position:relative;width:100%;aspect-ratio:1.18;background:#fffdf6;border-radius:58% 42% 55% 45%/52% 60% 40% 48%;box-shadow:inset -3px -4px 0 #ece4cf,0 3px 0 rgba(150,110,40,.28)}.geg b{position:absolute;left:30%;top:24%;width:42%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe27a,#ffb300 70%);box-shadow:inset -2px -3px 0 #f09a00}
.gkt{display:block;width:100%}.gegi{display:block;width:100%;filter:drop-shadow(0 3px 0 rgba(150,110,40,.25))}.tray .gti>.gegi{width:74%}
.jrp .gsc,.gscs u{width:5.5%;aspect-ratio:1;border-radius:50%;border:3px solid #43a047;background:#d9f2b4;box-sizing:border-box}.jrp .gsc{position:absolute;translate:-50% -50%;z-index:4;animation:pop2 .3s backwards;text-decoration:none}
.gscs{display:grid;grid-template-columns:repeat(3,1fr);gap:8%;width:70%;aspect-ratio:1}.gscs u{width:100%;text-decoration:none}
.tray .gti{display:grid;place-items:center}.tray .gti>.geg{width:70%}.tray .gti>.gkt{width:52%}
.jrp .gr{position:absolute;translate:-50% -50%;font-size:min(9vmin,46px);line-height:1;animation:pop2 .3s;z-index:3}
.spvb.tos{animation:jtos .28s}@keyframes jtos{30%{transform:translateY(-5%) rotate(-3deg) scale(1.03)}65%{transform:translateY(1%) rotate(2deg)}}
.jgr{position:absolute;width:9px;height:7px;border-radius:50%;z-index:6;pointer-events:none;animation:jgrn .5s ease-out forwards}@keyframes jgrn{0%{transform:translate(0,0)}50%{transform:translate(var(--x),-46px)}100%{transform:translate(calc(var(--x)*1.6),6px);opacity:0}}
`;document.head.appendChild(s);
const _s=STEP.stir;STEP.stir=function(c,st,sc,done0,kind,o={}){const done=()=>{if(o.cook&&st.liq)st.liq=o.base||'#f6b352';done0()};_s(c,st,sc,done,kind,o);const v=sc.querySelector('.ves');if(!v||!o.cook)return;let lp=0,k=0;
  c.every(()=>{if(!v.isConnected)return;const p=parseFloat(v.style.getPropertyValue('--ck'))||0,b=v.querySelector('.spvb');if(p>lp+.004&&b){lp=p;b.classList.remove('tos');void b.offsetWidth;b.classList.add('tos');if(++k%2==0)S.sizzle();
    for(let i=0;i<3;i++){const g=E('i','jgr',null,v,{left:R(30,66)+'%',top:R(36,56)+'%',background:pick(['#fff3c9','#ffd84a','#ff8a2a','#6fbf4a'],1)[0]});g.style.setProperty('--x',R(-26,26)+'px');c.after(()=>g.remove(),520)}}},150)};
const _p=STEP.plate;STEP.plate=function(c,st,sc,done,kind){if(!(kind==='plate'&&st.spv==='krice'&&SP.krm))return _p(c,st,sc,done,kind);
  ctip(sc,'숟가락으로 떠서 접시에 소복이 담아요');const wk=work(sc),src=vessel(wk,st.vk,st);spvOn(src,'krice',3);src.classList.add('psrc');src.style.left='25%';src.style.width='46%';
  const d=st.dish=document.createElement('div');d.className='dish jrp';d.innerHTML=`<i class="pl"></i><img class="m" src="${SP.krm}" alt="">`;const w=E('div','dishw pdst',null,wk,{left:'76%',width:'46%'});w.appendChild(d);let n=0;
  tdrag(src,SP.a_spoonrice?`<img class="jsi" src="${SP.a_spoonrice}" alt="">`:`<div class="jsp"><i></i><img src="${SP.krm}" alt=""></div>`,{ok:()=>n<3,drop:p=>{if(!inR(p,w,14))return false;n++;d.style.setProperty('--s',[.55,.8,1][n-1]);S.pop();const q=cen(d);fx(q.x,q.y-20,'✨',40);
    if(n>=3){src.style.opacity=.45;c.after(garnish,500)}else ctip(sc,`한 숟가락 더! (${n}/3)`);return true}});
  function garnish(){ctip(sc,'예쁘게 꾸며 볼까요? 톡톡 눌러 올려요');const tr=E('div','tray',null,sc);let k=0;
    const EGG=SP.egg_fry?`<img class="gegi" src="${SP.egg_fry}" alt="">`:'<i class="geg"><b></b></i>',SC='<i class="gscs">'+[...Array(9)].map(()=>'<u></u>').join('')+'</i>',KT='<svg class="gkt" viewBox="0 0 60 56"><path d="M30 50C8 34 6 18 16 12c7-4 12 0 14 6 2-6 7-10 14-6 10 6 8 22-14 38z" fill="none" stroke="#e53935" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const G=[[EGG,'달걀 프라이',()=>{E('div','gx gxe',EGG,d)}],[SC,'송송 썬 파',()=>{[[30,38],[70,36],[24,58],[76,60],[40,74],[62,76],[50,26],[34,50],[68,48]].forEach(([x,y],q)=>{const u=E('u','gsc',null,d,{left:x+'%',top:y+'%'});u.style.animationDelay=q*.04+'s'})}],[KT,'케첩 하트',()=>{E('div','gx gxk',KT,d)}]];
    G.forEach(([ic,nm,put])=>{const it=E('div','it todo gti',ic,tr);it.onclick=()=>{if(it.classList.contains('used'))return;it.classList.add('used');it.classList.remove('todo');put();say(nm);S.drum();const q=cen(d);fx(q.x,q.y-10,'✨',36);
      if(++k>=G.length){tr.remove();[523,659,784].forEach((f,i)=>tone(f,i*.1,.2,'triangle'));fx(q.x,q.y,'✨',90);confetti(16);ctip(sc,'와, 예쁜 볶음밥 완성!');c.after(done,900)}}})}}}

// ---------- 썰기 v3: 위에서 본 칼(칼등이 보임), 썬 모양 그대로 남기기, 볶음밥은 잘게 다지기 ----------
{const s=document.createElement('style');s.textContent=`
.ingw.c3{transition:left .25s}.ingw.c3>svg,.slc{transition:transform .25s,clip-path .1s}.slc{position:absolute;inset:0;pointer-events:none}
.cf3{filter:drop-shadow(0 4px 0 rgba(0,0,0,.14))}.cfr{position:absolute;inset:0;pointer-events:none;transition:transform .22s}.cfr>svg{width:100%;height:100%;display:block}.cdl{position:absolute;left:-8%;right:-8%;height:0;border-top:4px dashed #fff;filter:drop-shadow(0 0 2px rgba(0,0,0,.35));z-index:7;pointer-events:none}.cf3 .guide{filter:drop-shadow(0 0 2px rgba(0,0,0,.35));z-index:7}.cf3.hop3{animation:pop2 .3s}.slc svg{width:100%;height:100%;display:block}
.kn3{position:absolute;width:min(5vmin,26px);translate:-50% 0;z-index:8;pointer-events:none;height:170%;top:-165%;transition:top .06s linear}
.kn3 b{position:absolute;left:36%;right:36%;top:0;bottom:30%;background:linear-gradient(90deg,#aab4c0,#f4f7fa 45%,#c3ccd6);border-radius:6px 6px 2px 2px;box-shadow:0 0 0 1.5px #8c97a5}
.kn3 i{position:absolute;left:8%;right:8%;top:70%;bottom:0;background:linear-gradient(90deg,#8a5a36,#b9824f 50%,#8a5a36);border-radius:6px 6px 10px 10px;box-shadow:0 0 0 2px #6b4226}
.kn3.kimg{width:min(7vmin,40px)}.kn3.kimg img{position:absolute;left:50%;bottom:0;height:100%;translate:-50% 0;rotate:180deg;filter:drop-shadow(0 -4px 4px #0003)}.kn3.kimg.chp{width:min(12vmin,64px)}
.kn3.hz{rotate:90deg;transform-origin:50% 60%}
.kn3.ch{animation:kn3c .16s}@keyframes kn3c{50%{scale:1.25 1}}
.dcb{position:absolute;width:5.2%;aspect-ratio:1;border-radius:22%;translate:-50% -50%;box-shadow:inset 0 -3px 0 rgba(0,0,0,.14),0 3px 0 rgba(0,0,0,.12);animation:pop2 .25s;z-index:3}
.dln{position:absolute;left:8%;right:8%;border-top:5px dashed #fff;opacity:.9;z-index:7;pointer-events:none}
`;document.head.appendChild(s);
STEP.cut=function(c,st,sc,done,k,n=5){const nm=ING[k][0],dice=st.rcp&&(st.rcp.name==='볶음밥'||st.rcp.name==='야채 수프'),m=1;ctip(sc,eul(nm)+' 칼로 쓱! 썰어요');const wk=work(sc),bd=E('div','board',null,wk),rnd=ING[k][3]==='round',wf=rnd?60:92,gp=3.4;
  // 재료를 n조각으로 미리 나눠 두고 자른 만큼 벌어지게 함. 다지기(볶음밥·수프)는 아무 데나 톡톡 내려칠 때마다 근처 조각이 둘로 쪼개지며 흩어짐
  const h=E('div','ingw c3 cf3','',bd,{width:wf+'%',left:'50%',top:'47%'});h.innerHTML=ingSVG(k);const sv=h.firstChild;sv.style.visibility='hidden';
  let fr=[];for(let x=0;x<n;x++){const e=E('div','cfr',ingSVG(k),h);e.r=[x/n,(x+1)/n,0,1];e.x=x;e.ox=0;e.oy=0;e.rot=0;fr.push(e)}
  const clip=e=>{const [a,b,t,u]=e.r;e.style.clipPath=`inset(${t*100}% ${(1-b)*100}% ${(1-u)*100}% ${a*100}%)`};fr.forEach(clip);
  const g=E('div','guide',null,h),kn=E('div','kn3'+(SP.kn_up?' kimg':''),SP.kn_up?`<img src="${SP.kn_up}">`:'<b></b><i></i>',h);let i=0,ph=0,fin=false,s0=null,t0=0,mvd=0,busy=false,chops=0;
  const put=e=>{const [a,b,t,u]=e.r;e.style.transformOrigin=`${(a+b)*50}% ${(t+u)*50}%`;e.style.transform=`translate(${e.ox}%,${e.oy}%) rotate(${e.rot}deg)`};
  const pos=()=>{fr.forEach(e=>{e.ox=gp*Math.max(0,e.x-(n-i)+1)-gp*i/2;put(e)});const gx=(n-1-i)/n*100-gp*i/2;g.style.left=gx+'%';if(ph==0)kn.style.left=gx+'%'};pos();
  const spl=(x,y)=>{const r=rc(h);chips(r.left+r.width*x,r.top+r.height*y,ING[k][2]||'#fff3d0',ING[k][1])};
  const vcut=()=>{if(busy||fin)return;busy=true;S.chop();kn.style.transition='top .12s ease-in';kn.style.top='-60%';c.after(()=>{spl((n-1-i)/n,.5);st.pieces.push(k);i++;pos();kn.style.top='-165%';
      if(i>=n-1){st.pieces.push(k);g.remove();if(dice){ph=1;c.after(()=>{busy=false;dstart()},380)}else{fin=true;kn.remove();c.after(()=>{S.pop();done()},450)}}else c.after(()=>{busy=false},160)},130)};
  const NEED=16,MAXF=72,bar=E('div','chbar','<i></i>',bd);bar.style.display='none';
  const dstart=()=>{if(k==='carrot'&&SP.ig_carrot_nl){fr.forEach(e=>e.querySelectorAll('image').forEach(m=>m.setAttribute('href',SP.ig_carrot_nl)));const lf=E('div','cfr',ingSVG(k).replace(SP.ig_carrot,SP.ig_carrot_lf),h);lf.style.transition='transform .7s ease-in,opacity .7s';requestAnimationFrame(()=>{lf.style.transform='translate(70%,-40%) rotate(35deg)';lf.style.opacity=0});c.after(()=>lf.remove(),750);say('꼭지는 떼어 내요')}ctip(sc,'칼로 탕탕! 마구 내려쳐서 잘게 다져요');say('탕탕탕! 잘게 다져요');kn.classList.add('chp');kn.style.transition='none';kn.style.opacity=0;bar.style.display='';bd.classList.add('chopme')};
  const cen2=e=>{const [a,b,t,u]=e.r;return [(a+b)/2*100+e.ox,(t+u)/2*100+e.oy]};
  const chopAt=(cx,cy)=>{if(fin||busy)return;busy=true;chops++;bd.classList.remove('chopme');
    const r=rc(h),px=(cx-r.left)/r.width*100,py=(cy-r.top)/r.height*100;
    kn.style.transition='none';kn.style.left=px+'%';kn.style.top=(py-150)+'%';kn.style.rotate=R(-25,25)+'deg';kn.style.opacity=1;kn.classList.remove('slam');void kn.offsetWidth;kn.classList.add('slam');
    c.after(()=>{S.chop();tone(90,0,.08,'sine',.3,60);bd.classList.remove('thud');void bd.offsetWidth;bd.classList.add('thud');chips(cx,cy,ING[k][2]||'#fff3d0',ING[k][1]);
      const ar=e=>(e.r[1]-e.r[0])*(e.r[3]-e.r[2]),near=fr.map(e=>{const [x,y]=cen2(e);return [Math.hypot(x-px,(y-py)*.6),e]}).sort((a,b)=>a[0]-b[0]).slice(0,3);fr.slice().sort((a,b)=>ar(b)-ar(a)).slice(0,2).forEach(e=>{if(!near.some(q=>q[1]===e))near.push([0,e])});
      near.forEach(([d,e],ni_)=>{const [a,b,t,u]=e.r,w=b-a,hh=u-t;
        if(Math.max(w,hh)<.06||fr.length>=MAXF){e.ox=(e.ox+R(-3,3))*.95;e.oy=(e.oy+R(-4,4))*.92;e.rot+=R(-30,30);put(e);return}
        const vert=w>hh*.8,m_=vert?(a+b)/2+R(-.12,.12)*w:(t+u)/2+R(-.12,.12)*hh;
        const e2=E('div','cfr',(k==='carrot'&&SP.ig_carrot_nl)?ingSVG(k).replace(SP.ig_carrot,SP.ig_carrot_nl):ingSVG(k),h);e2.ox=e.ox;e2.oy=e.oy;e2.rot=e.rot;e2.r=vert?[m_,b,t,u]:[a,b,m_,u];e.r=vert?[a,m_,t,u]:[a,b,t,m_];
        const sep=vert?w*100*.3+R(1.5,4):hh*100*.3+R(2,6);
        [[e,-1],[e2,1]].forEach(([q,sg])=>{if(vert)q.ox+=sg*sep;else q.oy+=sg*sep;const [x,y]=cen2(q),dx=x-px,dy=y-py,L=Math.hypot(dx,dy)||1;q.ox+=dx/L*R(.5,2);q.oy+=dy/L*R(1,3);q.ox*=.94;q.oy*=.9;q.ox=Math.max(-36,Math.min(36,q.ox));q.oy=Math.max(-28,Math.min(40,q.oy));q.rot+=R(-40,40);clip(q);put(q)});fr.push(e2)});
      bar.firstChild.style.width=Math.min(100,chops/NEED*100)+'%';
      c.after(()=>{kn.style.opacity=0;busy=false;
        if(chops>=NEED){fin=true;kn.remove();bar.remove();fr.forEach(e=>{e.ox*=.85;e.oy*=.7;e.rot+=R(-15,15);e.style.transition='transform .45s';put(e)});h.classList.add('hop3');S.pop();[660,880,1040].forEach((q,j)=>tone(q,j*.08,.12,'triangle',.14));const q=cen(h);fx(q.x,q.y,'✨',60);ctip(sc,'와! 잘게 다졌어요');c.after(done,1000)}},150)},110)};
  const cdn=e=>{if(fin||busy||!e.isPrimary||!bd.isConnected||e.target.closest('button,#top,.pinfo,.it'))return;if(ph==1){const r=rc(bd);if(e.clientX<r.left-20||e.clientX>r.right+20||e.clientY<r.top-20||e.clientY>r.bottom+20)return;e.preventDefault();return chopAt(e.clientX,e.clientY)}s0=e.clientY;t0=Date.now();mvd=0},cmv=e=>{if(s0==null||fin||busy||!e.isPrimary||ph)return;const r=rc(h),d=e.clientY-s0;mvd=Math.max(mvd,Math.abs(d));
    kn.style.transition='none';kn.style.top=Math.min(-60,-165+Math.max(0,d)/r.height*105)+'%';if(d>r.height*.3){s0=null;vcut()}};stage.addEventListener('pointerdown',cdn);addEventListener('pointermove',cmv);c.stops.push(()=>{stage.removeEventListener('pointerdown',cdn);removeEventListener('pointermove',cmv)});
  const up=()=>{if(s0==null)return;s0=null;if(fin||busy||ph)return;if(mvd<12&&Date.now()-t0<500)vcut();else{kn.style.transition='top .12s';kn.style.top='-165%'}};addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up))}}

// ---------- 낚시 v3: 미끼 고르기 → 던지기 → 기다리기 → 입질! 연타로 감기 → "○○를 잡았다!" 크기·최고 기록 ----------
{const s=document.createElement('style');s.textContent=`
.f3dc{position:absolute;translate:-50% 0;z-index:1;pointer-events:none}.f3dc.sway{transform-origin:50% 100%;animation:f3sw 4s ease-in-out infinite alternate}@keyframes f3sw{from{rotate:-4deg}to{rotate:4deg}}
.f3am{position:absolute;width:min(16vmin,88px);translate:-50% -50%;z-index:2;opacity:.55;pointer-events:none;filter:saturate(.7)}
.f3bob{position:absolute;width:min(7vmin,36px);aspect-ratio:.8;translate:-50% -60%;z-index:6;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:linear-gradient(#ff5b5b 0 50%,#fff 50%);box-shadow:0 0 0 3px #c93c3c;transition:left .55s cubic-bezier(.3,.6,.6,1),top .55s cubic-bezier(.4,-.6,.7,1);display:none}
.f3bob.fl{animation:f3fl 1.2s ease-in-out infinite}@keyframes f3fl{50%{translate:-50% -48%}}.f3bob.dip{animation:f3dp .25s infinite}@keyframes f3dp{50%{translate:-50% -20%}}
.f3tg{position:absolute;width:min(26vmin,130px);aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:6px dashed #fff;background:rgba(255,255,255,.25);z-index:7;animation:pulse2 .7s infinite}.f3tg .ghand{top:10%}
.f3fish{position:absolute;translate:-50% -50%;z-index:5;pointer-events:none;transition:opacity .4s}.f3fish img{width:100%;display:block}.f3fish.shk{animation:gsh .12s infinite}
.f3tap{position:absolute;inset:0;z-index:20;background:none;border:0}.f3tap .ghand{top:auto;bottom:16%;font-size:min(20vmin,110px)}
.f3g{position:absolute;left:50%;bottom:6%;width:min(80vw,420px);height:34px;translate:-50% 0;background:#fff;border-radius:999px;border:5px solid #fff;box-shadow:0 5px 0 rgba(0,0,0,.15);z-index:21;overflow:hidden;pointer-events:none}.f3g i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd23f,#ff7fae);border-radius:999px;transition:width .12s}
.f3show{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.95),rgba(190,235,255,.9));animation:pop2 .3s}
.f3show .ry{position:absolute;width:160vmax;height:160vmax;background:repeating-conic-gradient(rgba(255,220,90,.35) 0 10deg,transparent 10deg 20deg);animation:spin 14s linear infinite;z-index:0}@keyframes spin{to{rotate:360deg}}
.f3show>*{position:relative;z-index:1}.f3show .fi{position:relative;animation:f3jp .7s cubic-bezier(.3,1.6,.5,1)}@keyframes f3jp{0%{transform:translateY(60vh) rotate(-40deg) scale(.4)}}.f3show .fi img{display:block;width:100%}
.f3show .cr{position:absolute;left:50%;top:-34%;width:44%;translate:-50% 0;animation:pop2 .4s .5s both}
.f3show h2{font-size:clamp(26px,7.5vw,52px);color:#ff4f93;-webkit-text-stroke:5px #fff;paint-order:stroke fill;margin:0;text-align:center}
.f3show .sz{font-size:clamp(22px,6vw,40px);color:#2f6fb0;background:#fff;border-radius:999px;padding:4px 26px;box-shadow:0 5px 0 #cfe6f7}
.f3show .rl{width:min(80vw,440px);height:26px;border-radius:8px;background:repeating-linear-gradient(90deg,#ffe9a8 0 9.5%,#e0b84f 9.5% 10%);box-shadow:0 4px 0 #c99a2f;position:relative}.f3show .rl i{position:absolute;left:0;top:-8px;bottom:-8px;border-right:6px solid #ff4f93;transition:width 1s .4s}
.f3show .nr{font-size:clamp(24px,7vw,46px);color:#fff;background:linear-gradient(#ffb300,#ff7a00);border:5px solid #fff;border-radius:999px;padding:4px 28px;box-shadow:0 6px 0 #c85e00;animation:pulse2 .6s infinite}
.f3rec{position:absolute;right:3%;top:calc(36% - min(34vmin,190px));background:#fff;border-radius:16px;padding:6px 14px;font-size:clamp(15px,3.8vw,22px);color:#5a4a6a;box-shadow:0 5px 0 #d8e6f2;z-index:4;text-align:center;line-height:1.25}.f3rec b{color:#ff7a00;font-weight:400;font-size:1.25em}
.f3sk{position:absolute;width:min(40vmin,210px);translate:-50% -50%;z-index:6;pointer-events:none;transition:left 1s linear,top 1s linear}.f3sk img{width:100%;display:block}
`;document.head.appendChild(s)}
function fishing3(c){const goal=3+lv('fish',2),SPC={fs_puff:['복어',12,30],fs_angel:['줄무늬 열대어',10,26],fs_lion:['쏠배감펭',18,38],fs_fly:['날치',20,42],fs_ray:['가오리',35,90],fs_ang:['아귀',30,70],fs_ham:['귀상어',80,150]},
    BAIT=[['🪱','지렁이',['fs_puff','fs_angel','fs_lion']],['🦐','새우',['fs_ray','fs_ang','fs_ham','fs_fly']],['🍞','빵 조각',['fs_fly','fs_angel','fs_puff']]];
  room('linear-gradient(#bfe9ff 0 36%,#5fc0f0 36% 64%,#2f8fd0)');const S0=()=>rc(stage),top=()=>S0().height*.36;
  [['sd_sand',50,60],['sd_rock2',15,36],['sd_cave',88,30],['sd_kelp',5,16,1],['sd_coral1',72,20,1],['sd_reef',33,26],['sd_grass',58,20,1],['sd_shell',46,13],['sd_kelp',96,13,1]].forEach(([k,x,w,sw])=>{if(!SP[k])return;const m=E('img','f3dc'+(sw?' sway':''),null,stage,{left:x+'%',bottom:'-1%',width:w+'%'});m.src=SP[k];m.alt=''});
  for(let i=0;i<7;i++)E('i','fs2bub',null,stage,{left:R(4,96)+'%',animationDuration:R(4,9)+'s',animationDelay:R(-8,0)+'s'});
  E('div','fs2dock');const sol=E('img','fs2sol',null,stage);sol.src=SOLP.idle[0];sol.alt='';const bk=E('div','fs2bk','🪣',stage,{right:'6%'}),sv=E('div','f2sv','<svg><path class="ln"/><path class="rod"/></svg>'),ln=sv.querySelector('.ln'),rod=sv.querySelector('.rod'),bob=E('div','f3bob'),rec=E('div','f3rec');
  const am=Object.keys(SPC).slice(0,5).map((k,i)=>{const m=E('img','f3am',null,stage);m.src=SP[k];m.alt='';return{e:m,x:R(10,90),y:R(52,84),v:(i%2?1:-1)*R(3,6),ph:R(0,6)}});
  let n=0,best=0,cur=null,bx=0,by=0,busy=false;const recShow=()=>{const r=SAVE.frec||0;rec.innerHTML=r?`👑 최고 기록<br><b>${r}cm</b>`:'👑 최고 기록<br><b>?</b>'};recShow();
  const tipx=()=>{const r=rc(sol),s=S0();return{x:r.left-s.left+r.width*1.25,y:r.top-s.top+r.height*.05}};
  const lay=()=>{const t=tipx(),r=rc(sol),s=S0(),sx=r.left-s.left,sy=r.top-s.top;rod.setAttribute('d',`M${sx+s.left+r.width*.7} ${sy+s.top+r.height*.55} Q${sx+s.left+r.width} ${sy+s.top} ${t.x+s.left} ${t.y+s.top}`);const b=bob.style.display==='block'?cen(bob):{x:t.x+s.left,y:t.y+s.top+60};ln.setAttribute('d',`M${t.x+s.left} ${t.y+s.top} Q${(t.x+s.left+b.x)/2} ${Math.min(t.y+s.top,b.y)-10} ${b.x} ${b.y}`)};
  c.loop(dt=>{const d=dt/60,t=Date.now()/600;am.forEach(f=>{f.x+=f.v*d;if(f.x<6){f.x=6;f.v=Math.abs(f.v)}if(f.x>94){f.x=94;f.v=-Math.abs(f.v)}f.e.style.left=f.x+'%';f.e.style.top=f.y+Math.sin(t+f.ph)*1.5+'%';f.e.style.transform=f.v>0?'scaleX(-1)':''});lay()});
  const bait=()=>{bob.style.display='none';setTip('어떤 미끼를 쓸까요? 골라 봐요');say('어떤 미끼를 쓸까요?');const tr=E('div','tray');BAIT.forEach(b=>{const it=E('div','it todo',b[0],tr);it.onclick=()=>{S.pop();say(b[1]);tr.remove();cast(b)}})};
  const cast=b=>{setTip('물 위의 동그라미를 톡! 낚싯줄을 던져요');say('동그라미를 톡 눌러 던져요');const s=S0(),tg=E('button','f3tg','<span class="ghand">👆</span>',stage,{left:R(52,82)+'%',top:(36+R(7,12))+'%'});
    tg.onclick=()=>{const q=cen(tg);tg.remove();const t=tipx();bob.className='f3bob';bob.style.transition='none';bob.style.left=t.x+'px';bob.style.top=t.y+'px';bob.style.display='block';void bob.offsetWidth;bob.style.transition='';bx=q.x-s.left;by=top()+4;bob.style.left=bx+'px';bob.style.top=by+'px';tone(700,0,.3,'sine',.1,-300);
      c.after(()=>{S.splash();bob.classList.add('fl');for(let i=0;i<5;i++)wdrops(q.x+R(-30,30),s.top+by,3);wait(b)},580)}};
  const wait=b=>{setTip('쉿! 물고기가 올 때까지 기다려요');say('쉿! 기다려요');const k=b[2][RI(b[2].length)],[nm,mn,mx]=SPC[k],sz=Math.round(R(mn,mx)),big=(sz-mn)/(mx-mn),w=Math.min(34,10+sz*.18);cur={k,nm,sz,big};
    const f=E('div','f3fish',`<img src="${SP[k]}" alt="">`,stage,{width:`min(${w*1.6}vmin,${w*8}px)`,opacity:.45}),s=S0(),fromL=Math.random()<.5;f.style.left=(fromL?-15:115)+'%';f.style.top=(by+s.height*.2)+'px';f.firstChild.style.transform=fromL?'scaleX(-1)':'';cur.f=f;
    const T=R(1500,3000);f.style.transition=`left ${T}ms linear,top ${T}ms linear,opacity .4s`;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.left=bx+'px';f.style.top=(by+s.height*.07)+'px'}));c.after(()=>bite(),T+200)};
  const bite=()=>{const f=cur.f,need=7+Math.round(cur.big*7)+Math.min(4,lv('fish',2)*2);let p=0,dn=false,sk=null;bob.classList.remove('fl');bob.classList.add('dip');f.style.opacity=1;f.classList.add('shk');S.boing();tone(900,0,.12,'triangle',.16,1500);const q=cen(bob);fx(q.x,q.y-50,'❗',70);setTip('물었다! 화면을 마구마구 눌러요!');say('물었다! 마구 눌러요!');
    const tap=E('button','f3tap','<span class="ghand">👆</span>'),g=E('div','f3g','<i></i>'),s=S0(),d0=s.height*.26;
    if(SP.sk_ang&&n>0&&Math.random()<.5){sk=E('div','f3sk',`<img src="${SP.sk_ang}" alt="">`,stage);const L=bx<s.width/2;sk.style.left=(L?115:-15)+'%';sk.style.top=(by+d0)+'px';sk.firstChild.style.transform=L?'':'scaleX(-1)';sk.style.transition='left 5s linear,top 5s linear';requestAnimationFrame(()=>requestAnimationFrame(()=>{sk.style.left=(bx+(L?90:-90))+'px'}));c.after(()=>{if(!dn){setTip('상어가 쫓아와요! 더 빨리 눌러요!');say('상어다! 더 빨리!')}},700)}
    const upd=()=>{const r=Math.min(1,p/need);g.firstChild.style.width=r*100+'%';f.style.transition='top .12s';f.style.top=(by+s.height*.07+d0*(1-r)*.0+ (1-r)*s.height*.12)+'px'};upd();
    tap.addEventListener('pointerdown',e=>{e.preventDefault();if(dn)return;p++;S.pop();tone(500+p*40,0,.06,'triangle',.1);wdrops(e.clientX+R(-20,20),e.clientY-20,3);const hd=tap.querySelector('.ghand');upd();
      if(p>=need){dn=true;tap.remove();g.remove();if(sk){sk.firstChild.src=SP.sk_sc;sk.style.transition='left 1.2s linear';const L=parseFloat(sk.style.left)>bx;sk.firstChild.style.transform=L?'':'scaleX(-1)';sk.style.left=(L?130:-30)+'%';c.after(()=>sk.remove(),1300)}caught()}});
    c.every(()=>{if(dn||!tap.isConnected)return;p=Math.max(0,p-.12);upd()},300)};
  const caught=()=>{const {k,nm,sz,f}=cur;f.remove();give('fish_'+k,1,'🐟');bob.style.display='none';S.splash();S.cheer&&S.cheer();const isRec=sz>(SAVE.frec||0);best=Math.max(best,sz);const w=Math.min(78,34+sz*.42);
    const sh=E('div','f3show',`<div class="ry"></div><div class="fi" style="width:min(${w}vw,${w*5.2}px)">${isRec&&SP.crown?`<img class="cr" src="${SP.crown}" alt="">`:''}<img src="${SP[k]}" alt=""></div><h2>${josa(nm,'을','를')} 잡았다!</h2><div class="sz">${sz}cm</div><div class="rl"><i style="width:0"></i></div>${isRec?'<div class="nr">👑 새 기록!</div>':''}`,document.body);c.stops.push(()=>sh.remove());
    requestAnimationFrame(()=>requestAnimationFrame(()=>sh.querySelector('.rl i').style.width=Math.min(100,sz/150*100)+'%'));confetti(isRec?160:70);say(`${josa(nm,'을','를')} 잡았다! ${sz}센티미터!`);[523,659,784,1047].forEach((q,i)=>tone(q,i*.1,.22,'triangle',.16));
    if(isRec){SAVE.frec=sz;save();c.after(()=>{say('우와, 새 기록이에요!');[784,988,1175,1568].forEach((q,i)=>tone(q,i*.12,.3,'triangle',.18))},1500)}
    c.after(()=>{sh.remove();recShow();n++;const q=cen(bk);fx(q.x,q.y-30,'⭐',50);S.ding();if(n>=goal)return win(`물고기 ${goal}마리! 가장 큰 건 ${best}cm`,c);setTip(`${n}마리 잡았어요! 또 낚아 볼까?`);c.after(bait,700)},isRec?3800:2700)};
  lay();c.after(bait,500)}

// ---------- 농장 v2: 씨앗 고르기 → 땅 파기 → 심기 → 덮기 → 물 → 햇빛 → 자람 → 수확 → 창고 / 창고 재료로 숨은 요리 열기 ----------
const CROPS={carrot:{n:'당근',har:'pull'},strawberry:{n:'딸기',har:'pick'},tomato:{n:'토마토',har:'pick'},potato:{n:'감자',har:'dig'}};
const LOCKS={c_berry:['strawberry',3,'farm'],c_potsoup:['potato',3,'farm'],c_tomsal:['tomato',3,'farm'],c_carjuice:['carrot',3,'farm']};
Object.assign(RECIPES,{berry:{name:'딸기 팬케이크',bite:'🍴',steps:[['crack','bowl'],['add','bowl',['flour','milk']],['stir','bowl',{mix:1,turns:3}],['flip','pancake'],['plate','pancake'],['top',['🍓'],5],['eat']]},
  potsoup:{name:'감자 수프',bite:'🥄',steps:[['wash','potato'],['cut','potato',4],['cut','onion',4],['add','pot',['water','pieces','curry']],['stir','pot',{cook:1}],['plate','bowl'],['eat']]},
  tomsal:{name:'토마토 샐러드',bite:'🍴',steps:[['wash','tomato'],['cut','tomato',4],['cut','cucumber',5],['add','bowl',['pieces','yog']],['stir','bowl',{turns:2}],['plate','bowl'],['eat']]},
  carjuice:{name:'당근 주스',bite:'🥤',drink:1,steps:[['wash','carrot'],['cut','carrot',5],['cut','orange',4],['blend'],['eat']]}});
const barnN=k=>(SAVE.barn&&SAVE.barn[k])||0,isLocked=id=>!!LOCKS[id]&&barnN(LOCKS[id][0])<LOCKS[id][1];
const cropImg=(k,cls)=>`<img class="${cls||''}" src="${SP['ig_'+k]}" alt="">`;
function lockPop(id){const [k,n,from]=LOCKS[id],g=GAMES.find(x=>x.id===id),have=barnN(k),cn=CROPS[k].n;S.boing();document.querySelector('.lkpop')?.remove();
  const p=E('div','lkpop',`<div class="lkb"><div class="lki">${cropImg(k)}<b>×${n}</b></div><h3>${g?g.name:''}</h3><p>${josa(cn,'이','가')} ${n}개 필요해요!<br>지금 창고에 <b>${have}개</b> 있어요.</p><button class="k3 pill c-green go">🌱 농장에서 길러 오기</button><button class="lkc">닫기</button></div>`,document.body);
  say(`${josa(cn,'이','가')} ${n}개 필요해요. 농장에서 길러 올까요?`);p.querySelector('.go').onclick=()=>{p.remove();S.ding();try{SAVE.wantCrop=k}catch(e){}open(from)};p.querySelector('.lkc').onclick=()=>p.remove()}
{const s=document.createElement('style');s.textContent=`
.lkpop{position:fixed;inset:0;z-index:140;background:rgba(60,40,70,.45);display:flex;align-items:center;justify-content:center}
.lkb{background:#fff;border-radius:32px;padding:22px 24px;width:min(86vw,400px);text-align:center;box-shadow:0 10px 0 #e8c6d8;animation:pop2 .3s}.lkb h3{margin:6px 0;font-size:clamp(24px,6.4vw,34px);color:#ff4f93}.lkb p{font-size:clamp(18px,4.8vw,24px);color:#5a4a6a;margin:6px 0 16px;line-height:1.45}.lkb p b{color:#ff7a00;font-weight:400}
.lki{display:flex;align-items:center;justify-content:center;gap:8px}.lki img{width:min(28vw,120px)}.lki b{font-size:clamp(30px,9vw,48px);color:#ff7a00;font-weight:400}
.lkb .go{width:100%;min-height:72px;font-size:clamp(20px,5.4vw,28px)}.lkb .lkc{background:none;color:#a08aa0;font-size:20px;min-height:52px;margin-top:6px}
.tile.tlk i{filter:grayscale(.7) opacity(.6)}.tile .lkt{position:absolute;right:8px;top:8px;background:#fff;border-radius:999px;padding:2px 8px;font-size:15px;color:#7a6a80;display:flex;align-items:center;gap:3px;z-index:2;font-style:normal}.tile .lkt img{width:22px;height:22px;object-fit:contain}
.fspot{position:absolute;top:74%;width:min(26vw,120px);aspect-ratio:1.5;translate:-50% -50%;border-radius:50%;border:6px dashed #fff;background:rgba(255,255,255,.22);z-index:4;animation:pulse2 .7s infinite}.fspot .ghand{top:-60%}
.fplot{position:absolute;top:74%;width:min(44vw,210px);height:0;translate:-50% 0;z-index:3}
.fhole{position:absolute;left:50%;top:0;width:54%;aspect-ratio:2.2;translate:-50% -50%;border-radius:50%;background:radial-gradient(#3b2414,#5a3a22);box-shadow:inset 0 6px 0 rgba(0,0,0,.35),0 0 0 6px #b98a5e;scale:var(--h,0);transition:scale .25s}
.fmound{position:absolute;left:50%;top:0;width:66%;aspect-ratio:2.6;translate:-50% -62%;border-radius:50% 50% 46% 46%/90% 90% 20% 20%;background:linear-gradient(#b5804f,#96643a);box-shadow:inset 0 5px 0 rgba(255,255,255,.18);transition:background .6s,scale .3s;scale:0}.fmound.on{scale:1}.fmound.wet{background:linear-gradient(#7a4f2c,#5f3b20)}
.fmound.todo,.fhole.todo{animation:pulse2 .7s infinite}
.ftrw{position:absolute;width:min(20vw,96px);translate:-30% -90%;z-index:9;pointer-events:none;transform-origin:70% 10%}.ftrw svg{width:100%;display:block}.ftrw.dig{animation:fdig .42s 3}@keyframes fdig{0%{rotate:0deg;translate:-30% -110%}45%{rotate:-28deg;translate:-30% -78%}80%{rotate:14deg;translate:-22% -112%}}
.fdirt{position:absolute;width:10px;height:10px;border-radius:40%;background:#8a5a36;z-index:8;pointer-events:none;animation:jgrn .55s ease-out forwards}
.fseed{position:absolute;left:50%;top:0;width:11%;aspect-ratio:.7;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#d9b877;box-shadow:inset -3px -3px 0 #b08d4a;translate:-50% -400%;transition:translate .45s ease-in,opacity .3s .5s;z-index:2}.fseed.in{translate:-50% -60%}
.fcan{position:absolute;width:min(30vw,140px);z-index:9;pointer-events:none;translate:-10% -150%;rotate:-28deg;display:none}.fcan svg{width:100%;display:block;overflow:visible}.fcan.on{display:block}.fcan .wtr{animation:f2dash .25s linear infinite}
.fpl{position:absolute;left:50%;bottom:0;translate:-50% 8%;width:100%;transform-origin:50% 100%;transition:scale .7s cubic-bezier(.3,1.5,.5,1);pointer-events:none}.fpl svg{width:100%;display:block;overflow:visible}
.ffr{position:absolute;width:26%;translate:-50% -50%;background:none;border:0;padding:0;z-index:5;animation:pop2 .35s}.ffr img{width:100%;display:block}.ffr.todo{animation:pulse2 .7s infinite;filter:drop-shadow(0 0 8px #fff)}
.ffr.fly{transition:left .5s,top .5s,scale .5s,opacity .2s .45s;scale:.5;opacity:0;animation:none}
.fsunb{position:absolute;right:6%;top:calc(max(220px,27%));width:min(28vmin,150px);aspect-ratio:1;background:none;border:0;padding:0;z-index:6}.fsunb img{width:100%;display:block}.fsunb.todo{animation:pulse2 .7s infinite;filter:drop-shadow(0 0 14px #fff36a)}.fsunb .ghand{top:60%}
.fray{position:absolute;height:14px;background:linear-gradient(90deg,rgba(255,236,120,.9),rgba(255,236,120,0));transform-origin:0 50%;z-index:2;border-radius:8px;animation:fry2 .9s forwards;pointer-events:none}@keyframes fry2{0%{scale:0 1}40%{scale:1 1}100%{scale:1 1;opacity:0}}
.fbsk{position:absolute;right:5%;top:calc(56% - min(15vmin,80px));font-size:min(17vmin,88px);line-height:1;z-index:2}.fbsk b{position:absolute;right:-6%;top:-10%;background:#ff7a00;color:#fff;border-radius:999px;min-width:1.4em;text-align:center;font-size:.36em;font-weight:400;padding:2px 6px;border:3px solid #fff}
.barn{position:fixed;inset:0;z-index:70;background:rgba(80,50,30,.5);display:flex;align-items:center;justify-content:center}.barnb{background:linear-gradient(#ffe9c9,#f7cf9a);border:8px solid #b9763a;border-radius:28px;padding:16px 18px 20px;width:min(90vw,440px);text-align:center;animation:pop2 .3s;box-shadow:0 10px 0 #8a5426}
.barnb h3{margin:0 0 10px;font-size:clamp(24px,6.4vw,34px);color:#8a4a16}.barnr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.barnr div{background:#fff7e8;border-radius:16px;padding:8px 4px;border-bottom:8px solid #c99a6a}.barnr img{width:70%;display:block;margin:auto}.barnr b{font-size:clamp(20px,5.6vw,30px);color:#ff7a00;font-weight:400}.barnr div.nw{animation:pulse2 .6s 4;background:#fff3a8}
.barnb .un{margin-top:12px;background:#fff;border-radius:16px;padding:10px;font-size:clamp(18px,4.8vw,24px);color:#ff4f93;animation:pulse2 .7s 5}
.fpk{width:min(20vw,92px)!important;height:auto!important;padding:6px!important;display:flex;flex-direction:column;align-items:center;font-size:clamp(14px,3.6vw,18px)!important;color:#5a4a6a}.fpk img{width:86%;display:block}
`;document.head.appendChild(s)}
const FTRW='<svg viewBox="0 0 100 160"><rect x="40" y="4" width="20" height="62" rx="10" fill="#ff8fbd" stroke="#c94c80" stroke-width="4"/><rect x="45" y="60" width="10" height="26" fill="#9aa3b5"/><path d="M22 84h56v34q-28 44-56 0z" fill="#cfd8e3" stroke="#8f9cab" stroke-width="4"/><path d="M50 90v40" stroke="#aab4c0" stroke-width="5" stroke-linecap="round"/></svg>';
const FCAN='<svg viewBox="0 0 200 140"><path d="M50 40h70v80H50z" fill="#6fc6ff" stroke="#2f8fd0" stroke-width="5" stroke-linejoin="round"/><path d="M120 60l52-30 10 14-52 44z" fill="#6fc6ff" stroke="#2f8fd0" stroke-width="5" stroke-linejoin="round"/><path d="M50 56q-36 0-36 26t36 26" fill="none" stroke="#2f8fd0" stroke-width="9" stroke-linecap="round"/><ellipse cx="181" cy="36" rx="9" ry="14" fill="#bfe6ff" stroke="#2f8fd0" stroke-width="4" transform="rotate(32 181 36)"/><g class="wtr" stroke="#7fd0ff" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 12" fill="none"><path d="M186 44q20 30 16 110"/><path d="M190 36q40 30 44 112"/><path d="M180 50q4 40-8 104"/></g></svg>';
function plantSVG(k,st){const lf=(x,y,rx,ry,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c||'#4caf50'}" transform="rotate(${r} ${x} ${y})"/>`,G='#4caf50',G2='#66c15a',G3='#3d9444';let b='';
  if(st==1)return `<svg viewBox="0 0 200 200"><path d="M100 196V160" stroke="#66c15a" stroke-width="8" stroke-linecap="round"/>${lf(84,152,18,10,-30,G2)}${lf(116,152,18,10,30,G)}</svg>`;
  const s=st==2?.72:1;
  if(k==='carrot'){for(let i=0;i<3;i++){const x=46+i*54;b+=[-34,-14,6,26].map((r,j)=>`<path d="M${x} 196q${r*.9} ${-50*s} ${r*1.5} ${-96*s}" stroke="${j%2?G:G3}" stroke-width="9" stroke-linecap="round" fill="none"/>`+lf(x+r*1.5,196-96*s,12*s,22*s,r,j%2?G2:G)).join('');if(st==3)b+=`<ellipse cx="${x}" cy="196" rx="15" ry="8" fill="#ff8a2a"/>`}}
  else if(k==='potato'){for(let i=0;i<9;i++){const a=(i/8-.5)*2.6,x=100+Math.sin(a)*70*s,y=190-Math.cos(a)*84*s-18;b+=`<path d="M100 196Q${100+Math.sin(a)*30} ${150} ${x} ${y}" stroke="${G3}" stroke-width="6" fill="none"/>`+lf(x,y,22*s,14*s,a*40,i%2?G:G2)}if(st==3)b+=[[70,118],[128,104],[100,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff"/><circle cx="${x}" cy="${y}" r="4" fill="#ffd23f"/>`).join('')}
  else if(k==='tomato'){b+=`<rect x="96" y="${196-170*s}" width="8" height="${170*s}" rx="4" fill="#b9824f"/><path d="M100 196q-14 ${-80*s} 4 ${-160*s}" stroke="${G3}" stroke-width="7" fill="none"/>`;for(let i=0;i<6;i++){const y=186-(i+1)*24*s,d=i%2?1:-1;b+=`<path d="M100 ${y}q${d*20} -6 ${d*44} -2" stroke="${G3}" stroke-width="5" fill="none"/>`+lf(100+d*48,y-2,22*s,12*s,d*-12,i%3?G:G2)}if(st==2)b+=[[70,150],[132,128],[78,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#ffe14f"/>`).join('')}
  else{for(let i=0;i<8;i++){const a=(i/7-.5)*2.9,x=100+Math.sin(a)*74*s,y=186-Math.cos(a)*50*s;b+=`<path d="M100 196Q${100+Math.sin(a)*30} 170 ${x} ${y}" stroke="${G3}" stroke-width="5" fill="none"/>`+lf(x,y,24*s,17*s,a*30,i%2?G:G2)}if(st==2)b+=[[62,160],[134,156],[100,140]].map(([x,y])=>[0,72,144,216,288].map(r=>`<ellipse cx="${x}" cy="${y-8}" rx="5" ry="8" fill="#fff" transform="rotate(${r} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f"/>`).join('')}
  return `<svg viewBox="0 0 200 200">${b}</svg>`}
function farm2(c){const rm=room('linear-gradient(#cdefff 0 40%,#a6e28d 40% 56%,#9a6a42 56%)'),oldsun=rm.querySelector('.sun');if(oldsun)oldsun.remove();const set=sbar(['🌰','🕳️','💧','☀️','🧺']);set(0);
  const bsk=E('div','fbsk','🧺<b>0</b>'),trw=E('div','ftrw',FTRW,stage,{display:'none'}),can=E('div','fcan',FCAN),sunb=E('button','fsunb',SP.ws0?`<img src="${SP.ws0}" alt="">`:'☀️');let k=null,plot=null,hole,mound,pl,got=0;
  const want=SAVE.wantCrop;delete SAVE.wantCrop;
  const at=(el,dx=0,dy=0)=>{const q=cen(el),s=rc(stage);return{left:(q.x-s.left+dx)+'px',top:(q.y-s.top+dy)+'px'}},dirt=(el,n=6)=>{const p=at(el);for(let i=0;i<n;i++){const d=E('i','fdirt',null,stage,p);d.style.setProperty('--x',R(-40,40)+'px');c.after(()=>d.remove(),560)}};
  const digAnim=(el,cb)=>{Object.assign(trw.style,at(el),{display:'block'});trw.classList.remove('dig');void trw.offsetWidth;trw.classList.add('dig');[150,570,990].forEach((t,i)=>c.after(()=>{S.scrub();dirt(el);cb&&cb(i)},t));c.after(()=>{trw.style.display='none'},1320)};
  const seedPick=()=>{setTip('어떤 씨앗을 심을까요? 골라 봐요');say('어떤 씨앗을 심을까요?');const tr=E('div','tray');Object.keys(CROPS).forEach(x=>{const it=E('button','it fpk'+(x===want?' todo':''),cropImg(x)+`<span>${CROPS[x].n} 씨앗</span>`,tr);it.onclick=()=>{k=x;S.pop();say(CROPS[x].n+' 씨앗');tr.remove();spot()}})};
  const spot=()=>{set(1);setTip('어디에 심을까요? 반짝이는 곳을 톡! 눌러요');say('반짝이는 곳을 톡 눌러 땅을 파요');const sp=[22,50,78].map((x,i)=>{const b=E('button','fspot',i==1?'<span class="ghand">👆</span>':'',stage,{left:x+'%'});b.onclick=()=>{sp.forEach(o=>o.remove());plot=E('div','fplot',null,stage,{left:x+'%'});hole=E('div','fhole',null,plot);mound=E('div','fmound',null,plot);setTip('모종삽으로 영차영차! 땅을 파요');digAnim(plot,i=>hole.style.setProperty('--h',[.5,.8,1][i]));c.after(seed,1500)};return b})};
  const seed=()=>{setTip('씨앗을 끌어다 구멍에 쏙 넣어요');say('씨앗을 구멍에 넣어요');const tr=E('div','tray'),it=E('div','it todo',cropImg(k),tr);let dn=false;tdrag(it,'<span style="display:block;width:26px;height:36px;border-radius:50%;background:#d9b877;box-shadow:inset -3px -3px 0 #b08d4a"></span>',{ok:()=>!dn,fly:()=>cen(hole),drop:p=>{if(!inR(p,hole,50))return false;dn=true;tr.remove();const s=E('div','fseed',null,plot);requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('in')));S.pop();c.after(()=>{s.remove();cover()},700);return true}})};
  const cover=()=>{setTip('구멍을 톡톡 눌러 흙을 덮어 줘요');say('흙을 덮어 줘요');hole.classList.add('todo');hole.style.pointerEvents='auto';let n=0;hole.onpointerdown=()=>{if(n>=2)return;n++;S.scrub();dirt(plot,5);hole.style.setProperty('--h',n==1?.55:0);if(n>=2){hole.classList.remove('todo');mound.classList.add('on');c.after(()=>water(()=>sprout()),500)}}};
  const water=cb=>{set(2);setTip('흙을 꾹 누르고 있으면 물뿌리개로 물을 줘요');say('꾹 눌러 물을 줘요');mound.classList.remove('wet');mound.classList.add('todo');mound.dataset.ht='hold';mound.style.pointerEvents='auto';let dn=false,p=0,fin=false;const dnf=e=>{e.preventDefault();if(fin)return;dn=true;Object.assign(can.style,at(plot));can.classList.add('on')},upf=()=>{dn=false;can.classList.remove('on')};
    mound.onpointerdown=dnf;if(pl)pl.style.pointerEvents='none';addEventListener('pointerup',upf);c.stops.push(()=>removeEventListener('pointerup',upf));
    const iv=c.every(()=>{if(fin||!dn)return;p++;if(p%2==0){noise(0,.2,.03,2500);const q=cen(plot);fx(q.x+R(-30,30),q.y-10,'💧',26)}if(p>=11){fin=true;upf();mound.classList.remove('todo');mound.dataset.ht='';mound.classList.add('wet');mound.onpointerdown=null;S.ding();cb()}},130)};
  const setPl=st=>{if(!pl)pl=E('div','fpl',null,plot);const ck='cr_'+(k==='strawberry'?'berry':k)+(st-1);pl.innerHTML=A4(ck)?AI(ck,'s'+st):plantSVG(k,st);pl.style.scale=.4;requestAnimationFrame(()=>requestAnimationFrame(()=>pl.style.scale=1));S.pop();const q=cen(plot);fx(q.x,q.y-60,'✨',60);[523,784].forEach((f,i)=>tone(f,i*.1,.18,'triangle',.14))};
  const sprout=()=>{setPl(1);setTip('쏙! 새싹이 났어요');say('새싹이 났어요!');c.after(sun,1500)};
  const sun=()=>{set(3);setTip('해님을 톡! 따뜻한 햇빛을 줘요');say('해님을 눌러 햇빛을 줘요');sunb.classList.add('todo');const h=E('span','ghand','👆',sunb);sunb.onclick=()=>{if(!sunb.classList.contains('todo'))return;sunb.classList.remove('todo');h.remove();S.ding();const a=cen(sunb),b=cen(plot),s=rc(stage);[-8,0,8].forEach(d=>{const r=E('i','fray',null,stage,{left:(a.x-s.left)+'px',top:(a.y-s.top)+'px',width:Math.hypot(b.x-a.x,b.y-a.y)+'px',rotate:(Math.atan2(b.y-60-a.y,b.x-a.x)*57.3+d)+'deg'});c.after(()=>r.remove(),950)});
    c.after(()=>{setPl(2);setTip(`쑥쑥! ${josa(CROPS[k].n,'이','가')} 자라요. 물을 한 번 더 줘요`);c.after(()=>water(()=>{c.after(()=>{setPl(3);ripe()},400)}),900)},800)}};
  const toBsk=(el,done)=>{const q=at(bsk);el.classList.add('fly');el.classList.remove('todo');Object.assign(el.style,q);S.pop();c.after(()=>{el.remove();got++;bsk.lastChild.textContent=got;say(NUMS[got-1]);tone(700+got*120,0,.12,'triangle',.14);bsk.classList.remove('wig');void bsk.offsetWidth;bsk.classList.add('wig');if(got>=3)c.after(barn,900);else done&&done()},520)};
  const fruit=(x,y)=>{const s=rc(stage),p=rc(plot);return E('button','ffr',cropImg(k),stage,{left:(p.left-s.left+p.width*x)+'px',top:(p.top-s.top+p.width*y)+'px',width:Math.max(46,p.width*.3)+'px'})};
  const ripe=()=>{set(4);const nm=CROPS[k].n,h=CROPS[k].har;
    if(h==='pick'){setTip(`${josa(nm,'이','가')} 빨갛게 익었어요! 톡톡 따서 바구니에 담아요`);say(`${josa(nm,'을','를')} 톡톡 따요`);(k==='tomato'?[[.3,-.5],[.7,-.66],[.38,-.84]]:[[.26,-.2],[.72,-.22],[.5,-.36]]).forEach(([x,y])=>{const f=fruit(x,y);f.classList.add('todo');f.onclick=()=>{if(f.classList.contains('fly'))return;toBsk(f)}})}
    else if(h==='pull'){setTip('당근 잎을 톡! 쑥 뽑아요');say('당근을 쑥 뽑아요');[.23,.5,.77].forEach(x=>{const f=fruit(x,-.5);f.style.opacity=0;f.classList.add('todo');f.onclick=()=>{if(f.dn)return;f.dn=1;f.style.opacity=1;f.style.transition='top .35s cubic-bezier(.3,1.6,.5,1)';f.style.top=(parseFloat(f.style.top)-rc(plot).width*.35)+'px';S.boing();dirt(plot,7);c.after(()=>toBsk(f),450)}});c.after(()=>{},0)}
    else{setTip('모종삽으로 흙을 톡톡! 감자를 캐요');say('흙을 눌러 감자를 캐요');mound.classList.add('todo');mound.style.pointerEvents='auto';let n=0,busy=false;mound.onpointerdown=()=>{if(busy||n>=3)return;busy=true;n++;Object.assign(trw.style,at(plot),{display:'block'});trw.classList.remove('dig');void trw.offsetWidth;trw.classList.add('dig');S.scrub();dirt(plot,8);c.after(()=>{trw.style.display='none';const f=fruit([.25,.75,.5][n-1],-.12);S.boing();c.after(()=>toBsk(f,()=>{busy=false}),450);if(n>=3)mound.classList.remove('todo')},520)}}};
  const barn=()=>{if(!SAVE.barn)SAVE.barn={};const before=Object.keys(LOCKS).filter(isLocked);SAVE.barn[k]=(SAVE.barn[k]||0)+3;save();give('crop_'+k,3,{carrot:'🥕',potato:'🥔',strawberry:'🍓',tomato:'🍅'}[k]||'🌱');const opened=before.filter(id=>!isLocked(id)).map(id=>GAMES.find(g=>g.id===id)).filter(Boolean);
    const b=E('div','barn',`<div class="barnb"><h3>🏠 우리 창고</h3><div class="barnr">${Object.keys(CROPS).map(x=>`<div class="${x===k?'nw':''}">${cropImg(x)}<b>${barnN(x)}</b></div>`).join('')}</div>${opened.length?`<div class="un">🎉 새 요리가 열렸어요!<br><b>${opened.map(g=>g.name).join(', ')}</b></div>`:''}</div>`,document.body);c.stops.push(()=>b.remove());S.cheer&&S.cheer();confetti(opened.length?150:70);say(opened.length?`새 요리가 열렸어요! ${opened[0].name}`:`${CROPS[k].n} 세 개를 창고에 넣었어요`);
    c.after(()=>{b.remove();win(opened.length?`${opened[0].name} 요리가 열렸어요!`:`${CROPS[k].n} 수확! 창고에 넣었어요`,c)},opened.length?4200:3000)};
  seedPick()}

// ---------- 12/3 새 그림 반영: 조리 도구·재료 통(kit1), 채소·과일(veg1) ----------
{const im=k=>`<img class="adi" src="${SP[k]}" alt="">`;
[['water','a_wjug'],['oil','a_oil'],['milk','a_milk'],['flour','a_flour'],['rice','a_ricebowl'],['yog','a_yogurt']].forEach(([a,k])=>{if(SP[k]&&ADDS[a])ADDS[a][0]=im(k)});
const s=document.createElement('style');s.textContent=`
.adi{width:min(15vmin,84px);height:min(15vmin,84px);object-fit:contain;display:block;pointer-events:none}
.pmi img{width:min(10vmin,56px);height:min(10vmin,56px);object-fit:contain;margin:0 -5%}
.jsi{height:min(30vmin,150px);rotate:-40deg;filter:drop-shadow(0 4px 0 rgba(0,0,0,.15));pointer-events:none}
`+(SP.a_pan?`.ves.pan{background:none!important;box-shadow:none!important}.ves.pan::after{display:none!important}.ves.pan::before{content:"";position:absolute;left:-3%;top:-3%;width:150%;height:106%;background:url(${SP.a_pan}) 0 0/100% 100% no-repeat;z-index:-1;filter:drop-shadow(0 8px 0 rgba(0,0,0,.18))}`:'')
+(SP.a_pot?`.ves.pot{background:none!important;box-shadow:none!important}.ves.pot::before{content:"";position:absolute;left:-13%;top:9%;width:126%;height:101%;background:url(${SP.a_pot}) 0 0/100% 100% no-repeat;z-index:-2;filter:drop-shadow(0 8px 0 rgba(0,0,0,.18))}.ves.pot::after{content:"";position:absolute;left:9%;top:22%;width:82%;height:52%;border-radius:50%;background:var(--liq,transparent);opacity:.88;z-index:-1;box-shadow:inset 0 6px 10px rgba(0,0,0,.12)}`:'')
+(SP.a_plate?`.jrp .pl{inset:-4%!important;background:url(${SP.a_plate}) center/contain no-repeat!important;box-shadow:none!important;border-radius:0!important}`:'');
document.head.appendChild(s)}

// ---------- 달걀 깨기: 받은 달걀 그림 4단계(통달걀→금→깨지며 떨어짐→팬 위 달걀) ----------
if(SP.egg_crk&&SP.egg_open&&SP.egg_fry){const s=document.createElement('style');s.textContent=`.egg.e3{width:26%;top:24%;transition:opacity .3s,scale .3s,top .35s,width .35s}.egg.e3 img{width:100%;display:block;pointer-events:none;filter:drop-shadow(0 5px 0 rgba(0,0,0,.14))}.egg.e3.open{top:40%;width:34%}.vi .eggi{width:100%;display:block}.egg.e3 .mask{position:absolute;left:8%;right:8%;top:40%;height:20%;background:#f6e3d2;border-radius:40%;filter:blur(3px)}`;document.head.appendChild(s);
STEP.crack=function(c,st,sc,done,kind){ctip(sc,'달걀을 톡톡 두드려 깨요');const wk=work(sc),v=vessel(wk,kind,st),eg=E('div','egg e3 todo',`<img src="${SP.egg_crk}" alt=""><i class="mask"></i>`,wk),img=eg.firstChild;let n=0,busy=false;
  eg.onpointerdown=()=>{if(busy||n>=3)return;n++;S.chop();eg.classList.remove('wig');void eg.offsetWidth;eg.classList.add('wig');const p=cen(eg);fx(p.x,p.y,'💥',30);
    if(n==1){eg.querySelector('.mask').style.opacity=.5;ctip(sc,'한 번 더 톡!')}
    else if(n==2){eg.querySelector('.mask').remove();ctip(sc,'금이 갔어요! 한 번 더 톡!')}
    else{busy=true;eg.classList.remove('todo');img.src=SP.egg_open;eg.classList.add('open');S.splash();c.after(()=>{eg.style.opacity=0;addItem(st,`<img class="eggi" src="${SP.egg_fry}" alt="">`,46);st.items[st.items.length-1].r=.04;v.draw();kind==='pan'&&S.sizzle();const q=cen(v);fx(q.x,q.y,'✨',60);c.after(done,500)},650)}}}}

// ---------- 김밥: 받은 과정 그림(kb0~kb5, 속 재료 kf_*, 통김밥·조각)으로 펴기→올리기→말기 ----------
if(SP.kb0&&SP.kb3&&SP.kb4&&SP.kb5&&SP.kb_roll){const s=document.createElement('style');s.textContent=`.dish.kbd{aspect-ratio:640/522;position:relative}.kbd>img.f{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}.kbd .kfs{position:absolute;left:11%;width:78%;translate:0 -50%;pointer-events:none;animation:pop2 .25s;filter:drop-shadow(0 2px 0 rgba(0,0,0,.18))}
.kfl{position:fixed;translate:-50% -50%;z-index:80;pointer-events:none;transition:left .42s,top .42s}.tray .it.kfi img{width:88%;display:block;pointer-events:none}.kbroll{width:100%;display:block;animation:pop2 .35s}.tray.ktr{flex-wrap:nowrap;gap:min(1.6vmin,10px);padding:min(2vmin,12px)}.tray.ktr .it{flex:1 1 0;min-width:0;max-width:130px;width:auto;height:auto;aspect-ratio:1.25}.dishw{transition:transform .3s}`;document.head.appendChild(s);
const _sp2=STEP.spread,_tp2=STEP.top,_rl2=STEP.roll,fr=(d,k)=>{let f=d.querySelector('img.f');if(!f){f=document.createElement('img');f.className='f';f.alt='';d.appendChild(f)}f.src=SP[k]};
STEP.spread=function(c,st,sc,done,kind){if(kind!=='kimbap')return _sp2(c,st,sc,done,kind);ctip(sc,'밥그릇에서 주걱으로 밥을 떠서 김 위에 올려요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'70%',left:'40%'}),d=st.dish=document.createElement('div');d.className='dish kbd';w.appendChild(d);fr(d,'kb0');
  // 밥 뜨기: 밥그릇의 주걱을 김 위로 끌어 두 번 올리면 밥 더미가 생기고, 그다음 쓱쓱 펴기
  let scoop=0;const bowl=E('div','kbowl todo',`<img src="${SP.a_ricebowl}" alt=""><img class="kpd" src="${SP.a_wspoon}" alt="">`,wk),mound=E('i','kmound',null,d);mound.style.scale=0;
  const PAD=`<span class="kpad"><img src="${SP.a_wspoon}" alt=""><i></i></span>`;
  tdrag(bowl,PAD,{ok:()=>scoop<2,fly:()=>cen(d),drop:p=>{if(!inR(p,d,10))return false;scoop++;S.pop();tone(300,0,.1,'sine',.15,-80);mound.style.scale=scoop==1?.65:1;const q=cen(mound);fx(q.x,q.y,'✨',36);
    if(scoop>=2){bowl.classList.remove('todo');bowl.classList.add('done');sc.dataset.g='rub';ctip(sc,'주걱으로 밥을 쓱쓱 펴요');d.classList.add('rubme')}else ctip(sc,'한 번 더 떠서 올려요');return true}});
  sc.dataset.g='';
  const pd=E('div','ghost',SP.a_wspoon?`<img src="${SP.a_wspoon}" style="height:min(30vmin,150px);rotate:25deg" alt="">`:'🥄',document.body,{display:'none'});c.stops.push(()=>pd.remove());let n=0,fin=false,lv=0;
  rub(d,p=>{if(fin||scoop<2)return;pd.style.display='block';pd.style.left=p.x+'px';pd.style.top=p.y+'px';if(++n%4==0)S.scrub();const t=n>=54?3:n>=36?2:n>=16?1:0;if(t!==lv){lv=t;fr(d,'kb'+t);if(t==1){mound.remove();d.classList.remove('rubme')}S.pop();const q=cen(d);fx(q.x,q.y,'✨',36)}
    if(n>=54){fin=true;pd.remove();S.ding();c.after(done,400)}},c)};
STEP.top=function(c,st,sc,done,list,need){const d=st.dish;if(!d||!d.classList.contains('kbd'))return _tp2(c,st,sc,done,list,need);ctip(sc,'속 재료를 하나씩 톡톡 올려요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'80%'});w.appendChild(d);fr(d,'kb3');const tr=E('div','tray ktr',null,sc);let n=0;const fit=()=>{if(!w.isConnected)return;w.style.transform='';const r=rc(d),lim=rc(tr).top-10,t0=Math.min(r.top,Math.max(74,lim-r.height));if(r.bottom>lim){const sc_=Math.max(.45,Math.min(1,(lim-t0)/r.height));w.style.transformOrigin='50% 0';w.style.transform=`translateY(${t0-r.top}px) scale(${sc_})`}};requestAnimationFrame(fit);c.after(fit,350);addEventListener('resize',fit);c.stops.push(()=>removeEventListener('resize',fit));
  const F=[['kf_dan','단무지',62],['kf_ham','햄',69],['kf_car','당근',76],['kf_bur','우엉',82.5],['kf_cuc','오이',89]];
  F.forEach(([k,nm,y])=>{const it=E('div','it todo kfi',`<img src="${SP[k]}" alt="">`,tr);it.onclick=()=>{if(it.classList.contains('used'))return;it.classList.add('used');it.classList.remove('todo');say(nm);S.pop();const a=cen(it),r=rc(d),fl=E('img','kfl',null,document.body,{left:a.x+'px',top:a.y+'px',width:r.width*.78+'px'});fl.src=SP[k];c.stops.push(()=>fl.remove());
    requestAnimationFrame(()=>requestAnimationFrame(()=>{fl.style.left=r.left+r.width*.5+'px';fl.style.top=r.top+r.height*y/100+'px'}));
    c.after(()=>{fl.remove();const e=E('img','kfs',null,d,{top:y+'%'});e.src=SP[k];S.drum();if(++n>=F.length){c.after(()=>{d.querySelectorAll('.kfs').forEach(x=>x.remove());fr(d,'kb4');tr.remove();const q=cen(d);fx(q.x,q.y,'✨',60);c.after(done,450)},350)}},450)}})};
STEP.roll=function(c,st,sc,done){const d=st.dish;if(!d||!d.classList.contains('kbd'))return _rl2(c,st,sc,done);sc.dataset.g='up';ctip(sc,'김발을 아래에서 위로 쓱! 돌돌 말아요');const wk=work(sc),w=E('div','dishw',null,wk,{width:'80%'});w.appendChild(d);fr(d,'kb4');let n=0;
  swipe(w,c,(dx,dy)=>{if(dy>-20||n>=2)return;n++;S.scrub();
    if(n==1){fr(d,'kb5');ctip(sc,'한 번 더 쓱! 끝까지 말아요')}
    else{w.innerHTML=`<img class="kbroll" src="${SP.kb_roll}" alt="">`;const q=cen(w);fx(q.x,q.y,'✨',70);confetti(14);S.ding();say('김밥이 돌돌 말렸어요');c.after(done,900)}})}}

// ---------- 받은 그림 추가 반영: 유리 볼, 도마 ----------
{const s=document.createElement('style');s.textContent=(SP.a_gbowl?`.ves.bowl{background:none!important;box-shadow:none!important}.ves.bowl::before{content:"";position:absolute;left:-12%;top:-4%;width:124%;height:108%;background:url(${SP.a_gbowl}) center/100% 100% no-repeat;z-index:-2;filter:drop-shadow(0 8px 0 rgba(0,0,0,.14))}.ves.bowl::after{content:"";position:absolute;left:10%;top:14%;width:80%;height:56%;border-radius:50%;background:var(--liq,transparent);opacity:.85;z-index:-1}`:'')
+((SP.a_board2||SP.a_board)?`.board{background:url(${SP.a_board2||SP.a_board}) center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 8px 0 rgba(120,70,20,.35))}`:'');document.head.appendChild(s)}
{const s=document.createElement('style');s.textContent=`
.pathand{position:absolute;left:58%;top:60%;width:34%;font-size:min(20vmin,110px);line-height:1;z-index:9;pointer-events:none;opacity:0;rotate:-28deg;translate:40% -60%}
.pathand .emj{width:1em;height:1em}
.pathand.go{animation:pat 1.15s both}
@keyframes pat{0%{opacity:0;translate:40% -60%}18%{opacity:1;translate:0 -14%}26%{translate:0 0}36%{translate:0 -12%}48%{translate:0 0}58%{translate:0 -12%}70%{translate:0 0}84%{opacity:1;translate:0 -12%}100%{opacity:0;translate:40% -60%}}
.baby.patq .bdblk,.baby.patq .bed{animation:patq .26s}
@keyframes patq{50%{transform:scale(1.03,.95)}}
.baby.sleep.brz .bw{transform:scale(1.015,1.01);transition:transform 1.3s ease-in-out}.baby.sleep .bw{transition:transform 1.3s ease-in-out}
`;document.head.appendChild(s)}

// 12/3 15시: 김밥 담기·먹기 다시 만듦 — 잘린 옛 접시 그림(jk3) 대신 접시 그림 + 김밥 조각 6개를 하나씩 놓고, 먹을 때는 접시째 의자에 놓고 젓가락으로 하나씩 집어 먹임
{const _pl3=STEP.plate,_et3=STEP.eat;
const KS=[[30,40,.9],[51,35,.9],[72,40,.9],[28,63,1],[50,66,1],[72,63,1]];   // 접시 위 자리(x%,y%,크기)
const kplate=(par,n)=>{const d=E('div','kbp2',null,par);d.style.backgroundImage=`url(${SP.a_plate})`;const ps=[];for(let i=0;i<n;i++)ps.push(kput(d,i));return {d,ps}};
const kput=(d,i)=>{const [x,y,s]=KS[i],p=E('i','kpc',`<img src="${SP.kb_pc}" alt="">`,d,{left:x+'%',top:y+'%',width:26*s+'%',zIndex:2+(y>50?3:0)});return p};
const CHOP='<svg viewBox="0 0 120 200"><g class="s1"><path d="M112 4 L20 186" stroke="#c98b4e" stroke-width="9" stroke-linecap="round"/><path d="M112 4 L84 60" stroke="#e85d75" stroke-width="10" stroke-linecap="round"/></g><g class="s2"><path d="M118 22 L34 192" stroke="#b87a40" stroke-width="9" stroke-linecap="round"/><path d="M118 22 L92 76" stroke="#e85d75" stroke-width="10" stroke-linecap="round"/></g></svg>';
STEP.plate=function(c,st,sc,done,kind){if(kind!=='row'||!SP.kb_pc||!SP.a_plate)return _pl3(c,st,sc,done,kind);ctip(sc,'김밥을 접시로 옮겨요');const wk=work(sc);
  const pw=E('div','dishw pdst',null,wk,{left:'70%',width:'56%'}),{d}=kplate(pw,0);d.classList.add('jkp');st.dish=d;
  const src=E('div','board psrc kbsrc',null,wk);Object.assign(src.style,{inset:'auto',top:'22%',height:'56%',left:'2%',width:'40%'});
  const bp=[];for(let i=0;i<6;i++)bp.push(E('i','kpc',`<img src="${SP.kb_pc}" alt="">`,src,{left:(25+(i%3)*25)+'%',top:(36+(i/3|0)*30)+'%',width:'27%'}));let n=0;
  tdrag(src,`<span class="kgh"><img src="${SP.kb_pc}" alt=""><img src="${SP.kb_pc}" alt=""></span>`,{ok:()=>n<3,drop:p=>{if(!inR(p,pw,14))return false;
    for(let j=0;j<2;j++){const i=n*2+j;bp[i].remove();c.after(()=>{const e=kput(d,i);e.classList.add('in');S.pop()},j*140)}n++;
    if(n>=3){c.after(()=>{[523,659,784].forEach((f,i)=>tone(f,i*.1,.2,'triangle'));const q=cen(pw);fx(q.x,q.y,'✨',90);src.style.opacity=.35;done()},420)}return true}})};
STEP.eat=function(c,st,sc){if(!st.dish||!st.dish.classList.contains('kbp2'))return _et3(c,st,sc);const rcp=st.rcp;sc.style.background='linear-gradient(#ffeaf3 0 62%,#ffd9e8 62%)';const x=hchair(sc),tipf=t=>ctip(sc,t);
  const {d,ps}=kplate(x.w,6);d.classList.add('onhc');const ch=E('div','chop',CHOP,document.body);c.stops.push(()=>ch.remove());let left=6,busy=false;
  const tipC=()=>{ps.forEach(p=>p.classList.toggle('todo',!p.gone));tipf('젓가락으로 김밥을 톡! 집어 솔이에게 줘요')};
  const at=(px,py)=>{const w=ch.offsetWidth;ch.style.left=px-w*.22+'px';ch.style.top=py-w*1.58+'px'};   // 젓가락 끝이 (px,py)에 오도록
  const rest=()=>{const r=rc(x.w);ch.classList.remove('pinch');at(r.left+r.width*.92,r.top+r.height*.72)};c.after(()=>{ch.style.transition='none';rest();void ch.offsetWidth;ch.style.transition='';tipC()},60);
  ps.forEach(p=>p.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(busy||p.gone||x.b.busy)return;busy=true;p.gone=1;ps.forEach(q=>q.classList.remove('todo'));S.tap();
    const q=cen(p),r=rc(p);at(q.x,q.y);c.after(()=>{ch.classList.add('pinch');S.pop();const f=E('img','kfly2',null,document.body,{left:q.x+'px',top:q.y+'px',width:r.width+'px'});f.src=SP.kb_pc;c.stops.push(()=>f.remove());p.style.visibility='hidden';
      c.after(()=>{const m=x.mth(),my=m.y+rc(x.b).height*.08;x.b.classList.add('eat');at(m.x,my);f.style.left=m.x+'px';f.style.top=my+'px';
        c.after(()=>{f.classList.add('bite');S.chop?S.chop():S.pop();c.after(()=>{f.remove();rest();x.chew(c,()=>{busy=false;if(--left<=0){S.ding();ch.remove();d.classList.add('gone');c.after(()=>wipeMouth(c,x,tipf,()=>{talk(x.b,'맛있어요!');win(rcp.name+' 완성! 냠냠',c)}),500)}else tipC()})},260)},520)},250)},470)}))};
{const s=document.createElement('style');s.textContent=`
.kbp2{position:relative;width:100%;aspect-ratio:520/457;background:center/contain no-repeat;filter:drop-shadow(0 6px 0 rgba(0,0,0,.1))}
.kbp2 .kpc,.kbsrc .kpc{position:absolute;translate:-50% -50%;filter:drop-shadow(0 3px 2px rgba(0,0,0,.22))}.kpc img,.kgh img{width:100%;display:block;pointer-events:none}
.kpc.in{animation:pop2 .35s}.kgh{display:flex;gap:4px;width:min(30vmin,170px)}.kgh img{width:50%}
.kbsrc{background:url(${SP.a_board||''}) center/contain no-repeat!important;box-shadow:none!important;border:0!important}
.kbp2.onhc{position:absolute;left:50%;top:67%;width:64%;translate:-50% -50%;z-index:7}.kbp2.onhc .kpc{pointer-events:auto;cursor:pointer;transition:scale .2s}
.kbp2.onhc .kpc.todo{animation:kglow 1.1s infinite}@keyframes kglow{50%{scale:1.08;filter:drop-shadow(0 0 8px #ffd23f) drop-shadow(0 0 3px #fff)}}
.kbp2.gone{transition:opacity .5s,scale .5s;opacity:0;scale:.8}
.chop{position:fixed;width:min(17vmin,96px);aspect-ratio:120/200;z-index:91;pointer-events:none;transition:left .45s cubic-bezier(.4,.1,.3,1),top .45s cubic-bezier(.4,.1,.3,1);filter:drop-shadow(0 4px 2px rgba(0,0,0,.2))}
.chop svg{width:100%;height:100%;display:block;overflow:visible}.chop .s2{transform-origin:118px 22px;transition:rotate .18s}.chop.pinch .s2{rotate:-5deg}
.kfly2{position:fixed;translate:-50% -50%;z-index:90;pointer-events:none;transition:left .5s cubic-bezier(.4,.1,.3,1),top .5s cubic-bezier(.4,.1,.3,1),width .5s;filter:drop-shadow(0 3px 2px rgba(0,0,0,.22))}.kfly2.bite{transition:scale .25s,opacity .25s;scale:.3;opacity:0}
`;document.head.appendChild(s)}}


// 12/3 15시: 물 이모지 대신 실제 물방울·거품·조각(CSS) — 공용
function wdrops(x,y,n=6,col,big){for(let i=0;i<n;i++){const s=(big?R(9,16):R(6,12)),d=E('i','wdp',null,document.body,{left:x+'px',top:y+'px',width:s+'px',height:s*1.25+'px'});if(col)d.style.setProperty('--c',col);d.style.setProperty('--dx',R(-60,60)+'px');d.style.setProperty('--dy',R(-70,-20)+'px');d.style.animationDuration=R(.5,.8)+'s';setTimeout(()=>d.remove(),850)}}
function bubs(x,y,n=3){for(let i=0;i<n;i++){const s=R(10,24),d=E('i','wbb',null,document.body,{left:x+R(-14,14)+'px',top:y+R(-10,10)+'px',width:s+'px',height:s+'px'});d.style.setProperty('--dx',R(-30,30)+'px');setTimeout(()=>d.remove(),1100)}}
function chips(x,y,fl,sk){for(let i=0;i<4;i++){const s=R(5,10),d=E('i','wdp chp',null,document.body,{left:x+R(-6,6)+'px',top:y+'px',width:s+'px',height:s+'px'});d.style.setProperty('--c',fl);d.style.setProperty('--k',sk||fl);d.style.setProperty('--dx',R(-40,40)+'px');d.style.setProperty('--dy',R(-40,-12)+'px');d.style.animationDuration=R(.4,.6)+'s';setTimeout(()=>d.remove(),700)}}
// 당근 씻기: 깨끗한 당근(jwC) 위에 흙 층(jwD, 캔버스)을 깔고, 손가락으로 문지른 자리만 흙이 씻겨 나감. 물줄기·튀는 물·흙탕물이 흘러내림. 끝나면 수도꼭지를 잠금.
const E2=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function washCarrot(c,st,sc,done,k='carrot'){const CR=k==='carrot';let on=false,fin=false,off=false;
  // 그림 한 장(250x520)을 수도꼭지(위 31%)와 당근(아래 36%) 두 칸으로 나눠 가까이 붙여 보여 줌 → 당근이 크게 보임. 머리줄 아래 빈 공간 가운데에 놓고, 화면을 돌리면 다시 맞춤.
  const GS=!!SP.g_sink,K=GS?.84:.73,sk=E('div','jsink'+(GS?' gs':''),null,sc),bx=E('div','jws wc2',null,sc);bx.style.aspectRatio='auto';
  const tpp=E('div','wcp',null,bx),btp=E('div','wcp',null,bx),im1=tpp.appendChild(jimg('jwC')),im2=btp.appendChild(jimg('jwC'));
  const cv=E('canvas','jwdc',null,btp);
  const stm=E('div','wst',null,bx),hit=E('i','wsh',null,bx),tapk=E('button','tapk todo','',bx),h=E('div','ingw','',bx);
  const L=()=>{if(!bx.isConnected)return;const st=rc(sc),T0=safeTop(sc),av=Math.max(180,safeBot(sc)-T0),F=Math.max(200,Math.min(av/K,st.width*(st.width>st.height?.42:.64)*520/250,1000)),ww=F*250/520,bh=F*K,top=T0+Math.max(0,(av-bh)/2);
    Object.assign(bx.style,{top:top+'px',height:bh+'px',width:ww+'px'});{const sw=Math.min(st.width*.96,ww*1.95),sh=GS?sw*.617:bh-F*.49+6;Object.assign(sk.style,{top:top+(GS?F*.565-sh*.45:F*.49)+'px',height:sh+'px',width:sw+'px'})}
    Object.assign(tpp.style,{top:0,height:F*.31+'px'});Object.assign(btp.style,{top:F*.37+'px',height:F*.36+'px'});im1.style.height=im2.style.height=F+'px';im2.style.top=-F*.64+'px';Object.assign(cv.style,{height:F+'px',top:-F*.64+'px'});
    Object.assign(stm.style,{top:F*.286+'px',height:F*(.37+.104-.286)+'px'});hit.style.top=F*(.37+.104)+'px';tapk.style.height=F*.31+'px';Object.assign(h.style,{top:F*.37+'px',height:F*.36+'px'})};
  L();requestAnimationFrame(L);const onR=()=>setTimeout(L,60);addEventListener('resize',onR);c.stops.push(()=>removeEventListener('resize',onR));
  cv.width=500;cv.height=1040;const g=cv.getContext('2d'),di=new Image();di.onload=()=>{if(CR){g.drawImage(di,0,0,500,1040);tot=sum();return}
      // 당근이 아닌 재료: 재료 그림을 아래 칸에 맞춰 그리고, 그 모양 안에만 흙을 묻힌다
      const y0=1040*.64+6,hh=1040*.36-12,q=Math.min(470/di.width,hh/di.height),dw=di.width*q,dh=di.height*q,dx=(500-dw)/2,dy=y0+(hh-dh)/2,b=E2(500,1040),bg=b.getContext('2d');bg.drawImage(di,dx,dy,dw,dh);im2.onload=()=>im2.style.visibility='';im2.src=b.toDataURL();
      const MU=[1,2,3].map(n=>{const x=new Image;x.src=SP['p_mud'+n];return x});Promise.all(MU.map(x=>x.decode().catch(()=>0))).then(()=>{const m=E2(500,1040),mg=m.getContext('2d');[[.3,.28,.5],[.7,.34,.46],[.5,.62,.56],[.24,.7,.4],[.78,.72,.42],[.5,.12,.34]].forEach(([x,y,z],n)=>{const im=MU[n%3],w=Math.max(dw,dh)*z,h=w*im.height/im.width;mg.save();mg.translate(dx+dw*x,dy+dh*y);mg.rotate(R(0,6.28));mg.drawImage(im,-w/2,-h/2,w,h);mg.restore()});mg.globalAlpha=1;mg.globalCompositeOperation='destination-in';mg.drawImage(di,dx,dy,dw,dh);g.drawImage(m,0,0);tot=sum()})};di.src=CR?SP.jwD:SP['ig_'+k];if(!CR)im2.style.visibility='hidden';let tot=0;
  const sum=()=>{const d=g.getImageData(0,300*2,500,1040-600).data;let t=0;for(let i=3;i<d.length;i+=16)t+=d[i];return t};
  let hiss=null,sp=null;
  const water=v=>{on=v;bx.classList.toggle('won',v);if(v){S.splash();hiss=c.every(()=>{if(on)noise(0,.25,.03,2500)},250);sp=c.every(()=>{if(!on)return;const r=rc(hit);wdrops(r.left+r.width/2+R(-8,8),r.top+4,2)},110)}};
  tapk.onclick=()=>{if(fin&&!off){off=true;tapk.classList.remove('todo');tone(300,0,.08,'sine',.12);water(false);[0,350,700].forEach(t=>c.after(()=>{const d=E('i','wdrip',null,bx)},t));
      c.after(()=>{bx.classList.add('shn');[0,200,400].forEach((t,j)=>c.after(()=>{const q=cen(h);fx(q.x+(j-1)*50,q.y-20,'✨',50);tone(880+j*200,0,.12,'triangle',.15)},t));ctip(sc,'반짝반짝 깨끗해졌어요!');c.after(done,1100)},600);return}
    if(on||fin)return;tapk.classList.remove('todo');tone(260,0,.08,'sine',.12);water(true);ctip(sc,CR?'물에 당근을 쓱쓱 문질러 흙을 씻어요':eul(ING[k][0])+' 물에 쓱쓱 문질러 씻어요');h.classList.add('todo')};
  let n=0,lx=0,ly=0;
  rub(h,p=>{if(fin||!on)return;h.classList.remove('todo');const r=rc(cv),x=(p.x-r.left)/r.width*500,y=(p.y-r.top)/r.height*1040,rad=48;
    g.save();g.globalCompositeOperation='destination-out';const gr=g.createRadialGradient(x,y,rad*.3,x,y,rad);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.restore();
    bx.style.translate=(n%2?3:-3)+'px 0';if(++n%3==0)S.scrub();
    if(n%4==0){const d=E('i','mdp',null,bx,{left:(p.x-r.left)/r.width*100+'%',top:(p.y-r.top)/r.height*100+'%'});c.after(()=>d.remove(),1100);wdrops(p.x,p.y,2,'rgba(170,120,70,.85)')}
    if(n%4==0)bubs(p.x,p.y,1);
    if(n%12==0&&tot){const left=sum()/tot;if(left<.22||n>220){fin=true;bx.style.translate='';cv.classList.add('gone');S.splash();ctip(sc,'물로 깨끗이 헹궈요');
      c.after(()=>{ctip(sc,'수도꼭지를 눌러 물을 잠가요');tapk.classList.add('todo');S.pop()},1300)}}},c)}
{const s=document.createElement('style');s.textContent=`
.wdp{position:fixed;z-index:95;pointer-events:none;translate:-50% -50%;border-radius:50% 50% 50% 50%/60% 60% 42% 42%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,transparent 30%),var(--c,rgba(170,220,255,.9));box-shadow:inset 0 -2px 0 rgba(60,140,210,.35);animation:wdp .6s ease-in both}
@keyframes wdp{0%{transform:translate(0,0) scale(.6);opacity:1}40%{transform:translate(calc(var(--dx)*.6),var(--dy)) scale(1)}100%{transform:translate(var(--dx),calc(var(--dy)*-1 + 70px)) scale(.8);opacity:0}}
.wdp.chp{border-radius:3px;background:var(--c);box-shadow:inset 0 0 0 1.5px var(--k);rotate:20deg}
.wbb{position:fixed;z-index:95;pointer-events:none;translate:-50% -50%;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0 16%,rgba(255,255,255,.2) 30%,rgba(190,225,255,.25) 60%,rgba(255,255,255,.75) 72%,transparent 74%);animation:wbb 1.1s ease-out both}
@keyframes wbb{0%{transform:scale(.3);opacity:0}20%{opacity:1}80%{transform:translate(var(--dx),-30px) scale(1)}100%{transform:translate(var(--dx),-40px) scale(1.3);opacity:0}}
.wc2 img,.wc2 .jwdc{pointer-events:none}.jwdc{transition:opacity .9s}.jwdc.gone{opacity:0}
.wst{position:absolute;left:39.2%;width:8%;translate:-50% 0;transform-origin:50% 0;transform:scaleY(0);transition:transform .35s ease-in;border-radius:40% 40% 30% 30%;background:linear-gradient(180deg,rgba(255,255,255,0) 0 55%,rgba(255,255,255,.55) 70%,rgba(255,255,255,0) 85%),linear-gradient(90deg,rgba(140,200,250,.6),rgba(255,255,255,.95) 32%,rgba(205,235,255,.85) 62%,rgba(130,190,245,.6));background-size:100% 90px,100% 100%;box-shadow:inset 3px 0 0 rgba(255,255,255,.8),inset -3px 0 0 rgba(120,180,230,.5),0 0 8px rgba(160,210,255,.6);opacity:.9;z-index:3;pointer-events:none;animation:wst .35s linear infinite}
@keyframes wst{to{background-position:0 90px,0 0}}
.wc2.won .wst{transform:scaleY(1)}
.wsh{position:absolute;left:39.2%;width:20%;height:3%;translate:-50% -50%;border-radius:50%;background:radial-gradient(rgba(255,255,255,.95),rgba(180,225,255,.6) 60%,transparent 72%);opacity:0;z-index:4;pointer-events:none}
.wc2.won .wsh{opacity:1;animation:wsh .25s infinite alternate}@keyframes wsh{to{scale:1.25 .8}}
.mdp{position:absolute;width:3.4%;aspect-ratio:.7;translate:-50% 0;border-radius:50% 50% 50% 50%/60% 60% 42% 42%;background:rgba(150,100,55,.75);z-index:4;pointer-events:none;animation:mdp 1.1s ease-in both}
@keyframes mdp{0%{transform:translateY(0) scale(.5)}30%{transform:translateY(8px) scale(1)}100%{transform:translateY(140px) scale(.7);opacity:0}}
.wdrip{position:absolute;left:39.2%;top:39%;width:2.6%;aspect-ratio:.75;translate:-50% 0;border-radius:50% 50% 50% 50%/60% 60% 42% 42%;background:rgba(170,220,255,.95);z-index:4;pointer-events:none;animation:wdrip .9s ease-in forwards}
@keyframes wdrip{0%{transform:scale(.3)}40%{transform:scale(1)}100%{transform:scale(1);top:66%;opacity:0}}
.wc2.shn img{filter:brightness(1.06) saturate(1.1)}
.wc2 .ingw{left:-10%;width:120%;translate:none;transform:none;border-radius:0}.wcp{position:absolute;left:0;width:100%;overflow:hidden;pointer-events:none}.wcp img,.wcp .jwdc{position:absolute;left:0;width:100%;inset:auto}.wc2 .tapk{top:0}
.wc2 .ingw.todo{animation:none;box-shadow:none}.wc2 .ingw.todo::after{content:"";position:absolute;left:50%;top:45%;width:70%;height:60%;translate:-50% -50%;border-radius:50%;box-shadow:0 0 0 4px rgba(255,220,80,.9),0 0 20px rgba(255,220,80,.8);animation:pulse2 .9s infinite}
`.replace('translateY(${0}px) ','');document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`
.kn3.chp{height:230%;width:min(9vmin,48px)}.kn3.chp b{left:22%;right:22%;border-radius:10px 10px 3px 3px}
.kn3.slam{animation:knsl .26s ease-in both}@keyframes knsl{0%{transform:translateY(-55%) scale(1.35);filter:drop-shadow(0 30px 8px rgba(0,0,0,.18))}45%{transform:translateY(0) scale(1);filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}100%{transform:translateY(-6%) scale(1.05)}}
.board.thud{animation:thud .18s}@keyframes thud{40%{translate:0 5px;scale:1.01 .985}}
.chbar{position:absolute;left:12%;right:12%;bottom:5%;height:16px;border-radius:99px;background:rgba(255,255,255,.7);box-shadow:inset 0 0 0 3px #fff,0 3px 0 rgba(0,0,0,.12);overflow:hidden;z-index:9;pointer-events:none}.chbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffb347,#ff7a3d);border-radius:99px;transition:width .2s}
.board.chopme::after{content:"";position:absolute;left:50%;top:47%;width:70%;height:55%;translate:-50% -50%;border-radius:40%;box-shadow:0 0 0 5px rgba(255,220,80,.9),0 0 26px rgba(255,220,80,.8);animation:pulse2 .9s infinite;pointer-events:none;z-index:9}
`;document.head.appendChild(s)}


// ---------- 바다 지킴이 v3 (12/3 밤): 파도마다 다른 사건 — 상어(톡톡)·쓰레기(배로 끌어 올리기)·해파리(톡)·그물 구조(새 친구)·문어 먹물(문질러 닦기)·먹이 주기·대장 상어. 실패 없음 ----------
const GNEW=[['sea_turtle','바다거북'],['sea_dolphin','돌고래'],['sea_crab','꽃게'],['sea_seahorse','해마'],['sea_whale','아기 고래'],['sea_starfish','불가사리'],['🦐','새우'],['🦑','오징어']].map(([k,n])=>[SP[k]?`<img src="${SP[k]}" alt="" style="width:min(20vmin,120px)">`:k,n]);
function guard(c){const L=window.__gL??lv('guard',4);E('div','gsea');gpal(c);setTip('물고기 친구들이 놀고 있어요');
  [['sd_sand',50,60],['sd_rock1',10,26],['sd_kelp',90,16],['sd_coral1',24,18],['sd_reef',70,26]].forEach(([k,x,w])=>{if(!SP[k])return;const m=E('img','f3dc',null,stage,{left:x+'%',bottom:'-1%',width:w+'%'});m.src=SP[k];m.alt=''});
  const PLAN=['shark','trash','jelly','rescue',...(L>=1?['ink']:[]),...(L>=2?['shark2']:[]),'boss'],ICON={shark:'🦈',shark2:'🦈',trash:'🥫',jelly:'🪼',rescue:'🐢',ink:'🐙',boss:'👑'};
  const set=sbar(PLAN.map(k=>ICON[k]));set(0);SAVE.fdex=SAVE.fdex||[];
  const fish=[],K=shuf(['fsh_clown','fsh_tang','fsh_butterfly','fsh_goldfish','sea2_rainbow','fs2_puff','sea2_angler','fs2_stripe']).filter(k=>SP[k]).slice(0,6);
  const addFish=(html,x,y,extra)=>{const e=E('div','gfish',html);const f=Object.assign({e,x,y,vx:(Math.random()<.5?1:-1)*R(4,7),ph:R(0,6),sc:0},extra||{});fish.push(f);return f};
  K.forEach((k,i)=>addFish(`<img src="${SP[k]}" alt="">`,14+i*(72/Math.max(1,K.length-1)),R(36,70)));
  let wave=0,t=0,fin=false,sharks=[],things=[],busy=false;
  const ban=tx=>{const b=E('div','gban',tx,document.body);c.stops.push(()=>b.remove());c.after(()=>b.remove(),1300)};
  const pct=(px,py)=>{const r=rc(stage);return [(px-r.left)/r.width*100,(py-r.top)/r.height*100]};
  const cheer=()=>{fish.forEach((f,i)=>{f.e.classList.remove('joy');void f.e.offsetWidth;f.e.classList.add('joy');c.after(()=>{const q=cen(f.e);fx(q.x,q.y-20,'💕',40)},i*80)});[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.2,'triangle',.16))};
  const next=()=>{if(fin)return;const k=PLAN[wave];({shark:()=>wShark(1),shark2:()=>wShark(2),trash:wTrash,jelly:wJelly,rescue:wRescue,ink:wInk,boss:wBoss})[k]()};
  const waveEnd=(msg)=>{wave++;set(wave);cheer();ban(['잘했어요!','최고예요!','멋져요!','대단해요!'][wave%4]);msg&&say(msg);fish.forEach(f=>{f.sc=0;f.e.classList.remove('scared')});
    if(wave>=PLAN.length){fin=true;c.after(friend_,1700);return}
    if(wave%2==0)c.after(feed,1500);else{setTip('잘했어요! 또 무슨 일이 생길까?');c.after(next,2400)}};
  // 상어: 톡톡 눌러 쫓기. 물고기에 닿아도 다치지 않고 휙 피함
  const mk=(left_,tg,hp,sp,boss)=>{const e=E('button','gshark'+(boss?' boss':''),`<img src="${SP.sk_ang}" alt=""><span class="ghand">👆</span><span class="ghp">${'<i></i>'.repeat(hp)}</span>`),s={e,x:left_?-28:128,y:Math.max(30,Math.min(74,tg.y)),tg,hp,max:hp,flee:0,dz:0,sp,boss};s.sp=Math.min(sp,Math.hypot(tg.x-s.x,tg.y-s.y)/(boss?8:6));sharks.push(s);tg.sc=1;tg.e.classList.add('scared');
    e.addEventListener('pointerdown',ev=>{ev.preventDefault();if(s.flee||fin)return;S.pop();const q=cen(e);bubs(q.x,q.y,4);fx(q.x,q.y-30,'💥',boss?80:60);e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');s.hp--;[...e.querySelectorAll('.ghp i')].forEach((d,i)=>d.classList.toggle('x',i<s.max-s.hp));s.x+=(s.x<s.tg.x?-6:6);
      if(s.hp>0){s.dz=boss?22:34;e.firstChild.src=SP.sk_dz;tone(boss?200:300,0,.12,'square',.08);if(boss&&s.hp%2==0)stage.classList.add('gshk'),c.after(()=>stage.classList.remove('gshk'),250)}
      else{s.flee=s.x<50?-1:1;e.classList.add('away');e.firstChild.src=SP.sk_sc;S.ding();if(!sharks.some(o=>o!==s&&!o.flee&&o.tg===s.tg)){s.tg.sc=0;s.tg.e.classList.remove('scared')}
        if(!sharks.some(o=>!o.flee)){if(boss){fin=true;c.after(friend_,1200)}else waveEnd('상어를 쫓아냈어요!')}}})};
  const warn=(lf,two,cb,msg)=>{const w=E('div','gwarn','❗',stage,{[lf?'left':'right']:'3%'}),w2=two?E('div','gwarn','❗',stage,{[lf?'right':'left']:'3%'}):null;S.boing();setTip(msg);say(msg);c.after(()=>{w.remove();w2&&w2.remove();if(!fin)cb()},1000)};
  const wShark=(cnt)=>{const hp=2+(L>=2?1:0),sp=8+wave*1.6+L*2,lf=Math.random()<.5;warn(lf,cnt>1,()=>{const pool=shuf(fish.filter(f=>!f.big&&!f.stuck));for(let i=0;i<cnt;i++)mk(i%2?!lf:lf,pool[i%pool.length],hp,sp*(i?.85:1));setTip('상어를 톡톡 눌러 쫓아요!')},cnt>1?'앗, 상어가 두 마리나 와요!':'앗, 상어가 와요!')};
  const wBoss=()=>{warn(Math.random()<.5,false,()=>{const f=pick(fish.filter(f=>!f.big),1)[0];mk(Math.random()<.5,f,6+L,7,1);setTip('대장 상어예요! 톡톡톡 많이 눌러요!');say('대장 상어다! 다 같이 톡톡톡!')},'쿵쿵… 커다란 대장 상어가 와요!')};
  // 쓰레기: 위에서 가라앉는 쓰레기를 배 위 바구니로 끌어 올리기 (환경 교육)
  const wTrash=()=>{const boat=E('div','gbin','<i class="gbl"></i><b>♻️</b>',stage);setTip('쓰레기를 꾹 잡아서 초록 통에 쏙!');say('어머, 바다에 쓰레기가 떨어졌어요! 쓰레기를 손가락으로 꾹 잡아서, 초록색 쓰레기통에 쏙 넣어 주세요');let grabbed=false;const demo=E('div','gdemo','👆',stage);c.stops.push(()=>demo.remove());const dm=()=>{if(grabbed||fin){demo.remove();return}const o=things.find(o=>o.on&&!o.jel&&!o.food);if(!o)return;const [bx,by]=pct(cen(boat).x,cen(boat).y);demo.style.transition='none';demo.style.left=o.x+'%';demo.style.top=o.y+'%';demo.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{demo.style.transition='left 1.3s ease-in-out .35s,top 1.3s ease-in-out .35s,opacity .3s 1.7s';demo.style.left=bx+'%';demo.style.top=by+'%';demo.style.opacity=0}))};c.after(dm,1500);c.every(dm,2600);
    const items=shuf(['🥫','🛍️','🍾','🥤','🧴']).slice(0,3+Math.min(2,L));let left=items.length;
    items.forEach((em,i)=>c.after(()=>{if(fin)return;const e=E('div','gtr',em,stage);const o={e,x:R(14,70),y:-8,vy:R(3.5,5),ph:R(0,6),drag:0,on:1};things.push(o);
      e.addEventListener('pointerdown',ev=>{ev.preventDefault();if(!o.on)return;grabbed=true;demo.remove();boat.classList.add('open');o.drag=1;e.setPointerCapture(ev.pointerId);e.classList.add('held');S.tap();const mv=m=>{const [x,y]=pct(m.clientX,m.clientY);o.x=x;o.y=y};const up=m=>{e.removeEventListener('pointermove',mv);e.removeEventListener('pointerup',up);e.removeEventListener('pointercancel',up);o.drag=0;e.classList.remove('held');boat.classList.remove('open');
          if(inR({x:m.clientX,y:m.clientY},boat,40)){o.on=0;const q=cen(boat.lastChild);e.style.transition='left .3s,top .3s,scale .3s,opacity .3s .2s';const [x,y]=pct(q.x,q.y);e.style.left=x+'%';e.style.top=y+'%';e.style.scale=.4;e.style.opacity=0;S.ding();boat.classList.remove('bob');void boat.offsetWidth;boat.classList.add('bob');fx(q.x,q.y-30,'⭐',46);c.after(()=>e.remove(),600);
            if(--left<=0){boat.classList.add('go');c.after(()=>boat.remove(),1500);waveEnd('바다가 깨끗해졌어요! 쓰레기는 꼭 쓰레기통에 버려요')}else say(['좋아요!','깨끗해져요!','하나 더!'][left%3])}};
        e.addEventListener('pointermove',mv);e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)})},i*900))};
  // 해파리: 아래에서 둥실 올라오는 해파리를 톡 눌러 멀리 보내기
  const wJelly=()=>{setTip('해파리가 둥실둥실! 톡 눌러 멀리 보내요');say('해파리가 올라와요! 톡 눌러서 멀리 보내 주세요');const n=4+Math.min(3,L);let left=n;
    for(let i=0;i<n;i++)c.after(()=>{if(fin)return;const e=E('button','gjel',SP.sea_jelly?`<img src="${SP.sea_jelly}" alt="" style="width:min(17vmin,100px)">`:'🪼',stage);const o={e,x:R(12,88),y:108,vy:-R(5,7.5),ph:R(0,6),on:1,jel:1};things.push(o);
      e.addEventListener('pointerdown',ev=>{ev.preventDefault();if(!o.on)return;o.on=0;const q=cen(e);bubs(q.x,q.y,5);tone(700+R(0,300),0,.15,'sine',.15,300);e.classList.add('pop');c.after(()=>e.remove(),700);if(--left<=0)waveEnd('해파리가 모두 멀리 갔어요!')})},i*650)};
  // 그물 구조: 그물에 걸린 새 친구를 톡톡 눌러 풀어 주면 함께 놀아요
  const wRescue=()=>{const nw=GNEW.find(g=>!SAVE.fdex.includes(g[1]))||pick(GNEW,1)[0];const f=addFish(`<span class="gem">${nw[0]}</span>`,50,52,{stuck:1,vx:0});f.e.classList.add('gnew');
    const net=E('button','gnet','<svg viewBox="0 0 100 100"><g stroke="#f3e2b8" stroke-width="3.2" fill="none" stroke-linecap="round">'+[10,25,40,55,70,85].map(v=>`<path d="M${v} 4 Q${v+6} 50 ${v} 96"/><path d="M4 ${v} Q50 ${v+6} 96 ${v}"/>`).join('')+'</g></svg><span class="ghand">👆</span>',stage);let hp=5;setTip('앗, 친구가 그물에 걸렸어요! 톡톡 눌러 풀어 줘요');say('친구가 그물에 걸렸어요! 톡톡 눌러서 풀어 주세요');
    const pos=()=>{net.style.left=f.x+'%';net.style.top=f.y+'%'};pos();
    net.addEventListener('pointerdown',ev=>{ev.preventDefault();if(hp<=0)return;hp--;S.scrub();noise(0,.12,.06,1800);net.style.setProperty('--n',hp/5);net.classList.remove('tug');void net.offsetWidth;net.classList.add('tug');f.e.classList.remove('joy');void f.e.offsetWidth;f.e.classList.add('joy');
      if(hp<=0){net.classList.add('off');c.after(()=>net.remove(),600);f.stuck=0;f.vx=6;f.e.classList.remove('gnew');S.cheer&&S.cheer();if(!SAVE.fdex.includes(nw[1])){SAVE.fdex.push(nw[1]);save()}give('friend',1,nw[0]);
        c.after(()=>{ban('새 친구 '+nw[1]+'!');say('고마워! 나는 '+nw[1]+'야. 같이 놀자!');confetti(60)},300);c.after(()=>waveEnd(),1600)}})};
  // 문어 먹물: 먹물을 손가락으로 문질러 닦기
  const wInk=()=>{const oc=E('div','goct',SP.sea_octopus?`<img src="${SP.sea_octopus}" alt="" style="width:min(26vmin,160px)">`:'🐙',stage);setTip('문어가 깜짝 놀랐어요!');say('어? 문어가 깜짝 놀랐나 봐요!');
    c.after(()=>{if(fin)return;oc.classList.add('squirt');S.splash();const r=rc(stage),cv=E('canvas','gink',null,stage);cv.width=Math.round(r.width/2);cv.height=Math.round(r.height/2);const g=cv.getContext('2d');
      for(let i=0;i<9;i++){const x=cv.width*R(.15,.85),y=cv.height*R(.3,.8),rr=cv.width*R(.16,.3),gr=g.createRadialGradient(x,y,rr*.2,x,y,rr);gr.addColorStop(0,'rgba(44,30,70,.97)');gr.addColorStop(.75,'rgba(44,30,70,.9)');gr.addColorStop(1,'rgba(44,30,70,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,7);g.fill()}
      const sum=()=>{const d=g.getImageData(0,0,cv.width,cv.height).data;let s=0;for(let i=3;i<d.length;i+=32)s+=d[i];return s},tot=sum();let n=0,done=false;
      c.after(()=>{setTip('먹물을 손가락으로 쓱쓱 닦아요');say('앞이 안 보여요! 손가락으로 쓱쓱 닦아 주세요');cv.classList.add('rubme')},500);
      rub(cv,p=>{if(done)return;const q=rc(cv),x=(p.x-q.left)/q.width*cv.width,y=(p.y-q.top)/q.height*cv.height,rad=cv.width*.075;g.save();g.globalCompositeOperation='destination-out';const gr=g.createRadialGradient(x,y,rad*.2,x,y,rad);gr.addColorStop(0,'rgba(0,0,0,.8)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.restore();
        if(++n%4==0){S.scrub();bubs(p.x,p.y,1)}if(n%8==0&&(sum()<tot*.06||n>=520)){done=true;cv.classList.remove('rubme');cv.classList.add('gone');c.after(()=>cv.remove(),800);oc.classList.add('sorry');say('문어가 미안하대요. 안녕~');c.after(()=>{oc.classList.add('bye');c.after(()=>oc.remove(),900)},900);waveEnd()}},c)},1300)};
  // 먹이 주기: 두 번에 한 번 쉬어 가기
  const feed=()=>{if(fin)return;setTip('먹이 통을 잡고 흔들흔들!');say('물고기들이 배고프대요! 먹이 통을 꾹 잡고, 물 위에서 흔들흔들 흔들어 주세요');
    const jar=E('div','gjar2 todo','<span class="gjl"></span><span class="gjb">🫙</span>',stage),hand=E('div','gdemo gdj','👆',stage);c.stops.push(()=>hand.remove());let fed=0,used=false,lastSp=0,spawned=0,eaten=0;const eat=new Map();fish.forEach(f=>f.full=0);const need=Math.max(1,Math.min(fish.filter(f=>!f.stuck&&!f.big).length,6));
    const fl=(x,y)=>{if(things.filter(o=>o.food&&!o.dead).length>40)return;spawned++;const o={e:E('i','gflk',null,stage),x:x+R(-3,3),y:y+4,vy:R(3,5),food:1};things.push(o)};
    jar.addEventListener('pointerdown',ev=>{ev.preventDefault();if(fin)return;used=true;hand.remove();jar.classList.remove('todo');jar.classList.add('held');jar.setPointerCapture(ev.pointerId);S.tap();let px=ev.clientX,py=ev.clientY;
      const mv=m=>{const [x,y]=pct(m.clientX,m.clientY);jar.style.left=x+'%';jar.style.top=y+'%';const sp=Math.hypot(m.clientX-px,m.clientY-py);px=m.clientX;py=m.clientY;jar.style.rotate=(150+Math.max(-20,Math.min(20,sp)))+'deg';if(sp>3&&Date.now()-lastSp>110){lastSp=Date.now();fl(x,y);if(Math.random()<.4)tone(1200+Math.random()*400,0,.03,'triangle',.05)}};
      const up=()=>{jar.classList.remove('held');jar.style.rotate='';jar.removeEventListener('pointermove',mv);jar.removeEventListener('pointerup',up);jar.removeEventListener('pointercancel',up)};jar.addEventListener('pointermove',mv);jar.addEventListener('pointerup',up);jar.addEventListener('pointercancel',up)});
    window.__gEat=f=>{eaten++;const k=(eat.get(f)||0)+1;eat.set(f,k);if(k>=2)f.full=1;f.e.classList.remove('chomp');void f.e.offsetWidth;f.e.classList.add('chomp');const q=cen(f.e);fx(q.x,q.y-24,k>=2?'💗':'✨',k>=2?40:26);tone(700+k*120,0,.07,'sine',.14);if(k===2||eaten>=need*2+6){if(k===2)fed++;else fed=need;const b=E('div','gyum','냠냠!',stage,{left:f.x+'%',top:f.y-10+'%'});c.after(()=>b.remove(),900);if(fed>=need&&!fin){window.__gEat=null;jar.classList.add('away');say('냠냠! 물고기들이 배불러서 신났어요');cheer();c.after(()=>{jar.remove();things.filter(o=>o.food).forEach(o=>{o.e.remove();o.dead=1});fish.forEach(f=>f.full=0);setTip('또 무슨 일이 생길까?');next()},2200)}}};
    c.every(()=>{if(!used&&jar.isConnected){const r=rc(jar),[x,y]=pct(r.left+r.width/2,r.top+r.height/2);hand.style.left=x+'%';hand.style.top=y+'%'}},500);
    c.after(()=>{if(!fin&&window.__gEat&&!used){say('먹이 통을 꾹 잡고 흔들어 보세요')}},9000);c.after(()=>{if(window.__gEat&&!fin){window.__gEat=null;jar.remove();fish.forEach(f=>f.full=0);say('냠냠! 물고기들이 신났어요');cheer();c.after(next,1500)}},40000)};
  const friend_=()=>{setTip('상어도 친구가 됐어요!');say('대장 상어도 친구가 됐어요! 바다를 지켜 줘서 고마워요');const e=E('div','gfish',`<img src="${SP.sk_hap}" alt="">`,stage,{width:'min(46vmin,250px)'});fish.push({e,x:-20,y:50,vx:14,ph:0,sc:0,big:1});confetti(120);cheer();c.after(()=>win('바다 지킴이! 친구 '+fish.length+'마리와 함께해요',c),2600)};
  landOnly(c,()=>c.after(next,1600));c.every(()=>{if(Math.random()<.6){const r=rc(stage);bubs(r.left+r.width*R(.1,.9),r.top+r.height*.9,1)}},900);
  c.loop(dt=>{const d=dt/60;t+=d;
    fish.forEach(f=>{if(f.stuck){f.e.style.left=f.x+'%';f.e.style.top=f.y+Math.sin(t*5)*.6+'%';return}
      const food=things.filter(o=>o.food&&!o.dead&&o.y>32).sort((a,b)=>Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(b.x-f.x,b.y-f.y))[0];
      if(food&&!f.big&&!f.full){const dx=food.x-f.x,dy=food.y-f.y,m=Math.hypot(dx,dy)||1;f.vx=Math.sign(dx)*Math.max(4,Math.abs(f.vx));f.x+=dx/m*16*d;f.y+=dy/m*12*d;if(m<5){food.dead=1;food.e.remove();if(window.__gEat)window.__gEat(f);else{const q=cen(f.e);fx(q.x,q.y-20,'💗',30);tone(900,0,.06,'sine',.12)}}}
      else if(f.big){if(f.x<50)f.x+=f.vx*d}else{f.x+=f.vx*d*(f.sc?.3:1)+(f.dodge?f.dodge*30*d:0);if(f.dodge){f.dodge*=.9;if(Math.abs(f.dodge)<.05)f.dodge=0}if(f.x<8){f.x=8;f.vx=Math.abs(f.vx)}if(f.x>92){f.x=92;f.vx=-Math.abs(f.vx)}f.y+=(Math.max(30,Math.min(74,f.y))-f.y)*.1}
      f.e.style.left=f.x+'%';f.e.style.top=f.y+Math.sin(t*1.6+f.ph)*2.2+'%';const im=f.e.firstChild;if(im&&im.tagName=='IMG')im.style.transform=f.vx>0?'scaleX(-1)':'';else if(im)im.style.transform=f.vx>0?'scaleX(-1)':''});
    things=things.filter(o=>!o.dead);things.forEach(o=>{if(o.drag)return;if(o.food){o.y+=o.vy*d;if(o.y>86){o.dead=1;o.e.remove()}else{o.e.style.left=o.x+'%';o.e.style.top=o.y+'%'}return}
      if(o.jel){if(!o.on)return;o.y+=o.vy*d;if(o.y<20)o.vy=Math.abs(o.vy);if(o.y>92)o.vy=-Math.abs(o.vy);o.x+=Math.sin(t*1.3+o.ph)*.15}
      else if(o.on){o.y=Math.min(66,o.y+o.vy*d);o.x+=Math.sin(t*1.1+o.ph)*.08;o.e.style.rotate=Math.sin(t*1.4+o.ph)*14+'deg'}
      o.e.style.left=o.x+'%';o.e.style.top=o.y+'%'});
    for(let i=sharks.length-1;i>=0;i--){const s=sharks[i];if(s.flee){s.x+=s.flee*46*d;s.e.firstChild.style.transform=s.flee<0?'scaleX(-1)':'';if(s.x<-30||s.x>130){s.e.remove();sharks.splice(i,1);continue}}
      else if(!fin){if(s.dz>0){s.dz-=dt;if(s.dz<=0)s.e.firstChild.src=SP.sk_ang}else{const dx=s.tg.x-s.x,dy=s.tg.y-s.y,m=Math.hypot(dx,dy)||1;s.x+=dx/m*s.sp*d;s.y+=dy/m*s.sp*d*.6;
          if(m<11){const f=s.tg;f.dodge=(f.x<50?1:-1)*R(1.6,2.2);f.y=R(34,70);S.boing();say('휴, 피했다!');const q=cen(f.e);fx(q.x,q.y-30,'💨',46);s.dz=40;s.x+=(s.x<f.x?-14:14)}}s.e.firstChild.style.transform=s.tg.x>s.x?'scaleX(-1)':''}
      s.e.style.left=s.x+'%';s.e.style.top=s.y+'%'}})}
{const s=document.createElement('style');s.textContent=`
.gshark.boss{width:min(72vmin,400px);z-index:7}.gshark.boss img{filter:saturate(1.2) drop-shadow(0 0 12px rgba(255,80,80,.5))}
.gsea+*~.gshk,.gshk{animation:gshk .25s}@keyframes gshk{25%{translate:6px 0}75%{translate:-6px 0}}
.gboat{position:absolute;right:4%;top:calc(max(220px,28%));z-index:6;display:flex;align-items:flex-end;font-size:min(20vmin,110px);line-height:1;pointer-events:none;animation:gbob 2s ease-in-out infinite alternate}
.gboat .gbk{font-size:.62em;margin-left:-.75em;margin-bottom:.32em}.gboat.bob{animation:gbob2 .35s}.gboat.go{transition:translate 1.4s ease-in;translate:60vw 0}
@keyframes gbob{to{translate:0 6px;rotate:2deg}}@keyframes gbob2{50%{scale:1.1}}
.gtr{position:absolute;translate:-50% -50%;font-size:min(16vmin,86px);line-height:1;z-index:7;touch-action:none;cursor:grab;filter:drop-shadow(0 4px 2px rgba(0,0,0,.2))}.gtr.held{scale:1.15;z-index:9;filter:drop-shadow(0 0 12px #fff)}
.gtr::after{content:"";position:absolute;inset:-14%;border-radius:50%;box-shadow:0 0 0 4px rgba(255,230,90,.9);animation:pulse2 .9s infinite;pointer-events:none}
.gjel{position:absolute;translate:-50% -50%;font-size:min(17vmin,92px);line-height:1;background:none;border:0;padding:0;z-index:7;animation:gjl 1.1s ease-in-out infinite alternate;filter:drop-shadow(0 0 10px rgba(255,170,255,.7))}
@keyframes gjl{to{scale:1.08 .9}}.gjel.pop{animation:none;transition:scale .5s,opacity .5s,translate .7s;scale:1.6;opacity:0;translate:-50% -160%}
.gfish .gem{display:block;font-size:min(20vmin,110px);line-height:1;text-align:center}.gfish.gnew{z-index:4}
.gnet{position:absolute;translate:-50% -50%;width:min(36vmin,190px);aspect-ratio:1;background:none;border:0;padding:0;z-index:8;opacity:calc(.35 + var(--n,1)*.65)}
.gnet svg{width:100%;height:100%;filter:drop-shadow(0 2px 0 rgba(120,80,30,.6))}.gnet.tug{animation:gtug .25s}@keyframes gtug{30%{scale:1.08 .94}70%{scale:.96 1.05}}
.gnet.off{transition:translate .6s ease-in,opacity .6s;translate:-50% 60%;opacity:0}
.goct{position:absolute;left:50%;top:115%;translate:-50% -50%;font-size:min(30vmin,160px);line-height:1;z-index:5;transition:top .9s cubic-bezier(.3,1.4,.6,1)}
.goct{animation:goct 1s .1s forwards}@keyframes goct{to{top:66%}}.goct.squirt{animation:gsq .5s forwards;top:66%}@keyframes gsq{40%{scale:1.25 .8}100%{scale:1}}
.goct.sorry{filter:hue-rotate(-20deg) brightness(1.1)}.goct.bye{transition:top 1s ease-in;top:120%}
.gink{position:absolute;inset:0;width:100%;height:100%;z-index:9;touch-action:none;transition:opacity .8s}.gink.gone{opacity:0}
.gjar{position:absolute;left:50%;top:calc(max(220px,28%));translate:-50% 0;font-size:min(20vmin,110px);line-height:1;background:none;border:0;padding:0;z-index:8;transition:rotate .4s}.gjar.tilt{rotate:150deg}
.gflk{position:absolute;width:min(2.4vmin,13px);aspect-ratio:1;border-radius:40%;background:#ff9a3d;box-shadow:inset -2px -2px 0 #e06a10;translate:-50% -50%;z-index:6;pointer-events:none}
`;document.head.appendChild(s)}

// 가로 화면 전용 놀이: 세로면 '휴대폰을 옆으로 눕혀요' 안내를 띄우고, 가로가 되면 시작
function landOnly(c,go){let ok=false;try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}c.stops.push(()=>{try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(_){}});
  let ov=null;const chk=()=>{if(ok)return;if(W()>=H()*1.05){ok=true;ov&&ov.remove();removeEventListener('resize',onR);go()}else if(!ov){ov=E('div','rotov','<div class="rph">📱</div><b>휴대폰을 옆으로 눕혀 주세요</b><span>바다가 넓어져요!</span>',document.body);c.stops.push(()=>ov&&ov.remove());say('휴대폰을 옆으로 눕혀 주세요')}};
  const onR=()=>setTimeout(chk,250);addEventListener('resize',onR);c.stops.push(()=>removeEventListener('resize',onR));chk()}
{const s=document.createElement('style');s.textContent=`
.rotov{position:fixed;inset:0;z-index:120;background:rgba(30,90,160,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;text-align:center;font-size:clamp(22px,6vw,34px)}
.f3dc{max-height:32vh;object-fit:contain;object-position:bottom}
.rotov .rph{font-size:min(30vw,150px);animation:rph 1.6s ease-in-out infinite}.rotov span{font-size:.7em;opacity:.9}
@keyframes rph{0%,25%{rotate:0deg}55%,85%{rotate:-90deg}100%{rotate:0deg}}
`;document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`
.kbowl{position:absolute;right:0;top:4%;width:27%;z-index:5;touch-action:none}.kbowl img{width:100%;display:block;pointer-events:none}
.kbowl img.kpd{position:absolute;width:30%;left:52%;top:-60%;rotate:24deg;z-index:2;filter:drop-shadow(0 3px 2px rgba(0,0,0,.2))}
.kbowl.todo{animation:pulse2 .9s infinite}.kbowl.done{opacity:.55;filter:grayscale(.3)}.kbowl.done img.kpd{display:none}
.kpad{display:block;position:relative;width:min(16vmin,84px)}.kpad img{width:100%;display:block;rotate:-20deg}
.kpad i{position:absolute;left:12%;top:4%;width:76%;aspect-ratio:1.2;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 30% 30%,#fff 0 8%,transparent 9%),radial-gradient(circle at 62% 40%,#fff 0 9%,transparent 10%),radial-gradient(circle at 45% 65%,#fff 0 8%,transparent 9%),#f4f1ea;box-shadow:inset 0 -4px 0 #e2ddd0}
.kmound{position:absolute;left:50%;top:72%;width:42%;aspect-ratio:2.2;translate:-50% -50%;border-radius:50% 50% 40% 40%/70% 70% 30% 30%;background:radial-gradient(circle at 20% 40%,#fff 0 5%,transparent 6%),radial-gradient(circle at 40% 30%,#fff 0 5%,transparent 6%),radial-gradient(circle at 60% 45%,#fff 0 5%,transparent 6%),radial-gradient(circle at 78% 35%,#fff 0 5%,transparent 6%),radial-gradient(circle at 50% 65%,#fff 0 5%,transparent 6%),#f3efe6;box-shadow:inset 0 -6px 0 #e0d9c8,0 4px 4px rgba(0,0,0,.2);transition:scale .3s cubic-bezier(.3,1.6,.6,1);z-index:3;pointer-events:none}
`;document.head.appendChild(s)}

// 믹서(받은 그림 a_blender): 조각을 통에 넣고 → 빨간 단추 꾹 → 빙글빙글 갈림 → 컵에 따르기
{const _bl=STEP.blend;STEP.blend=function(c,st,sc,done){if(!SP.a_blender)return _bl(c,st,sc,done);
  const wk=work(sc),col=st.pieces.includes('orange')?(st.pieces.includes('carrot')?'#ff9a3c':'#ffa62b'):'#ff6f91';
  const bx=E('div','blx',`<div class="blq"><b class="blf"><i class="blv"></i></b></div><div class="blp"></div><img src="${SP.a_blender}" alt=""><b class="blb"></b><u class="blsp"></u>`,wk),q=bx.querySelector('.blf'),pp=bx.querySelector('.blp'),bt=bx.querySelector('.blb');bx.style.setProperty('--c',col);
  const L=()=>{const r=wk.getBoundingClientRect(),w=Math.min(r.width*.6,r.height*.92*406/520);bx.style.width=w+'px'};L();addEventListener('resize',L);c.stops.push(()=>removeEventListener('resize',L));
  ctip(sc,'썬 과일이 믹서에 쏙 들어가요');
  const ps=st.pieces.slice(0,12).map((k,j)=>{const e=E('div','blpc',pieceSVG(k),pp,{left:R(30,70)+'%',top:'-40%',opacity:0});c.after(()=>{e.style.opacity=1;e.style.top=R(62,90)+'%';if(j%2==0)S.pop()},150+j*110);return e});
  let p=0,dn=false,fin=false,ready=false;const set=meter(wk);
  c.after(()=>{ready=true;bt.classList.add('on');ctip(sc,'빨간 단추를 꾹 눌러 갈아요')},400+ps.length*110);
  bt.onpointerdown=e=>{e.preventDefault();if(ready)dn=true};const up=()=>{dn=false;bx.classList.remove('run')};addEventListener('pointerup',up);addEventListener('pointercancel',up);c.stops.push(()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',up)});
  let a=0;c.every(()=>{if(!dn||fin)return;bx.classList.add('run');p+=.035;set(p);a+=40;noise(0,.09,.1,380);q.style.height=Math.min(100,p*100)+'%';
    ps.forEach((e,j)=>{const t=a*Math.PI/180+j*1.9,rr=18*(1-p);e.style.left=50+rr*Math.cos(t)+'%';e.style.top=72+rr*.4*Math.sin(t)+'%';e.style.opacity=Math.max(0,1-p*1.2);e.style.scale=1-p*.7;e.style.rotate=(a*2+j*40)+'deg'});
    if(p>=1){fin=true;bx.classList.remove('run');bt.classList.remove('on');S.ding();ctip(sc,'컵에 쪼르르 따라요');
      const d=st.dish=document.createElement('div');d.className='dish cup';d.innerHTML=`<div class="cupb"><div style="background:${col};height:0;transition:height 1.2s .5s"></div></div>`;const w=E('div','dishw blcup',null,wk);w.appendChild(d);
      c.after(()=>{bx.classList.add('pour');const s=E('i','blst',null,wk);s.style.background=col;s.style.opacity=0;c.after(()=>{const a=bx.querySelector('.blsp').getBoundingClientRect(),b=d.getBoundingClientRect();bx.style.translate=`calc(-50% + ${b.left+b.width/2-a.left}px) calc(-50% + ${Math.min(0,b.top-60-a.top)}px)`},560);c.after(()=>{const a=bx.querySelector('.blsp').getBoundingClientRect(),b=d.getBoundingClientRect(),o=wk.getBoundingClientRect();s.style.left=a.left-o.left+'px';s.style.top=a.top-o.top+'px';s.style.height=Math.max(20,b.top+b.height*.3-a.top)+'px';s.style.opacity=.9},1150);c.after(()=>{d.querySelector('.cupb div').style.height='82%';q.style.transition='height 1.2s .4s';q.style.height='15%';S.pour&&S.pour()},700);
        c.after(()=>{s.remove();bx.classList.remove('pour');bx.classList.add('away');S.gulp();c.after(done,500)},3000)},500)}},100)}}
{const s=document.createElement('style');s.textContent=`
.blx{position:absolute;left:50%;top:52%;translate:-50% -50%;aspect-ratio:406/520;z-index:4;transition:left .5s,top .5s,rotate .5s,opacity .4s,translate .5s;transform-origin:30% 20%}
.blx>img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
.blq{position:absolute;left:5%;right:21%;top:12%;bottom:40%;clip-path:polygon(0 0,100% 0,89% 100%,23% 100%);opacity:.8;mix-blend-mode:multiply;z-index:4;pointer-events:none;overflow:hidden}.blf{position:absolute;left:0;right:0;bottom:0;height:0;background:var(--c);transition:height .1s;overflow:hidden}
.blq .blv{position:absolute;inset:-60% -20%;background:repeating-conic-gradient(from 0deg at 50% 60%,rgba(255,255,255,.35) 0 12deg,transparent 12deg 36deg);opacity:0}
.blx.run .blv{opacity:1;animation:blsp .35s linear infinite}@keyframes blsp{to{rotate:360deg}}
.blp{position:absolute;left:5%;right:21%;top:12%;bottom:40%;z-index:4;pointer-events:none}.blsp{position:absolute;left:2%;top:9%;width:1px;height:1px}
.blpc{position:absolute;width:26%;translate:-50% -50%;transition:top .45s cubic-bezier(.4,1.5,.6,1),opacity .2s}
.blb{position:absolute;left:44%;top:84%;width:24%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;z-index:4;touch-action:none;cursor:pointer}
.blb.on{box-shadow:0 0 0 6px rgba(255,255,255,.85),0 0 22px 10px #fff7a8;animation:pulse2 .9s infinite}
.blx.run{animation:blshk .07s infinite}@keyframes blshk{50%{translate:calc(-50% + 3px) calc(-50% - 2px)}}
.blcup{position:absolute;left:26%;top:70%;width:min(30%,24vh)!important;translate:-50% -50%}
.blx.pour{rotate:-72deg}.blx.away{opacity:0}
.blst{position:absolute;width:12px;translate:-50% 0;border-radius:8px;z-index:3;transition:opacity .2s;animation:blst .3s linear infinite}@keyframes blst{50%{scale:.8 1}}
`;document.head.appendChild(s)}
window.__R=RECIPES;window.__STEP=STEP;

// 바다 지킴이 길잡이: 튜브 낀 상어 친구(받은 그림 so_sh_*) — 상어가 오면 무서워 울고, 잘하면 웃고, 누르면 인사
function gpal(c){if(!SP.so_sh_front)return;const pal=E('div','gpal',`<img src="${SP.so_sh_front}" alt="">`,stage);let t=0;
  const set=(k,ms)=>{pal.firstChild.src=SP['so_sh_'+k];pal.classList.remove('hop');void pal.offsetWidth;pal.classList.add('hop');clearTimeout(t);if(ms)t=setTimeout(()=>{pal.firstChild.src=SP.so_sh_front},ms)};
  c.stops.push(()=>clearTimeout(t));const d0=S.ding;S.ding=(...a)=>{set('happy',1200);return d0(...a)};c.stops.push(()=>{S.ding=d0});
  pal.addEventListener('pointerdown',e=>{e.stopPropagation();set(['happy','bye','ask'][Math.random()*3|0],1100);S.pop()});
  const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.classList&&n.classList.contains('gshark')){set('cry',1500);return}});mo.observe(stage,{childList:true});c.stops.push(()=>mo.disconnect())}
{const s=document.createElement('style');s.textContent=`.gpal{position:absolute;right:1%;bottom:2%;width:min(20vmin,130px);z-index:30;touch-action:none;filter:drop-shadow(0 6px 6px rgba(0,40,80,.25));animation:gpb 2.6s ease-in-out infinite}.gpal img{width:100%;display:block}.gpal.hop img{animation:gph .5s}@keyframes gpb{50%{translate:0 -8px}}@keyframes gph{40%{scale:1.15 .9;translate:0 -14px}}`;document.head.appendChild(s)}

{const s=document.createElement('style');s.textContent=`
.gbin{position:absolute;right:max(17%,150px);bottom:16%;width:min(30vmin,190px);aspect-ratio:1/1.05;z-index:6;pointer-events:none;border-radius:16px 16px 26px 26px;background:linear-gradient(90deg,#3fb95a,#6fe08a 45%,#2f9e4a);box-shadow:inset 0 -10px 0 rgba(0,0,0,.12),0 10px 0 #23803a,0 0 0 6px #fff,0 0 30px 12px rgba(255,255,170,.75);display:flex;align-items:center;justify-content:center;animation:gbinp 1.2s ease-in-out infinite}
.gbin b{font-size:min(15vmin,96px);line-height:1;filter:drop-shadow(0 3px 0 rgba(0,0,0,.15))}
.gbin .gbl{position:absolute;left:-8%;right:-8%;top:-14%;height:20%;border-radius:14px;background:linear-gradient(#5fd877,#2f9e4a);box-shadow:0 5px 0 #23803a,0 0 0 5px #fff;transform-origin:8% 100%;transition:rotate .25s}
.gbin.open .gbl{rotate:-38deg}.gbin.bob{animation:gbob2 .35s}.gbin.go{transition:opacity .8s;opacity:0}
@keyframes gbinp{50%{scale:1.05}}
.gdemo{position:absolute;z-index:40;font-size:min(14vmin,80px);pointer-events:none;translate:-20% -10%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3));opacity:0}
.gdj{opacity:1;animation:gdj 1s ease-in-out infinite}@keyframes gdj{50%{translate:-20% 10%}}
.gjar2{position:absolute;left:50%;top:calc(max(200px,26%));translate:-50% -50%;z-index:9;touch-action:none;width:min(22vmin,130px);aspect-ratio:1;display:flex;align-items:center;justify-content:center;transition:rotate .15s}
.gjar2 .gjb{font-size:min(18vmin,104px);line-height:1;pointer-events:none}.gjar2 .gjl{position:absolute;inset:-12%;border-radius:50%;box-shadow:0 0 0 6px #fff,0 0 30px 14px rgba(255,240,140,.9);opacity:0}
.gjar2.todo .gjl{opacity:1;animation:pulse2 .9s infinite}.gjar2.held{rotate:150deg;transition:none}.gjar2.away{transition:opacity .6s,scale .6s;opacity:0;scale:.5}
.gfish.chomp img{animation:gchomp .35s}@keyframes gchomp{30%{scale:1.25 .85}60%{scale:.9 1.1}}
.gyum{position:absolute;translate:-50% -50%;z-index:12;background:#fff;color:#ff6f91;font-size:min(5vmin,28px);padding:2px 12px;border-radius:16px;box-shadow:0 3px 0 #ffc2d4;pointer-events:none;animation:gyum .9s both}@keyframes gyum{from{scale:.3}30%{scale:1.15}to{translate:-50% -140%;opacity:0}}
.gtr{font-size:min(19vmin,104px)!important}
`;document.head.appendChild(s)}
/* ===== 바다 마을(seatown) + 내 수족관 ===== */
(()=>{const st=document.createElement('style');st.textContent=`
.stw{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#bdf0ff 0,#7fd3f5 30%,#3c9ad8 70%,#246fb8 100%)}
.stw .sky{position:absolute;left:0;right:0;top:0;height:20%;background:linear-gradient(#ffe9b8,#bdf0ff)}
.stw .wv{position:absolute;left:-10%;right:-10%;top:17%;height:6%;background:radial-gradient(ellipse at 50% 0,#fff8 0 40%,transparent 41%) 0 0/9% 100% repeat-x;animation:stwv 6s linear infinite}
@keyframes stwv{to{background-position:90% 0}}
.stw .sand{position:absolute;left:-5%;right:-5%;bottom:-6%;height:20%;border-radius:50% 50% 0 0;background:linear-gradient(#ffe2a8,#f2c578)}
.stz{position:absolute;translate:-50% -50%;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;z-index:5;animation:stbob 3.2s ease-in-out infinite;touch-action:none}
.stz .ci{width:min(22vmin,150px);height:min(22vmin,150px);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e6f8ff 60%,#b9e6fb);border:5px solid #fff;box-shadow:0 8px 0 #1d6aa8,0 12px 24px #0004;display:grid;place-items:center;transition:scale .15s}
.stz .ci img{width:78%;height:78%;object-fit:contain;filter:drop-shadow(0 4px 3px #0003)}
.stz b{background:#fff;color:#1a5a92;border-radius:999px;padding:5px 14px;font-size:min(4.4vmin,22px);box-shadow:0 3px 0 #1d6aa833;white-space:nowrap}
.stz .lvs{font-size:min(3.6vmin,17px);color:#ffd23f;text-shadow:0 2px 0 #0005;letter-spacing:1px;min-height:1em}
.stz:active .ci{scale:.92}
.stz.go .ci{box-shadow:0 8px 0 #1d6aa8,0 0 0 8px #fff8,0 0 34px 14px #fff9;animation:stglow 1.2s ease-in-out infinite}
@keyframes stglow{50%{box-shadow:0 8px 0 #1d6aa8,0 0 0 14px #fff6,0 0 44px 20px #fffc}}
@keyframes stbob{50%{transform:translateY(-8px)}}
@media(orientation:landscape){.stz .ci{width:min(19vmin,140px);height:min(19vmin,140px)}.stz b{font-size:min(4vmin,20px)}}
.stbub{position:absolute;bottom:-20px;width:14px;height:14px;border-radius:50%;border:2px solid #fff9;background:#fff3;animation:stup linear forwards;pointer-events:none}
@keyframes stup{to{transform:translateY(-110vh)}}
.aq{position:absolute;inset:0;background:linear-gradient(#9fe4ff,#3fa6e0 60%,#2a7cc4);overflow:hidden}
.aq .glass{position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,#fff3 33%,transparent 38%,transparent 60%,#fff2 62%,transparent 66%);pointer-events:none;z-index:9}
.aqf{position:absolute;translate:-50% -50%;z-index:4;cursor:pointer;touch-action:none;transition:left 2.6s ease-in-out,top 2.6s ease-in-out}
.aqf img,.aqf span{display:block;width:min(19vmin,130px);font-size:min(14vmin,96px);line-height:1;filter:drop-shadow(0 5px 4px #0003)}
.aqf.fl img{transform:scaleX(-1)}
.aqf.hop img,.aqf.hop span{animation:aqhop .5s}
@keyframes aqhop{40%{transform:translateY(-22px) scale(1.15)}}
.aqn{position:absolute;translate:-50% -100%;background:#fff;color:#1a5a92;border-radius:999px;padding:4px 12px;font-size:min(4.4vmin,22px);z-index:11;pointer-events:none;animation:aqn 1.6s forwards}
@keyframes aqn{80%{opacity:1}to{opacity:0;translate:-50% -160%}}
.dex{position:absolute;left:50%;bottom:58px;translate:-50% 0;display:flex;gap:6px;background:#fffd;border-radius:22px;padding:6px 10px;z-index:12;max-width:96vw;overflow-x:auto;box-shadow:0 4px 0 #1d6aa833}
.dex i{flex:0 0 auto;width:min(11vmin,62px);height:min(11vmin,62px);border-radius:14px;background:#e6f6ff;display:grid;place-items:center;font-style:normal;font-size:min(7vmin,40px);position:relative;cursor:pointer}
.dex i img{width:86%;height:86%;object-fit:contain}
.dex i.no img,.dex i.no span{filter:brightness(0) opacity(.22)}
.dex i.no::after{content:'?';position:absolute;inset:0;display:grid;place-items:center;color:#1a5a92;font-size:min(6vmin,30px)}
.dext{position:absolute;left:50%;translate:-50% 0;bottom:calc(min(11vmin,62px) + 76px);background:#fff;border-radius:999px;padding:4px 14px;color:#1a5a92;font-size:min(4vmin,19px);z-index:12;white-space:nowrap}
.aqfood{position:absolute;right:3%;top:22%;z-index:12;width:min(20vmin,120px);cursor:grab;touch-action:none;filter:drop-shadow(0 6px 4px #0004)}
.aqp{position:absolute;width:10px;height:10px;border-radius:50%;background:#c9772f;z-index:6;pointer-events:none;transition:top 3s linear}
.aqgo{position:absolute;left:50%;top:50%;translate:-50% -50%;z-index:20;background:#fff;border-radius:28px;padding:18px 20px;text-align:center;box-shadow:0 10px 30px #0005;color:#1a5a92;font-size:min(5vmin,24px)}
.aqgo img{width:min(26vmin,150px);display:block;margin:0 auto 8px}
.aqgo button{margin:12px 6px 0;min-width:120px;min-height:80px;border:0;border-radius:22px;font-size:min(5vmin,24px);color:#fff;background:#3aa0e8;box-shadow:0 5px 0 #1d6aa8}
.aqgo button.no{background:#aab}
`;document.head.appendChild(st)})();
const SEADEX=()=>{const F=[['fs2_puff','복어','fs_puff'],['fs2_stripe','줄무늬 열대어','fs_angel'],['fs_lion','쏠배감펭','fs_lion'],['fs_fly','날치','fs_fly'],['fs_ray','가오리','fs_ray'],['fs_ang','아귀','fs_ang'],['fs_ham','귀상어','fs_ham']].map(([k,n,inv])=>({k,n,how:'fish',got:(SAVE.inv||{})['fish_'+inv]>0}));
  const G=GNEW.map(([h,n])=>{const m=/src="([^"]+)"/.exec(h);return {img:m&&m[1],em:m?null:h,n,how:'guard',got:(SAVE.fdex||[]).includes(n)}});
  return [...G,...F]};
const seaImg=d=>d.img?`<img src="${d.img}" alt="">`:d.k&&SP[d.k]?`<img src="${SP[d.k]}" alt="">`:`<span>${d.em||'🐟'}</span>`;
function seatown(c){const w=E('div','stw');E('div','sky','',w);E('div','wv','',w);E('div','sand','',w);
  c.every(()=>{const b=E('div','stbub','',w,{left:R(3,97)+'%',animationDuration:R(5,9)+'s'});c.after(()=>b.remove(),9000)},900);
  const port=H()>W(),dex=SEADEX(),got=dex.filter(d=>d.got).length,gc=(SAVE.clear||{});
  const Z=[['guard','바다 지킴이','so_sh_happy',port?[50,36]:[50,50],'상어를 쫓고 친구를 구해요'],['fish','낚시터','fs2_stripe',port?[25,58]:[17,52],'물고기를 낚아요'],['fishfeed','물고기 밥','fs2_puff',port?[75,58]:[83,52],'물고기에게 밥을 줘요'],['sea','바다 생물 찾기','sea_octopus',port?[27,80]:[34,76],'숨은 친구를 찾아요'],['aq','내 수족관','sea_dolphin',port?[73,80]:[66,76],'모은 친구들을 봐요']];
  const next=['guard','fish','aq','fishfeed','sea'].find(id=>id==='aq'?got>0&&!SAVE.aqseen:!(gc[id]>0))||'guard';
  Z.forEach(([id,nm,img,[x,y],tip])=>{const z=E('div','stz'+(id===next?' go':''),`<div class="ci">${SP[img]?`<img src="${SP[img]}" alt="">`:'🐠'}</div><b>${nm}</b><div class="lvs">${id==='aq'?(got+' / '+dex.length):'★'.repeat(Math.min(5,gc[id]||0))}</div>`,w,{left:x+'%',top:y+'%',animationDelay:(-R(0,3))+'s'});
    z.onclick=()=>{if(c.busy)return;c.busy=1;S.tap();say(nm+'!');z.querySelector('.ci').style.scale='1.12';c.after(()=>{id==='aq'?aquarium(c):open(id)},450)}});
  const t=got?'어디로 놀러 갈까요? 반짝이는 곳을 눌러 봐요':'바다 마을에 왔어요! 반짝이는 곳을 눌러 봐요';setTip(t);c.after(()=>say(t),400)}
function aquarium(c){stage.innerHTML='';c.busy=0;SAVE.aqseen=1;save();const w=E('div','aq');E('div','glass','',w);
  for(let i=0;i<5;i++)E('img','',null,w,{position:'absolute',bottom:'-1%',left:(i*22+R(-4,4))+'%',width:R(16,26)+'vmin',zIndex:2,pointerEvents:'none'}).src=SP[['sd_kelp','sd_coral1','sd_rock1','sd_reef','sd_rock2'][i]]||SP.sd_rock1||'';
  [...w.querySelectorAll('img')].forEach(i=>{if(!i.getAttribute('src'))i.remove()});
  const dex=SEADEX(),mine=dex.filter(d=>d.got),base=[{k:'fsh_clown',n:'흰동가리'},{k:'fsh_tang',n:'파랑쥐치'},{k:'fsh_butterfly',n:'나비고기'}];
  const all=[...base,...mine],fs=[];
  const move=f=>{const nx=R(10,90),ny=R(18,60);f.e.classList.toggle('fl',nx<f.x);f.x=nx;f.y=ny;f.e.style.left=nx+'%';f.e.style.top=ny+'%'};
  all.forEach((d,i)=>{const e=E('div','aqf',seaImg(d),w,{left:R(10,90)+'%',top:R(18,68)+'%'});const f={e,d,x:parseFloat(e.style.left),y:parseFloat(e.style.top)};fs.push(f);
    e.onpointerdown=ev=>{ev.stopPropagation();S.boing?S.boing():S.tap();e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');const r=e.getBoundingClientRect();E('div','aqn',d.n,w,{left:(r.left+r.width/2)+'px',top:r.top+'px'});say(d.n);fx(r.left+r.width/2,r.top,'💗',34);c.after(()=>move(f),500)}});
  c.every(()=>fs.forEach(f=>{if(Math.random()<.35)move(f)}),1500);
  // 먹이 통: 잡고 흔들면 먹이가 떨어지고 물고기가 모여 먹음
  const jar=E('img','aqfood',null,w);jar.src=SP.gt_jar||'';let lx=0,acc=0;
  jar.onpointerdown=ev=>{ev.preventDefault();jar.setPointerCapture(ev.pointerId);lx=ev.clientX;const r0=jar.getBoundingClientRect(),ox=ev.clientX-r0.left,oy=ev.clientY-r0.top;
    jar.onpointermove=m=>{jar.style.left=(m.clientX-ox)+'px';jar.style.top=(m.clientY-oy)+'px';jar.style.right='auto';acc+=Math.abs(m.clientX-lx);lx=m.clientX;jar.style.rotate=(m.clientX%2?-150:-130)+'deg';
      if(acc>40){acc=0;const r=jar.getBoundingClientRect(),x=r.left+r.width*.2,y=r.top+r.height*.8;const p=E('div','aqp','',w,{left:x+'px',top:y+'px'});S.pop&&S.pop();requestAnimationFrame(()=>p.style.top=(H()*.8)+'px');
        const f=fs.reduce((a,b)=>Math.hypot(b.x-x/W()*100,b.y-y/H()*100)<Math.hypot(a.x-x/W()*100,a.y-y/H()*100)?b:a);f.e.classList.toggle('fl',x/W()*100<f.x);f.x=x/W()*100;f.y=Math.min(70,y/H()*100+12);f.e.style.left=f.x+'%';f.e.style.top=f.y+'%';
        c.after(()=>{p.remove();f.e.classList.remove('hop');void f.e.offsetWidth;f.e.classList.add('hop');fx(f.e.getBoundingClientRect().left+40,f.e.getBoundingClientRect().top,'💗',28)},2400)}};
    jar.onpointerup=jar.onpointercancel=()=>{jar.onpointermove=null;jar.style.rotate='0deg'}};
  // 도감
  const dx=E('div','dex','',w);E('div','dext',`모은 친구 ${mine.length} / ${dex.length}`,w);
  dex.forEach(d=>{const i=E('i',d.got?'':'no',seaImg(d),dx);i.onclick=()=>{S.tap();if(d.got){say(d.n+'!');return}
      const how=d.how==='fish'?['낚시터','낚시로 잡아 볼까요?']:['바다 지킴이','그물에 걸린 친구를 구해 줄까요?'];say('아직 못 만난 친구예요. '+how[1]);
      const g=E('div','aqgo',`${seaImg(d)}아직 못 만난 친구예요<br><small>${how[0]}에서 만날 수 있어요</small><br><button>▶ 가 보기</button><button class="no">닫기</button>`,w);g.querySelector('img,span').style.filter='brightness(0) opacity(.3)';
      g.querySelector('button').onclick=()=>{S.tap();open(d.how==='fish'?'fish':'guard')};g.querySelector('.no').onclick=()=>{S.tap();g.remove()}}});
  const t=mine.length?'친구를 톡 눌러 봐요. 먹이 통을 흔들어 밥도 줘요':'아직은 기본 친구들만 있어요. 바다 지킴이에서 친구를 구해 와요';setTip(t);c.after(()=>say(t),300)}
window.__dbg={G:()=>GAMES.map(g=>[g.id,g.name]),get S(){return SAVE},open:id=>open(id),win:m=>win(m)};
/* ===== 설거지 v2 (싱크대 4컷: 더러움→거품→헹굼→깨끗) ===== */
(()=>{const st=document.createElement('style');st.textContent=`
.dsh{position:absolute;left:50%;translate:-50% 0;aspect-ratio:1}
.dsh img,.dsh canvas{position:absolute;inset:0;width:100%;height:100%}
.dsh canvas{touch-action:none}
.dtool{position:absolute;z-index:30;width:min(24vmin,140px);touch-action:none;cursor:grab;filter:drop-shadow(0 6px 5px #0004);translate:-50% -50%;transition:scale .15s}
.dtool.on{scale:1.12}
.dtap{position:absolute;width:22%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;box-shadow:0 0 0 6px #fff9,0 0 30px 12px #fffb;animation:stglow 1.1s ease-in-out infinite;z-index:25;cursor:pointer}
.dwat{position:absolute;width:7%;border-radius:0 0 40% 40%;background:linear-gradient(90deg,#9fdcff,#e8f8ff 45%,#7cc8f5);opacity:.9;translate:-50% 0;z-index:26;pointer-events:none;transition:left .08s}
.dbub{position:absolute;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#cfeeff 60%,#9ad6ff);z-index:27;pointer-events:none;animation:dbub 1s ease-out forwards}
@keyframes dbub{to{transform:translate(var(--x),-40px) scale(1.6);opacity:0}}
.dbar{position:absolute;left:50%;translate:-50% 0;height:14px;width:min(60vw,300px);background:#fff8;border-radius:9px;overflow:hidden;z-index:20;box-shadow:0 2px 0 #0002}
.dbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7ad7ff,#4fb6f5);border-radius:9px;transition:width .2s}
`;document.head.appendChild(st)})();
function dish2(c){if(!SP.sink0)return wash(c,'dish');{const k=(H()>W()&&SP.pbkit)?SP.pbkit:SP.bgkit;E('div','',null,stage,{position:'absolute',inset:0,background:`url(${k}) center/cover`,filter:'blur(3px) brightness(1.05)',scale:'1.04'})}
  const set=sbar(['🧽','🚰','🧺']);set(0);
  const box=E('div','dsh');const lay=()=>{const LW=H()<560,T=LW?82:safeTop(stage)+10,B=H()-(LW?4:30),s=Math.min(W()*.94,B-T-(LW?20:30));box.style.width=s+'px';box.style.top=(T+(B-T-s)/2)+'px';bar.style.top=(T+(B-T-s)/2+s+6)+'px'};
  const under=E('img','',null,box),cv=E('canvas','',null,box);const bar=E('div','dbar','<i></i>');lay();c.stops&&addEventListener('resize',lay);c.stops&&c.stops.push(()=>removeEventListener('resize',lay));
  const N=320;cv.width=cv.height=N;const g=cv.getContext('2d');let stage_=0,busy=0,top0=null;
  const load=(k,cb)=>{const im=new Image();im.onload=()=>cb(im);im.src=SP[k]};
  let mask=null;// 바뀌는 부분(싱크대 안쪽)만 셈
  const prog=()=>{const d=g.getImageData(0,0,N,N).data;let t=0,n=0;for(let y=4;y<N;y+=8)for(let x=4;x<N;x+=8){const i=(y*N+x)*4;if(mask[(y>>3)*40+(x>>3)]){t++;if(d[i+3]>40)n++}}return t?1-n/t:1};
  const setup=(a,b)=>{load(a,ia=>load(b,ib=>{g.globalCompositeOperation='source-over';g.clearRect(0,0,N,N);g.drawImage(ia,0,0,N,N);under.src=SP[b];
    // 두 그림이 다른 칸만 진행에 셈
    const t=document.createElement('canvas');t.width=t.height=N;const tg=t.getContext('2d');tg.drawImage(ib,0,0,N,N);const db=tg.getImageData(0,0,N,N).data,da=g.getImageData(0,0,N,N).data;mask=new Uint8Array(1600);
    for(let y=4;y<N;y+=8)for(let x=4;x<N;x+=8){const i=(y*N+x)*4;mask[(y>>3)*40+(x>>3)]=(Math.abs(da[i]-db[i])+Math.abs(da[i+1]-db[i+1])+Math.abs(da[i+2]-db[i+2])>40)?1:0}
    busy=0}))};
  const rubAt=(x,y,r)=>{const rr=cv.getBoundingClientRect(),px=(x-rr.left)/rr.width*N,py=(y-rr.top)/rr.height*N;g.globalCompositeOperation='destination-out';g.beginPath();g.arc(px,py,r,0,7);g.fill();const p=prog();bar.firstChild.style.width=Math.min(100,p/.74*100)+'%';return p};
  const bubs=(x,y,col)=>{for(let i=0;i<2;i++){const b=E('div','dbub','',stage,{left:(x+R(-20,20))+'px',top:(y+R(-20,20))+'px'});b.style.setProperty('--x',R(-30,30)+'px');if(col)b.style.background=col;c.after(()=>b.remove(),1000)}};
  // 도구 끌어 문지르기
  const tool=(src,em,onRub,done)=>{const t=E('img','dtool',null,stage);t.src=src||'';if(!src){t.remove()}const el=src?t:E('div','dtool',em,stage,{fontSize:'min(18vmin,100px)',textAlign:'center'});
    const home=()=>{const r=box.getBoundingClientRect();el.style.left=(r.right-r.width*.12)+'px';el.style.top=(r.bottom-r.height*.08)+'px'};home();let snd=0;
    el.classList.add('hnt');el.dataset.hto='.dsh';box.onpointerdown=e=>{if(el.isConnected&&!busy)el.onpointerdown(e)};
    el.onpointerdown=e=>{if(busy)return;e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('on');
      el.onpointermove=m=>{el.style.left=m.clientX+'px';el.style.top=(m.clientY-20)+'px';const p=onRub(m.clientX,m.clientY);if(++snd%6==0)(S.scrub||S.pop||S.tap)();if(p>=.74&&!busy){busy=1;el.onpointermove=null;el.classList.remove('on');el.remove();done()}};
      el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;el.classList.remove('on')}};
    return el};
  const hand=()=>{};
  // 1) 수세미 거품
  const s1=()=>{setTip('수세미를 잡고 그릇을 쓱쓱 문질러요');say('수세미로 쓱쓱 문질러 거품을 내요');setup('sink0','sink1');
    tool(SP.jspg||SP.b2_soap,'🧽',(x,y)=>{bubs(x,y);return rubAt(x,y,36)},()=>{g.clearRect(0,0,N,N);S.ding();say('거품이 보글보글!');set(1);c.after(s2,900)})};
  // 2) 물 틀고 헹구기
  const s2=()=>{busy=1;setup('sink1','sink2');bar.firstChild.style.width='0';setTip('수도꼭지를 눌러 물을 틀어요');say('수도꼭지를 눌러 물을 틀어요');
    const tp=E('div','dtap hnt','',box,{left:'57%',top:'14%'});tp.onclick=()=>{if(tp.dataset.on)return;tp.dataset.on=1;S.tap();(S.water||S.splash||S.pop)();tp.remove();busy=0;cv.classList.add('hnt');cv.dataset.ht='rub';
      const w=E('div','dwat','',box,{left:'54%',top:'22%',height:'40%'});setTip('손가락으로 거품을 헹궈요');say('물로 거품을 싹싹 헹궈요');let k=0;
      const mv=e=>{if(busy)return;const r=box.getBoundingClientRect();const fx=(e.clientX-r.left)/r.width*100,fy=(e.clientY-r.top)/r.height*100;w.style.left=Math.max(20,Math.min(80,fx))+'%';w.style.height=Math.max(10,fy-22)+'%';
        const p=rubAt(e.clientX,e.clientY,38);if(++k%4==0)bubs(e.clientX,e.clientY,'radial-gradient(circle,#e8f8ff,#7cc8f5)');
        if(p>=.74){busy=1;cv.onpointermove=cv.onpointerdown=null;g.clearRect(0,0,N,N);w.remove();cv.classList.remove('hnt');S.ding();say('반짝반짝 헹궜어요!');set(2);c.after(s3,900)}};
      cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);mv(e)};cv.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')mv(e)}}};
  // 3) 수건으로 닦기
  const s3=()=>{setup('sink2','sink3');bar.firstChild.style.width='0';setTip('수건으로 물기를 닦아요');say('수건으로 뽀득뽀득 닦아요');
    tool(SP.b1_towel,'🧺',(x,y)=>rubAt(x,y,38),()=>{g.clearRect(0,0,N,N);S.cheer&&S.cheer();const r=box.getBoundingClientRect();for(let i=0;i<6;i++)c.after(()=>fx(r.left+R(.2,.8)*r.width,r.top+R(.3,.8)*r.height,'✨',44),i*150);c.after(()=>win('그릇이 반짝반짝해졌어요!'),1600)})};
  s1()}
/* ===== 그림자 맞추기(pz_shadow) + 스티커 놀이(stickers) ===== */
(()=>{const st=document.createElement('style');st.textContent=`
.shd,.shp{position:absolute;translate:-50% -50%;display:grid;place-items:center}
.shd img{width:100%;height:100%;object-fit:contain;filter:brightness(0) opacity(.28)}
.shd.hint img{animation:shint .8s ease-in-out infinite}
@keyframes shint{50%{filter:brightness(0) opacity(.5) drop-shadow(0 0 10px #fff)}}
.shd.ok img{filter:none;animation:sok .5s}
@keyframes sok{40%{transform:scale(1.25)}}
.shp{z-index:20;touch-action:none;cursor:grab;filter:drop-shadow(0 6px 5px #0003)}
.shp img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.shtray{position:absolute;left:0;right:0;bottom:0;height:var(--th);background:linear-gradient(#fff8,#fffd);border-top:4px solid #fff;z-index:5}
.stk-bg{position:absolute;inset:0;background-size:cover;background-position:center}
.stk-tray{position:absolute;left:0;right:0;bottom:0;height:min(22vh,120px);background:#fffe;border-top:4px solid #ffd6e8;display:flex;gap:8px;overflow-x:auto;align-items:center;padding:0 10px;z-index:30}
.stk-tray i{flex:0 0 auto;width:min(18vh,96px);height:min(18vh,96px);border-radius:18px;background:#fff4f9;display:grid;place-items:center;font-style:normal;touch-action:none;box-shadow:0 3px 0 #f3c3d8}
.stk-tray i img{width:84%;height:84%;object-fit:contain;pointer-events:none}
.stk{position:absolute;translate:-50% -50%;z-index:10;touch-action:none;filter:drop-shadow(0 0 0 #fff) drop-shadow(0 4px 4px #0003)}
.stk img{width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)}
.stk.wig{animation:hhop2 .45s}
.stk-bin{position:absolute;right:10px;bottom:calc(min(22vh,120px) + 10px);width:84px;height:84px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:44px;z-index:31;box-shadow:0 4px 0 #0002;transition:scale .2s}
.stk-bin.on{scale:1.25;background:#ffe0e0}
.stk-scn{position:absolute;left:10px;bottom:calc(min(22vh,120px) + 10px);display:flex;gap:8px;z-index:31}
.stk-scn button{width:84px;height:84px;border-radius:20px;border:4px solid #fff;background-size:cover;background-position:center;box-shadow:0 4px 0 #0002}
.stk-scn button.on{border-color:#ff7eb6}
.stk-done{position:absolute;right:104px;bottom:calc(min(22vh,120px) + 10px);height:84px;padding:0 20px;border-radius:42px;border:0;background:#4fc36b;color:#fff;font-size:24px;z-index:31;box-shadow:0 5px 0 #2f9a4b}
`;document.head.appendChild(st)})();
const SHSETS=[['바다 친구',['fsh_clown','fsh_tang','sea_turtle','sea_crab','sea_octopus','sea_dolphin','sea_starfish','fs2_puff']],
 ['과일 채소',['ig_apple','ig_orange','ig_banana','ig_carrot','ig_strawberry','ig_tomato','ig_potato','ig_kiwi']],
 ['목욕 놀이',['b2_tub','b2_soap','b2_shampoo','b1_towel','b2_brush','b1_shower','b2_diapers','b2_wipes']],
 ['반짝 친구들',['ic2_star','ic2_moon','ic2_heart','ic2_gift','ic1_music','ic2_drop','ic2_coin','ic2_bread']]];
function pz_shadow(c){const cl=(SAVE.clear||{}).pz_shadow||0,set=SHSETS[cl%SHSETS.length],n=Math.min(6,3+lv('pz_shadow',3));
  const ks=shuf(set[1].filter(k=>SP[k])).slice(0,n);room&&room('linear-gradient(#e9f7ff,#d6efff)');
  setTip('그림을 끌어서 똑같은 그림자에 쏙 넣어요');say(set[0]+' 그림자 맞추기! 그림을 끌어서 그림자에 쏙 넣어요');
  const T=W()>H()&&H()<560?90:safeTop(stage)+6,TH=Math.min(H()*.24,150),B=H()-TH-8;stage.style.setProperty('--th',TH+'px');E('div','shtray');
  let cols=1;{let best=0;for(let k=1;k<=n;k++){const r=Math.ceil(n/k),v=Math.min(W()/k,(B-T)/r);if(v>best){best=v;cols=k}}}const rows=Math.ceil(n/cols),cw=W()/cols,ch=(B-T)/rows,sz=Math.min(cw,ch,320)*.8,psz=Math.min(sz,TH*.82,W()/n*.9);
  const sh={},ok=new Set();
  ks.forEach((k,i)=>{const r=Math.floor(i/cols),cc=i%cols,cnt=Math.min(cols,n-r*cols);const x=(cc+.5)*W()/cnt+R(-8,8)*(cnt>1),y=T+(r+.5)*ch;
    const d=E('div','shd',`<img src="${SP[k]}" alt="">`,stage,{left:x+'px',top:y+'px',width:sz+'px',height:sz+'px'});sh[k]=d});
  const order=shuf(ks.slice());let idle=0;
  order.forEach((k,i)=>{const hx=(i+.5)*W()/n,hy=H()-TH/2;const p=E('div','shp',`<img src="${SP[k]}" alt="">`,stage,{left:hx+'px',top:hy+'px',width:psz+'px',height:psz+'px'});
    sh[k].dataset.sk=k;p.dataset.hto=`.shd[data-sk="${k}"]`;p.onpointerdown=e=>{if(p.dataset.done)return;e.preventDefault();p.setPointerCapture(e.pointerId);idle=0;S.tap();p.style.transition='none';p.style.width=p.style.height=Math.max(psz,sz*.9)+'px';
      p.onpointermove=m=>{p.style.left=m.clientX+'px';p.style.top=m.clientY+'px'};
      p.onpointerup=p.onpointercancel=m=>{p.onpointermove=null;const d=sh[k].getBoundingClientRect(),cx=d.left+d.width/2,cy=d.top+d.height/2;
        if(Math.hypot(m.clientX-cx,m.clientY-cy)<sz*.55){p.dataset.done=1;p.style.transition='left .2s,top .2s';p.style.left=cx+'px';p.style.top=cy+'px';c.after(()=>{p.remove();sh[k].classList.remove('hint');sh[k].classList.add('ok')},200);ok.add(k);S.ding();fx(cx,cy-sz*.3,'✨',40);
          if(ok.size===ks.length){S.cheer&&S.cheer();say('그림자를 다 찾았어요!');ks.forEach((q,j)=>c.after(()=>{sh[q].classList.remove('ok');void sh[q].offsetWidth;sh[q].classList.add('ok')},300+j*120));c.after(()=>win('그림자 박사님이에요!'),1800)}}
        else{const near=Object.entries(sh).find(([q,el])=>{const r=el.getBoundingClientRect();return Math.hypot(m.clientX-r.left-r.width/2,m.clientY-r.top-r.height/2)<sz*.55});if(near)S.boing();p.style.transition='left .3s,top .3s,width .3s,height .3s';p.style.left=hx+'px';p.style.top=hy+'px';p.style.width=p.style.height=psz+'px'}}}});
  const hnt=()=>{const l=[...stage.querySelectorAll('.shp')];l.forEach(e=>e.classList.remove('hnt'));const p=l.find(e=>!e.dataset.done);p&&p.classList.add('hnt')};c.every(hnt,700);
  c.every(()=>{if(++idle>=8){idle=0;const k=ks.find(q=>!ok.has(q));if(k){sh[k].classList.add('hint');say('이 그림자는 누구일까요?')}}},1000)}
const STKBG=[['h_yard','마당'],['h_play','놀이방'],['h_living','거실'],['pbkit','주방']];
function stickers(c){SAVE.stb=SAVE.stb||{};let cur=SAVE.stbCur&&SP[SAVE.stbCur]?SAVE.stbCur:STKBG.find(b=>SP[b[0]])[0];
  const bg=E('div','stk-bg');const layer=E('div','',null,stage,{position:'absolute',inset:0,zIndex:9});
  const pool=['fsh_clown','sea_turtle','sea_octopus','sea_dolphin','sea_crab','ic2_star','ic2_heart','ic2_moon','ic2_gift','ic1_music','ig_apple','ig_strawberry','ig_banana','b2_tub','hx_toybox','rw_crown','dog3','cat3','pig3','bear3','fs2_puff','ve_fire','ve_amb','ve_pol','kb_pc','pizza','burger'].filter(k=>SP[k]);
  const tray=E('div','stk-tray');const bin=E('div','stk-bin','🗑️');const scn=E('div','stk-scn');let placed=0;
  const saveSc=()=>{SAVE.stb[cur]=[...layer.children].map(e=>[e.dataset.k,+(parseFloat(e.style.left)/W()*100).toFixed(1),+(parseFloat(e.style.top)/H()*100).toFixed(1),+(parseFloat(e.style.width)).toFixed(0)]);SAVE.stbCur=cur;save()};
  const mk=(k,x,y,w)=>{const s=E('div','stk',`<img src="${SP[k]}" alt="">`,layer,{left:x+'px',top:y+'px',width:w+'px',height:w+'px'});s.dataset.k=k;
    s.onpointerdown=e=>{e.preventDefault();s.setPointerCapture(e.pointerId);layer.appendChild(s);let mv=0;const sx=e.clientX,sy=e.clientY;
      s.onpointermove=m=>{if(Math.hypot(m.clientX-sx,m.clientY-sy)>8)mv=1;s.style.left=m.clientX+'px';s.style.top=m.clientY+'px';const b=bin.getBoundingClientRect();bin.classList.toggle('on',m.clientX>b.left-20&&m.clientY>b.top-20&&m.clientY<b.bottom+20)};
      s.onpointerup=s.onpointercancel=m=>{s.onpointermove=null;if(bin.classList.contains('on')){bin.classList.remove('on');S.pop&&S.pop();s.remove()}else if(!mv){s.classList.remove('wig');void s.offsetWidth;s.classList.add('wig');S.boing&&S.boing()}saveSc()}};return s};
  const draw=()=>{bg.style.backgroundImage=`url(${SP[cur]})`;layer.innerHTML='';(SAVE.stb[cur]||[]).forEach(([k,x,y,w])=>SP[k]&&mk(k,x/100*W(),y/100*H(),w));scn.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===cur))};
  STKBG.filter(b=>SP[b[0]]).forEach(([k,n])=>{const b=E('button','',null,scn,{backgroundImage:`url(${SP[k]})`});b.dataset.k=k;b.setAttribute('aria-label',n);b.onclick=()=>{S.tap();cur=k;draw();say(n+'에 스티커를 붙여요')}});
  pool.forEach(k=>{const i=E('i','',`<img src="${SP[k]}" alt="">`,tray);
    i.onpointerdown=e=>{e.preventDefault();S.tap();const w=Math.min(W(),H())*.2;const s=mk(k,e.clientX,e.clientY,w);s.setPointerCapture?.(e.pointerId);
      const mv=m=>{s.style.left=m.clientX+'px';s.style.top=m.clientY+'px'};const up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
        if(m.clientY>tray.getBoundingClientRect().top-10){s.remove();return}S.ding();fx(m.clientX,m.clientY-30,'✨',34);placed++;saveSc();
        if(placed===5){const d=E('button','stk-done','다 했어요 ✓');d.onclick=()=>{S.tap();win('멋진 그림이 완성됐어요!')}}};
      addEventListener('pointermove',mv);addEventListener('pointerup',up)}});
  c.stops.push(()=>{removeEventListener('pointermove',()=>{})});
  draw();setTip('아래 스티커를 끌어서 붙여요');say('스티커를 끌어다 마음대로 붙여 봐요! 휴지통에 넣으면 떼어져요')}
/* ===== 피자 v2: 고르기→밀가루→물→섞기→치대기→부풀리기→밀기→소스→치즈→토핑→오븐→8등분→접시→솔이 먹이기 ===== */
(()=>{const st=document.createElement('style');st.textContent=`
.pzb{position:absolute;left:50%;translate:-50% 0;z-index:4}
.pzb>img.f{position:absolute;left:50%;bottom:4%;translate:-50% 0;max-width:92%;max-height:92%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 8px 8px #0003)}
.pzb>img.f.bump{animation:pzbm .35s}@keyframes pzbm{40%{transform:scale(1.06,.94)}}
.pzb>img.f.sq{animation:pzsq .25s}@keyframes pzsq{45%{transform:scale(1.1,.84);transform-origin:50% 90%}}
.pzi{position:absolute;z-index:30;touch-action:none;cursor:grab;translate:-50% -50%;filter:drop-shadow(0 6px 5px #0004);transition:rotate .35s,scale .2s}
.pzi img{width:100%;display:block;pointer-events:none}.pzi.on{scale:1.1}
.pzi.todo{animation:pzgl 1.1s ease-in-out infinite}@keyframes pzgl{50%{filter:drop-shadow(0 0 14px #fff) drop-shadow(0 0 6px #ffe36b)}}
.pztap{position:absolute;width:18%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;box-shadow:0 0 0 6px #fff9,0 0 30px 12px #fffb;animation:stglow 1.1s ease-in-out infinite;z-index:25;cursor:pointer}
.pzp{position:fixed;z-index:31;pointer-events:none;border-radius:50%;animation:pzfall var(--d,.7s) ease-in forwards}
@keyframes pzfall{to{transform:translate(var(--x),var(--y));opacity:.2}}
.pzstr{position:fixed;z-index:29;pointer-events:none;width:12px;border-radius:0 0 8px 8px;background:linear-gradient(90deg,#8fd3ff,#e8f8ff 45%,#6fc0f5);translate:-50% 0;opacity:.9}
.pzstr.red{background:linear-gradient(90deg,#d42a1c,#ff6a4d 45%,#c4210f);width:16px}
.pzcards{position:absolute;left:50%;translate:-50% 0;display:grid;gap:12px;z-index:6}
.pzc{border:0;background:#fff;border-radius:22px;padding:8px 8px 4px;box-shadow:0 5px 0 #f0b37a,0 8px 18px #0002;font:inherit;font-size:clamp(15px,2.6vmin,22px);color:#8a4b1f;display:flex;flex-direction:column;align-items:center;min-width:80px;min-height:80px}
.pzc img{width:100%;max-height:100%;object-fit:contain;min-height:0;flex:1}.pzc.pick{animation:pzpk .6s forwards}@keyframes pzpk{50%{transform:scale(1.15)}100%{transform:scale(1.05)}}
.pzgoal{position:absolute;right:2%;top:2%;width:16%;z-index:6;background:#fffc;border-radius:50%;padding:3%;box-shadow:0 3px 0 #f0b37a}.pzgoal img{width:100%;display:block}
.pzpin.img{background:none;box-shadow:none;height:auto;width:12%}.pzpin.img::before,.pzpin.img::after{display:none}.pzpin.img img{width:100%;display:block;rotate:90deg}
.pzpin{position:absolute;z-index:30;width:46%;height:9%;translate:-50% -50%;pointer-events:none;border-radius:20px;background:linear-gradient(#f1c58e,#d7955a 60%,#b9773f);box-shadow:inset 0 3px 0 #fbe2bd,0 5px 6px #0003}
.pzpin::before,.pzpin::after{content:"";position:absolute;top:18%;width:16%;height:64%;border-radius:12px;background:#c47b3f;left:-14%}.pzpin::after{left:auto;right:-14%}
.pzpie{position:absolute;inset:0}.pzpie img{position:absolute;pointer-events:none}
.pztop{position:absolute;translate:-50% -50%;pointer-events:none;animation:pzdrop .35s ease-out}@keyframes pzdrop{from{transform:translateY(-60%) scale(1.4);opacity:.3}}
.pztray{position:absolute;left:0;right:0;bottom:0;height:var(--th);background:linear-gradient(#fff9,#fffe);border-top:4px solid #ffd59b;display:flex;justify-content:center;align-items:center;gap:6px;z-index:20;padding:0 6px;flex-wrap:nowrap}
.pztray i{flex:1 1 0;max-width:calc(var(--th)*.86);aspect-ratio:1;border-radius:18px;background:#fff6ea;display:grid;place-items:center;touch-action:none;box-shadow:0 3px 0 #f3c99a;font-style:normal;position:relative}
.pztray i img{width:78%;height:78%;object-fit:contain;pointer-events:none}.pztray i.hl{background:#fff2b8;box-shadow:0 3px 0 #f0b030,0 0 0 3px #ffd84a}
.pztray i.hl::after{content:"★";position:absolute;right:4px;top:0;color:#f0a000;font-size:14px}
.pztray.two{flex-wrap:wrap;align-content:center;row-gap:4px}.pztray.two i{flex:0 0 calc(25% - 8px);max-width:calc(var(--th)/2 - 8px)}
.pzok{position:absolute;left:50%;translate:-50% 0;z-index:25}
.pzov{position:absolute;inset:0;border-radius:12%;pointer-events:none;box-shadow:0 0 50px 20px #ff9a2a88;animation:pzhot 1s ease-in-out infinite;opacity:0}.pzov.on{opacity:1}@keyframes pzhot{50%{box-shadow:0 0 70px 30px #ffb34aaa}}
.pzdots{position:absolute;left:50%;translate:-50% 0;bottom:-6%;display:flex;gap:8px}.pzdots b{width:18px;height:18px;border-radius:50%;background:#fff8;box-shadow:inset 0 2px 0 #0002}.pzdots b.on{background:#ff8a2a}
.pzcut{position:absolute;inset:0}.pzcut img.w{position:absolute;transition:translate .5s ease-out,scale .3s;pointer-events:none}
.pzcut svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.pzwheel{position:absolute;z-index:32;width:min(16vmin,90px);translate:-50% -50%;pointer-events:none;transition:left .45s linear,top .45s linear}
.pzhit{position:absolute;inset:0;touch-action:none;z-index:8}
.pzsol{position:absolute;z-index:6;translate:-50% 0}.pzsol img{width:100%;display:block}.pzsol.todo img{animation:pzgl 1.1s ease-in-out infinite}
.pzsol.chew img{animation:pzch .3s 3}@keyframes pzch{50%{transform:scale(1.03,.97);transform-origin:50% 100%}}
.pzplate{position:absolute;z-index:6;translate:-50% -50%}.pzplate>img{width:100%;display:block}
.pzsl{position:absolute;left:50%;top:45%;width:62%;translate:-50% -50%;pointer-events:none}
`;document.head.appendChild(st)})();
function pizza2(c){if(!SP.pz2_bowl0)return cook(c,'pizza');E('div','kitchen');
  const set=sbar(['🍕','🌾','👐','🍅','🧀','🔥','😋']);set(0);
  const NM=['치즈 피자','햄 피자','버섯 피자','파인애플 피자'],REC=[['t_basil','t_tom','t_corn'],['t_ham','t_pep','t_olive'],['t_mush','t_olive','t_pep'],['t_pine','t_corn','t_ham']];
  let pick=0,TH=0,busy=0;
  const box=E('div','pzb'),fr=E('img','f',null,box);
  const lay=()=>{const T=safeTop(stage)+8,B=H()-(TH?TH+10:18),av=Math.max(160,B-T),w=Math.min(W()*.92,av*1.3,720),h=Math.min(av,w*.82);box.style.width=w+'px';box.style.height=h+'px';box.style.top=(T+(av-h)*(H()>W()*1.2?.62:.5))+'px';stage.style.setProperty('--th',TH+'px')};
  lay();addEventListener('resize',lay);c.stops.push(()=>removeEventListener('resize',lay));
  const F=k=>{fr.src=SP['pz2_'+k];fr.classList.remove('bump');void fr.offsetWidth;fr.classList.add('bump')};
  const bx=()=>rc(box),fb=()=>rc(fr);
  const P=(px,py)=>{const r=fb();return{x:r.left+r.width*px,y:r.top+r.height*py}};
  const sp=(x,y,n,col,sz,dy)=>{for(let i=0;i<n;i++){const p=E('div','pzp','',document.body,{left:x+R(-14,14)+'px',top:y+'px',width:sz+'px',height:sz+'px',background:col});p.style.setProperty('--x',R(-30,30)+'px');p.style.setProperty('--y',(dy||80)+R(-10,20)+'px');p.style.setProperty('--d',R(.5,.9)+'s');setTimeout(()=>p.remove(),950)}};
  const glowF=(on)=>fr.style.filter=on?'drop-shadow(0 0 16px #fff) drop-shadow(0 8px 8px #0003)':'';
  // 물건: 끌어서 대상에 놓으면 그 자리로 가서 작동, 톡 누르면 알아서 감
  const item=(k,w,x,y,target,act)=>{const el=E('div','pzi todo',`<img src="${SP[k]}">`,stage,{width:w+'px'});const r=bx();el.style.left=(r.left+r.width*x)+'px';el.style.top=(r.top+r.height*y)+'px';let s0=null,mv=0;
    el.onpointerdown=e=>{if(busy)return;e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('on');s0={x:e.clientX,y:e.clientY};mv=0;S.tap();
      el.onpointermove=m=>{if(Math.hypot(m.clientX-s0.x,m.clientY-s0.y)>12)mv=1;el.style.left=m.clientX+'px';el.style.top=m.clientY+'px'};
      el.onpointerup=el.onpointercancel=m=>{el.onpointermove=el.onpointerup=null;el.classList.remove('on');if(busy)return;
        if(!mv||inR({x:m.clientX,y:m.clientY},target(),10)){busy=1;el.classList.remove('todo');act(el)}else{S.boing();const r=bx();el.style.left=(r.left+r.width*x)+'px';el.style.top=(r.top+r.height*y)+'px'}}};return el};
  const moveTo=(el,p,ms)=>{el.style.transition=`left ${ms}ms,top ${ms}ms,rotate .35s,scale .2s`;el.style.left=p.x+'px';el.style.top=p.y+'px'};
  // 붓기: 그릇 위로 가서 기울이고 내용물이 떨어짐
  const pour=(el,to,kind,ms,cb)=>{moveTo(el,{x:to.x+bx().width*.12,y:to.y-bx().height*.3},350);c.after(()=>{el.style.rotate='-105deg';let str=null;
      if(kind!=='flour'){const r=rc(el);str=E('div','pzstr'+(kind==='sauce'?' red':''),'',document.body,{left:(r.left+r.width*.18)+'px',top:(r.top+r.height*.55)+'px',height:Math.max(20,to.y-r.top-r.height*.55)+'px'})}
      (kind==='water'?S.splash:S.scrub)();const iv=setInterval(()=>{const r=rc(el);if(kind==='flour')sp(r.left+r.width*.2,r.top+r.height*.6,4,'#fffaf0',R(6,11),Math.max(30,to.y-r.top-r.height*.6));else if(kind==='water')S.splash()},120);
      c.after(()=>{clearInterval(iv);str&&str.remove();el.style.rotate='0deg';el.style.opacity=0;el.style.transition='opacity .4s,rotate .35s';c.after(()=>el.remove(),450);cb()},ms)},380)};
  // 문지르기 진행(같은 자리 반복은 덜 셈)
  const rubbing=(tool,onP,done,need)=>{box.classList.add('rubme');let p=0,last=null,snd=0;const hit=E('div','pzhit','',box);
    const mv=e=>{const q={x:e.clientX,y:e.clientY};if(tool){tool.style.left=(q.x-bx().left)+'px';tool.style.top=(q.y-bx().top)+'px'}if(last){const d=Math.hypot(q.x-last.x,q.y-last.y);if(d<4)return;p+=Math.min(d,40)}last=q;if(++snd%5==0)S.scrub();const k=Math.min(1,p/need);onP(k,q);if(k>=1){hit.remove();box.classList.remove('rubme');done()}};
    hit.onpointerdown=e=>{hit.setPointerCapture(e.pointerId);last=null;mv(e)};hit.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')mv(e)};hit.onpointerup=()=>last=null;return hit};
  const tip=t=>{setTip(t);say(t)};
  const sparkle=()=>{const r=fb();for(let i=0;i<5;i++)c.after(()=>fx(r.left+R(.2,.8)*r.width,r.top+R(.2,.6)*r.height,'✨',40),i*120)};
  const nx=(f,ms)=>c.after(f,ms||800);

  // 1) 어떤 피자?
  function choose(){fr.style.display='none';const g=E('div','pzcards','',stage);const L=()=>{const T=safeTop(stage)+8,av=H()-T-20,land=W()>H()*1.1,cols=land?4:2,rows=land?1:2,cw=Math.min((W()*.94-12*(cols-1))/cols,(av-12*(rows-1))/rows*1.0,260);g.style.gridTemplateColumns=`repeat(${cols},${cw}px)`;g.style.gridAutoRows=cw+'px';g.style.top=(T+(av-cw*rows-12*(rows-1))/2)+'px'};L();addEventListener('resize',L);c.stops.push(()=>removeEventListener('resize',L));
    tip('어떤 피자를 만들까요?');NM.forEach((n,i)=>{const b=E('button','pzc todo',`<img src="${SP['pz2_card'+i]}"><span>${n}</span>`,g);b.onclick=()=>{if(busy)return;busy=1;pick=i;b.classList.add('pick');S.ding();say(n+'를 만들어요!');[...g.children].forEach(x=>x!==b&&(x.style.opacity=.25));
      c.after(()=>{removeEventListener('resize',L);g.remove();E('div','pzgoal',`<img src="${SP['pz2_card'+i]}">`,box);fr.style.display='';busy=0;set(1);flour()},1300)}})}
  // 2) 밀가루 → 우물 → 물 → 섞기
  function flour(){F('bowl0');tip('밀가루를 그릇에 부어요');const bw=Math.min(bx().width*.24,150);
    item('pz2_flour',bw,.86,.3,()=>fr,el=>pour(el,P(.5,.35),'flour',1500,()=>{F('bowl1');S.pop();sparkle();busy=0;nx(well,600)}))}
  function well(){tip('가운데를 콕 눌러 구멍을 만들어요');const t=E('div','pztap todo','',box);const r=fb(),b=bx();t.style.left=(r.left-b.left+r.width*.5)+'px';t.style.top=(r.top-b.top+r.height*.3)+'px';
    t.onclick=()=>{t.remove();S.pop();fr.classList.remove('sq');void fr.offsetWidth;fr.classList.add('sq');c.after(()=>{F('bowl2');nx(water,500)},250)}}
  function water(){tip('물을 쪼르르 부어요');const bw=Math.min(bx().width*.22,140);item('pz2_jug',bw,.86,.3,()=>fr,el=>pour(el,P(.5,.3),'water',1500,()=>{F('bowl3');S.pop();busy=0;nx(mix,500)}))}
  function mix(){tip('주걱으로 빙글빙글 섞어요');const sp_=E('img','pzi',null,box,{width:Math.min(bx().width*.2,120)+'px',translate:'-30% -80%',rotate:'20deg'});sp_.src=SP.a_wspoon||SP.a_spoon;sp_.style.pointerEvents='none';sp_.style.left='60%';sp_.style.top='45%';let s=0;
    rubbing(sp_,k=>{if(k>.45&&s==0){s=1;F('bowl4');S.pop()}},()=>{sp_.remove();F('bowl5');S.ding();sparkle();say('동글동글 반죽이 됐어요!');set(2);nx(knead,1100)},bx().width*5)}
  // 3) 치대기 → 부풀리기
  function knead(){F('kn0');tip('반죽을 꾹꾹 눌러 치대요');let n=0;box.classList.add('rubme');const hit=E('div','pzhit','',box);
    hit.onpointerdown=e=>{if(busy)return;n++;S.drum();fr.classList.remove('sq');void fr.offsetWidth;fr.classList.add('sq');sp(e.clientX,e.clientY,3,'#fff',6,20);
      if(n==3)F('kn1');if(n==6){F('kn2');say('접어서 꾹!')}if(n==9){F('kn3');hit.remove();box.classList.remove('rubme');S.ding();say('말랑말랑해졌어요');nx(rise,1000)}}}
  function rise(){F('rise0');tip('그릇을 꾹 누르고 있으면 반죽이 부풀어요');const t=E('div','pztap todo','',box,{left:'50%',top:'55%',width:'34%'});let k=0,dn=0;
    const up=()=>{dn=0};t.onpointerdown=e=>{e.preventDefault();dn=1};addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up));
    c.every(()=>{if(!dn||k>=12)return;k++;tone(300+k*40,0,.12,'sine',.12);const r=fb();fx(r.left+R(.3,.7)*r.width,r.top+r.height*.25,'✨',30);if(k==4)F('rise1');if(k==8)F('rise2');if(k==12){F('rise3');t.remove();S.ding();say('반죽이 몽글몽글 부풀었어요!');nx(spread,1100)}},300)}
  // 4) 밀대로 밀기 → 소스
  function spread(){set(3);F('sp0');tip('밀대로 쓱쓱 밀어 넓게 펴요');const pin=E('div','pzpin'+(SP.c6_pin?' img':''),SP.c6_pin?`<img src="${SP.c6_pin}">`:'',box,{left:'50%',top:'60%'});let s=0;
    rubbing(pin,k=>{const f=k<.34?0:k<.67?1:k<1?2:3;if(f>s){s=f;F('sp'+f);S.pop()}},()=>{pin.remove();F('sp3');S.ding();say('동그란 피자 도우 완성!');nx(sauce,1100)},bx().width*6)}
  function sauce(){F('sa0');tip('국자로 토마토 소스를 부어요');const bw=Math.min(bx().width*.2,120);
    item(SP.a_ladle?'a_ladle':'pz2_jug',bw,.88,.28,()=>fr,el=>pour(el,P(.5,.35),'sauce',1100,()=>{F('sa1');S.pop();busy=0;nx(sauce2,500)}))}
  function sauce2(){tip('숟가락으로 소스를 빙글빙글 펴 발라요');const s_=E('img','pzi',null,box,{width:Math.min(bx().width*.18,110)+'px',translate:'-30% -80%',rotate:'20deg',left:'55%',top:'45%'});s_.src=SP.a_spoon||SP.a_wspoon;s_.style.pointerEvents='none';let s=0;
    rubbing(s_,k=>{if(k>.5&&!s){s=1;F('sa2')}},()=>{s_.remove();F('sa3');S.ding();say('소스를 골고루 발랐어요');set(4);nx(cheese,1000)},bx().width*5)}
  // 5) 치즈 솔솔 → 토핑 고르기
  function cheese(){tip('치즈를 솔솔 뿌려요');const ch=E('div','pzi','🧀',box,{fontSize:Math.min(bx().width*.16,90)+'px',left:'60%',top:'30%',translate:'-50% -100%'});ch.style.pointerEvents='none';let s=-1;
    rubbing(ch,(k,q)=>{sp(q.x,q.y-10,2,'#ffe066',R(5,9),26);const f=k<.34?-1:k<.67?0:k<1?1:2;if(f>s){s=f;F('ch'+f)}},()=>{ch.remove();F('ch2');S.ding();say('치즈 듬뿍!');nx(tops,900)},bx().width*5)}
  let pie=null,tl=[];
  function tops(){const T=['t_ham','t_pep','t_mush','t_olive','t_pine','t_corn','t_basil','t_tom'];const two=W()<H()*.9;TH=two?Math.min(H()*.24,Math.min(W()/4,120)*2):Math.min(H()*.2,110);lay();
    const tr=E('div','pztray'+(two?' two':''),'',stage);tip('좋아하는 토핑을 골라 피자에 올려요. 별표가 '+NM[pick]+' 재료예요');
    const geo=()=>{const r=fb();return{cx:r.left+r.width*.5,cy:r.top+r.height*.45,rx:r.width*.37,ry:r.height*.31,r}};
    const place=(k,q)=>{const g=geo();let dx=(q.x-g.cx)/g.rx,dy=(q.y-g.cy)/g.ry;const d=Math.hypot(dx,dy);if(d>1.25)return false;if(d>1){dx/=d;dy/=d}
      const px=(g.cx+dx*g.rx-g.r.left)/g.r.width,py=(g.cy+dy*g.ry-g.r.top)/g.r.height,sz=k=='t_corn'?.11:k=='t_basil'?.13:.12,rot=R(-40,40);
      const b=bx(),im=E('img','pztop',null,box,{left:(g.r.left-b.left+px*g.r.width)+'px',top:(g.r.top-b.top+py*g.r.height)+'px',width:g.r.width*sz+'px',transform:`rotate(${rot}deg) scaleY(.72)`});im.src=SP['pz2_'+k];tl.push({k,px,py,sz,rot});S.pop();
      if(tl.length==5){const ok=E('button','big pzok','다 올렸어요 ✔',stage);ok.style.bottom=(TH+14)+'px';if(W()>H()){ok.style.left='auto';ok.style.right='3%';ok.style.translate='0 0'}ok.onclick=()=>{ok.remove();tr.remove();TH=0;lay();S.ding();say('맛있겠다! 오븐에 구워요');set(5);nx(bake,600)}}return true};
    T.forEach(k=>{const it=E('i',REC[pick].includes(k)?'hl':'',`<img src="${SP['pz2_'+k]}">`,tr);
      tdrag(it,`<img src="${SP['pz2_'+k]}" style="width:${Math.min(bx().width*.12,70)}px">`,{ok:()=>tl.length<30,fly:()=>{const g=geo(),a=R(0,6.28),d=Math.sqrt(Math.random())*.9;return{x:g.cx+Math.cos(a)*d*g.rx,y:g.cy+Math.sin(a)*d*g.ry}},drop:q=>place(k,q)})})}
  // 피자 한 장을 그림으로 합치기(굽기 전/후)
  const compose=(baked,cb)=>{const im=new Image();im.onload=()=>{const W_=im.width,H_=im.height,cv=document.createElement('canvas');cv.width=W_;cv.height=H_;const g=cv.getContext('2d');if(baked)g.filter='saturate(1.25) sepia(.22) brightness(1.04)';g.drawImage(im,0,0);let n=0;if(!tl.length)return cb(cv.toDataURL('image/webp',.9));
      tl.forEach(t=>{const ti=new Image();ti.onload=()=>{const w=W_*t.sz,h=w*ti.height/ti.width;g.save();g.translate(t.px*W_,t.py*H_);g.rotate(t.rot*Math.PI/180);g.scale(1,.72);g.drawImage(ti,-w/2,-h/2,w,h);g.restore();if(++n==tl.length){if(baked){g.filter='none';g.globalCompositeOperation='source-atop';g.fillStyle='rgba(190,90,10,.10)';g.fillRect(0,0,W_,H_)}cb(cv.toDataURL('image/webp',.9))}};ti.src=SP['pz2_'+t.k]})};im.src=SP.pz2_ch2};
  // 6) 오븐
  function bake(){compose(false,raw=>{box.querySelectorAll('.pztop').forEach(e=>e.remove());fr.src=raw;tip('피자를 오븐에 쏙 넣어요');const NEW=!!SP.c6_oven1;
      const ov=E('div','',`<img class="ob" src="${NEW?SP.c6_oven1:SP.pz2_oven1}" style="width:100%;display:block;${NEW?'':'filter:saturate(.35) brightness(.9)'}"><img class="pzin" style="position:absolute;left:50%;translate:-50% -50%;display:none;pointer-events:none"><div class="pzov"></div><div class="pzdots"><b></b><b></b><b></b><b></b><b></b></div>`,stage,{position:'absolute',zIndex:5});
      const ob=ov.querySelector('.ob'),pin_=ov.querySelector('.pzin');const PI=(w,op,f)=>{pin_.style.display='';pin_.style.top=ov.clientWidth*.70+'px';pin_.style.width=w*100+'%';pin_.style.opacity=op;pin_.style.filter=f||''};
      const L=()=>{const b=bx(),land=b.width>b.height*1.15,w=land?Math.min(b.width*.42,b.height*.95):Math.min(b.width*.74,b.height*.95);ov.style.width=w+'px';ov.style.left=(land?b.right-w:b.left+(b.width-w)/2)+'px';ov.style.top=(land?b.top+b.height*.04:Math.max(safeTop(stage)+6,b.top-w*.35))+'px';fr.style.cssText=land?'left:28%;max-width:52%':'left:50%;max-width:60%;max-height:40%'};L();
      const pie=E('div','pzi todo',`<img src="${raw}">`,stage,{width:rc(fr).width+'px'});const fp=cen(fr);pie.style.left=fp.x+'px';pie.style.top=fp.y+'px';fr.style.visibility='hidden';const home={...fp};let s0,mv;
      pie.onpointerdown=e=>{if(busy)return;e.preventDefault();pie.setPointerCapture(e.pointerId);s0={x:e.clientX,y:e.clientY};mv=0;S.tap();pie.onpointermove=m=>{if(Math.hypot(m.clientX-s0.x,m.clientY-s0.y)>12)mv=1;pie.style.left=m.clientX+'px';pie.style.top=m.clientY+'px'};
        pie.onpointerup=m=>{pie.onpointermove=pie.onpointerup=null;if(!mv||inR({x:m.clientX,y:m.clientY},ov,10)){busy=1;pie.classList.remove('todo');const o=rc(ov);moveTo(pie,{x:o.left+o.width/2,y:o.top+o.width*.7},400);pie.style.scale=String(Math.min(1,o.width*.56/rc(pie).width));
            c.after(()=>{pie.remove();if(NEW){pin_.src=raw;PI(.56,1)}else{ob.src=SP.pz2_oven0;ob.style.filter=''}S.pop();busy=0;tip('오븐 문을 톡 닫아요');ov.classList.add('todo');ov.style.cursor='pointer';
              ov.onclick=()=>{if(busy)return;busy=1;ov.classList.remove('todo');ov.onclick=null;ob.src=NEW?SP.c6_oven2:SP.pz2_oven1;if(NEW)PI(.48,.55,'sepia(.5) brightness(1.15)');S.drum();ov.querySelector('.pzov').classList.add('on');tip('맛있게 구워지고 있어요. 다섯까지 세어요');const ds=ov.querySelectorAll('.pzdots b');let k=0;
                c.every(()=>{if(k>=5)return;ds[k].classList.add('on');S.sizzle();say(['하나','둘','셋','넷','다섯'][k]);k++;if(k==3&&NEW)ob.src=SP.c6_oven3;if(k==5)c.after(()=>{ov.querySelector('.pzov').classList.remove('on');S.ding();busy=0;tip('다 구워졌어요! 오븐 문을 열어요');ov.classList.add('todo');
                  ov.onclick=()=>{if(busy)return;busy=1;ov.onclick=null;ov.classList.remove('todo');compose(true,bk=>{
                    const out=()=>{ov.remove();fr.style.cssText='';fr.style.visibility='';fr.src=bk;fr.classList.add('bump');S.cheer();sparkle();const r=fb();for(let i=0;i<4;i++)c.after(()=>fx(r.left+r.width*R(.3,.7),r.top,'♨️',36),i*250);say('와, 노릇노릇 피자 완성!');busy=0;set(6);nx(()=>cut(bk),1500)};
                    if(!NEW){ob.src=SP.pz2_oven2;c.after(out,700);return}
                    ob.src=SP.c6_oven1;pin_.src=bk;PI(.56,1);S.pop();const r=rc(ov);for(let i=0;i<3;i++)c.after(()=>fx(r.left+r.width*R(.35,.65),r.top+r.width*.55,'♨️',34),i*200);busy=0;tip('피자를 톡 꺼내요');ov.classList.add('todo');
                    ov.onclick=()=>{if(busy)return;busy=1;ov.onclick=null;ov.classList.remove('todo');out()}})}},900)},1000)}},450)}else{S.boing();moveTo(pie,home,300)}}}})}
  // 7) 8등분
  function cut(src){tip('피자를 쓱 그어서 잘라요');box.classList.add('rubme');const r0=fb(),b=bx(),lx=r0.left-b.left,ly=r0.top-b.top,cw=r0.width,chh=r0.height;fr.style.visibility='hidden';
    const cz=E('div','pzcut','',box,{left:lx+'px',top:ly+'px',width:cw+'px',height:chh+'px',inset:'auto'});cz.style.position='absolute';
    const CX=.5,CY=.45,RX=.5,RY=.47,whole=E('img','w',null,cz,{left:0,top:0,width:'100%'});whole.src=src;
    const sv=E('div','','<svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg>',cz,{position:'absolute',inset:0}).firstChild;
    const whl=E('div','pzwheel',SP.c6_pcut?`<img src="${SP.c6_pcut}" style="width:100%;display:block">`:'<svg viewBox="0 0 60 60"><circle cx="30" cy="22" r="18" fill="#e9eef3" stroke="#9aa6b2" stroke-width="3"/><circle cx="30" cy="22" r="5" fill="#9aa6b2"/><rect x="25" y="30" width="10" height="28" rx="5" fill="#ff7a59"/></svg>',stage);whl.style.display='none';
    const done=new Set,ANG=[0,45,90,135];let s0=null;const hit=E('div','pzhit','',box);
    hit.onpointerdown=e=>{if(busy)return;hit.setPointerCapture(e.pointerId);s0={x:e.clientX,y:e.clientY}};
    hit.onpointerup=e=>{if(!s0||busy)return;const dx=e.clientX-s0.x,dy=e.clientY-s0.y,len=Math.hypot(dx,dy);const p=s0;s0=null;let a;
      if(len<cw*.25){a=ANG.find(x=>!done.has(x))}else{let t=(Math.atan2(dy/(RY/RX),dx)*180/Math.PI+360)%180;a=ANG.filter(x=>!done.has(x)).sort((u,v)=>Math.min(Math.abs(u-t),180-Math.abs(u-t))-Math.min(Math.abs(v-t),180-Math.abs(v-t)))[0]}
      if(a==null)return;done.add(a);busy=1;const ra=a*Math.PI/180,x1=CX-Math.cos(ra)*RX*.96,y1=CY-Math.sin(ra)*RY*.9,x2=CX+Math.cos(ra)*RX*.96,y2=CY+Math.sin(ra)*RY*.9;
      const ln=document.createElementNS('http://www.w3.org/2000/svg','line');Object.entries({x1:x1*100,y1:y1*100,x2:x1*100,y2:y1*100,stroke:'#7a3d12','stroke-width':1.3,'stroke-linecap':'round',opacity:.75}).forEach(([k,v])=>ln.setAttribute(k,v));sv.appendChild(ln);
      const R0=rc(cz);whl.style.display='';whl.style.transition='none';whl.style.left=(R0.left+x1*R0.width)+'px';whl.style.top=(R0.top+y1*R0.height-20)+'px';void whl.offsetWidth;whl.style.transition='';whl.style.left=(R0.left+x2*R0.width)+'px';whl.style.top=(R0.top+y2*R0.height-20)+'px';
      let t=0;const iv=setInterval(()=>{t=Math.min(1,t+.1);ln.setAttribute('x2',(x1+(x2-x1)*t)*100);ln.setAttribute('y2',(y1+(y2-y1)*t)*100);S.chop()},45);
      c.after(()=>{clearInterval(iv);whl.style.display='none';busy=0;if(done.size==4){hit.remove();box.classList.remove('rubme');say('여덟 조각!');S.ding();split()}else say(['하나','둘','셋'][done.size-1])},500)};
    function split(){sv.parentNode.remove();whole.remove();const W8=[];for(let i=0;i<8;i++){const a0=i*45,a1=a0+45,pts=[[CX,CY]];for(let a=a0;a<=a1;a+=7.5){const r=a*Math.PI/180;pts.push([CX+Math.cos(r)*.9,CY+Math.sin(r)*.9*(RY/RX)/1])}
        const w=E('img','w',null,cz,{left:0,top:0,width:'100%',clipPath:'polygon('+pts.map(([x,y])=>`${x*100}% ${y*100}%`).join(',')+')'});w.src=src;const m=(a0+22.5)*Math.PI/180;w._d=[Math.cos(m),Math.sin(m)];W8.push(w)}
      requestAnimationFrame(()=>W8.forEach(w=>w.style.translate=`${w._d[0]*3}% ${w._d[1]*3}%`));
      nx(()=>slice(W8,src),800)}
    function slice(W8,src){tip('한 조각을 쏙 빼서 접시에 올려요');const pl=E('div','pzplate todo',`<img src="${SP.pz2_plate}">`,stage);const PL=()=>{const b=bx(),land=b.width>b.height*1.15,w=Math.min(b.width*(land?.32:.42),260);pl.style.width=w+'px';pl.style.left=(land?b.right-w*.55:b.left+b.width/2)+'px';pl.style.top=(land?b.top+b.height*.55:b.bottom-w*.25)+'px'};
      const b=bx(),land=b.width>b.height*1.15;cz.style.transition='left .5s,width .5s,top .5s';if(land){cz.style.left=(b.width*.04)+'px';cz.style.width=b.width*.56+'px'}else{cz.style.width=b.width*.66+'px';cz.style.left=b.width*.17+'px';cz.style.top='0px'}c.after(PL,520);PL();
      const w=W8[1];const hk=E('div','pztap todo hnt','',cz,{left:(50+w._d[0]*20)+'%',top:(45+w._d[1]*17)+'%',width:'26%'});
      const take=()=>{if(busy)return;busy=1;hk.remove();const r=rc(cz),sl=E('div','pzi',`<img src="${src}" style="clip-path:${w.style.clipPath}">`,stage,{width:r.width+'px',translate:`${-50-w._d[0]*20}% ${-45-w._d[1]*22}%`});sl.style.left=(r.left+r.width/2)+'px';sl.style.top=(r.top+r.height*.45)+'px';w.style.opacity=0;
        const chz=E('div','',`<svg viewBox="0 0 40 60" width="100%" height="100%"><path d="M8 60Q12 30 10 0M20 60Q18 30 22 0M32 60Q30 34 30 0" stroke="#ffd84a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,stage,{position:'fixed',zIndex:28,width:r.width*.12+'px',height:'0px',left:(r.left+r.width*(.5+w._d[0]*.18))+'px',top:(r.top+r.height*(.45+w._d[1]*.2))+'px',transition:'height .5s,opacity .4s',pointerEvents:'none',translate:'-50% -100%'});
        S.squeak();c.after(()=>{chz.style.height=r.height*.25+'px';sl.style.transition='top .5s';sl.style.top=(r.top+r.height*.2)+'px'},30);c.after(()=>{chz.style.opacity=0;const p=cen(pl);moveTo(sl,{x:p.x,y:p.y},500);sl.style.scale='.55'},700);
        c.after(()=>{chz.remove();S.pop();sl.remove();pl.classList.remove('todo');const im=E('div','pzsl',`<img src="${src}" style="width:100%;display:block;clip-path:${w.style.clipPath};translate:${-w._d[0]*20}% ${-w._d[1]*22}%;scale:1.6">`,pl);busy=0;nx(()=>feed(pl),700)},1300)};
      hk.onclick=take}}
  // 8) 솔이 먹이기
  function feed(pl){box.style.transition='opacity .4s';box.style.opacity=0;c.after(()=>box.remove(),400);tip('피자를 솔이에게 가져다 주어요');
    const so=E('div','pzsol',`<img src="${SP.pz2_sol0}">`,stage);const L=()=>{const T=safeTop(stage)+8,av=H()-T-12,land=W()>H()*1.1,h=Math.min(av*.95,land?av:av*.62),w=h*.84;so.style.width=w+'px';so.style.left=(land?W()*.36:W()*.5)+'px';so.style.top=(T+(land?(av-h)/2:0))+'px';
      const pw=Math.min(land?W()*.26:W()*.5,240);pl.style.width=pw+'px';pl.style.left=(land?W()*.76:W()*.5)+'px';pl.style.top=(land?T+av*.55:T+h+ (av-h)*.5)+'px'};L();addEventListener('resize',L);c.stops.push(()=>removeEventListener('resize',L));
    pl.classList.add('todo','hnt');pl.dataset.hto='.pzsol';const im=so.firstChild;const home=()=>({x:parseFloat(pl.style.left),y:parseFloat(pl.style.top)});let s0,mv,h0;
    pl.style.touchAction='none';pl.onpointerdown=e=>{if(busy)return;e.preventDefault();pl.setPointerCapture(e.pointerId);s0={x:e.clientX,y:e.clientY};mv=0;h0=home();pl.style.transition='none';
      pl.onpointermove=m=>{if(Math.hypot(m.clientX-s0.x,m.clientY-s0.y)>12)mv=1;pl.style.left=(h0.x+m.clientX-s0.x)+'px';pl.style.top=(h0.y+m.clientY-s0.y)+'px'};
      pl.onpointerup=m=>{pl.onpointermove=pl.onpointerup=null;pl.style.transition='left .3s,top .3s,opacity .3s';if(!mv||inR({x:m.clientX,y:m.clientY},so,0)){busy=1;pl.classList.remove('todo','hnt');const sl=pl.querySelector('.pzsl');sl&&sl.remove();im.src=SP.pz2_sol1;S.ding();say('와, 피자다! 고마워!');pl.style.opacity=.0;c.after(eat,900)}else{S.boing();pl.style.left=h0.x+'px';pl.style.top=h0.y+'px'}}};
    function eat(){busy=0;tip('솔이를 톡톡 눌러 냠냠 먹여요');so.classList.add('todo');let n=0;so.onclick=()=>{if(busy)return;busy=1;n++;so.classList.remove('todo');im.src=SP[n%2?'pz2_sol2':'pz2_sol3'];so.classList.remove('chew');void so.offsetWidth;so.classList.add('chew');S.yum();const r=rc(so);fx(r.left+r.width*.55,r.top+r.height*.45,n%2?'💗':'✨',40);
      c.after(()=>{if(n>=3){im.src=SP.pz2_sol4;S.cheer();say('냠냠 맛있어! 최고야!');for(let i=0;i<6;i++)c.after(()=>fx(r.left+R(.1,.9)*r.width,r.top+R(.1,.6)*r.height,'✨',44),i*150);c.after(()=>win(NM[pick]+' 완성! 맛있게 먹었어요'),1800)}else{im.src=SP.pz2_sol1;busy=0;so.classList.add('todo')}},900)}}}
  choose()}
