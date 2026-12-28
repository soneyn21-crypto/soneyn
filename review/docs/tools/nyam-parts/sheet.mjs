import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const ids=process.argv[3].split(',').map(Number),out=process.argv[2]
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await b.newPage({viewport:{width:1700,height:900}});p.on('pageerror',e=>console.log(e.message))
await p.goto('http://127.0.0.1:8827/play/manifest.webmanifest');await p.setContent('<base href="http://127.0.0.1:8827/play/"><body style="margin:0;background:#60784f"></body>')
for(const f of ['puppet-data.js','puppet.js'])await p.addScriptTag({url:'http://127.0.0.1:8827/play/'+f+'?'+Date.now()})
await p.evaluate(async ids=>{for(const n of ids)await puppet.tex(n).decode()
 const Z={t:0,draw:0,hit:0,load:0,shout:0,trail:0,reach:0,echo:0},P=[{t:.3},{t:1.6},{t:.5,draw:1,load:.35},{t:.6,hit:1,reach:.8,trail:.35},{t:.75,hit:.25,reach:.6,trail:1,echo:.5},{t:.9,shout:1,echo:-.5}]
 const S=280,c=document.createElement('canvas');c.width=S*P.length;c.height=S*ids.length;document.body.append(c);const x=c.getContext('2d');x.imageSmoothingQuality='high'
 ids.forEach((n,r)=>P.forEach((f,k)=>{x.save();x.translate(k*S+S,r*S);x.scale(-S/1000,S/1000);x.translate(500,500);x.scale(.86,.86);x.translate(-500,-500);puppet.paint(x,n,{...Z,...f});x.restore()}))},ids)
await p.locator('canvas').screenshot({path:out,type:'jpeg',quality:88});await b.close()
