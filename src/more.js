// ---------- 동물 돌보기·농장 (단계형) ----------
const voice=k=>({puppy:()=>{tone(300,0,.09,'square',.12,200);tone(300,.16,.09,'square',.12,200)},kitty:()=>tone(750,0,.4,'sine',.2,480),chick:()=>{tone(1800,0,.07,'sine',.15,2200);tone(1900,.12,.07,'sine',.15,2300)},bear:()=>tone(140,0,.4,'sawtooth',.1,90),bunny:()=>S.squeak()}[k])();
function animals(c){room('linear-gradient(#cdefff 0 55%,#a6e28d 55%)');const pets=shuf(['puppy','kitty','bunny','bear','chick']).slice(0,3),items=['🦴','🥕','💧','🧼','⚽','🧸'],set=sbar(pets.map(()=>'🐾'));let pi=0,n=0,want=null;
  const holder=E('div','pet'),bub=E('div','want','',holder),tr=E('div','tray');
  const ask=()=>{want=items[RI(items.length)];bub.textContent=want;bub.style.display='grid';tr.querySelectorAll('.it').forEach(x=>x.classList.toggle('hl',x.textContent===want))};
  const show=()=>{set(pi);holder.querySelector('svg')?.remove();holder.insertAdjacentHTML('afterbegin',friend(pets[pi]));holder.classList.remove('pop2');void holder.offsetWidth;holder.classList.add('pop2');n=0;holder.querySelector('.pname')?.remove();E('div','pname',CAST[pets[pi]],holder);setTip(`${ga(CAST[pets[pi]])} 원하는 걸 줘요`);voice(pets[pi]);ask()};
  items.forEach(f=>{const it=E('div','it',f,tr);tdrag(it,f,{ok:()=>!holder.busy,fly:()=>cen(holder),drop:p=>{if(!inR(p,holder,20))return false;if(f!==want){S.boing();return true}
    holder.busy=1;bub.style.display='none';voice(pets[pi]);const q=cen(holder);fx(q.x,q.y-60,'💗',60);if(f==='🧼'||f==='💧')for(let j=0;j<8;j++)fx(q.x+R(-80,80),q.y+R(-80,80),f==='🧼'?'🫧':'💦',40);
    holder.classList.remove('pop2');holder.classList.add('hop');
    c.after(()=>{holder.classList.remove('hop');holder.busy=0;S.ding();if(++n>=3){pi++;if(pi>=pets.length){set(pi);tr.remove();bub.remove();win('동물 친구들이 행복해요!',c)}else show()}else ask()},950);return true}})});
  holder.onclick=()=>voice(pets[pi]);show()}
