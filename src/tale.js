// ---------- 피아노 ----------
function instr(c){room('linear-gradient(#fff6d6,#ffe1ef)');setTip('피아노를 쳐요. 노래를 골라 따라 쳐도 좋아요');const WK=['C4','D4','E4','F4','G4','A4','B4','C5','D5','E5'],NM=['도','레','미','파','솔','라','시','도','레','미'],COLK=['#ff5b5b','#ff9f43','#ffd23f','#4fd1a0','#5bc0ff','#5b7cff','#a58bff','#ff5b5b','#ff9f43','#ffd23f'],BK={0:277,1:311,3:370,4:415,5:466,7:554,8:622};
  const mb=baby();Object.assign(mb.style,{left:'50%',top:'33%',width:'min(22vmin,150px)'});
  const pn=E('div','piano'),keys=WK.map((n,i)=>E('div','wk',`<i style="background:${COLK[i]}">${NM[i]}</i>`,pn));Object.keys(BK).forEach(i=>{E('div','bk',null,pn,{left:`calc(${(+i+1)*10}% - 3.2%)`}).f=BK[i]});let song=null,k=0;
  const ptone=f=>{tone(f,0,1.3,'triangle',.3);tone(f*2,0,.5,'sine',.07);tone(f*3,0,.25,'sine',.025)},hl=()=>keys.forEach((x,i)=>x.classList.toggle('todo',!!song&&i===song[k]));
  const hit=el=>{el.classList.add('dn');setTimeout(()=>el.classList.remove('dn'),160);bob(mb);const i=keys.indexOf(el);if(i<0){ptone(el.f);return}ptone(NT[WK[i]]);const r=rc(el);fx(r.left+r.width/2,r.top-10,'🎵',34);if(song&&i===song[k]){k++;if(k>=song.length){song=null;hl();win('연주 성공! 멋져요',c)}else hl()}};
  const at=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest('.wk,.bk')},cur=new Map,go=e=>{const el=at(e);if(el&&cur.get(e.pointerId)!==el){cur.set(e.pointerId,el);hit(el)}};
  pn.addEventListener('pointerdown',e=>{cur.set(e.pointerId,null);go(e)});pn.addEventListener('pointermove',e=>{if(cur.has(e.pointerId))go(e)});const up=e=>cur.delete(e.pointerId);addEventListener('pointerup',up);addEventListener('pointercancel',up);c.stops.push(()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',up)});
  const row=E('div','songs');[['⭐ 작은별',[0,0,4,4,5,5,4,3,3,2,2,1,1,0]],['✈️ 비행기',[2,1,0,1,2,2,2,1,1,1,2,4,4,2,1,0,1,2,2,2,1,1,2,1,0]],['🦋 나비야',[4,2,2,3,1,1,0,1,2,3,4,4,4]]].forEach(([n,s])=>{const b=E('button','k3 pill c-white',n,row);b.onclick=()=>{S.tap();song=s;k=0;hl();setTip('반짝이는 건반을 눌러요')}})}
// ---------- 이야기 극장: 장면 + 대사 + 따라 하기 ----------
const BG={yard:'yard',room:'room',kitchen:'kitchen',rain:'rain',dark:'dark'},dc=(e,x,y,z)=>`<span class="dc" style="left:${x}%;top:${y}%;font-size:min(${z}vmin,${z*6.4}px)">${e}</span>`;
const DECO={yard:'<i class="sun"></i><i class="cl" style="left:8%;top:17%"></i><i class="cl" style="left:56%;top:25%;scale:.7;animation-delay:-9s"></i>'+dc('🏡',9,47,22)+dc('🌳',93,44,24)+dc('🌼',70,93,7)+dc('🌷',12,91,7)+dc('🌼',42,96,7)+dc('🌷',90,95,7),
 room:'<i class="rwin"></i><i class="rpic"></i><i class="rug"></i>'+dc('🪴',92,52,16)+dc('🧸',8,80,10),kitchen:dc('🧺',8,52,16),
 rain:'<i class="rainfx"></i>'+dc('🌳',92,44,24)+dc('🏡',9,47,22),dark:Array.from({length:22},(_,i)=>`<i class="star" style="left:${(i*37)%97+1}%;top:${(i*53)%60+8}%;font-size:${14+i%3*8}px;animation-delay:${i%5*.3}s">★</i>`).join('')};
