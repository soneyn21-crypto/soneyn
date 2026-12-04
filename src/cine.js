// ---------- 이야기 극장 2 : 장면(카메라 구도) + 대화 + 장면 속 물건 누르기 ----------
// 대화가 나오는 동안은 화면을 눌러도 반응하지 않고, 안내가 나올 때만 빛나는 물건을 누를 수 있다.
const CKEY={sol:'mong',byeol:'bunny',ppi:'chick',dwi:'puppy',bang:'kitty',sal:'bear'};
function cine(c){
  const root=E('div','cn'),top=104,fitA=p=>{const asp=p?.78:1.34,capH=p?Math.max(132,Math.min(176,H()*.26)):112,w=Math.min(W()*.96,(H()-top-capH-26)*asp);return{asp,capH,w,h:w/asp}},fP=fitA(true),fL=fitA(false),pt=H()>W()*1.1&&fP.w*fP.h>=fL.w*fL.h*.92,{asp,capH,w,h}=pt?fP:fL;
  const side=W()>H()*1.25&&H()<700,capW=Math.min(320,W()*.32),sh=Math.min(H()-84,(W()-capW-60)/1.34),sw=sh*1.34;if(side)root.classList.add('side');
  const v=E('div','cnv',null,root,side?{width:sw+'px',height:sh+'px'}:{width:w+'px',height:h+'px'}),cap=E('div','cncap',null,root,side?{width:capW+'px',minHeight:Math.min(sh*.6,180)+'px'}:{width:w+'px',minHeight:capH+'px'}),lock=E('div','cnlock',null,root);
  // 대사가 길어 말상자가 화면 아래로 넘치면 글씨를 줄여 맞춤
  new MutationObserver(()=>{const sp=cap.querySelector('.cnt span');if(!sp)return;sp.style.fontSize='';let fs=parseFloat(getComputedStyle(sp).fontSize),n=0;const lim=()=>root.getBoundingClientRect().bottom-10;while(n++<16&&cap.getBoundingClientRect().bottom>lim()&&fs>13){fs-=1.5;sp.style.fontSize=fs+'px'}}).observe(cap,{childList:true});
  let world=null,acts={},PN=['얘들아','우리 친구'],nag=0;
  const tk=t=>t.replace(/\{야\}/g,PN[0]).replace(/\{이름\}/g,PN[1]);
  const K={v,cap,w,h,pt,acts:()=>acts};
  K.sleep=ms=>new Promise(r=>c.after(r,ms));
  K.src=(k,p)=>k==='sol'?(SOLP[p]||SOLP.idle)[0]:((FR[k]||{})[p]||(FR[k]||{}).front||CH[k]);
  // 새 장면: cam = 'in'(다가가기) | 'out'(멀어지기) | 'left' | 'right'
  K.shot=async(cls,build,cam='in')=>{lock.style.display='block';clearInterval(nag);const old=world,nw=E('div','cnw '+cls+' cam-'+cam,null,v);world=nw;acts={};v.style.background='';build(nw);if(old){old.classList.add('bye');c.after(()=>old.remove(),500)}await K.sleep(750)};
  K.el=(cls,html,st)=>E('div','cne '+cls,html,world,st);
  K.actor=(k,pose,o)=>{const el=E('img','cna',null,world,{left:o.x+'%',bottom:(o.y||0)+'%',height:o.h+'%',zIndex:o.z||3});el.src=K.src(k,pose);el.alt='';el.draggable=false;if(o.flip)el.classList.add('fl');acts[k]=el;return el};
  K.pose=(k,p)=>{if(acts[k])acts[k].src=K.src(k,p)};
  const face=k=>k==='sol'?`<img src="${SOLP.t2[0]}" alt="">`:`<img class="fr" src="${K.src(k,'front')}" alt="">`;
  K.say=async(k,text,pose)=>{lock.style.display='block';clearInterval(nag);if(pose)K.pose(k,pose);const t=tk(text);cap.className='cncap';cap.innerHTML=`<div class="cnp">${face(k)}</div><div class="cnt"><b>${CHN[k]||''}</b><span>${t}</span></div>`;
    const a=acts[k];if(a)a.classList.add('tk');try{voice&&CKEY[k]&&k!=='sol'&&voice(CKEY[k])}catch(e){}say(t,CKEY[k]||k);await K.sleep(Math.max(1500,600+t.length*165));if(a)a.classList.remove('tk')};
  K.tell=text=>{const t=tk(text);cap.className='cncap nar';cap.innerHTML=`<div class="cnp nar">👆</div><div class="cnt"><span>${t}</span></div>`;say(t)};
  // 빛나는 물건을 n번 누를 때까지 기다린다. each(i)는 누를 때마다 실행.
  K.tap=(el,text,n=1,each)=>new Promise(res=>{K.tell(text);let i=0,busy=false;el.dataset.m='tap';el.classList.add('todo','cnhot');lock.style.display='none';clearInterval(nag);nag=setInterval(()=>{if(c.alive&&!busy)K.tell(text)},9000);c.stops.push(()=>clearInterval(nag));c.after(()=>{if(!busy)showHand(el,'tap')},700);
    const on=async e=>{e.preventDefault();if(busy)return;busy=true;hideHand();S.pop();const q=cen(el);fx(q.x,q.y,'✨',46);el.classList.remove('cnhot','todo');if(each)await each(i);i++;if(i>=n){el.removeEventListener('pointerdown',on);clearInterval(nag);lock.style.display='block';res()}else{el.classList.add('cnhot','todo');busy=false;c.after(()=>{if(!busy)showHand(el,'tap')},900)}};el.addEventListener('pointerdown',on)});
  const open=(el,text,m)=>{K.tell(text);el.classList.add('todo','cnhot');el.dataset.m=m;lock.style.display='none';clearInterval(nag);nag=setInterval(()=>{if(c.alive)K.tell(text)},9000);c.stops.push(()=>clearInterval(nag))},close=el=>{el.classList.remove('todo','cnhot');clearInterval(nag);lock.style.display='block';hand.style.display='none'};
  const hand=E('div','cnhand','👆',root),showHand=(el,cls)=>{if(!el.isConnected)return;const r=rc(root),q=cen(el);hand.getAnimations().forEach(x=>x.cancel());hand.className='cnhand '+cls;hand.style.left=q.x-r.left+'px';hand.style.top=q.y-r.top+'px';hand.style.display='block'},hideHand=()=>{hand.style.display='none';hand.className='cnhand'},react=on=>{if(world)world.classList.toggle('busy',!!on)};
  // 끌어다 놓기: el을 target 위로 끌어다 놓을 때까지
  K.drag=(el,target,text,done)=>new Promise(res=>{open(el,text,'drag');const hint=()=>{const a=cen(el),b=cen(target),r=rc(root);hand.className='cnhand';hand.style.display='block';hand.getAnimations().forEach(x=>x.cancel());hand.animate([{left:a.x-r.left+'px',top:a.y-r.top+'px',opacity:0},{left:a.x-r.left+'px',top:a.y-r.top+'px',opacity:1,offset:.15},{left:b.x-r.left+'px',top:b.y-r.top+'px',opacity:1,offset:.8},{left:b.x-r.left+'px',top:b.y-r.top+'px',opacity:0}],{duration:1900,iterations:Infinity})};c.after(hint,60);
    let s0=null,fin=false;const dn=e=>{if(fin)return;e.preventDefault();s0={x:e.clientX,y:e.clientY};el.style.transition='none';el.classList.remove('cnhot');hand.style.display='none';S.tap()},bx=el.classList.contains('cnem')||el.classList.contains('cna')?'-50%':'0px',mv=e=>{if(!s0||fin)return;el.style.translate=`calc(${bx} + ${e.clientX-s0.x}px) ${e.clientY-s0.y}px`},
    up=async()=>{if(!s0||fin)return;s0=null;const q=cen(el),t=rc(target),m=Math.max(t.width,t.height)*.2+28;if(q.x>t.left-m&&q.x<t.right+m&&q.y>t.top-m&&q.y<t.bottom+m){fin=true;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);close(el);S.pop();fx(q.x,q.y,'✨',46);if(done)await done();res()}else{el.style.transition='translate .3s';el.style.translate=bx+' 0px';el.classList.add('cnhot');S.boing();c.after(hint,400)}};
    el.addEventListener('pointerdown',dn);addEventListener('pointermove',mv);addEventListener('pointerup',up);c.stops.push(()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)})});
  // 꾹 누르고 있기: 누르고 있는 동안 prog(0~1)가 차오른다
  K.hold=(el,text,ms,prog)=>new Promise(res=>{open(el,text,'hold');c.after(()=>{if(!on&&!fin)showHand(el,'hold')},700);let acc=0,on=false,fin=false;const tick=setInterval(()=>{if(!on||fin)return;acc+=50;prog(Math.min(1,acc/ms));if(acc>=ms){fin=true;clearInterval(tick);removeEventListener('pointerup',up);react(0);close(el);res()}},50);c.stops.push(()=>clearInterval(tick));
    const up=()=>{if(on&&!fin)c.after(()=>{if(!on&&!fin)showHand(el,'hold')},1200);on=false;react(0);el.classList.remove('cnpress')};el.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;on=true;hideHand();react(1);acc+=ms*.08;el.classList.add('cnpress')});addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up))});
  // 휘휘 젓기: tool이 손가락을 따라다니고, el 위에서 움직인 만큼 prog(0~1)
  K.stir=(el,tool,text,prog)=>new Promise(res=>{open(el,text,'stir');c.after(()=>{if(!dn&&!fin)showHand(el,'circ')},700);const need=rc(el).width*7;let acc=0,last=null,fin=false,dn=false;const r0=rc(root);Object.assign(tool.style,{transition:'none'});
    const mv=e=>{if(!dn||fin)return;const p={x:e.clientX,y:e.clientY},w=rc(K.v);tool.classList.add('held');tool.style.left=(p.x-w.left)/w.width*100+'%';tool.style.bottom=(w.bottom-p.y)/w.height*100+'%';if(inR(p,el,rc(el).width*.25)){if(last)acc+=Math.min(50,dst(p,last));last=p;prog(Math.min(1,acc/need),p);if(acc>=need){fin=true;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);react(0);close(el);res()}}else last=null},up=()=>{dn=false;last=null;react(0)};
    el.addEventListener('pointerdown',e=>{e.preventDefault();dn=true;hideHand();react(1);el.classList.remove('cnhot');mv(e)});tool.addEventListener('pointerdown',e=>{e.preventDefault();dn=true;hideHand();react(1);mv(e)});addEventListener('pointermove',mv);addEventListener('pointerup',up);c.stops.push(()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)})});
  // 붓기: 그릇(el)이 대상(target) 위로 가서 기울이고, 내용물이 줄줄 떨어진 뒤 제자리에 내려놓는다
  const stream=(el,target,col)=>{const a=rc(el),b=rc(target),x=b.left+b.width*.5+R(-7,7),y0=Math.min(a.bottom,b.top+b.height*.1)-R(0,12),y1=b.top+b.height*.5,p=E('i','cnpp',null,document.body,{left:x+'px',top:y0+'px',background:col||'#fff'});c.stops.push(()=>p.remove());p.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${Math.max(20,y1-y0)}px)`,opacity:.85}],{duration:330,easing:'ease-in'}).onfinish=()=>p.remove()};
  const over=(el,target,tilt)=>{const a=rc(el),b=rc(target),bx=el.classList.contains('cnem')?'-50%':'0px',side=tilt<0?1:-1;el.style.transition='translate .4s,rotate .35s';el.style.zIndex=31;el.style.translate=`calc(${bx} + ${b.left+b.width*.5+side*a.width*.5-(a.left+a.width/2)}px) ${b.top-a.height*.8-a.top}px`;c.after(()=>{el.style.rotate=tilt+'deg'},400)};
  const back=el=>{el.style.rotate='0deg';c.after(()=>{el.style.translate=el.classList.contains('cnem')?'-50% 0px':'0px 0px'},320)};
  K.stream=stream;
  K.pour=async(el,target,o={})=>{over(el,target,o.tilt||-115);await K.sleep(800);const n=o.n||16;for(let i=0;i<n;i++){stream(el,target,o.col);if(i%3==0)(o.snd||S.scrub)();if(o.step)o.step((i+1)/n);await K.sleep(75)}back(el);await K.sleep(750)};
  // 꾹 누르는 동안 붓기
  K.pourHold=(el,target,text,ms,prog,o={})=>new Promise(res=>{open(el,text,'hold');let acc=0,on=false,fin=false,t0=0;c.after(()=>{if(!on&&!fin)showHand(el,'hold')},700);const tilt=o.tilt||-115;
    const tick=setInterval(()=>{if(!on||fin||Date.now()-t0<520)return;acc+=50;stream(el,target,o.col);if(acc%200==0)(o.snd||(()=>noise(0,.1,.04,1800)))();prog&&prog(Math.min(1,acc/ms));if(acc>=ms){fin=true;clearInterval(tick);removeEventListener('pointerup',up);react(0);close(el);back(el);c.after(res,800)}},50);c.stops.push(()=>clearInterval(tick));
    const up=()=>{if(!on)return;on=false;react(0);if(!fin){el.style.rotate='-20deg';c.after(()=>{if(!on&&!fin)showHand(el,'hold')},1200)}};
    el.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;hideHand();react(1);if(!t0){t0=Date.now();over(el,target,tilt)}else{t0=Date.now()-400;el.style.rotate=tilt+'deg'}on=true});addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up))});
  // el(또는 그 복제본)을 to 위치로 날려 보낸다
  K.fly=(el,to,o={})=>new Promise(res=>{const a=rc(el),b=rc(to),g=el.cloneNode(true);g.classList.remove('cnhot','todo');Object.assign(g.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',bottom:'auto',margin:0,zIndex:95,transition:`transform ${o.ms||600}ms cubic-bezier(.4,0,.3,1),opacity .2s ${(o.ms||600)-150}ms`,pointerEvents:'none',translate:'none'});document.body.appendChild(g);c.stops.push(()=>g.remove());if(!o.keep)el.style.visibility='hidden';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.transform=`translate(${b.left+b.width*(o.fx??.5)-a.left-a.width/2}px,${b.top+b.height*(o.fy??.5)-a.top-a.height/2}px) scale(${o.s||.6})`;if(!o.stay)g.style.opacity=0}));c.after(()=>{g.remove();res()},(o.ms||600)+40)});
  K.who=()=>new Promise(res=>{if(typeof USER!=='undefined'&&USER){PN=USER.pn.slice();return res()}lock.style.display='none';cap.className='cncap nar';cap.innerHTML='<div class="cnp nar">👋</div><div class="cnt"><span>누가 같이 볼까요?</span></div>';say('누가 같이 볼까요?');const nb=E('div','cnwho',null,v);
    [['🐰 승아',['승아야','승아'],1],['🐥 세아',['세아야','세아'],2],['💕 둘이 같이',['얘들아','우리 친구들'],3]].forEach(([lab,pn,pv])=>{const b=E('button','k3 pill c-yellow todo',lab,nb);b.onclick=()=>{S.tap();PN=pn;try{PV=pv}catch(e){}nb.remove();lock.style.display='block';res()}})});
  // 이모지(3D 그림) 소품: x는 가운데 기준 %, s는 화면 높이 대비 크기 %
  K.em=(e,o)=>K.el('cnprop cnem',e,{left:o.x+'%',bottom:(o.y||0)+'%',fontSize:K.h*(o.s||16)/100+'px',zIndex:o.z||6});
  K.bg=(e,o)=>E('div','cne cnem cnbgem',e,world,{left:o.x+'%',bottom:(o.y||0)+'%',fontSize:K.h*(o.s||30)/100+'px',zIndex:o.z||1,opacity:o.o||1});
  // 둘 중 하나 고르기
  K.choose=(els,text)=>new Promise(res=>{K.tell(text);lock.style.display='none';clearInterval(nag);els.forEach((el,i)=>{el.classList.add('todo','cnhot');el.addEventListener('pointerdown',e=>{e.preventDefault();els.forEach(x=>x.classList.remove('todo','cnhot'));lock.style.display='block';S.pop();res(i)},{once:true})})});
  // 손전등: 어두운 장면에서 손가락을 따라 빛이 움직이고, 숨은 대상을 비추면 찾는다
  K.torch=(el,text)=>new Promise(res=>{K.tell(text);lock.style.display='none';clearInterval(nag);const dk=E('div','cne cntorch',null,world);el.classList.add('cntgt');let t=0,fin=false;const mv=e=>{if(fin)return;const r=rc(K.v),x=e.clientX-r.left,y=e.clientY-r.top;dk.style.setProperty('--x',x+'px');dk.style.setProperty('--y',y+'px');if(dst({x:e.clientX,y:e.clientY},cen(el))<rc(K.v).width*.14){if(++t>10){fin=true;el.classList.remove('cntgt');removeEventListener('pointermove',mv);dk.classList.add('off');S.ding();lock.style.display='block';c.after(()=>{dk.remove();res()},600)}}else t=0};
    dk.style.pointerEvents='auto';dk.style.touchAction='none';dk.addEventListener('pointerdown',mv);addEventListener('pointermove',mv);c.stops.push(()=>removeEventListener('pointermove',mv));c.after(()=>{if(!fin){const r=rc(K.v);dk.style.setProperty('--x',r.width*.2+'px');dk.style.setProperty('--y',r.height*.7+'px')}},50)});
  K.shake=()=>{world.classList.remove('cnshake');void world.offsetWidth;world.classList.add('cnshake')};
  K.end=msg=>{clearInterval(nag);win(msg,c)};
  return K}

// ----- 소품 그림 (굵은 테두리 그림체) -----
const CP={
 pitcher:(lv,lem,sl,sp)=>`<svg viewBox="0 0 210 230" style="overflow:visible"><defs><clipPath id="pjc"><path d="M38 34 L150 34 L143 200 Q142 212 128 212 L60 212 Q46 212 45 200 Z"/></clipPath></defs><path d="M150 62 Q204 58 200 112 Q197 156 146 152" fill="none" stroke="#2a7fd0" stroke-width="20" stroke-linecap="round"/><path d="M150 62 Q204 58 200 112 Q197 156 146 152" fill="none" stroke="#9fd6ff" stroke-width="9" stroke-linecap="round"/><path d="M38 34 L150 34 L143 200 Q142 212 128 212 L60 212 Q46 212 45 200 Z" fill="#d6efff"/>${sp!=null?`<g transform="rotate(${sp} 95 190)"><rect x="88" y="-46" width="14" height="200" rx="7" fill="#c98d4f" stroke="#8a5a2a" stroke-width="4"/><ellipse cx="95" cy="172" rx="22" ry="30" fill="#d9a066" stroke="#8a5a2a" stroke-width="4"/></g>`:''}<g clip-path="url(#pjc)" opacity="${sp!=null?.8:1}"><rect x="30" y="${212-lv*170}" width="130" height="${lv*170+4}" fill="${lem?'#ffe45c':'#a9defc'}" style="transition:all .6s"/>${lv>.05?`<rect x="30" y="${212-lv*170}" width="130" height="7" fill="#fff" opacity=".55"/>`:''}${lv>.3&&!lem?'<g fill="#eaf8ff" stroke="#8cc9f2" stroke-width="3"><rect x="62" y="120" width="26" height="26" rx="5" transform="rotate(12 75 133)"/><rect x="98" y="150" width="26" height="26" rx="5" transform="rotate(-14 111 163)"/><rect x="72" y="170" width="24" height="24" rx="5"/></g>':''}${Array.from({length:Math.min(sl,Math.ceil(lv*3.2))},(_,i)=>`<g transform="translate(${[72,112,90][i%3]} ${[178,160,128][i%3]})"><circle r="19" fill="#fff6a8" stroke="#e2b400" stroke-width="4"/><path d="M0-14V14M-12-7L12 7M-12 7L12-7" stroke="#e2b400" stroke-width="2.5"/></g>`).join('')}</g><path d="M38 34 L150 34 L143 200 Q142 212 128 212 L60 212 Q46 212 45 200 Z" fill="none" stroke="#2a7fd0" stroke-width="8" stroke-linejoin="round"/><path d="M30 34 Q28 22 44 24 L150 28" fill="none" stroke="#2a7fd0" stroke-width="8" stroke-linecap="round"/><path d="M56 52 Q52 110 58 170" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg>`,
 cup:f=>`<svg viewBox="0 0 80 100"><path d="M12 10 L68 10 L60 88 Q59 94 52 94 L28 94 Q21 94 20 88 Z" fill="#dff2ff"/>${f?'<path d="M15 30 L65 30 L60 88 Q59 94 52 94 L28 94 Q21 94 20 88 Z" fill="#ffe45c"/><circle cx="40" cy="62" r="13" fill="#fff6a8" stroke="#e2b400" stroke-width="3"/>':''}<path d="M12 10 L68 10 L60 88 Q59 94 52 94 L28 94 Q21 94 20 88 Z" fill="none" stroke="#2a7fd0" stroke-width="6" stroke-linejoin="round"/><path d="M22 20 Q21 50 26 78" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>`,
 lemon:()=>`<svg viewBox="0 0 100 80"><path d="M8 40 Q14 8 50 8 Q86 8 92 40 Q86 72 50 72 Q14 72 8 40Z" fill="#ffe45c" stroke="#d8a800" stroke-width="6" stroke-linejoin="round"/><circle cx="6" cy="40" r="6" fill="#ffe45c" stroke="#d8a800" stroke-width="5"/><circle cx="94" cy="40" r="6" fill="#ffe45c" stroke="#d8a800" stroke-width="5"/><path d="M26 28 Q40 16 58 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>`,
 sugar:()=>`<svg viewBox="0 0 120 150"><path d="M16 26 L104 26 L110 136 Q110 144 102 144 L18 144 Q10 144 10 136 Z" fill="#ffb3d1" stroke="#e0679b" stroke-width="7" stroke-linejoin="round"/><path d="M14 10 L26 22 L38 10 L50 22 L62 10 L74 22 L86 10 L98 22 L106 12 L104 30 L16 30 Z" fill="#ffc9df" stroke="#e0679b" stroke-width="6" stroke-linejoin="round"/><ellipse cx="60" cy="86" rx="38" ry="26" fill="#fff"/><text x="60" y="97" text-anchor="middle" font-size="30" font-family="Jua,sans-serif" fill="#3a6fd0">설탕</text><path d="M24 46 l4 8 8 4 -8 4 -4 8 -4-8 -8-4 8-4z" fill="#fff" transform="scale(.6) translate(20 20)"/></svg>`,
 spoon:()=>`<svg viewBox="0 0 220 60"><rect x="6" y="22" width="150" height="16" rx="8" fill="#c98d4f" stroke="#8a5a2a" stroke-width="5"/><ellipse cx="176" cy="30" rx="36" ry="24" fill="#d9a066" stroke="#8a5a2a" stroke-width="5"/><ellipse cx="180" cy="32" rx="22" ry="13" fill="#b9793c"/></svg>`,
 crate:()=>`<svg viewBox="0 0 160 170" preserveAspectRatio="none"><rect x="6" y="6" width="148" height="158" rx="6" fill="#d9a05a" stroke="#8a5a2a" stroke-width="7"/><path d="M6 46H154M6 88H154M6 128H154" stroke="#8a5a2a" stroke-width="4"/><path d="M40 6V164M120 6V164" stroke="#b97f3e" stroke-width="3"/></svg>`,
 sign:()=>`<svg viewBox="0 0 130 150"><rect x="6" y="6" width="118" height="138" rx="8" fill="#fffdf4" stroke="#c9c2a8" stroke-width="5"/><circle cx="65" cy="88" r="42" fill="#ffe45c" stroke="#e2b400" stroke-width="5"/><path d="M65 50V126M32 69L98 107M32 107L98 69" stroke="#f0cc2e" stroke-width="4"/><text x="65" y="38" text-anchor="middle" font-size="24" font-family="Jua,sans-serif" fill="#d23a2a">레모네이드</text><circle cx="65" cy="88" r="20" fill="#ffc21a" stroke="#c98a00" stroke-width="4"/><text x="65" y="97" text-anchor="middle" font-size="26" font-family="Jua,sans-serif" fill="#8a5a00">1</text></svg>`,
 bowl:n=>`<svg viewBox="0 0 150 100">${Array.from({length:n},(_,i)=>`<g transform="translate(${38+(i%4)*24+(i>3?12:0)} ${44-Math.floor(i/4)*14-(i%2)*4})"><ellipse rx="17" ry="10" fill="#ffc21a" stroke="#c98a00" stroke-width="4"/><ellipse rx="8" ry="4" fill="#ffe27a"/></g>`).join('')}<path d="M10 44 Q75 62 140 44 Q134 94 75 94 Q16 94 10 44Z" fill="#b9793c" stroke="#7a4a20" stroke-width="6" stroke-linejoin="round"/><path d="M24 62 Q75 76 126 62M34 78 Q75 88 116 78" fill="none" stroke="#8a5a2a" stroke-width="3"/></svg>`,
 coin:()=>`<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="#ffc21a" stroke="#c98a00" stroke-width="5"/><circle cx="25" cy="25" r="10" fill="#ffe27a"/></svg>`,
 tv:()=>`<svg viewBox="0 0 220 220"><path d="M92 40 L60 6M124 40 L164 4" stroke="#2f6fd0" stroke-width="8" stroke-linecap="round"/><ellipse cx="108" cy="42" rx="34" ry="14" fill="#4f9bf0" stroke="#2f6fd0" stroke-width="5"/><rect x="10" y="48" width="200" height="140" rx="26" fill="#9fdcf5" stroke="#b98be0" stroke-width="10"/><rect x="30" y="66" width="146" height="104" rx="18" fill="#243a8f"/><circle cx="194" cy="88" r="6" fill="#fff"/><circle cx="194" cy="110" r="6" fill="#fff"/><path d="M46 188 L36 214M174 188 L184 214" stroke="#2f6fd0" stroke-width="9" stroke-linecap="round"/></svg>`,
 house:(wall,roof)=>`<svg viewBox="0 0 240 200"><rect x="30" y="88" width="180" height="106" fill="${wall}" stroke="#b9792c" stroke-width="6"/><path d="M10 96 L120 14 L230 96 Z" fill="${roof}" stroke="#a8322a" stroke-width="7" stroke-linejoin="round"/><rect x="100" y="126" width="40" height="68" rx="6" fill="#e2463a" stroke="#a8322a" stroke-width="5"/><rect x="48" y="112" width="36" height="36" rx="4" fill="#bfe6ff" stroke="#b9792c" stroke-width="5"/><rect x="156" y="112" width="36" height="36" rx="4" fill="#bfe6ff" stroke="#b9792c" stroke-width="5"/><circle cx="120" cy="62" r="13" fill="#bfe6ff" stroke="#a8322a" stroke-width="5"/></svg>`};
