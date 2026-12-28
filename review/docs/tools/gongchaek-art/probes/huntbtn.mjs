import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME})
for(const [w,h] of [[412,801],[390,740],[360,640],[384,720],[412,880]]){const p=await(await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:2})).newPage()
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(700)
if(process.argv[2])await p.addStyleTag({content:process.argv[2]})
console.log(w+'x'+h,await p.evaluate(async()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);menu('solo');menu('rush');await new Promise(r=>setTimeout(r,500));const b=document.querySelector('#overlayBtn'),r=document.createRange();r.selectNodeContents(b);const x=r.getBoundingClientRect(),y=b.getBoundingClientRect(),s=getComputedStyle(b);return JSON.stringify({버튼:[y.top,y.bottom].map(Math.round),글:[x.top,x.bottom].map(Math.round),높이:b.offsetHeight,속:b.scrollHeight,pad:s.padding,disp:s.display,shrink:s.flexShrink,cls:document.querySelector('.overlay-card').className,카드:[document.querySelector('.overlay-card').clientHeight,document.querySelector('.overlay-card').scrollHeight]})}))
await p.screenshot({path:`/tmp/ui/hunt-${w}x${h}.png`});await p.close()}
await b.close()