const EPS=[
{end:'주스 가게 대성공!',s:[
 {bg:BG.yard,pos:{mong:[30,60,34]},put:[['kite','🪁',78,26,14]],say:['host','{야}, 저기 봐! 하늘에 연이 날고 있어!']},
 {say:['mong','우와, 연이다! 나도 갖고 싶어!'],face:{mong:'yum'}},
 {pos:{bunny:[72,62,26]},face:{mong:''},say:['bunny','솔이야, 주스를 만들어 팔면 어때?']},
 {say:['mong','좋은 생각이야! 같이 만들자!'],del:['kite']},
 {bg:BG.kitchen,pos:{mong:[20,58,28],bunny:[86,60,20]},put:[['lemon','🍋',42,46,16],['jug','🫙',64,56,20]],say:['host','{야}, 레몬을 톡톡 눌러서 즙을 짜 줄래?'],do:['tap','lemon',4,'💦','splash']},
 {put:[['lemon','🍊',42,46,16]],say:['mong','이번엔 오렌지! 꾹꾹!'],do:['tap','lemon',4,'💦','splash']},
 {del:['lemon'],put:[['water','💧',40,44,14]],say:['bunny','물을 끌어다 병에 넣어 줘.'],do:['drag','water','jug']},
 {put:[['sugar','🍯',40,44,14]],say:['mong','달콤한 꿀도 쏙!'],do:['drag','sugar','jug']},
 {say:['host','이제 병을 쓱쓱 문질러서 섞어 줘!'],do:['rub','jug',24,'🌀']},
 {put:[['jug','🍹',64,56,20]],sfx:'cheer',say:['mong','짜잔! 맛있는 주스 완성!'],face:{mong:'yum'}},
 {bg:BG.yard,face:{mong:''},pos:{mong:[20,58,28],bunny:null},del:['jug'],put:[['stand','🏪',46,48,30],['c1','🥤',38,74,11],['c2','🥤',48,74,11],['c3','🥤',58,74,11]],say:['host','짜잔! 우리 주스 가게야. 손님이 오면 {야}, 네가 주스를 건네줘!']},
 {pos:{puppy:[82,64,24]},say:['puppy','뒤뚱 왔어요. 주스 한 잔 주세요!'],do:['drag','c1','puppy']},
 {put:[['coin1','🪙',76,40,9]],sfx:'ding',say:['puppy','꿀꺽꿀꺽, 정말 맛있다!']},
 {pos:{puppy:null,bear:[82,64,24]},say:['bear','살랑이도 한 잔 주세요!'],do:['drag','c2','bear']},
 {put:[['coin2','🪙',84,40,9]],sfx:'ding',say:['bear','시원하고 달콤해!']},
 {pos:{bear:null,kitty:[82,64,24]},say:['kitty','나도 나도!'],do:['drag','c3','kitty']},
 {put:[['coin3','🪙',92,40,9]],sfx:'ding',say:['kitty','최고야, 솔이!']},
 {pos:{kitty:null},say:['host','{야}, 동전을 같이 세어 보자. 톡! 하나!'],do:['tap','coin1',1,'⭐','ding']},
 {say:['host','둘!'],do:['tap','coin2',1,'⭐','ding']},{say:['host','셋!'],do:['tap','coin3',1,'⭐','ding']},
 {del:['coin1','coin2','coin3','stand'],put:[['kite','🪁',60,30,20]],pos:{bunny:[78,62,24]},face:{mong:'yum'},sfx:'cheer',say:['mong','와! 동전으로 연을 샀어! 고마워, 친구들!']},
 {put:[['kite','🪁',64,16,24]],say:['host','{이름} 덕분에 연을 높이높이 날렸어! 정말 고마워!']}]},
{end:'무지개를 찾았어요!',s:[
 {bg:BG.rain,pos:{mong:[26,60,32]},put:[['cl1','🌧️',30,22,18],['cl2','🌧️',70,26,18]],say:['host','{야}, 밖에 비가 주룩주룩 와. 나랑 같이 나가 볼래?']},
 {put:[['coat','🧥',60,74,12],['boots','🥾',78,78,12]],say:['mong','비옷이랑 장화를 신고 나가 볼까?'],do:['drag','coat','mong']},
 {say:['mong','장화도 신어야지!'],do:['drag','boots','mong']},
 {tag:'pud',put:[['p1','💧',50,82,14],['p2','💧',68,86,14],['p3','💧',86,80,14]],say:['mong','물웅덩이다! 첨벙첨벙!'],do:['tap','p1',2,'💦','splash']},
 {do:['tap','p2',2,'💦','splash']},{do:['tap','p3',2,'💦','splash']},
 {pos:{puppy:[76,66,22]},say:['puppy','뒤뚱은 비 오는 날이 제일 좋아!'],face:{mong:'yum'}},
 {face:{mong:''},say:['host','{야}, 네가 골라 줘! 한 번 더 첨벙할까, 무지개를 찾으러 갈까?'],do:['choose',['💦 한 번 더!','pud'],['🌈 무지개 찾기','rb']]},
 {tag:'rb',del:['p1','p2','p3'],say:['mong','구름을 쓱쓱 밀어 보자!'],do:['rub','cl1',16,'☁️']},
 {del:['cl1'],say:['puppy','하나 더 남았어!'],do:['rub','cl2',16,'☁️']},
 {del:['cl2'],bg:BG.yard,put:[['sun','☀️',78,18,16],['rbw','🌈',46,26,34]],sfx:'cheer',face:{mong:'yum'},say:['host','우와! {야}, 저기 봐! 무지개가 떴어!']},
 {say:['puppy','무지개다! 솔이야, 고마워!']},{say:['host','비 온 뒤에는 무지개가 뜬대. {이름} 덕분에 찾았어!']}]},
{end:'살랑아, 생일 축하해!',s:[
 {bg:BG.room,pos:{mong:[24,60,30],bunny:[72,62,22]},say:['host','쉿! {야}, 오늘은 살랑이 생일이야. 몰래 파티 준비하는 거 도와줄래?']},
 {put:[['b1','🎈',40,40,8]],say:['bunny','풍선을 톡톡 눌러 불어 줘!'],do:['tap','b1',3,'💨','pop']},
 {put:[['b1','🎈',40,34,16],['b2','🎈',56,40,8]],say:['mong','하나 더!'],do:['tap','b2',3,'💨','pop']},
 {put:[['b2','🎈',56,32,16],['cake','🎂',50,68,18],['cd','🕯️',86,80,10]],say:['bunny','케이크에 초를 꽂아 줘.'],do:['drag','cd','cake']},
 {put:[['cake','🎂',50,68,22],['gift','🎁',86,80,12]],say:['mong','선물은 케이크 옆에 놓자.'],do:['drag','gift','cake','keep']},
 {put:[['gift','🎁',68,74,12],['gar','🎊',48,16,16],['lamp','💡',88,24,14]],say:['host','쉿! 살랑이가 와! {야}, 얼른 전등을 눌러서 불을 꺼 줘!'],do:['tap','lamp',1,'✨','tap']},
 {bg:BG.dark,pos:{bear:[84,64,24]},say:['bear','어? 왜 이렇게 깜깜하지?']},
 {say:['host','{야}, 지금이야! 전등을 눌러! 하나, 둘, 셋!'],do:['tap','lamp',1,'✨','ding']},
 {bg:BG.room,sfx:'cheer',face:{mong:'yum'},say:['mong','살랑아, 생일 축하해!']},
 {say:['bear','우와! 살랑이 깜짝 놀랐어. 고마워, 친구들!']},
 {say:['host','{이름} 덕분에 파티 대성공! 케이크 같이 먹자, 냠냠!']}]}];
