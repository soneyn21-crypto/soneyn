import {DEMO} from "./src/demo.ts"
import assert from "node:assert/strict"
import http from 'node:http'
import fs from 'node:fs'
import {chromium} from 'playwright-core'
const out='./codex_out/gongchaek_launch/',server=http.createServer((req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
 if(!/^[a-z0-9.-]+$/.test(name)||!fs.existsSync('dist/'+name)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':name.endsWith('.html')?'text/html;charset=UTF-8':name.endsWith('.png')?'image/png':'application/json')
 setTimeout(()=>fs.createReadStream('dist/'+name).pipe(res),380)
})
fs.mkdirSync(out,{recursive:true})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const b=await chromium.launch({executablePath:process.env.PW_EXECUTABLE_PATH,channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const ctx=await b.newContext({viewport:{width:360,height:760},hasTouch:true})
const p=await ctx.newPage(),url='http://127.0.0.1:'+server.address().port+'/',log=[]
p.on('pageerror',e=>{log.push(e.message);process.exitCode=1});p.setDefaultTimeout(30000)
try{
 const t=Date.now()
 await p.goto(url);await p.tap('#enter');await p.waitForSelector('#continue')
 log.push(['delayed380ms',Date.now()-t])
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller)
 await ctx.setOffline(true);await p.reload();await p.tap('#enter');await p.waitForSelector('#continue')
 log.push('offline lobby')
 for(const page of ['privacy','terms']){
 await p.goto(url+page+'.html');log.push(await p.title(),await p.locator('[lang=en]').count())
 }
 if(DEMO){
  await p.goto(url+'index.html?devshop=1')
  await p.tap('#enter');await p.waitForSelector('#continue')
  assert.equal(await p.locator('[data-tab=special],[data-pay],.devStamp').count(),0)
  assert.equal(await p.evaluate(()=>localStorage.getItem("notebook.demo.v1.participated")),"1")
  log.push('offline demo entry, payments hidden')
 }else{
 await p.goto(url+'?devshop=1');await p.tap('#enter');await p.tap('#store');await p.tap('[data-tab=special]');await p.waitForSelector('.devStamp');log.push('offline devshop')
 }
}catch(e){process.exitCode=1;log.push(e.message.slice(0,280))}finally{console.log(log);fs.writeFileSync(out+'network.json',JSON.stringify(log));await b.close();server.close()}