// ----- 배경 -----
const CBG={
 room:w=>{E('div','cne',`<div style="position:absolute;inset:0;background:linear-gradient(#bfe6ff,#e9f7ff);border:6px solid #5a8fd0;border-radius:8px"></div><i style="position:absolute;left:12%;bottom:0;width:40%;height:60%;background:#7fcf8a;border-radius:50% 50% 0 0"></i><i style="position:absolute;left:55%;bottom:0;width:36%;height:42%;background:#6abf7a;border-radius:50% 50% 0 0"></i>`,w,{left:'8%',top:'8%',width:'30%',height:'30%',overflow:'hidden',borderRadius:'8px'});E('div','cne',null,w,{left:'0',right:'0',top:'61%',height:'3%',background:'#8fbbe6'})},
 kitchen:w=>{E('div','cne',`<div style="position:absolute;inset:0;background:linear-gradient(#bfe6ff 0 55%,#8fd68f 55%);border:7px solid #f0c040;border-radius:10px"></div><i style="position:absolute;right:12%;top:10%;width:22%;aspect-ratio:1;border-radius:50%;background:#ffd23f"></i>`,w,{left:'6%',top:'6%',width:'34%',height:'26%'});E('div','cne',null,w,{right:'6%',top:'10%',width:'30%',height:'5%',background:'#f0c040',borderRadius:'8px',boxShadow:'0 5px 0 #d19c1d'});E('div','cne','🫖',w,{right:'22%',top:'-1%',fontSize:K0(9)});E('div','cne','🧂',w,{right:'9%',top:'1%',fontSize:K0(7)});E('div','cne cnctr',null,w)},
 yard:(w,o={})=>{E('div','cne',null,w,{left:(o.sun||78)+'%',top:'5%',width:'14%',aspectRatio:1,borderRadius:'50%',background:'#ffd23f',boxShadow:'0 0 0 8px rgba(255,210,63,.35)'});E('div','cne cncl',null,w,{left:'8%',top:'9%'});E('div','cne cncl',null,w,{left:'46%',top:'16%',scale:.7});E('div','cne',CP.house(o.wall||'#ffcf7a',o.roof||'#e8554a'),w,{left:(o.hx??4)+'%',bottom:'34%',width:(o.hw||56)+'%'});const t=E('img','cne',null,w,{left:(o.tx??66)+'%',bottom:'36%',width:'30%'});t.src=SP.tree;t.alt='';const b=E('img','cne',null,w,{left:(o.bx??-6)+'%',bottom:'30%',width:'24%'});b.src=SP.bush;b.alt=''}};
{const CBGI={room:'h_play',living:'h_living',kitchen:'bgkit',yard:'h_yard'};for(const k in CBGI){const f=CBG[k];CBG[k]=(w,o)=>{const src=SP[CBGI[k]];const vv=w.parentElement;if(!src){if(vv)vv.style.background='';return f(w,o)}if(vv)vv.style.background=`url(${src}) center 70%/cover`;E('div','cne cnbgi',null,w,{left:0,top:0,right:0,bottom:0,width:'100%',height:'100%',background:`url(${src}) center 80%/cover`,zIndex:0,pointerEvents:'none'})}}}
const K0=n=>`min(${n}vmin,${n*5.4}px)`;

