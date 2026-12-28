import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await b.newPage({viewport:{width:1700,height:1700}});p.on('pageerror',e=>console.log(e.message))
await p.goto('http://127.0.0.1:8827/play/manifest.webmanifest');await p.setContent('<base href="http://127.0.0.1:8827/play/"><body style="margin:0;background:#8a9a5a"></body>')
await p.evaluate(()=>{window.yoriSkin={four:i=>i+'s',fourOn:()=>({})}});await p.addScriptTag({url:'http://127.0.0.1:8827/play/celestial45.js?'+Date.now()})
await p.evaluate(async()=>{const S=425,c=document.createElement('canvas');c.width=1700;c.height=1700;document.body.append(c);const x=c.getContext('2d');let r=0
 for(const id of ['t8sweet','t8bitter','t8spicy','t8salty']){const a=celestial45.create(id,false,'#ffffff','#ffffff');await a.tex.decode();[[.2,0,0,0,0,0],[1.4,1,0,0,1,0],[.6,0,1,0,0,.44],[2.2,0,.2,1,0,0]].forEach((f,k)=>{const [t,w,h,bk,cl,fa]=f;x.save();a.draw(x,k*S+S/2,r*S+S/2,S*.9,t,w,h,bk,cl,0,fa,1);x.restore();x.setTransform(1,0,0,1,0,0)});r++}})
await p.locator('canvas').screenshot({path:'/tmp/gp.jpg',type:'jpeg',quality:90});await b.close()