EPS.push({end:'뒤뚱이 일등!',s:[
 {bg:BG.yard,pos:{puppy:[14,62,20],kitty:[14,78,18],mong:[84,40,22]},put:[['flag','🏁',92,76,14]],say:['host','{야}, 오늘은 달리기 대회 날이야! 뒤뚱이랑 방울이 달린대!']},
 {say:['mong','준비, 땅!'],sfx:'drum'},
 {pos:{kitty:[60,78,18],puppy:[20,62,20]},say:['kitty','내가 훨씬 빠르지?']},
 {say:['host','{야}, 뒤뚱을 톡톡 눌러서 응원해 줘! 힘내라!'],do:['tap','puppy',4,'💗','pop']},
 {pos:{puppy:[38,62,20]},put:[['pud','💧',54,66,14],['leaf','🍃',28,46,12]],say:['puppy','앗, 물웅덩이야! 어떡하지?'],do:['drag','leaf','pud','keep']},
 {put:[['pud','🍃',54,66,14]],del:['leaf'],pos:{puppy:[60,62,20]},say:['puppy','나뭇잎 다리다! 고마워!']},
 {put:[['z','💤',66,68,10]],say:['host','어? {야}, 저것 봐. 방울이 쿨쿨 잠들었어!']},
 {say:['host','지금이야! 뒤뚱을 한 번 더 응원해 줘!'],do:['tap','puppy',4,'💗','pop']},
 {pos:{puppy:[84,62,20]},sfx:'cheer',say:['mong','뒤뚱이 먼저 도착했어!']},
 {del:['z'],pos:{kitty:[70,78,18]},say:['kitty','뒤뚱아, 정말 대단해! 축하해!']},
 {put:[['medal','🏅',50,40,14]],say:['host','{야}, 네가 뒤뚱에게 메달을 걸어 줄래?'],do:['drag','medal','puppy']},
 {face:{mong:'yum'},say:['host','천천히 가도 끝까지 가면 되는 거야. 그치, {야}?']}]},
{end:'잘 자, 삐삐!',s:[
 {bg:BG.room,pos:{chick:[50,60,26],mong:[20,60,26]},put:[['moon','🌙',84,22,14]],say:['host','{야}, 큰일이야. 밤인데 삐삐가 잠이 안 온대. 같이 재워 줄래?']},
 {say:['chick','삐삐… 눈이 말똥말똥해.']},
 {put:[['milk','🥛',80,80,12]],say:['mong','따뜻한 우유를 마시면 잠이 솔솔 와.'],do:['drag','milk','chick']},
 {put:[['brush','🪥',80,80,12]],say:['mong','자기 전에는 치카치카!'],do:['drag','brush','chick']},
 {put:[['book','📖',80,80,14]],say:['host','{야}, 그림책을 톡톡 넘겨서 읽어 주자.'],do:['tap','book',3,'📄','tap']},
 {del:['book'],put:[['lamp','💡',86,42,14]],say:['mong','이제 불을 끄자.'],do:['tap','lamp',1,'✨','tap']},
 {bg:BG.dark,del:['lamp'],put:[['s1','⭐',30,26,10],['s2','⭐',50,18,10],['s3','⭐',68,28,10]],say:['host','쉿, 작게 말할게. 별을 하나씩 톡톡 눌러서 자장가를 불러 줘.'],do:['tap','s1',1,'🎵','ding']},
 {do:['tap','s2',1,'🎵','ding']},{do:['tap','s3',1,'🎵','ding']},
 {put:[['zz','💤',58,46,12]],say:['host','삐삐가 잠들었어. {이름} 덕분이야. 쉿, 잘 자, 삐삐!']}]});