// ===== 1화. 레모네이드 가게 =====
async function ep_lemon(c){const K=cine(c);let lv=0,lem=0,sl=0,cups=6,coins=0;
  const tvScr=(w,mode)=>{const t=K.el('cntv',CP.tv()+'<div class="cnscr"></div>',{right:'2%',bottom:'14%',width:'40%'}),s=t.querySelector('.cnscr');if(mode==='old')s.innerHTML='<i class="blk"></i><i class="blk b2"></i><i class="blk b3"></i><b class="ball"></b>';else if(mode==='over')s.innerHTML='<span>게임 끝</span>';else s.innerHTML='<em>🚀</em><u>⭐</u><u style="left:70%;top:20%">✨</u><u style="left:20%;top:60%">⭐</u>';return t};
  // S#1 방 — 넓게
  await K.shot('room',w=>{CBG.room(w);tvScr(w,'old');E('div','cne',null,w,{left:'10%',bottom:'6%',width:'62%',height:'16%',borderRadius:'50%',background:'#f6a9c4',opacity:.8});K.actor('sol','idle',{x:24,y:10,h:56});K.actor('byeol','front',{x:50,y:8,h:44})},'out');
  await K.who();
  await K.say('byeol','오빠! 이 게임 이제 재미없어.');
  K.v.querySelector('.cnscr').innerHTML='<span>게임 끝</span>';S.boing();
  await K.say('sol','맞아. 우리 새 게임이 필요해.','think');
  await K.say('sol','그런데 새 게임을 사려면 동전이 많이 있어야 해. 어떡하지?','ask');
  await K.tap(K.acts().byeol,'별이에게 좋은 생각이 나도록 별이를 톡 눌러 주세요',1,async()=>{const b=K.el('cnidea','💡',{left:'50%',bottom:'54%'});S.ding();await K.sleep(700)});
  await K.say('byeol','레모네이드를 만들어서 팔자! 날씨가 더우니까 다들 좋아할 거야!','yay');
  await K.say('sol','좋은 생각이야! 부엌으로 가자!','wow');
  // S#2 부엌 — 조리대 앞
  let pj,lm=[],sg,sp;
  await K.shot('kitchen',w=>{CBG.kitchen(w);K.actor('byeol','front',{x:36,y:24,h:52});K.actor('sol','happy',{x:72,y:22,h:66});
    pj=K.el('cnprop',CP.pitcher(0,0,0),{left:'4%',bottom:'10%',width:'30%'});sg=K.el('cnprop',CP.sugar(),{left:'38%',bottom:'12%',width:'18%'});sp=K.el('cnprop',CP.spoon(),{left:'34%',bottom:'3%',width:'36%'});
    [[66,16],[80,15],[72,7]].forEach(([x,y])=>lm.push(K.el('cnprop',CP.lemon(),{left:x+'%',bottom:y+'%',width:'16%'})))},'in');
  await K.say('sol','{야}, 우리 좀 도와줄래?','ask');
  {let lp=-1;const fa=K.el('cnprop cnfaucet','<svg viewBox="0 0 120 90"><path d="M112 70 L112 34 Q112 10 86 10 L46 10 Q26 10 26 30 L26 46" fill="none" stroke="#9aa8ba" stroke-width="18" stroke-linecap="round"/><path d="M112 70 L112 34 Q112 10 86 10 L46 10 Q26 10 26 30 L26 46" fill="none" stroke="#e6edf3" stroke-width="8" stroke-linecap="round"/><rect x="12" y="44" width="28" height="12" rx="5" fill="#6a7a92"/></svg>',{left:'9%',bottom:'52%',width:'22%',zIndex:7});await K.hold(pj,'먼저 물통을 꾹~ 누르고 있으면 수도꼭지에서 얼음물이 나와요',2200,p=>{lv=p*.85;K.stream(fa,pj,'#8fd6ff');const st=Math.floor(p*12);if(st!==lp){lp=st;pj.innerHTML=CP.pitcher(lv,0,0);if(st%2==0)noise(0,.18,.05,1800)}});S.ding();fa.classList.add('cnoutup')}
  await K.say('byeol','와, 얼음물이 찰랑찰랑!','happy');
  for(let i=0;i<3;i++)await K.drag(lm[i],pj,i?'레몬을 하나 더 끌어다 퐁당!':'이제 레몬을 끌어다 물통에 퐁당 넣어 주세요',async()=>{lm[i].style.visibility='hidden';S.splash();sl++;lem=1;pj.innerHTML=CP.pitcher(lv,1,sl);pj.classList.add('cnbop');await K.sleep(350);pj.classList.remove('cnbop')});
  await K.tap(sg,'설탕 봉지를 톡 눌러 물통에 솔솔 부어 주세요',1,async()=>{await K.pour(sg,pj,{col:'#fff',n:18});S.ding()});
  await K.tap(sp,'숟가락을 톡 눌러 물통에 꽂아 주세요',1,async()=>{await K.fly(sp,pj,{fy:.3,s:.8,ms:450});pj.innerHTML=CP.pitcher(lv,1,sl,0);S.splash()});
  {let lt=0;const ghost=K.el('cnprop','',{left:'0',bottom:'0',width:'1%',opacity:0});await K.stir(pj,ghost,'물통 속 숟가락을 좌우로 휘휘 저어 주세요',(p,q)=>{const r=rc(pj),a=Math.max(-22,Math.min(22,(q.x-(r.left+r.width*.45))/r.width*70));pj.innerHTML=CP.pitcher(lv,1,sl,a);const t=Math.floor(p*14);if(t!==lt){lt=t;S.scrub();fx(r.left+r.width*.45+R(-20,20),r.top+r.height*.55,'🫧',22)}});pj.innerHTML=CP.pitcher(lv,1,sl);const out=K.el('cnprop',CP.spoon(),{left:'34%',bottom:'3%',width:'36%'});out.classList.add('cnin')}
  S.ding();await K.say('sol','음~ 새콤달콤하고 아주 시원해!','yum');
  await K.say('byeol','이제 마당에 가게를 차리자!','yay');
  // S#3-1 마당 — 가판대만 크게
  let box,sgn;
  const table=(w,x0)=>{E('div','cne cntbl',null,w,{left:x0+'%'})};
  await K.shot('yard',w=>{CBG.yard(w);table(w,40);K.el('cnprop',CP.pitcher(lv,1,sl),{right:'4%',bottom:'22%',width:'26%'});const g=K.el('cncups','',{left:'44%',bottom:'24%',width:'30%'});g.innerHTML=Array.from({length:cups},()=>CP.cup(1)).join('');
    box=K.el('cnprop lay',CP.crate(),{left:'4%',bottom:'4%',width:'32%',height:'24%'});sgn=K.el('cnprop lay2',CP.sign(),{left:'20%',bottom:'2%',width:'20%'})},'right');
  await K.tap(box,'나무 상자를 톡 눌러 세워 주세요',1,async()=>{box.classList.remove('lay');box.style.height='40%';S.drum();await K.sleep(450)});
  await K.drag(sgn,box,'간판을 끌어다 상자에 붙여 주세요',async()=>{sgn.style.transition='none';sgn.style.translate='0px 0px';sgn.classList.remove('lay2');Object.assign(sgn.style,{left:'9%',bottom:'10%',width:'22%'});S.pop();await K.sleep(450);K.el('cnprop',CP.bowl(0),{left:'8%',bottom:'41%',width:'24%'});S.ding();await K.sleep(400)});
  // S#3-2 가판대 뒤 두 친구
  const stand=w=>{CBG.yard(w,{hx:-10,hw:50,tx:60});K.actor('sol','happy',{x:22,y:30,h:62,z:2});K.actor('byeol','front',{x:55,y:26,h:50,z:2});E('div','cne cntbl',null,w,{left:'38%'});K.el('cnprop',CP.crate(),{left:'2%',bottom:'0',width:'34%',height:'38%',zIndex:5});K.el('cnprop',CP.sign(),{left:'8%',bottom:'6%',width:'22%',zIndex:6});K.el('cnprop',CP.bowl(coins),{left:'7%',bottom:'37%',width:'24%',zIndex:6});
    K.el('cnprop',CP.pitcher(lv,1,sl),{right:'2%',bottom:'20%',width:'25%',zIndex:6});const g=K.el('cncups','',{left:'42%',bottom:'22%',width:'30%',zIndex:6});g.innerHTML=Array.from({length:cups},()=>CP.cup(1)).join('')};
  await K.shot('yard',stand,'out');
  await K.say('sol','레모네이드 가게 문 열었어요!','hi');
  await K.say('byeol','오빠! 저기 삐삐가 와!','yay');
  // S#3-3 손님 한 명씩 — 손님을 크게, 앞에 가판대
  const serve=async(k,ask,thanks,yo,n)=>{let cu,bw,pjx,who;
    await K.shot('yard',w=>{CBG.yard(w,yo);who=K.actor(k,'wow',{x:50,y:16,h:70,z:2});E('div','cne cntbl full',null,w);pjx=K.el('cnprop',CP.pitcher(lv,1,sl),{left:'3%',bottom:'6%',width:'25%',zIndex:6});
      cu=K.el('cncups','',{left:'34%',bottom:'8%',width:'30%',zIndex:6});cu.innerHTML=Array.from({length:cups},()=>CP.cup(1)).join('');bw=K.el('cnprop',CP.bowl(coins),{right:'3%',bottom:'6%',width:'26%',zIndex:6})},n%2?'left':'in');
    await K.say(k,ask,'wow');
    if(n===0)await K.say('sol','방금 만들었어요! 아주 시원해요!');
    const one=cu.lastElementChild;await K.drag(one,who,`컵을 끌어다 ${CHN[k]}에게 건네주세요`,async()=>{cups--;one.remove();lv=Math.max(.06,lv-.15);pjx.innerHTML=CP.pitcher(lv,1,sl);K.pose(k,FR[k].eat?'eat':'happy');S.gulp();await K.sleep(450);S.gulp();await K.sleep(450)});
    await K.say(k,thanks,'happy');
    const cn=K.el('cnprop',CP.coin(),{left:'44%',bottom:'44%',width:'13%',zIndex:7});await K.tap(cn,'반짝! 동전을 톡 눌러 그릇에 넣어 주세요',1,async()=>{await K.fly(cn,bw,{fy:.3,s:.8,ms:480})});cn.remove();coins++;bw.innerHTML=CP.bowl(coins);S.ding();bw.classList.add('cnbop');await K.sleep(500)};
  await serve('ppi','어머, 레모네이드네! 한 잔 주세요!','꿀꺽꿀꺽! 아, 시원해. 여기 동전!',{wall:'#ffe9a8',roof:'#5a8fe0',hx:40,hw:60,tx:-8,bx:70},0);
  await K.shot('yard',stand,'out');await K.say('byeol','와, 동전이다! 어, 뒤뚱이도 와!','yay');
  await serve('dwi','나도 한 잔 줘! 땀이 뻘뻘 나.','캬~ 살 것 같아! 고마워!',{wall:'#cfeaff',roof:'#e8554a',hx:-14,hw:58,tx:64},1);
  await serve('bang','와, 진짜 시원하겠다! 내 것도 한 잔!','냠, 새콤달콤해! 최고야!',{wall:'#ffd1e0',roof:'#8a6fe0',hx:44,hw:56,tx:-4,bx:76},2);
  await serve('sal','킁킁, 좋은 냄새! 나도 주세요!','음~ 맛있다! 또 올게!',{wall:'#d9f5c8',roof:'#f0a030',hx:-8,hw:54,tx:66},3);
  await K.shot('yard',stand,'in');
  await K.say('byeol','오빠, 봐! 그릇에 동전이 가득해!','yay');
  await K.say('sol','이제 새 게임을 살 수 있어! 가자!','jump');
  // S#4 다시 방 — 새 게임
  let tv;
  await K.shot('room eve',w=>{CBG.room(w);tv=tvScr(w,'new');E('div','cne',null,w,{left:'10%',bottom:'6%',width:'62%',height:'16%',borderRadius:'50%',background:'#f6a9c4',opacity:.8});K.actor('sol','happy',{x:24,y:10,h:56});K.actor('byeol','yay',{x:50,y:8,h:44})},'out');
  await K.say('sol','야호! 드디어 새 게임을 샀다!','jump');
  await K.tap(tv,'TV를 톡 눌러 새 게임을 시작해 주세요',1,async()=>{tv.classList.add('go');S.cheer();for(let i=0;i<5;i++){tone(500+i*120,0,.12,'square',.08);await K.sleep(160)}});
  await K.say('byeol','우주선 발사! 슈웅~','yay');
  await K.say('sol','{야}, 도와줘서 고마워! 덕분에 다 팔았어!','thumb');
  K.end('레모네이드 가게 대성공!')}