function farm(c){const rm=room('linear-gradient(#cdefff 0 40%,#a6e28d 40% 56%,#9a6a42 56%)'),sun=rm.querySelector('.sun'),bk=E('div','spr','🧺',stage,{left:'90%',top:'47%',fontSize:'min(16vmin,96px)'});
  const set=sbar(['🌰','💧','☀️','🥕']),V=shuf(['🥕','🥔','🧅','🥬','🍠','🍅','🌽','🍓']).slice(0,6),holes=[],TIPS=['구멍을 눌러 씨앗을 심어요','물을 쓱쓱 뿌려 줘요','햇님을 톡톡 눌러요','다 자란 채소를 뽑아요'];let ph=0,n=0;
  const go=k=>{ph=k;n=0;set(k);setTip(TIPS[k]);if(k==2)sun.classList.add('rdy')};
  V.forEach((v,i)=>{const h=E('button','hole todo','',stage,{left:(18+(i%3)*28)+'%',top:(i<3?70:88)+'%'});h.st=0;holes.push(h);
    h.onclick=()=>{if(ph==0&&h.st==0){h.st=1;h.textContent='🌰';h.classList.remove('todo');S.pop();if(++n==6)go(1)}
      else if(ph==3&&h.st==3){h.st=4;h.classList.remove('todo');S.pop();const p=cen(h),g=E('div','ghost back',v,document.body,{left:p.x+'px',top:p.y+'px'});h.textContent='';const b=cen(bk);requestAnimationFrame(()=>{g.style.left=b.x+'px';g.style.top=b.y+'px'});c.after(()=>{g.remove();S.ding();if(++n==6)win('바구니 가득 수확했어요!',c)},350)}}});
  const can=E('div','ghost','🚿',document.body,{display:'none'});c.stops.push(()=>can.remove());
  rub(stage,p=>{if(ph!=1)return;can.style.display='block';can.style.left=p.x+'px';can.style.top=(p.y-50)+'px';if(Math.random()<.2)S.splash();if(Math.random()<.4)fx(p.x+R(-20,20),p.y,'💧',26);
    holes.forEach(h=>{if(h.st==1&&dst(p,cen(h))<rc(h).width){h.w=(h.w||0)+1;if(h.w>6){h.st=2;h.textContent='🌱';S.pop();if(++n==6){can.remove();go(2)}}}})},c);
  sun.style.cursor='pointer';sun.onpointerdown=()=>{if(ph!=2)return;n++;tone(660+n*110,0,.2,'triangle');const p=cen(sun);fx(p.x,p.y,'✨',60);holes.forEach(h=>h.style.scale=1+n*.15);
    if(n>=3){sun.classList.remove('rdy');holes.forEach(h=>{h.st=3;h.textContent=V[holes.indexOf(h)];h.style.scale='';h.classList.add('todo')});S.ding();go(3)}};
  go(0)}
// ---------- 로켓 발사·그림 그리기·물고기 밥 주기 ----------
function rocket(c){room('linear-gradient(#1b1f4a,#3b2f6e 70%,#6a5acd)');for(let i=0;i<30;i++)E('div','star','★',stage,{left:R(2,98)+'%',top:R(14,90)+'%',fontSize:R(10,24)+'px',animationDelay:R(0,1.6)+'s'});
  const set=sbar(['⛽','🔢','🚀','⭐']),pad=E('div','',null,stage,{position:'absolute',left:'50%',top:'73.5%',translate:'-50% -50%',width:'min(46vmin,280px)',aspectRatio:'351/129',background:`url(${SP.p_pad}) center/100% 100%`,zIndex:4}),rk=E('div','spr','🚀',stage,{left:'50%',top:'65%',fontSize:'min(30vmin,180px)',transition:'top 2.4s cubic-bezier(.6,0,.9,.5)',zIndex:5});
  set(0);setTip('버튼을 꾹 눌러 연료를 넣어요');const mt=E('div','mt rkmt','<i></i>',stage,{left:'25%',right:'25%',bottom:'auto',top:'216px'}),bt=E('button','big rkbt','⛽ 꾹!',stage,{bottom:'4%'});bt.dataset.ht='hold';
  let p=0,dn=false,ph=0;bt.onpointerdown=()=>dn=true;const up=()=>dn=false;addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up));
  c.every(()=>{if(ph!=0||!dn)return;p+=.05;mt.firstChild.style.width=Math.min(100,p*100)+'%';tone(200+p*400,0,.09,'sine',.1);if(p>=1){ph=1;bt.remove();mt.remove();S.ding();count()}},100);
  const count=()=>{set(1);setTip('3, 2, 1! 차례로 눌러요');let k=3;[3,2,1].forEach((v,j)=>{const b=E('button','nb'+(v==3?' todo':''),v,stage,{left:(30+j*20)+'%',top:'36%',width:'min(18vmin,110px)',height:'min(18vmin,110px)',background:COLS[j]});
    b.onpointerdown=()=>{if(v!==k){S.boing();return}say(NUMS[v-1]);S.drum();b.remove();k--;const nx=[...stage.querySelectorAll('.nb')].find(x=>+x.textContent===k);nx&&nx.classList.add('todo');if(k==0)launch()}})};
  const launch=()=>{ph=2;set(2);setTip('발사!');noise(0,2.2,.3,200);tone(80,0,2.2,'sawtooth',.15,300);rk.style.top='-30%';pad.style.transition='top 2s';pad.style.top='120%';c.every(()=>{if(ph!=2)return;const q=cen(rk);fx(q.x+R(-20,20),q.y+60,'🔥',40)},120);c.after(space,2500)};
  const space=()=>{ph=3;set(3);setTip('별을 모두 모아요');rk.style.transition='top 1.2s ease-out';rk.style.top='62%';E('div','spr','🌙',stage,{left:'84%',top:'34%',fontSize:'min(22vmin,130px)'});let k=0;
    for(let i=0;i<6;i++){const s=E('button','spr todo','⭐',stage,{left:R(10,70)+'%',top:R(34,84)+'%',fontSize:'min(12vmin,70px)',zIndex:6});s.onpointerdown=()=>{s.remove();S.ding();const q=cen(rk);fx(q.x,q.y,'✨',50);if(++k==6){rk.style.transition='left 1.2s,top 1.2s';rk.style.left='78%';rk.style.top='40%';c.after(()=>win('달나라 도착!',c),1300)}}}}}
