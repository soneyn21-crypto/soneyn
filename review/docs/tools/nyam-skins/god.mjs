import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url=process.argv[2]||'http://127.0.0.1:8827/play/',b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n))
const p=await(await b.newContext({viewport:{width:915,height:412},hasTouch:true,serviceWorkers:'block',ignoreHTTPSErrors:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));p.on('response',r=>r.status()>=400&&!/favicon/.test(r.url())&&console.log(r.status(),r.url()))
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true})
const ev=(f,a)=>p.evaluate(f,a),clear=()=>ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())),shot=n=>p.screenshot({path:'/tmp/gd_'+n+'.png'})
const boot=async()=>{await p.waitForSelector('#boot',{state:'detached',timeout:80000});await w(900);await ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await clear()}
await p.goto(url,{waitUntil:'domcontentloaded'});await boot();await ev(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog[0]=30;nyamSys.save();stdWallet.cash=9000});await w(1300);await p.reload({waitUntil:'domcontentloaded'});await boot()
await ev(()=>document.getElementById('shopOpen').click());await w(700);await ev(()=>document.querySelector('#store .stdTabs [data-section=skin]').click());await w(400);await ev(()=>[...document.querySelectorAll('.stdChips button')].find(b=>b.textContent==='요리몬')?.click());await w(1500);await shot('shop')
const ids=['t8sweet','t8bitter','t8spicy','t8salty']
await ev(()=>{[...document.querySelectorAll('#shelf .stdCard')].find(c=>c.dataset.id==='ys-t8sweet').querySelector('.stdPrice').click()});await w(500);await shot('ask');await ev(()=>document.querySelector('#cancelBuy').click())
await ev(ids=>{for(const i of ids)nyamSys.state.cards[i]={SR:1};nyamSys.save()},ids)
for(const n of ids)console.log(n,await ev(async n=>{const c=[...document.querySelectorAll('#shelf .stdCard')].find(c=>c.dataset.id==='ys-'+n);c.querySelector('.stdPrice').click();await new Promise(r=>setTimeout(r,400));document.querySelector('#confirmEquip').click();await new Promise(r=>setTimeout(r,500));document.querySelectorAll('dialog.rewardShow[open]').forEach(d=>d.close());return [stdWallet.cash,yoriSkin.four(n),divinity41.skill(n)[0],nyamSys.eventPortrait(n)].join()},n))
await ev(()=>document.querySelector('.stdShowMore')?.click());await w(700);await shot('detail');await ev(()=>[...document.querySelectorAll('#shopDetail button')].find(b=>/전투 화면/.test(b.textContent)).click());await w(1500);await shot('demo1');await w(2600);await shot('demo2');await clear()
await p.reload({waitUntil:'domcontentloaded'});await boot();console.log('다시 켬',await ev(ids=>ids.map(i=>yoriSkin.four(i)+' '+divinity41.skill(i)[0]).join(),ids))
await ev(()=>nyamSysUI.open('event'));await w(900);await shot('event');await clear()
for(const n of ids){
 await ev(n=>{const S=nyamSys;S.state.form.slots[9]=n;S.save();const sel=S.selected();nyamSysBattle.start(S.stageInfo(sel.w,sel.l,sel.d))},n);await w(500)
 for(let i=0;i<3;i++){await ev(()=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click());await w(300)}
 await clear();await ev(n=>divinity41.mount(n,player),n);await w(1500);await shot(n+'_in');await w(3000)
 await ev(()=>{const s=player;s.board.fill(null);selected=-1;s.cooks=1;render();try{stdTurn.start()}catch{}const t=Object.keys(E).slice(0,3);for(let i=0;i<24;i++)spawn(s,t[i%3]);s.enemies.forEach((e,i)=>{e.d=e.d+8+i*3.1;e.hp=e.max=1e9});s.life=s.lives=99})
 await w(700);await shot(n+'_hit');await ev(()=>{player.guardian.ult=0;player.guardian.pending=null;player.guardian.cd=0});await w(1130);await shot(n+'_ult');console.log(n,await ev(()=>[player.guardian?.id,player.guardian?.casts,document.querySelector('.divineUnit43 span')?.textContent].join()))
 await ev(()=>{try{paused=false}catch{}showHome()});await w(900);await clear()
}
await b.close()