function episode(c,ep){const sc=E('div','epsc'),bgl=E('div','epbg',null,sc),cap=E('div','epcap'),act={},props={};let i=0,PN=['얘들아','우리 친구'],nagT=0,nagN=0,doing=false,lastSay=null,bye=false;const tk=t=>t.replace(/\{야\}/g,PN[0]).replace(/\{이름\}/g,PN[1]);
  const speak=(w,t0,keep,pose)=>{let who=w;const cam=w==='host';if(cam)who='mong';const t=tk(t0);if(!keep)lastSay=[w,t0];cap.innerHTML=`<span class="gv${who==='mong'?' cbaby':''}">${who==='mong'?HEAD():friend(who)}</span><span><b>${who==='mong'?'솔이':CAST[who]}</b> ${t}</span>`;say(t,who,t0);if(act[who]&&who!=='mong'){const fa=act[who];fpose(fa,who,pick(['happy','thumb','yay','clap'],1)[0]);setTimeout(()=>fpose(fa,who,'front'),1700)}Object.values(act).forEach(a=>a.classList.remove('tocam'));const a=act[who];if(a){a.classList.remove('hopa');void a.offsetWidth;a.classList.add('hopa');if(cam)a.classList.add('tocam')}if(act.mong){if(pose||cam)act.mong.dataset.p=pose||pick(['point','ask','hi','five','up'],1)[0];else delete act.mong.dataset.p}LASTTAP=Date.now()-2600;return 1000+t.length*160};
  const done=()=>{doing=false;const nx=ep.s[i];if(nx&&!nx.say){c.after(run,400);return}if(Math.random()<.65){speak('host',pick(['고마워, {야}!','우와, {이름} 정말 잘한다!','역시 {이름}! 최고야!','바로 그거야! 고마워!','{야}, 네 덕분이야!'],1)[0],1,pick(['thumb','clap'],1)[0]);c.after(run,1700)}else c.after(run,500)};
  c.every(()=>{if(!doing||++nagT%8)return;nagN++;if(nagN%2)speak('host',pick(['{야}, 여기야 여기! 반짝이는 걸 봐!','기다리고 있어~ {야}, 도와줄래?','{야}, 어디 있어? 나 좀 도와줘!'],1)[0],1,'wait');else if(lastSay)speak(lastSay[0],lastSay[1])},1000);
  sc.addEventListener('pointerdown',e=>{nagT=0;if(e.target.closest('.todo,.rubme,.epp,button'))return;const p={x:e.clientX,y:e.clientY};for(const k in act){const a=act[k];if(+a.style.opacity&&!a.classList.contains('todo')&&dst(p,cen(a))<rc(a).width*.42){S.squeak();a.classList.remove('hopa');void a.offsetWidth;a.classList.add('hopa');fx(p.x,p.y-30,'💗',40);break}}});
  const A=k=>{if(!act[k]){const e=k==='mong'?baby(sc):E('div','',friend(k),sc);e.classList.add('epa');e.id='ep_a'+k;e.style.opacity=0;act[k]=e}return act[k]},T=id=>props[id]||act[id];
  const run=()=>{if(!c.alive)return;if(i>=ep.s.length){if(bye)return;bye=true;speak('host','{야}, 도와줘서 고마워! 다음에 또 놀자, 안녕!',0,'bye');c.after(()=>win(ep.end,c),3000);return}const s=ep.s[i++];if(s.bg){bgl.className='epbg '+s.bg;bgl.innerHTML=DECO[s.bg]||''}
    if(s.pos)for(const k in s.pos){const e=A(k),p=s.pos[k];if(!p){e.style.opacity=0;continue}e.style.left=p[0]+'%';e.style.top=p[1]+'%';e.style.width=`min(${p[2]}vmin,${p[2]*7}px)`;e.style.opacity=1}
    if(s.del)s.del.forEach(id=>{props[id]&&props[id].remove();delete props[id]});
    if(s.put)s.put.forEach(([id,h,x,y,z])=>{let e=props[id];if(!e){e=props[id]=E('div','spr epp',h,sc);e.id='ep_'+id}else e.textContent=h;e.style.opacity=1;e.style.left=x+'%';e.style.top=y+'%';e.style.fontSize=`min(${z}vmin,${z*6.4}px)`});
    if(s.face)for(const k in s.face){A(k).classList.remove('yum','eat','sleep');s.face[k]&&A(k).classList.add(s.face[k])}
    if(s.sfx)S[s.sfx]();let wait=600;
    if(s.say)wait=speak(s.say[0],s.say[1]);
    const d=s.do;if(!d){c.after(run,s.wait||wait);return}doing=true;nagT=0;
    if(d[0]==='tap'){const [,id,n=1,fe='✨',snd='pop']=d,e=T(id);let k=0;e.classList.add('todo');e.style.pointerEvents='auto';const h=()=>{k++;S[snd]();const q=cen(e);fx(q.x,q.y-30,fe,50);e.classList.remove('wig');void e.offsetWidth;e.classList.add('wig');if(k>=n){e.classList.remove('todo');e.removeEventListener('pointerdown',h);done()}};e.addEventListener('pointerdown',h)}
    else if(d[0]==='drag'){const [,id,to,keep]=d,e=T(id);e.classList.add('todo');e.style.pointerEvents='auto';e.dataset.to=T(to).id;e.dataset.cx=1;e.dataset.tf='translate(-50%,-50%)';delete e.dataset.lock;e.onDrop=()=>{if(!keep)e.style.opacity=0;done()};
      if(!e.dragOn){e.dragOn=1;edrag(e,{drop:p=>{const tt=document.getElementById(e.dataset.to);if(!tt||dst(p,cen(tt))>Math.max(rc(tt).width,100)*.8)return false;e.dataset.lock=1;e.classList.remove('todo');S.ding();const q=cen(tt);fx(q.x,q.y-40,'💗',50);e.onDrop();return true}})}}
    else if(d[0]==='rub'){const [,id,n=20,fe='✨']=d,e=T(id);let k=0,fin=false;e.classList.add('rubme');e.style.pointerEvents='auto';rub(e,p=>{if(fin)return;k++;if(k%4==0){S.scrub();fx(p.x+R(-20,20),p.y,fe,30)}if(k>=n){fin=true;e.classList.remove('rubme');S.ding();done()}},c)}
    else if(d[0]==='choose'){const box=E('div','epch');d.slice(1).forEach(([lab,go])=>{const b=E('button','k3 pill c-yellow todo',lab,box);b.style.color='#7a4a00';b.style.textShadow='none';b.onclick=()=>{S.tap();doing=false;box.remove();i=ep.s.findIndex(x=>x.tag===go);run()}})}};
  bgl.className='epbg yard';bgl.innerHTML=DECO.yard;const m0=A('mong');m0.style.left='50%';m0.style.top='56%';m0.style.width='min(40vmin,280px)';m0.style.opacity=1;speak('host','안녕! 나는 솔이야. 오늘은 누가 나랑 놀아 줄 거야?',0,'hi');
  const nb=E('div','epch',null,sc,{top:'12%',gap:'12px'});[['🐰 승아',['승아야','승아']],['🐥 세아',['세아야','세아']],['💕 둘이 같이',['얘들아','우리 친구들']]].forEach(([lab,pn])=>{const b=E('button','k3 pill c-yellow todo',lab,nb);b.style.color='#7a4a00';b.style.textShadow='none';b.onclick=()=>{S.ding();PN=pn;PV=pn[0]==='승아야'?1:pn[0]==='세아야'?2:3;nb.remove();speak('host','{야}, 반가워! 나 좀 도와줄래? 자, 시작한다!');c.after(run,3200)}})}