function draw(c){room('#fff5fa');setTip('손가락으로 그림을 그려요');const LD=W()>H(),w=LD?Math.min(W()*.72,(H()-(H()<560?96:230))*1.9):W()*.95,h=LD?Math.min(w/1.5,H()-(H()<560?172:250)):Math.min(w*1.25,H()-330),cv=E('canvas','',null,stage,{position:'absolute',left:'50%',top:LD?(H()<560?84:120)+'px':'126px',translate:'-50% 0',borderRadius:'24px',background:'#fff',boxShadow:'0 8px 0 #e8c6d8,0 0 0 6px #fff',touchAction:'none',width:w+'px',height:h+'px'});
  cv.width=w*2;cv.height=h*2;const x=cv.getContext('2d');x.scale(2,2);x.lineCap=x.lineJoin='round';x.textAlign='center';x.textBaseline='middle';let col='#ff6fa8',sz=10,stamp=null,last=null,n=0;const hist=[];
  const pos=e=>{const r=rc(cv);return{x:e.clientX-r.left,y:e.clientY-r.top}};
  cv.onpointerdown=e=>{if(!e.isPrimary)return;hist.push(x.getImageData(0,0,cv.width,cv.height));if(hist.length>6)hist.shift();const p=pos(e);n++;if(stamp){x.font='56px serif';x.fillText(stamp,p.x,p.y);S.pop();return}last=p;x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,sz/2,0,7);x.fill()};
  cv.onpointermove=e=>{if(!last||!e.isPrimary)return;const p=pos(e);x.strokeStyle=col;x.lineWidth=sz;x.beginPath();x.moveTo(last.x,last.y);x.lineTo(p.x,p.y);x.stroke();last=p};
  const up=()=>last=null;addEventListener('pointerup',up);c.stops.push(()=>removeEventListener('pointerup',up));
  const pal=E('div','cpal'),bs=[],pick=b=>bs.forEach(y=>y.classList.toggle('sel',y===b));
  ['#ff6fa8','#ff5b5b','#ff9f43','#ffd23f','#4fd1a0','#5bc0ff','#a58bff','#8a5a36','#9aa3b5','#141414'].forEach(v=>{const b=E('button','',null,pal,{background:v});bs.push(b);b.onclick=()=>{S.tap();col=v;sz=10;stamp=null;pick(b)}});
  const er=E('button','it','🧽',pal,{width:'min(11vmin,58px)',height:'min(11vmin,58px)',fontSize:'min(7vmin,34px)'});bs.push(er);er.onclick=()=>{S.tap();col='#fff';sz=34;stamp=null;pick(er)};
  ['⭐','💗','🌸','🦋'].forEach(e=>{const b=E('button','it',e,pal,{width:'min(11vmin,58px)',height:'min(11vmin,58px)',fontSize:'min(7vmin,34px)'});bs.push(b);b.onclick=()=>{S.tap();stamp=e;pick(b)}});bs[0].classList.add('sel');
  const ub=E('button','tb cb','↩️',$('tr'));ub.onclick=()=>{const i=hist.pop();if(i){x.putImageData(i,0,0);S.tap()}};
  const ok=E('button','tb','완성!',$('tr'),{fontSize:'22px'});ok.onclick=()=>{if(n<3){say('그림을 더 그려 봐요');return}win('멋진 그림이에요!',c)}}