// ===== 병원놀이 (이야기 극장 2 틀 사용: 증상이 보이고, 치료 방법이 제각각) =====
const HA={sal:{asp:196/230,ear:[.8,.13],nose:[.56,.47],mouth:[.56,.53],head:[.5,.3],ch:[[.3,.5],[.8,.5]],tum:[.52,.8],foot:[.5,.95]},dwi:{asp:165/230,nose:[.5,.44],mouth:[.5,.47],head:[.5,.22],ch:[[.22,.47],[.78,.47]],tum:[.5,.76],foot:[.67,.95]},ppi:{asp:166/230,nose:[.5,.45],mouth:[.5,.5],head:[.5,.2],ch:[[.2,.47],[.82,.47]],tum:[.5,.74],foot:[.5,.95]}};
const HT={
 thermo:t=>`<svg viewBox="0 0 120 200"><path d="M50 8 Q60 0 70 8 L74 60 L46 60 Z" fill="#dff2ff" stroke="#2a7fd0" stroke-width="6" stroke-linejoin="round"/><rect x="26" y="56" width="68" height="136" rx="26" fill="#fff" stroke="#2a7fd0" stroke-width="7"/><rect x="36" y="74" width="48" height="40" rx="8" fill="${t>=37.5?'#ffb3b3':'#c9f5d6'}" stroke="#2a7fd0" stroke-width="4"/><text x="60" y="102" text-anchor="middle" font-size="22" font-family="Jua,sans-serif" fill="${t>=37.5?'#d2202a':'#1f8a4c'}">${t?t.toFixed(1):'--'}</text><circle cx="60" cy="150" r="16" fill="#5bc0ff" stroke="#2a7fd0" stroke-width="5"/></svg>`,
 steth:()=>`<svg viewBox="0 0 140 140"><path d="M70 70 Q120 20 132 -30" fill="none" stroke="#3a4a6a" stroke-width="10" stroke-linecap="round"/><circle cx="70" cy="70" r="48" fill="#dfe6ee" stroke="#6a7a92" stroke-width="8"/><circle cx="70" cy="70" r="30" fill="#f6f9fc" stroke="#9aa8ba" stroke-width="5"/><path d="M52 58 Q62 46 76 48" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`,
 tissue:()=>`<svg viewBox="0 0 120 110"><path d="M10 20 L58 8 L110 22 L100 96 L60 104 L18 94 Z" fill="#fff" stroke="#b9c6d1" stroke-width="6" stroke-linejoin="round"/><path d="M58 8 L60 104M10 20 L60 50 L110 22" fill="none" stroke="#dfe6ee" stroke-width="4"/></svg>`,
 bottle:f=>`<svg viewBox="0 0 110 180"><rect x="36" y="6" width="38" height="30" rx="6" fill="#fff" stroke="#b55f9a" stroke-width="6"/><path d="M26 44 Q26 36 36 36 L74 36 Q84 36 84 44 L92 160 Q92 172 80 172 L30 172 Q18 172 18 160 Z" fill="#ffb3e0" stroke="#b55f9a" stroke-width="7" stroke-linejoin="round"/><path d="M${22-f*2} ${160-f*90} L${88+f*2} ${160-f*90} L92 160 Q92 172 80 172 L30 172 Q18 172 18 160 Z" fill="#e0489b"/><rect x="30" y="86" width="50" height="40" rx="8" fill="#fff"/><path d="M55 94 V118 M43 106 H67" stroke="#e0489b" stroke-width="7" stroke-linecap="round"/></svg>`,
 mspoon:f=>`<svg viewBox="0 0 200 70"><rect x="70" y="26" width="124" height="16" rx="8" fill="#9fd6ff" stroke="#2a7fd0" stroke-width="5"/><ellipse cx="44" cy="34" rx="40" ry="26" fill="#dff2ff" stroke="#2a7fd0" stroke-width="6"/>${f>0?`<ellipse cx="44" cy="36" rx="${10+f*24}" ry="${6+f*13}" fill="#e0489b"/>`:''}</svg>`,
 patch:()=>`<svg viewBox="0 0 160 80"><rect x="6" y="8" width="148" height="64" rx="26" fill="#8fdcff" stroke="#2a8fd0" stroke-width="6"/><path d="M40 30 l6 10 12 0 -10 8 4 12 -12-8 -12 8 4-12 -10-8 12 0z" fill="#fff" opacity=".9" transform="translate(40 -8)"/><circle cx="34" cy="40" r="8" fill="#fff" opacity=".7"/><circle cx="126" cy="40" r="8" fill="#fff" opacity=".7"/></svg>`,
 xray:on=>`<svg viewBox="0 0 170 150"><rect x="6" y="6" width="158" height="138" rx="16" fill="${on?'#14283f':'rgba(120,200,255,.25)'}" stroke="#3a4a6a" stroke-width="10"/>${on?'<g stroke="#e9f6ff" stroke-width="13" stroke-linecap="round" fill="none"><path d="M42 44 L76 70"/><path d="M92 82 L128 108"/></g><path d="M76 70 l6 -2 2 8 6 -2 2 8" stroke="#ff5b5b" stroke-width="5" fill="none"/><circle cx="36" cy="40" r="11" fill="#e9f6ff"/><circle cx="134" cy="112" r="11" fill="#e9f6ff"/>':'<path d="M30 30 L60 60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>'}</svg>`,
 cotton:()=>`<svg viewBox="0 0 150 110"><path d="M78 60 L140 14 M84 70 L146 30" stroke="#9aa8ba" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="68" r="34" fill="#fff" stroke="#b9c6d1" stroke-width="6"/><circle cx="34" cy="58" r="10" fill="#ffe1a8"/><circle cx="56" cy="78" r="12" fill="#ffe1a8" opacity=".7"/></svg>`,
 roll:()=>`<svg viewBox="0 0 150 110"><path d="M60 20 L140 30 L140 70 L60 92 Z" fill="#fff" stroke="#b9c6d1" stroke-width="6" stroke-linejoin="round"/><ellipse cx="54" cy="56" rx="40" ry="44" fill="#fff" stroke="#b9c6d1" stroke-width="7"/><ellipse cx="54" cy="56" rx="14" ry="16" fill="#e6edf3" stroke="#b9c6d1" stroke-width="5"/><path d="M24 40 Q40 24 62 22M30 80 Q50 94 76 84" fill="none" stroke="#dfe6ee" stroke-width="4"/></svg>`,
 crutch:()=>`<svg viewBox="0 0 80 260"><rect x="8" y="6" width="64" height="20" rx="10" fill="#ff8fbd" stroke="#c9507f" stroke-width="5"/><path d="M22 26 L34 120 L34 250 M58 26 L46 120 L46 250" fill="none" stroke="#9aa8ba" stroke-width="9" stroke-linecap="round"/><rect x="22" y="96" width="36" height="14" rx="7" fill="#ff8fbd" stroke="#c9507f" stroke-width="4"/><rect x="30" y="240" width="20" height="16" rx="6" fill="#6a7a92"/></svg>`,
 pack:()=>`<svg viewBox="0 0 140 170"><rect x="52" y="4" width="36" height="26" rx="8" fill="#ffd23f" stroke="#c98a00" stroke-width="5"/><path d="M22 44 Q22 30 40 30 L100 30 Q118 30 118 44 L124 142 Q124 164 102 164 L38 164 Q16 164 16 142 Z" fill="#ff8a7a" stroke="#c9402f" stroke-width="7" stroke-linejoin="round"/><path d="M50 70 q10 -14 0 -28 M70 76 q10 -14 0 -28 M90 70 q10 -14 0 -28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M40 100 Q70 126 100 100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`,
 pill:()=>`<svg viewBox="0 0 100 100"><path d="M14 20 L86 20 L76 86 Q75 92 68 92 L32 92 Q25 92 24 86 Z" fill="#fff" stroke="#b9c6d1" stroke-width="6" stroke-linejoin="round"/><g transform="rotate(-30 50 58)"><rect x="30" y="48" width="40" height="20" rx="10" fill="#ff6f91" stroke="#c9405f" stroke-width="4"/><rect x="50" y="48" width="20" height="20" rx="0" fill="#fff" stroke="#c9405f" stroke-width="4"/></g></svg>`,
 badge:()=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#ffd23f" stroke="#e0a000" stroke-width="7"/><path d="M50 22 l8 18 20 2 -15 13 5 20 -18-11 -18 11 5-20 -15-13 20-2z" fill="#fff"/></svg>`};
function hospital2(c){const K=cine(c),n=window.__hc!=null?window.__hc:(SAVE.clear.hospital||0)%3;
  const room=w=>{E('div','cne',null,w,{left:'6%',top:'8%',width:'26%',height:'24%',background:'linear-gradient(#bfe6ff,#e9f7ff)',border:'6px solid #7fb8e0',borderRadius:'10px'});E('div','cne','<svg viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="12" fill="#fff" stroke="#ff8fa0" stroke-width="5"/><path d="M30 14V46M14 30H46" stroke="#ff5b6e" stroke-width="10" stroke-linecap="round"/></svg>',w,{right:'8%',top:'7%',width:'16%'});E('div','cne',null,w,{left:'12%',right:'12%',bottom:'6%',height:'16%',background:'#fff',borderRadius:'16px',boxShadow:'0 8px 0 #c7dfe8, inset 0 -10px 0 #e6f4f8'})};
  // 환자: 감싼 상자 안에 그림 + 증상 표시. 부위 좌표(HA)로 표시 위치를 잡는다
  const pat=(k,pose,o)=>{const el=K.el('cna cnpt',`<img src="${K.src(k,pose)}" alt="" draggable="false">`,{left:o.x+'%',bottom:o.y+'%',height:o.h+'%',zIndex:3});K.acts()[k]=el;el.k=k;return el};
  // 부위(part)가 화면의 (cx,cy)%에 오도록 크게 당겨 잡기
  const close=(k,part,cx,cy,hp)=>{const a=HA[k],[fx0,fy0]=a[part],Hs=K.h*hp/100,Ws=Hs*a.asp;return pat(k,'front',{x:(K.w*cx/100-Ws*(fx0-.5))/K.w*100,y:(K.h*(1-cy/100)-Hs*(1-fy0))/K.h*100,h:hp})};
  const at=(p,[x,y],wd,cls,html)=>E('div','sy '+(cls||''),html||null,p,{left:x*100+'%',top:y*100+'%',width:wd+'%'});
  const setPose=(k,p)=>{const el=K.acts()[k];if(el)el.querySelector('img').src=K.src(k,p)};
  const tool=(svg,st)=>K.el('cnprop',svg,st);
  const jolt=el=>{el.classList.remove('jolt');void el.offsetWidth;el.classList.add('jolt')};
  const good=async(k,line)=>{await K.shot('clinic',w=>{room(w);pat(k,'happy',{x:50,y:16,h:66})},'out');S.cheer();const q=cen(K.acts()[k]);for(let j=0;j<6;j++)fx(q.x+R(-90,90),q.y+R(-90,90),'✨',44);await K.say(k,line);K.end('다 나았어요! 최고의 의사 선생님!')};
  const CASE=[async()=>{const k='sal',a=HA[k];let p,sneeze=1;   // ① 감기
    const sick=el=>{a.ch.forEach(q=>at(el,q,26,'blush'));at(el,[a.nose[0],a.nose[1]+.03],5,'drip')};
    const snz=()=>{const el=K.acts()[k];if(!el||!sneeze||!c.alive)return;jolt(el);noise(0,.25,.25,900);const d=el.querySelector('.drip'),q=d?cen(d):cen(el);for(let j=0;j<4;j++)fx(q.x+R(-30,30),q.y+R(0,40),'💦',26)};c.every(snz,4200);
    await K.shot('clinic',w=>{room(w);p=pat(k,'front',{x:50,y:16,h:66});sick(p)},'out');
    await K.say(k,'선생님… 콧물이 자꾸 나오고 머리가 뜨거워요.');snz();await K.sleep(500);await K.say(k,'에, 에… 에취!');
    // 귀 체온계: 끌어다 귀에 대고 → 꾹 누르고 기다리기
    let th,ear;await K.shot('clinic',w=>{room(w);p=close(k,'ear',56,38,150);sick(p);ear=at(p,a.ear,9,'zone');th=tool(HT.thermo(0),{left:'8%',bottom:'6%',width:'22%'})},'in');
    await K.drag(th,ear,'체온계를 끌어다 살랑이 귀에 쏙 대 주세요',async()=>{th.style.transition='none';th.style.translate='0px 0px';const r=rc(K.v),e=cen(ear);Object.assign(th.style,{left:(e.x-r.left)/r.width*100-8+'%',bottom:(r.bottom-e.y)/r.height*100-42+'%'});th.classList.add('inear')});
    {let lt=-1;await K.hold(th,'체온계를 꾹~ 누르고 삐삐 소리가 날 때까지 기다려요',2400,q=>{const t=36.5+q*2,s=Math.floor(q*10);if(s!==lt){lt=s;th.innerHTML=HT.thermo(t);tone(880,0,.06,'sine',.1)}});[0,160,320].forEach(t=>c.after(()=>tone(1320,0,.09,'square',.1),t))}
    await K.say(k,'으으… 뜨거워요.');K.tell('38.5도! 열이 나요');await K.sleep(1700);
    // 청진기: 1인칭으로 가슴에 대고 움직이기
    let st,tum;await K.shot('clinic',w=>{room(w);p=close(k,'tum',50,52,150);tum=at(p,a.tum,34,'zone');st=tool(HT.steth(),{left:'60%',bottom:'4%',width:'26%'})},'in');
    {let lt=-1;await K.stir(tum,st,'청진기를 가슴에 대고 살살 움직여 콩닥콩닥 소리를 들어요',(q,pt)=>{const s=Math.floor(q*8);if(s!==lt){lt=s;S.drum();c.after(S.drum,160);fx(pt.x,pt.y,'💗',40);p.classList.toggle('beat')}})}
    jolt(p);noise(0,.2,.2,500);c.after(()=>noise(0,.2,.2,500),260);await K.say(k,'콜록, 콜록!');K.tell('기침 소리가 나요. 감기에 걸렸어요');await K.sleep(1900);
    // 콧물 닦기: 휴지로 문지르기
    let ts,nz;await K.shot('clinic',w=>{room(w);p=close(k,'nose',50,46,135);sick(p);nz=at(p,a.nose,20,'zone');ts=tool(HT.tissue(),{left:'10%',bottom:'6%',width:'24%'})},'left');
    await K.stir(nz,ts,'휴지로 코를 살살 문질러 콧물을 닦아 줘요',q=>{const d=p.querySelector('.drip');if(d){d.style.scale=1-q;if(q>=1)d.remove()}if(Math.random()<.2)S.scrub()});sneeze=0;S.ding();
    await K.say(k,'킁킁. 코가 시원해졌어요!');
    // 물약: 병을 꾹 눌러 숟가락에 따르고 → 숟가락을 입으로
    let bt,spn,mo;await K.shot('clinic',w=>{room(w);p=pat(k,'front',{x:50,y:22,h:70});a.ch.forEach(q=>at(p,q,26,'blush'));mo=at(p,a.mouth,16,'zone');bt=tool(HT.bottle(1),{left:'6%',bottom:'4%',width:'17%'});spn=tool(HT.mspoon(0),{left:'24%',bottom:'3%',width:'30%'})},'out');
    {let lt=-1;const cup=spn;await K.pourHold(bt,cup,'약병을 꾹~ 누르고 있으면 숟가락에 물약이 따라져요',1800,q=>{const s=Math.floor(q*8);if(s!==lt){lt=s;bt.innerHTML=HT.bottle(1-q*.5);spn.innerHTML=HT.mspoon(q)}},{col:'#e0489b',tilt:120})}
    await K.drag(spn,mo,'숟가락을 끌어다 살랑이 입에 넣어 줘요',async()=>{spn.style.visibility='hidden';S.gulp();setPose(k,'wow');jolt(p)});
    await K.say(k,'으, 써요…');setPose(k,'front');
    // 열 내리기: 시원한 패치를 이마에
    let pc=tool(HT.patch(),{left:'60%',bottom:'4%',width:'28%'}),hd=at(p,a.head,22,'zone');
    await K.drag(pc,hd,'시원한 패치를 끌어다 이마에 붙여 줘요',async()=>{pc.style.visibility='hidden';at(p,a.head,34,'onpatch',HT.patch());S.pop();p.querySelectorAll('.blush').forEach(b=>b.classList.add('fade'));await K.sleep(1200)});
    await good(k,'머리가 시원해요. 이제 안 아파요! 고맙습니다!')},
   async()=>{const k='dwi',a=HA[k];let p;   // ② 발을 다쳤어요
    const hurt=el=>{at(el,a.foot,22,'swell');at(el,[a.foot[0]+.12,a.foot[1]-.1],16,'zig','<svg viewBox="0 0 60 60"><path d="M10 40 L24 24 L30 36 L48 12" fill="none" stroke="#ff4d4d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>')};
    await K.shot('clinic',w=>{room(w);p=pat(k,'cry',{x:50,y:16,h:64});p.classList.add('limp')},'out');
    await K.say(k,'으앙! 뛰다가 넘어져서 발이 너무 아파요.');
    let xr,ft;await K.shot('clinic',w=>{room(w);p=close(k,'foot',50,60,150);hurt(p);ft=at(p,a.foot,24,'zone');xr=tool(HT.xray(0),{left:'6%',bottom:'6%',width:'34%'})},'in');
    await K.drag(xr,ft,'엑스레이 판을 끌어다 아픈 발 위에 올려요',async()=>{xr.style.transition='none';xr.style.translate='0px 0px';const r=rc(K.v),e=cen(ft);Object.assign(xr.style,{left:(e.x-r.left)/r.width*100-17+'%',bottom:(r.bottom-e.y)/r.height*100-14+'%'});for(let j=0;j<3;j++){tone(300+j*200,0,.12,'sawtooth',.08);await K.sleep(220)}xr.innerHTML=HT.xray(1);S.ding()});
    K.tell('저런! 발뼈에 금이 갔어요');await K.sleep(2000);xr.remove();
    let ct=tool(HT.cotton(),{left:'8%',bottom:'6%',width:'28%'});
    {let lt=-1;await K.stir(ft,ct,'소독 솜으로 다친 곳을 살살 문질러요',q=>{const s=Math.floor(q*5);if(s!==lt){lt=s;jolt(p);S.scrub()}const z=p.querySelector('.zig');if(z)z.style.opacity=1-q})}
    await K.say(k,'아야야, 따가워요!');ct.remove();
    let rl=tool(HT.roll(),{left:'62%',bottom:'6%',width:'26%'});
    {let lt=0;await K.stir(ft,rl,'붕대를 발 둘레로 빙글빙글 감아 줘요',q=>{const s=Math.floor(q*5);while(lt<s){lt++;at(p,[a.foot[0],a.foot[1]-.035+lt*.014],24+((lt%2)*2),'wrap');S.pop()}});const sw=p.querySelector('.swell');if(sw)sw.remove()}
    S.ding();rl.remove();
    let cr;await K.shot('clinic',w=>{room(w);p=pat(k,'front',{x:44,y:16,h:64});at(p,[a.foot[0],a.foot[1]-.02],30,'wrap big');cr=tool(HT.crutch(),{right:'6%',bottom:'10%',width:'13%'})},'out');
    await K.say(k,'그런데 발이 아파서 못 걷겠어요…');
    await K.drag(cr,p,'목발을 끌어다 뒤뚱에게 건네줘요',async()=>{cr.style.transition='none';cr.style.translate='0px 0px';Object.assign(cr.style,{right:'auto',left:'58%',bottom:'16%'});setPose(k,'happy');S.pop();await K.sleep(500)});
    p.classList.add('hopc');await K.say(k,'우와, 목발이 있으니까 걸을 수 있어요!');
    let bd=tool(HT.badge(),{left:'8%',bottom:'8%',width:'18%'}),tm=at(p,[.5,.62],20,'zone');
    await K.drag(bd,tm,'씩씩하게 잘 참았어요! 칭찬 배지를 붙여 줘요',async()=>{bd.style.visibility='hidden';at(p,[.5,.62],22,'onpatch',HT.badge());S.ding();await K.sleep(700)});
    await good(k,'선생님, 고맙습니다! 이제 조심해서 다닐게요!')},
   async()=>{const k='ppi',a=HA[k];let p;   // ③ 배가 아파요
    const ache=el=>{el.classList.add('queasy');at(el,a.tum,34,'swirl','<svg viewBox="0 0 100 100"><path d="M50 50 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a24 24 0 1 1 24 -24 a34 34 0 1 1 -34 -34" fill="none" stroke="#6fbf4a" stroke-width="7" stroke-linecap="round"/></svg>')};
    const gur=()=>{if(K.acts()[k]&&K.acts()[k].querySelector('.swirl')&&c.alive){tone(110,0,.35,'sawtooth',.1,70);jolt(K.acts()[k])}};c.every(gur,3800);
    await K.shot('clinic',w=>{room(w);p=pat(k,'front',{x:50,y:16,h:66});ache(p)},'out');
    await K.say(k,'선생님, 배가 꾸르륵꾸르륵 아파요…');gur();await K.sleep(900);
    let st,tum;await K.shot('clinic',w=>{room(w);p=close(k,'tum',50,54,140);ache(p);tum=at(p,a.tum,36,'zone');st=tool(HT.steth(),{left:'60%',bottom:'4%',width:'26%'})},'in');
    {let lt=-1;await K.stir(tum,st,'청진기를 배에 대고 살살 움직여 소리를 들어요',(q,pt)=>{const s=Math.floor(q*6);if(s!==lt){lt=s;tone(120+s*10,0,.25,'sawtooth',.1,80);fx(pt.x,pt.y,'💨',34)}})}
    K.tell('배에서 꾸르륵 소리가 나요. 배탈이 났어요');await K.sleep(1900);st.remove();
    let pk=tool(HT.pack(),{left:'6%',bottom:'4%',width:'24%'});
    await K.drag(pk,tum,'따뜻한 찜질팩을 끌어다 배 위에 올려요',async()=>{pk.style.transition='none';pk.style.translate='0px 0px';const r=rc(K.v),e=cen(tum);Object.assign(pk.style,{left:(e.x-r.left)/r.width*100-12+'%',bottom:(r.bottom-e.y)/r.height*100-16+'%'})});
    await K.hold(pk,'찜질팩을 꾹~ 눌러 배를 따뜻하게 해 줘요',2400,q=>{const s=p.querySelector('.swirl');if(s)s.style.opacity=1-q*.6;if(Math.random()<.15){const e=cen(pk);fx(e.x+R(-30,30),e.y-40,'💨',26)}});S.ding();pk.remove();
    await K.say(k,'아, 따뜻해요…');
    {let lt=-1;const hd=tool('<span style="font-size:min(16vmin,84px)">🖐️</span>',{left:'62%',bottom:'6%',width:'20%'});await K.stir(tum,hd,'배를 살살 문질러 주세요. 엄마 손은 약손~',q=>{const s=p.querySelector('.swirl');if(s){s.style.opacity=.4*(1-q);s.style.scale=1-q*.6}const t=Math.floor(q*6);if(t!==lt){lt=t;tone(520+t*40,0,.12,'sine',.08)}});hd.remove();const s=p.querySelector('.swirl');if(s)s.remove();p.classList.remove('queasy')}
    let pl,mo;await K.shot('clinic',w=>{room(w);p=pat(k,'front',{x:50,y:22,h:70});mo=at(p,a.mouth,16,'zone');pl=tool(HT.pill(),{left:'8%',bottom:'5%',width:'20%'})},'out');
    await K.drag(pl,mo,'약 컵을 끌어다 삐삐 입에 대 줘요',async()=>{pl.style.visibility='hidden';S.gulp();await K.sleep(400);S.gulp();setPose(k,'happy');await K.sleep(500)});
    await good(k,'배가 하나도 안 아파요! 고맙습니다!')}];
  CASE[n]()}

// ===== 배경 추가 =====
Object.assign(CBG,{
 snow:w=>{for(let i=0;i<26;i++)E('i','cne cnsnow',null,w,{left:R(0,100)+'%',animationDuration:R(4,8)+'s',animationDelay:R(-8,0)+'s',width:R(1,2.4)+'%'});E('div','cne',CP.house('#ffe2c2','#c94a3f'),w,{left:'2%',bottom:'30%',width:'46%'});E('div','cne',null,w,{left:'-5%',right:'-5%',bottom:'26%',height:'10%',background:'#fff',borderRadius:'50%'})},
 camp:w=>{[[-4,40,34],[18,44,26],[70,44,28],[88,40,36]].forEach(([x,y,wd])=>{const t=E('img','cne',null,w,{left:x+'%',bottom:y+'%',width:wd+'%'});t.src=SP.tree;t.alt=''});E('div','cne cncl',null,w,{left:'40%',top:'8%'})},
 living:w=>{E('div','cne',`<div style="position:absolute;inset:0;background:linear-gradient(#9fb6c9,#c9d6e2);border:6px solid #fff;border-radius:8px;overflow:hidden">${'<i class="cnrain"></i>'.repeat(10)}</div>`,w,{left:'8%',top:'8%',width:'34%',height:'30%'});E('div','cne',null,w,{right:'8%',top:'12%',width:'22%',height:'18%',background:'#ffe9a8',border:'6px solid #e0b040',borderRadius:'8px'})}});
// ===== 2화. 타임캡슐 =====
async function ep_capsule(c){const K=cine(c);
  let dirt,box;await K.shot('yard',w=>{CBG.yard(w,{hx:50,hw:52,tx:-6,bx:80});K.actor('sol','idle',{x:26,y:16,h:56});K.actor('byeol','front',{x:74,y:14,h:44});K.em('🌱',{x:88,y:10,s:14});dirt=K.el('cnprop cndirt','',{left:'38%',bottom:'6%',width:'26%',height:'9%'})},'out');
  await K.who();const sh=K.el('cnprop cnshovel','<svg viewBox="0 0 60 200"><rect x="25" y="10" width="10" height="120" rx="5" fill="#c98d4f" stroke="#8a5a2a" stroke-width="4"/><rect x="14" y="4" width="32" height="14" rx="7" fill="#ff8fbd" stroke="#c9507f" stroke-width="4"/><path d="M10 124 L50 124 L46 176 Q30 198 14 176 Z" fill="#cfd8e3" stroke="#6a7a92" stroke-width="5" stroke-linejoin="round"/></svg>',{left:'33%',bottom:'10%',width:'8%',zIndex:7});
  await K.say('sol','여기에 예쁜 나무를 심자. 내가 먼저 땅을 팔게!','point');K.pose('sol','idle');
  {let lt=-1;await K.hold(dirt,'땅을 꾹~ 누르고 있으면 솔이가 땅을 파요',2600,p=>{const s=Math.floor(p*9);if(s!==lt){lt=s;dirt.style.height=9+p*9+'%';S.scrub();sh.classList.toggle('dig',s%2==0);const q=cen(dirt);fx(q.x+R(-50,50),q.y-30,'🟤',22);fx(q.x+R(-40,40),q.y-20,'💨',26)}});sh.classList.remove('dig');sh.style.rotate='24deg'}
  tone(1400,0,.25,'triangle',.2,900);noise(0,.08,.2,3000);await K.say('sol','어? 깡! 소리가 났어. 뭐가 걸렸는데?','wow');
  await K.say('byeol','오빠, 돌인가 봐! 조심해서 파 봐!');
  await K.shot('yard',w=>{CBG.yard(w,{hx:-20,hw:50,tx:70});box=K.em('🧰',{x:50,y:16,s:40});dirt=K.el('cnprop cndirt over','',{left:'24%',bottom:'12%',width:'52%',height:'40%',zIndex:7})},'in');
  await K.stir(dirt,K.em('🧹',{x:82,y:6,s:20,z:9}),'흙을 쓱쓱 털어 내 주세요',p=>{dirt.style.opacity=1-p;if(Math.random()<.2)S.scrub()});dirt.remove();S.ding();
  await K.shot('yard',w=>{CBG.yard(w,{hx:50,hw:52,tx:-6,bx:80});K.actor('sol','wow',{x:24,y:16,h:56});K.actor('byeol','yay',{x:78,y:14,h:44});box=K.em('🧰',{x:52,y:10,s:24})},'out');
  await K.say('sol','이건… 옛날 사람들이 묻어 둔 타임캡슐이야! 보물이 들어 있을지도 몰라!','wow');
  await K.tap(box,'상자를 톡톡 두드려 열어 주세요',2,async()=>{box.classList.add('cnbop');S.drum();await K.sleep(350);box.classList.remove('cnbop')});
  // 돗자리 위 물건 — 누르면 상상 장면
  const mat=async()=>{let it=[];await K.shot('yard',w=>{CBG.yard(w,{hx:-30,hw:40,tx:76});E('div','cne',null,w,{left:'6%',right:'6%',bottom:'4%',height:'34%',background:'repeating-linear-gradient(90deg,#ff9fb5 0 12%,#fff 12% 24%)',borderRadius:'18px',transform:'perspective(400px) rotateX(38deg)'});it=[K.em('🥘',{x:22,y:14,s:22}),K.em('🦴',{x:50,y:12,s:22}),K.em('🪙',{x:78,y:14,s:20})]},'in');return it};
  const dream=async(bg,deco,k,line,pose,hat)=>{await K.shot(bg,w=>{deco.forEach(d=>K.bg(d[0],{x:d[1],y:d[2],s:d[3]}));K.actor(k,pose,{x:42,y:10,h:60});if(hat)K.em(hat[0],{x:hat[1],y:hat[2],s:hat[3],z:5})},'in');S.cheer();await K.say(k,line)};
  let it=await mat();await K.say('byeol','우와, 신기한 물건이 가득해!','yay');
  await K.tap(it[0],'찌그러진 냄비를 톡 눌러 보세요');await dream('dream castle',[['🏰',70,26,56],['☁️',20,74,16]],'sol','이건 용감한 기사가 쓰던 전설의 투구일 거야!','flag',['🥘',41,56,16]);
  it=await mat();it[0].style.opacity=.35;await K.tap(it[1],'커다란 뼈다귀를 톡 눌러 보세요');await dream('dream dino',[['🦖',72,16,54],['🌋',16,34,40],['🌴',92,20,30]],'byeol','아주아주 옛날 공룡 뼈가 틀림없어!','yay');
  it=await mat();it[0].style.opacity=it[1].style.opacity=.35;await K.tap(it[2],'반짝이는 동전을 톡 눌러 보세요');await dream('dream sea',[['⛵',70,22,56],['🏝️',14,24,30],['☁️',30,76,14]],'sol','해적이 숨겨 둔 황금 보물일지도 몰라!','jump',['👑',41,58,13]);
  // 삐삐 등장
  await K.shot('yard',w=>{CBG.yard(w,{hx:50,hw:52,tx:-6,bx:80});K.actor('sol','happy',{x:22,y:16,h:54});K.actor('byeol','happy',{x:46,y:14,h:42});box=K.em('🧰',{x:34,y:4,s:16,z:7});K.actor('ppi','happy',{x:82,y:30,h:40,z:2});E('div','cne cnfence',null,w)},'right');
  await K.say('ppi','어? 솔이야! 내 상자 찾았구나! 고마워!');
  await K.say('sol','삐삐? 이게 네 거라고? 아주 오래된 타임캡슐인데?','wow');
  K.actor('dwi','happy',{x:96,y:30,h:36,z:2}).classList.add('cnin');await K.say('dwi','푸하하! 수백 년은 무슨. 어제 삐삐가 보물찾기 놀이 하자고 묻어 둔 거잖아!');
  await K.say('ppi','맞아! 냄비는 캠핑 냄비고, 뼈다귀는 우리 강아지 간식이야.');
  await K.drag(box,K.acts().ppi,'상자를 끌어다 삐삐에게 돌려줘요',async()=>{box.style.visibility='hidden';K.pose('ppi','yay');S.ding();await K.sleep(500)});
  await K.say('byeol','에이, 공룡 뼈가 아니었네!','happy');await K.say('sol','그래도 기사랑 공룡 탐험가가 돼서 엄청 재밌었어! 다 같이 보물찾기 놀이 또 하자!','jump');
  // 나무 심기
  let sd,hole,can;await K.shot('yard',w=>{CBG.yard(w,{hx:-10,hw:50,tx:70});K.actor('sol','happy',{x:20,y:18,h:52});hole=K.el('cnprop cndirt','',{left:'40%',bottom:'8%',width:'22%',height:'10%'});sd=K.em('🌱',{x:82,y:8,s:16});can=K.em('🚿',{x:66,y:40,s:18})},'in');
  await K.drag(sd,hole,'새싹을 끌어다 땅에 심어 줘요',async()=>{sd.style.transition='none';sd.style.translate='-50% 0';Object.assign(sd.style,{left:'51%',bottom:'14%'})});
  await K.pourHold(can,sd,'물뿌리개를 꾹~ 누르고 있으면 새싹에 물을 줘요',2400,p=>{sd.style.fontSize=K.h*(16+p*18)/100+'px'},{col:'#7fd4ff',tilt:-55});sd.textContent='🌳';S.cheer();
  await K.say('sol','{야} 덕분에 나무도 심고 보물찾기도 했어. 고마워!','thumb');K.end('타임캡슐 대모험 끝!')}
// ===== 3화. 눈 오는 날 =====
async function ep_snow(c){const K=cine(c);
  await K.shot('room',w=>{CBG.room(w);for(let i=0;i<10;i++)E('i','cne cnsnow in',null,w,{left:9+R(0,27)+'%',animationDuration:R(3,5)+'s',animationDelay:R(-5,0)+'s',width:'1.2%'});K.actor('sol','down',{x:34,y:10,h:58});K.em('🛷',{x:80,y:8,s:16}).classList.add('lay')},'out');
  await K.who();
  await K.say('sol','우와, 눈이 진짜 많이 왔다! 썰매 타고 싶은데… 내 썰매는 고장 났어.');
  K.actor('byeol','yay',{x:76,y:10,h:46}).classList.add('cnin');S.pop();
  await K.say('byeol','오빠! 지금 마당에 친구들이 엄청 커다란 썰매를 끌고 왔어!');
  await K.say('sol','정말? 당장 나가자!','wow');K.actor('bang','happy',{x:50,y:10,h:44}).classList.add('cnin');await K.say('bang','잠깐! 눈밭에 나가기 전에 장갑이랑 목도리를 단단히 해야 해. 감기 걸리면 안 되니까!');
  // 옷 입히기: 끌어다 입히기
  let cl=[];const sol=()=>K.acts().sol;await K.shot('room',w=>{CBG.room(w);K.actor('sol','idle',{x:50,y:22,h:66});cl=[['🧥',14,10,'외투'],['🧣',38,6,'목도리'],['🧤',64,6,'장갑'],['🥾',86,10,'부츠']].map(([e,x,y,n])=>{const p=K.em(e,{x,y,s:15});p.n=n;return p})},'in');
  const put=[[50,27,21],[50,45,11],[33,39,9],[50,20,11]];
  for(let i=0;i<4;i++)await K.drag(cl[i],sol(),`${josa(cl[i].n,'을','를')} 끌어다 솔이에게 입혀 줘요`,async()=>{const p=cl[i];p.style.transition='none';p.style.translate='-50% 0';Object.assign(p.style,{left:put[i][0]+'%',bottom:put[i][1]+'%',fontSize:K.h*put[i][2]/100+'px',zIndex:4+i});S.pop();await K.sleep(250)});
  await K.say('sol','변신 완료! 이제 하나도 안 춥겠다!','jump');
  // 눈사람
  let b1,b2,hat,nose;await K.shot('snowy',w=>{CBG.snow(w);K.actor('sol','happy',{x:82,y:14,h:50});b1=K.el('cnprop cnball','',{left:'30%',bottom:'10%',width:'12%'});b2=K.el('cnprop cnball','',{left:'8%',bottom:'10%',width:'13%'});nose=K.em('🥕',{x:60,y:6,s:9});hat=K.em('🎩',{x:72,y:6,s:12})},'out');
  await K.stir(b1,K.em('🧤',{x:52,y:30,s:10,z:9}),'눈덩이를 데굴데굴 굴려 크게 만들어요',p=>{b1.style.width=12+p*16+'%';b1.style.rotate=p*720+'deg';if(Math.random()<.15)S.scrub()});b1.style.rotate='0deg';S.ding();
  await K.drag(b2,b1,'작은 눈덩이를 끌어다 위에 올려요',async()=>{b2.style.transition='none';b2.style.translate='0px 0px';Object.assign(b2.style,{left:'37%',bottom:10+K.w*.24/K.h*100+'%'.replace('%',''),width:'14%'});b2.style.bottom=(10+K.w*.24/K.h*100)+'%';S.pop()});
  await K.drag(nose,b2,'당근을 끌어다 코를 만들어 줘요',async()=>{nose.style.transition='none';nose.style.translate='-50% 0';const r=rc(K.v),q=cen(b2);Object.assign(nose.style,{left:(q.x-r.left)/r.width*100+'%',bottom:(r.bottom-q.y)/r.height*100-4+'%',fontSize:K.h*.06+'px',zIndex:8});S.pop()});
  await K.drag(hat,b2,'모자를 끌어다 씌워 줘요',async()=>{hat.style.transition='none';hat.style.translate='-50% 0';const r=rc(K.v),q=rc(b2);Object.assign(hat.style,{left:(q.left+q.width/2-r.left)/r.width*100+'%',bottom:(r.bottom-q.top)/r.height*100-3+'%',zIndex:8});S.cheer()});
  K.actor('dwi','happy',{x:60,y:12,h:46}).classList.add('cnin');K.em('🛷',{x:46,y:4,s:14});
  await K.say('dwi','솔아! 우리 아빠가 만들어 주신 특제 썰매야! 언덕에 가서 같이 타자!');await K.say('sol','좋아! 출발!','jump');
  // 언덕 썰매
  const ride=async()=>{let sl;await K.shot('snowy hill',w=>{for(let i=0;i<20;i++)E('i','cne cnsnow',null,w,{left:R(0,100)+'%',animationDuration:R(4,8)+'s',animationDelay:R(-8,0)+'s',width:R(1,2.4)+'%'});E('div','cne cnhill',null,w);sl=K.el('cnprop cnsled',`<img src="${K.src('sol','happy')}" alt=""><img src="${K.src('dwi','happy')}" alt=""><b>🛷</b>`,{left:'4%',bottom:'58%',width:'34%'})},'out');
    await K.tap(sl,'썰매를 톡 눌러 출발!',1,async()=>{sl.classList.add('go');noise(0,1.4,.08,1200);for(let i=0;i<5;i++){tone(500+i*90,0,.1,'sine',.08);await K.sleep(240)}S.cheer();await K.sleep(500)})};
  await ride();await K.say('dwi','우와, 속도 엄청 빠르다! 한 번 더 탈까? 아니면 집에 가서 코코아 마실까?');
  {const a=K.em('🛷',{x:30,y:36,s:22,z:9}),b=K.em('☕',{x:70,y:36,s:22,z:9});const ch=await K.choose([a,b],'썰매를 한 번 더 탈까요, 코코아를 마실까요? 하나를 골라요');if(ch===0){await ride();await K.say('sol','야호! 또 타도 재밌다! 이제 코코아 마시러 가자!')}}
  let cup;await K.shot('room eve',w=>{CBG.room(w);K.actor('sol','happy',{x:28,y:10,h:56});K.actor('dwi','happy',{x:72,y:10,h:50});cup=K.em('☕',{x:50,y:8,s:18})},'in');
  await K.drag(cup,K.acts().sol,'따뜻한 코코아를 끌어다 솔이에게 줘요',async()=>{cup.style.visibility='hidden';K.pose('sol','cup');S.gulp();await K.sleep(500)});
  await K.say('sol','호호~ 따뜻해! {야}, 같이 놀아 줘서 고마워!');K.end('신나는 눈 오는 날!')}
// ===== 4화. 망가진 장난감 =====
async function ep_toy(c){const K=cine(c);
  let pl;const desk=w=>E('div','cne',null,w,{left:'54%',right:'6%',bottom:'18%',height:'6%',background:'#c98d4f',borderRadius:'8px',boxShadow:'0 8px 0 #9a6a35'});
  await K.shot('room',w=>{CBG.room(w);desk(w);pl=K.em('✈️',{x:76,y:25,s:20});K.actor('byeol','front',{x:28,y:10,h:52})},'out');
  await K.who();
  await K.say('byeol','우와, 오빠 비행기 멋지다! 나도 한 번만 날려 봐야지.');
  await K.tap(pl,'비행기를 톡 눌러 날려 보세요',1,async()=>{pl.classList.add('cnfly');for(let i=0;i<4;i++){tone(600+i*80,0,.14,'sine',.08);await K.sleep(280)}pl.classList.remove('cnfly');pl.classList.add('cncrash');await K.sleep(500);noise(0,.3,.25,700);tone(160,0,.2,'sawtooth',.15,70);const q=cen(pl);fx(q.x,q.y,'💥',70)});
  K.em('💧',{x:22,y:40,s:6,z:5});await K.say('byeol','어떡해… 날개가 부러졌어…','front');
  K.actor('sol','wow',{x:70,y:10,h:58}).classList.add('cnin');
  await K.say('sol','별이! 내 허락도 없이 만졌지? 내가 제일 아끼는 건데!');
  await K.say('byeol','미안해, 오빠… 일부러 그런 게 아니야…');K.acts().byeol.classList.add('cnout');await K.sleep(700);
  // 화 가라앉히기: 숨 크게 쉬기
  let ang,bal;await K.shot('room',w=>{CBG.room(w);K.actor('sol','think',{x:50,y:16,h:66});ang=K.em('💢',{x:68,y:66,s:14});bal=K.em('🎈',{x:22,y:20,s:14})},'in');
  await K.say('sol','…별이도 일부러 그런 건 아닐 텐데. 내가 너무 심하게 화냈나 봐.');
  for(let i=0;i<2;i++){await K.hold(bal,i?'한 번 더! 꾹~ 누르며 숨을 크게 후~':'풍선을 꾹~ 누르며 솔이랑 숨을 크게 쉬어요. 후~',2000,p=>{bal.style.fontSize=K.h*(14+p*14)/100+'px';ang.style.opacity=1-(i+p)/2;if(Math.random()<.1)noise(0,.2,.03,600)});bal.style.fontSize=K.h*.14+'px';S.ding()}
  await K.say('sol','후~ 이제 마음이 편해졌어. 비행기를 고치고 별이한테 사과해야지.','happy');
  let glue;await K.shot('room',w=>{CBG.room(w);E('div','cne',null,w,{left:'10%',right:'10%',bottom:'14%',height:'8%',background:'#c98d4f',borderRadius:'10px',boxShadow:'0 10px 0 #9a6a35'});pl=K.em('✈️',{x:50,y:24,s:36});pl.classList.add('cncrash');glue=K.em('🧴',{x:16,y:22,s:18})},'in');
  await K.drag(glue,pl,'풀을 끌어다 부러진 날개에 발라요',async()=>{glue.style.visibility='hidden';S.scrub();await K.sleep(300)});
  await K.hold(pl,'날개가 붙을 때까지 꾹~ 눌러 줘요',2200,p=>{pl.style.rotate=(1-p)*24+'deg';if(p>.98){pl.classList.remove('cncrash')}});pl.style.rotate='0deg';S.cheer();{const q=cen(pl);for(let j=0;j<5;j++)fx(q.x+R(-80,80),q.y+R(-60,60),'✨',40)}
  // 화해
  let toy;await K.shot('living',w=>{CBG.living(w);K.bg('🛋️',{x:70,y:8,s:44,z:2});K.actor('byeol','front',{x:70,y:22,h:40});K.em('💧',{x:64,y:44,s:5,z:5}).classList.add('tear');K.actor('sol','ask',{x:26,y:10,h:56});toy=K.em('🎁',{x:44,y:8,s:14})},'out');
  await K.say('sol','별이야, 아까 오빠가 너무 화내서 미안해. 비행기는 풀로 붙였더니 다시 튼튼해졌어.');
  await K.say('byeol','정말? 오빠, 화 안 났어?');await K.say('sol','응. 대신 만지기 전에 먼저 물어보기 약속! 자, 이거 너 주려고 가져왔어.','happy');
  await K.drag(toy,K.acts().byeol,'별 오르골 선물을 끌어다 별이에게 건네줘요',async()=>{toy.style.visibility='hidden';[523,659,784,659,880,784].forEach((f,i)=>tone(f,i*.22,.3,'sine',.12));K.pose('byeol','yay');K.v.querySelectorAll('.tear').forEach(t=>t.remove());S.ding();const q=cen(K.acts().byeol);for(let j=0;j<5;j++)fx(q.x+R(-60,60),q.y+R(-80,0),'💗',40);await K.sleep(500)});
  await K.say('byeol','고마워, 오빠! 최고야! 나도 미안해!','yay');
  await K.say('sol','{야}, 화가 날 땐 숨을 크게 쉬고, 미안할 땐 미안하다고 말하는 거야!','thumb');K.end('사이좋게 화해했어요!')}
// ===== 5화. 멋진 성 만들기 =====
async function ep_castle(c){const K=cine(c);
  await K.shot('living',w=>{CBG.living(w);K.actor('sol','down',{x:30,y:10,h:56});K.actor('byeol','front',{x:68,y:10,h:44})},'out');
  await K.who();noise(0,1.2,.05,2500);
  await K.say('sol','비가 와서 공원에도 못 나가고, 심심해~');
  await K.say('byeol','우리 거실에 비밀 아지트를 만들자! 커다란 성처럼!','yay');
  await K.say('sol','좋아! {야}도 같이 만들자!','jump');
  // 짓기
  let ch1,ch2,bx,bl,m1,m2,m3;await K.shot('living',w=>{CBG.living(w);m1=K.el('cnprop cnmark','',{left:'24%',bottom:'10%',width:'16%',height:'22%'});m2=K.el('cnprop cnmark','',{left:'60%',bottom:'10%',width:'16%',height:'22%'});m3=K.el('cnprop cnmark','',{left:'40%',bottom:'8%',width:'20%',height:'16%'});ch1=K.em('🪑',{x:8,y:6,s:16});ch2=K.em('🪑',{x:92,y:6,s:16});bx=K.em('📦',{x:50,y:50,s:14});bl=K.el('cnprop cnblank','',{left:'70%',top:'6%',width:'26%',height:'12%'})},'in');
  const snap=(p,m,dy=0)=>{p.style.transition='none';p.style.translate='-50% 0';const r=rc(K.v),q=rc(m);Object.assign(p.style,{left:(q.left+q.width/2-r.left)/r.width*100+'%',bottom:(r.bottom-q.bottom)/r.height*100+dy+'%'});m.style.visibility='hidden';S.drum()};
  await K.drag(ch1,m1,'의자를 끌어다 빛나는 자리에 놓아요',async()=>snap(ch1,m1));
  await K.drag(ch2,m2,'의자 하나 더! 반대쪽에 놓아요',async()=>snap(ch2,m2));
  await K.drag(bx,m3,'커다란 상자를 가운데에 놓아요',async()=>snap(bx,m3));
  await K.drag(bl,bx,'이불을 끌어다 위에 덮어서 지붕을 만들어요',async()=>{bl.style.transition='all .5s';bl.style.translate='0px 0px';Object.assign(bl.style,{left:'18%',top:'auto',bottom:'24%',width:'64%',height:'22%'});bl.classList.add('roof');S.cheer();await K.sleep(700)});
  await K.say('byeol','우와, 성이 됐다! 이제 보물을 안으로 옮기자!','yay');
  {const its=[K.em('🔦',{x:10,y:44,s:11,z:9}),K.em('🍪',{x:90,y:44,s:11,z:9}),K.em('🧃',{x:50,y:62,s:11,z:9})],nm=['손전등','과자','주스'];for(let i=0;i<3;i++)await K.drag(its[i],bx,`${josa(nm[i],'을','를')} 끌어다 성 안에 넣어요`,async()=>{its[i].style.visibility='hidden';S.pop()})}
  // 성 안 — 어두움 → 손전등
  let fl,dk;await K.shot('fort',w=>{K.actor('sol','happy',{x:30,y:10,h:56});K.actor('byeol','happy',{x:70,y:10,h:46});fl=K.em('🔦',{x:50,y:6,s:16,z:12});dk=E('div','cne cndark',null,w)},'in');
  await K.tap(fl,'깜깜해요! 손전등을 톡 눌러 불을 켜요',1,async()=>{dk.classList.add('lit');S.ding();await K.sleep(700)});
  await K.say('sol','짠! 여기는 우리만의 비밀 성이야!');
  let ju,ck;await K.shot('dream castle',w=>{K.bg('🏰',{x:50,y:30,s:60});K.bg('🌲',{x:8,y:20,s:34});K.bg('🌲',{x:92,y:20,s:34});K.actor('sol','flag',{x:30,y:8,h:56});K.actor('byeol','yay',{x:70,y:8,h:46});K.em('👑',{x:30,y:55,s:12,z:5});K.em('👑',{x:70,y:46,s:10,z:5});ju=K.em('🧃',{x:44,y:4,s:12,z:9});ck=K.em('🍪',{x:58,y:4,s:12,z:9})},'in');S.cheer();
  K.actor('ppi','happy',{x:50,y:4,h:34,z:4}).classList.add('cnin');K.actor('sal','happy',{x:90,y:6,h:38,z:4}).classList.add('cnin');await K.say('sol','나는 이 비밀 왕국을 지키는 용감한 기사다!');
  await K.say('ppi','나는 마법사! 수리수리 마수리, 비구름아 물러가라!');await K.say('sal','나는 숲의 요정이야. 기사님, 공주님, 달콤한 마법의 열매 드세요!');
  await K.drag(ju,K.acts().sol,'마법의 물약(주스)을 끌어다 기사님께 드려요',async()=>{ju.style.visibility='hidden';S.gulp();K.pose('sol','yum')});
  await K.drag(ck,K.acts().byeol,'보물(과자)을 끌어다 공주님께 드려요',async()=>{ck.style.visibility='hidden';S.yum();K.pose('byeol','happy')});
  await K.say('sol','{야}, 비 오는 날도 이렇게 재밌게 놀 수 있어!','thumb');K.end('멋진 성 완성!')}
// ===== 6화. 캠핑을 가다 =====
async function ep_camp(c){const K=cine(c);
  let tent,mk,bsk,tbl;await K.shot('camp',w=>{CBG.camp(w);K.actor('sol','happy',{x:24,y:10,h:52});K.actor('sal','happy',{x:78,y:10,h:48});mk=K.el('cnprop cnmark','',{left:'38%',bottom:'24%',width:'26%',height:'24%'});tent=K.em('⛺',{x:50,y:2,s:16})},'out');
  await K.who();
  await K.say('sol','캠핑장에 도착! 먼저 텐트를 치자.');
  await K.drag(tent,mk,'텐트를 끌어다 빛나는 자리에 놓아요',async()=>{tent.style.transition='none';tent.style.translate='-50% 0';Object.assign(tent.style,{left:'51%',bottom:'22%',fontSize:K.h*.3+'px',zIndex:2});mk.style.visibility='hidden';S.drum()});
  await K.tap(tent,'텐트 말뚝을 톡톡톡! 세 번 두드려 단단히 박아요',3,async()=>{tent.classList.add('cnbop');tone(300,0,.08,'square',.12);await K.sleep(300);tent.classList.remove('cnbop')});
  await K.say('sol','텐트 완성! 살랑아, 계곡에 물고기 보러 갈까?','jump');
  bsk=K.em('🧺',{x:14,y:4,s:13,z:8});tbl=K.em('🪵',{x:84,y:2,s:14});
  await K.say('sal','좋아! 간식 바구니는 여기 통나무 식탁에 두고 가자.');
  await K.drag(bsk,tbl,'간식 바구니를 끌어다 통나무 위에 올려요',async()=>{bsk.style.transition='none';bsk.style.translate='-50% 0';Object.assign(bsk.style,{left:'84%',bottom:'12%'});S.pop()});
  K.acts().sol.classList.add('cnout');K.acts().sal.classList.add('cnout');await K.sleep(900);
  // 아기 곰
  let bush,bear;await K.shot('camp',w=>{CBG.camp(w);K.bg('⛺',{x:44,y:22,s:30,z:2});K.em('🧺',{x:80,y:12,s:13});K.bg('🪵',{x:80,y:2,s:14,z:3});bear=K.em('🐻',{x:16,y:10,s:16,z:2});bear.style.opacity=0;const b=E('img','cne cnprop',null,w,{left:'2%',bottom:'6%',width:'30%',zIndex:6});b.src=SP.bush;b.alt='';bush=b},'in');
  bush.classList.add('cnstirL');c.after(()=>bush.classList.remove('cnstirL'),400);
  await K.tap(bush,'부스럭! 누가 왔어요. 덤불을 톡 눌러 보세요',1,async()=>{bear.style.opacity=1;Object.assign(bear.style,{left:'40%',bottom:'10%',fontSize:K.h*.2+'px',zIndex:7});S.squeak();await K.sleep(900)});
  K.tell('아기 곰이에요! 킁킁, 간식 냄새를 맡았나 봐요');await K.sleep(2200);
  Object.assign(bear.style,{left:'76%'});await K.sleep(700);const mess=[['🍌',30,6],['🥫',56,4],['🧻',16,12]].map(([e,x,y])=>{const p=K.em(e,{x:80,y:14,s:9,z:12});c.after(()=>Object.assign(p.style,{left:x+'%',bottom:y+'%',rotate:R(-60,60)+'deg'}),60);return p});S.boing();noise(0,.4,.2,800);await K.sleep(1200);
  // 돌아온 친구들
  K.actor('sal','wow',{x:14,y:8,h:44,z:9}).classList.add('cnin');K.actor('sol','wow',{x:32,y:8,h:48,z:9}).classList.add('cnin');
  await K.say('sal','헉! 솔아, 저기 곰이야! 어떡하지?');
  await K.say('sol','가만히 봐. 무서운 곰이 아니라 배가 고픈 아기 곰이야.','think');
  const ap=K.em('🍎',{x:50,y:40,s:11,z:9});await K.drag(ap,bear,'사과를 끌어다 아기 곰에게 줘요',async()=>{ap.style.visibility='hidden';S.yum();const q=cen(bear);fx(q.x,q.y-40,'💗',50);bear.classList.add('cnbop');await K.sleep(500)});
  await K.say('sol','곰 친구야, 캠핑장을 어지럽히면 안 돼. 같이 치우면 맛있는 걸 더 줄게!','point');
  {const bk=K.em('🧺',{x:60,y:34,s:14,z:11}),nm=['바나나','통조림','휴지'];for(let i=0;i<3;i++)await K.drag(mess[i],bk,`${josa(nm[i],'을','를')} 끌어다 바구니에 담아요`,async()=>{mess[i].style.visibility='hidden';S.pop();bear.classList.remove('cnbop');void bear.offsetWidth;bear.classList.add('cnbop')})}
  S.cheer();
  // 모닥불
  let fire,mm;await K.shot('camp night',w=>{CBG.camp(w);K.actor('sol','happy',{x:18,y:10,h:48});K.actor('sal','happy',{x:82,y:10,h:44});K.em('🐻',{x:50,y:34,s:16,z:2});K.bg('🪵',{x:50,y:6,s:16,z:5});fire=K.em('🔥',{x:50,y:12,s:4,z:6});mm=K.em('🍡',{x:84,y:60,s:11,z:9})},'out');
  await K.hold(fire,'장작을 꾹~ 누르고 있으면 모닥불이 타올라요',2400,p=>{fire.style.fontSize=K.h*(4+p*16)/100+'px';if(Math.random()<.2)noise(0,.1,.04,3000)});S.ding();
  await K.drag(mm,fire,'꼬치를 끌어다 모닥불에 구워요',async()=>{mm.style.transition='none';mm.style.translate='-50% 0';Object.assign(mm.style,{left:'60%',bottom:'30%'});noise(0,.6,.05,4000);await K.sleep(900)});
  await K.say('sal','우와, 정말 착한 곰이네! 약속한 꿀빵도 같이 먹자!','yay');
  await K.say('sol','{야}, 친구를 도와주면 이렇게 새 친구가 생겨!','thumb');K.end('즐거운 캠핑!')}

// ===== 5화. 말썽꾸러기 강아지 뭉치 =====
async function ep_puppy(c){const K=cine(c);let pup,bk;const bark=()=>{try{voice('puppy')}catch(e){}};
  await K.shot('living',w=>{CBG.living(w);K.actor('sol','happy',{x:24,y:10,h:54});K.actor('byeol','yay',{x:76,y:10,h:44});bk=K.em('🧺',{x:50,y:6,s:20});pup=K.em('🐕',{x:50,y:12,s:11,z:5})},'out');
  await K.who();
  await K.say('sol','와, 드디어 우리 집에 강아지가 생겼어! 이름은 뭉치로 하자!','jump');
  await K.tap(bk,'바구니를 톡 눌러 뭉치를 불러 봐요',1,async()=>{pup.style.bottom='30%';pup.style.fontSize=K.h*.18+'px';bark();await K.sleep(700)});
  await K.say('byeol','뭉치야, 안녕! 우리 사이좋게 지내자!');
  // 말썽: 뛰어다니는 뭉치 잡기 (움직이는 대상 누르기)
  let fl=[];await K.shot('living',w=>{CBG.living(w);K.actor('bang','wow',{x:16,y:10,h:46});K.actor('dwi','cry',{x:84,y:10,h:44});K.bg('🛋️',{x:50,y:14,s:40,z:2});pup=K.em('🐕',{x:50,y:6,s:16,z:8});K.em('📕',{x:50,y:22,s:7,z:9}).classList.add('cnride');pup.classList.add('cnride');
    fl=[[20,40],[60,52],[78,34]].map(([x,y])=>K.em('☁️',{x,y,s:8,z:7}))},'left');K.shake();bark();
  await K.say('bang','으악! 내 소중한 그림책을 물고 도망가! 솔아, 뭉치 좀 말려 봐!');
  await K.say('dwi','내 소시지 빵도 뭉치가 다 먹어 버렸어!');
  await K.tap(pup,'이리저리 뛰는 뭉치를 톡! 세 번 잡아 봐요',3,async i=>{bark();K.shake();await K.sleep(350)});pup.classList.remove('cnride');
  const cu=K.el('cnprop cnmark','',{left:'36%',bottom:'30%',width:'28%',height:'16%'});
  for(let i=0;i<3;i++)await K.drag(fl[i],cu,i?'솜을 하나 더 끌어다 넣어요':'쿠션 솜이 다 빠졌어요. 끌어다 소파에 다시 넣어요',async()=>{fl[i].style.visibility='hidden';S.pop()});cu.remove();
  K.actor('sol','think',{x:50,y:2,h:40,z:9}).classList.add('cnin');await K.say('sol','이대로 두면 집이 남아나질 않겠어. 뭉치를 착한 강아지로 훈련시켜야겠다!');
  // 훈련
  let bis,up,paw,ball,far;await K.shot('yard',w=>{CBG.yard(w,{hx:50,hw:50,tx:-8,bx:82});K.actor('sol','point',{x:22,y:14,h:54});K.actor('byeol','happy',{x:88,y:16,h:36});pup=K.em('🐕',{x:56,y:10,s:22,z:5});up=K.el('cnprop cnmark','',{left:'46%',bottom:'44%',width:'20%',height:'14%'});bis=K.em('🦴',{x:22,y:4,s:10,z:8})},'out');
  await K.say('sol','자, 뭉치. 앉아!');bark();await K.say('byeol','어? 고개만 갸웃거려.');
  await K.drag(bis,up,'과자를 끌어서 뭉치 머리 위로 높이 들어 봐요',async()=>{up.style.visibility='hidden';pup.classList.add('cnsit');S.ding();await K.sleep(600)});
  await K.say('sol','옳지! 잘했어! 이번엔, 손!','thumb');
  paw=K.el('cnprop cnmark','',{left:'42%',bottom:'8%',width:'14%',height:'12%',borderRadius:'50%'});
  await K.hold(paw,'뭉치 앞발을 꾹~ 잡고 악수해요',1600,p=>{pup.style.rotate=-p*10+'deg'});paw.remove();pup.style.rotate='0deg';bark();{const q=cen(pup);for(let j=0;j<4;j++)fx(q.x+R(-50,50),q.y-R(20,80),'💗',36)}
  await K.say('byeol','와아! 성공했다!','yay');
  await K.stir(pup,K.em('🖐️',{x:80,y:40,s:10,z:9}),'잘했다고 뭉치 머리를 쓰다듬어 줘요',p=>{pup.classList.toggle('cnstirL',Math.floor(p*10)%2==0);if(Math.random()<.1){const q=cen(pup);fx(q.x+R(-30,30),q.y-40,'💗',30)}});pup.classList.remove('cnstirL');
  ball=K.em('⚽',{x:22,y:4,s:10,z:8});far=K.el('cnprop cnmark','',{left:'74%',bottom:'6%',width:'20%',height:'14%'});
  await K.drag(ball,far,'공을 끌어서 멀리 던져 줘요',async()=>{far.remove();pup.classList.remove('cnsit');Object.assign(pup.style,{left:'80%'});await K.sleep(700);ball.style.visibility='hidden';Object.assign(pup.style,{left:'40%'});bark();await K.sleep(700)});
  await K.say('sol','뭉치야, 이제 물건 물어뜯지 말고 우리랑 공놀이하면서 신나게 놀자!','jump');K.end('뭉치는 착한 강아지!')}
// ===== 7화. 오싹오싹 유령의 집 =====
async function ep_ghost(c){const K=cine(c);
  let h1,h2;await K.shot('dusk',w=>{K.bg('🌕',{x:82,y:70,s:16});K.bg('🏚️',{x:76,y:30,s:36});K.actor('sol','idle',{x:20,y:8,h:50});K.actor('byeol','front',{x:42,y:8,h:40});K.actor('dwi','happy',{x:62,y:8,h:38});K.actor('ppi','happy',{x:82,y:6,h:34});K.em('🎃',{x:62,y:4,s:8,z:7});h1=K.em('🎩',{x:8,y:4,s:10,z:8});h2=K.em('🧹',{x:94,y:44,s:10,z:8})},'out');
  await K.who();
  await K.say('dwi','오늘은 변장하고 사탕 받으러 가는 날이야! 빨리 돌자!');
  await K.drag(h1,K.acts().sol,'모자를 끌어다 솔이에게 씌워서 변장시켜 줘요',async()=>{h1.style.transition='none';h1.style.translate='-50% 0';Object.assign(h1.style,{left:'20%',bottom:'53%',zIndex:5});S.pop()});
  await K.drag(h2,K.acts().byeol,'마녀 빗자루를 끌어다 별이에게 줘요',async()=>{h2.style.transition='none';h2.style.translate='-50% 0';Object.assign(h2.style,{left:'50%',bottom:'14%',zIndex:5});S.pop()});
  await K.say('ppi','우와, 저기 언덕 위 낡은 집 봐! 진짜 유령의 집 같아. 초인종 눌러 보자!');
  // 어두운 현관: 손전등으로 초인종 찾기
  let bell,door;await K.shot('porch',w=>{door=K.el('cnprop cndoor','',{left:'32%',bottom:'14%',width:'36%',height:'62%'});bell=K.em('🔔',{x:80,y:46,s:9,z:5});K.actor('sol','wait',{x:16,y:2,h:36,z:6});K.actor('byeol','front',{x:34,y:0,h:30,z:6})},'in');noise(0,1.5,.04,400);
  await K.torch(bell,'깜깜해요! 손전등을 움직여서 초인종을 찾아봐요');
  await K.hold(bell,'찾았다! 초인종을 꾹~ 눌러요',1200,p=>{bell.style.rotate=Math.sin(p*20)*14+'deg'});tone(660,0,.5,'sine',.2);tone(520,.5,.7,'sine',.2);bell.style.rotate='0deg';await K.sleep(900);
  door.classList.add('open');const gh=K.em('👻',{x:50,y:26,s:30,z:7});gh.classList.add('cnin');K.shake();tone(220,0,.8,'sine',.15,160);
  await K.say('sol','으아악! 진짜 유령이다!','wow');
  await K.tap(gh,'유령을 톡 눌러 보세요. 누굴까?',1,async()=>{gh.style.opacity=0;K.actor('bu','happy',{x:50,y:16,h:56,z:7}).classList.add('cnin');S.cheer();await K.sleep(600)});
  await K.say('bu','하하하! 깜짝 놀랐지? 나야, 부엉 선생님!');
  await K.say('sol','휴~ 선생님이셨구나! 진짜 유령인 줄 알았어요!','happy');
  await K.say('bu','용감하게 찾아온 꼬마 유령들에게 사탕을 줘야지! 바구니를 내밀어라!');
  // 사탕 담기
  let pk,cs=[];await K.shot('dusk',w=>{K.bg('🌕',{x:82,y:70,s:16});K.actor('bu','happy',{x:26,y:14,h:52});K.actor('sol','happy',{x:66,y:10,h:46});K.actor('byeol','yay',{x:88,y:10,h:38});pk=K.em('🎃',{x:74,y:2,s:18,z:8});cs=[['🍬',10,6],['🍫',26,2],['🍭',42,6],['🍬',18,22]].map(([e,x,y])=>K.em(e,{x,y,s:9,z:9}))},'out');
  for(let i=0;i<4;i++)await K.drag(cs[i],pk,i?'하나 더! 사탕을 호박 바구니에 담아요':'사탕을 끌어다 호박 바구니에 담아요',async()=>{cs[i].style.visibility='hidden';S.pop();pk.classList.remove('cnbop');void pk.offsetWidth;pk.classList.add('cnbop')});
  await K.say('byeol','와아! 감사합니다!','yay');await K.say('sol','{야}, 용감하게 같이 가 줘서 고마워! 사탕 나눠 먹자!','thumb');K.end('사탕 모험 성공!')}
// ===== 9화. 두근두근 새 학교 첫날 =====
async function ep_school(c){const K=cine(c);
  let bag;await K.shot('yard',w=>{E('div','cne cncl',null,w,{left:'10%',top:'8%'});K.bg('🏫',{x:58,y:30,s:56});K.actor('sol','wait',{x:22,y:8,h:52});bag=K.em('🎒',{x:84,y:6,s:14,z:8})},'out');
  await K.who();
  await K.say('sol','오늘은 새 학교에 가는 첫날이야. 조금 떨리네… 새 친구들이랑 잘 지낼 수 있을까?');
  await K.drag(bag,K.acts().sol,'책가방을 끌어다 솔이에게 메어 줘요',async()=>{bag.style.transition='none';bag.style.translate='-50% 0';Object.assign(bag.style,{left:'30%',bottom:'22%',fontSize:K.h*.1+'px',zIndex:2});S.pop()});
  await K.tap(K.acts().sol,'솔이 힘내! 솔이를 톡톡톡 눌러 응원해 줘요',3,async()=>{const q=cen(K.acts().sol);fx(q.x+R(-40,40),q.y-60,'💗',40);tone(700+R(0,300),0,.1,'triangle',.1);await K.sleep(250)});
  await K.say('sol','좋아, 용기가 났어! 들어가자!','jump');
  // 교실
  let seat;await K.shot('class',w=>{E('div','cne cnboard','안녕!',w);K.actor('bu','happy',{x:16,y:26,h:44});K.actor('sol','idle',{x:40,y:22,h:44,z:4});K.actor('ppi','happy',{x:62,y:4,h:30,z:6});K.actor('bang','happy',{x:82,y:6,h:32,z:6});K.actor('dwi','happy',{x:96,y:2,h:30,z:6});E('div','cne cndesk',null,w);seat=K.el('cnprop cnmark','',{left:'40%',bottom:'4%',width:'16%',height:'20%',zIndex:7})},'in');
  await K.say('bu','얘들아, 오늘 새 친구가 왔어요. 인사해 볼까?');
  {const a=K.em('👋',{x:30,y:66,s:14,z:9}),b=K.em('💗',{x:54,y:66,s:14,z:9});const ch=await K.choose([a,b],'어떻게 인사할까요? 손 흔들기, 아니면 하트? 하나를 골라요');a.remove();b.remove();K.pose('sol',ch?'happy':'hi')}
  await K.say('sol','안녕! 나는 오늘 처음 온 솔이라고 해. 다 같이 사이좋게 지내고 싶어!');
  await K.say('ppi','우와, 반가워! 내 옆자리 비었는데 여기 앉아!','yay');
  await K.drag(K.acts().sol,seat,'솔이를 끌어다 빈자리에 앉혀 줘요',async()=>{const a=K.acts().sol;a.style.transition='none';a.style.translate='-50% 0';Object.assign(a.style,{left:'48%',bottom:'4%',height:'32%',zIndex:6});seat.remove();S.ding()});
  await K.say('bang','학교 안내가 필요하면 언제든 나한테 물어봐.');await K.say('dwi','점심 메뉴는 내가 다 알려 줄게!');
  // 운동장 공놀이: 날아오는 공 받기
  let ball;await K.shot('yard',w=>{CBG.yard(w,{hx:-20,hw:44,tx:70});K.actor('sal','happy',{x:82,y:14,h:44});K.actor('sol','happy',{x:20,y:12,h:50});ball=K.em('⚽',{x:50,y:40,s:12,z:8})},'out');
  await K.say('sal','솔아, 이쪽이야! 공 받아!');ball.classList.add('cnball2');
  await K.tap(ball,'통통 튀는 공을 톡! 세 번 받아 봐요',3,async()=>{S.pop();const q=cen(ball);fx(q.x,q.y,'⭐',44);await K.sleep(200)});ball.classList.remove('cnball2');
  await K.drag(ball,K.acts().sal,'이번엔 공을 끌어서 살랑이에게 던져 줘요',async()=>{ball.style.visibility='hidden';K.pose('sal','yay');S.cheer()});
  await K.say('sol','새 학교에 오길 정말 잘했어! 새 친구들이 최고야!','jump');K.end('새 친구가 생겼어요!')}
// ===== 10화. 시간 여행! 티라노사우루스 =====
async function ep_dino(c){const K=cine(c);
  let mc,btn;const machine=w=>{mc=K.el('cnprop cnmachine','<i></i><i></i><i></i><b></b>',{left:'30%',bottom:'12%',width:'40%',height:'58%'})};
  await K.shot('lab',w=>{machine(w);btn=K.el('cnprop cnred','',{left:'44%',bottom:'24%',width:'12%'});K.actor('bang','happy',{x:14,y:8,h:44});K.actor('ppi','happy',{x:84,y:6,h:36});K.actor('sol','wow',{x:96,y:10,h:40,z:2})},'out');
  await K.who();
  await K.say('bang','드디어 완성했어! 옛날 어느 때로든 갈 수 있는 시간 여행 기계야!');
  await K.say('ppi','이 빨간 단추는 뭐야? 누르면 어떻게 돼?');
  await K.tap(btn,'빨간 단추를 톡 눌러 볼까요?',1,async()=>{btn.classList.add('cnpress');mc.classList.add('on');for(let i=0;i<8;i++){tone(300+i*120,0,.1,'sawtooth',.08);await K.sleep(120)}});
  await K.say('bang','안 돼, 삐삐! 그건 공룡 시대로 가는 단추라고!','wow');
  {const fl=E('div','cne cnflash',null,K.v);noise(0,.8,.2,2000);await K.sleep(900);fl.remove()}
  // 정글
  let rex,cd;await K.shot('dream dino',w=>{K.bg('🌋',{x:16,y:36,s:40});K.bg('🌴',{x:92,y:24,s:36});K.bg('🌿',{x:6,y:6,s:20});K.actor('sol','wow',{x:20,y:8,h:44,z:6});K.actor('byeol','front',{x:40,y:6,h:36,z:6});K.actor('ppi','wow',{x:8,y:4,h:30,z:6})},'out');
  await K.say('byeol','오빠, 여기가 어디야? 나무가 엄청 커!');
  for(let i=0;i<3;i++){K.shake();tone(70,0,.3,'sine',.3,50);await K.sleep(700)}
  rex=K.em('🦖',{x:120,y:14,s:56,z:4});await K.sleep(60);rex.style.left='74%';await K.sleep(900);
  await K.say('byeol','진짜 티라노사우루스야!','front');
  await K.say('sol','쉿, 조용히! 가만히 있자.');
  cd=K.em('🍬',{x:14,y:2,s:9,z:9});cd.classList.add('cnbop');S.pop();
  K.tell('어? 삐삐 주머니에서 사탕이 떨어졌어요. 공룡이 킁킁 냄새를 맡아요');await K.sleep(2400);
  await K.drag(cd,rex,'사탕을 끌어다 공룡에게 줘 볼까요?',async()=>{cd.style.visibility='hidden';S.yum();rex.classList.add('cnwag');const q=cen(rex);for(let j=0;j<4;j++)fx(q.x+R(-60,60),q.y-R(20,90),'💗',40);await K.sleep(700)});
  await K.say('ppi','어? 무서운 공룡이 아니라 사탕을 좋아하는 순한 공룡이잖아!','yay');
  await K.stir(rex,K.em('🖐️',{x:40,y:54,s:10,z:9}),'공룡 머리를 살살 쓰다듬어 줘요',p=>{if(Math.random()<.12){const q=cen(rex);fx(q.x+R(-50,50),q.y-60,'✨',34);tone(200+p*200,0,.15,'sine',.08)}});
  // 돌아가기
  let lv2;await K.shot('dream dino',w=>{K.bg('🌋',{x:16,y:36,s:40});machine(w);lv2=K.el('cnprop cnblue','',{left:'44%',bottom:'24%',width:'12%'});K.actor('bang','happy',{x:14,y:8,h:42});K.em('🦖',{x:86,y:10,s:36,z:2}).classList.add('cnwag')},'in');
  await K.say('bang','이제 집으로 돌아가자! 파란 단추로 기계에 힘을 모아야 해.');
  await K.hold(lv2,'파란 단추를 꾹~ 눌러 기계에 힘을 채워요',2400,p=>{mc.classList.add('on');mc.style.setProperty('--p',p);if(Math.random()<.2)tone(300+p*900,0,.08,'square',.06)});
  {const fl=E('div','cne cnflash',null,K.v);noise(0,.8,.2,2000);await K.sleep(900);fl.remove()}
  await K.shot('lab',w=>{machine(w);K.actor('bang','happy',{x:12,y:8,h:42});K.actor('sol','happy',{x:36,y:4,h:44,z:7});K.actor('byeol','yay',{x:64,y:4,h:36,z:7});K.actor('ppi','yay',{x:88,y:6,h:34})},'out');S.cheer();
  await K.say('sol','세상에, 진짜 공룡을 만나고 오다니! 이건 우리만의 특급 비밀이야!','jump');
  await K.say('byeol','{야}도 비밀 약속!','yay');K.end('공룡 시간 여행 성공!')}