function fishfeed(c){E('div','sea');const t=setTip('물을 톡 눌러 밥을 줘요'),fs=[],food=[],goal=12+3*lv('fishfeed',2);let n=0,idle=2;const jar=E('div','ffj','🫙',stage,{left:'50%',top:W()>H()?'44%':'32%'}),hd=E('div','ffh','👆',stage,{left:'52%',top:W()>H()?'62%':'46%',display:'none'});
  ['🐠','🐟','🐡','🐠','🐟'].forEach((e,i)=>{const f=E('div','spr',e,stage,{fontSize:'min(19vmin,120px)',zIndex:3,pointerEvents:'none'});f.x=R(10,90);f.y=R(35,85);f.v=R(.12,.25)*(i%2?1:-1);f.s=1;f.dr=1;fs.push(f)});
  for(let i=0;i<0;i++)E('div','spr',['🌿','🪸','🪨'][RI(3)],stage,{left:R(4,96)+'%',top:R(86,94)+'%',fontSize:R(50,90)+'px',zIndex:2,pointerEvents:'none'});
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('#top')||food.length>9||c.won)return;idle=0;hd.style.display='none';const q=stage.getBoundingClientRect(),px=(e.clientX-q.left)/W()*100,py=Math.max(26,Math.min(80,(e.clientY-q.top)/H()*100));jar.style.left=px+'%';jar.style.top=py-6+'%';jar.classList.remove('shk');void jar.offsetWidth;jar.classList.add('shk');S.pop();for(let i=0;i<3;i++)c.after(()=>{const p=E('i','ffd',null,stage);p.x=px+R(-4,4);p.y=py+3;food.push(p)},140+i*110)});c.every(()=>{if(++idle>=4&&!c.won){hd.style.display='block'}},1000);
  c.loop(d=>{food.forEach(p=>{p.y=Math.min(92,p.y+.12*d);p.style.left=p.x+'%';p.style.top=p.y+'%'});
    fs.forEach(f=>{let tg=null,bd=1e9;food.forEach(p=>{const q=Math.hypot((p.x-f.x)*W()/100,(p.y-f.y)*H()/100);if(q<bd){bd=q;tg=p}});
      if(tg){const dx=tg.x-f.x,dy=tg.y-f.y,l=Math.hypot(dx,dy)||1;f.x+=dx/l*.5*d;f.y+=dy/l*.5*d;f.dr=dx>0?-1:1;
        if(bd<40&&food.includes(tg)){food.splice(food.indexOf(tg),1);tg.remove();f.s=Math.min(2,f.s+.1);S.gulp();const q=cen(f);fx(q.x,q.y-30,'💗',36);n++;t.textContent=`냠냠 ${n}번!`;if(n>=goal)win('물고기들이 배불러요!',c)}}
      else{f.x+=f.v*d;if(f.x<6||f.x>94)f.v*=-1;f.dr=f.v>0?-1:1}
      f.style.left=f.x+'%';f.style.top=f.y+'%';f.style.transform=`translate(-50%,-50%) scale(${f.dr*f.s},${f.s})`})})}
