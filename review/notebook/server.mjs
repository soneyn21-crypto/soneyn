import http from 'node:http'
import {readFileSync} from 'node:fs'
import {WebSocketServer} from 'ws'
import {newGates,createFighter,step,launch,outcome} from './src/engine.ts'
import {duelBlade} from './src/registry.ts'

const page=readFileSync(new URL('./notebook_game.html',import.meta.url))
const server=http.createServer((req,res)=>{
  if(req.url!=='/')return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(page)
})
const sockets=new WebSocketServer({server,maxPayload:256,path:'/duel'})
let waiting
function send(s,obj){
  if(s.readyState===1)s.send(JSON.stringify(obj))
}
function match(a,b){
  const clients=[a,b],pair=[createFighter(true,190,416,115),createFighter(false,190,164,115)]
  const edges=newGates()
  const queued=[null,null]
  let ticks=0,freeze=0,done=false
  function finish(){
    done=true
    clearInterval(timer)
    for(const s of clients)s.close()
  }
  const timer=setInterval(()=>{
    ticks++
    const hit=freeze>0?null:step(pair,[duelBlade,duelBlade],1/60,edges)
    if(freeze>0&&--freeze===0)queued.forEach((v,i)=>{if(v)launch(pair[i],...v);queued[i]=null})
    if(hit)freeze=hit.kind==="clash"?6:4
    const result=outcome(pair,edges)||(ticks>=5400?'draw':'')
    if(hit||result||ticks%2===0){
      clients.forEach((s,id)=>send(s,{edges,pair,id,hit,result,seconds:Math.ceil((5400-ticks)/60)}))
    }
    if(result)finish()
  },1000/60)
  clients.forEach((s,id)=>{
    let last=-10
    s.on('message',data=>{
      if(done||ticks-last<3)return
      try{
        const {x,y}=JSON.parse(data.toString())
        if(![x,y].every(n=>Number.isFinite(n)&&Math.abs(n)<2000))return
        if(freeze)queued[id]=[x,y]
        else launch(pair[id],x,y)
        last=ticks
      }catch{}
    })
    s.on('close',()=>{
      if(done)return
      send(clients[1-id],{left:true})
      finish()
    })
  })
}
sockets.on('connection',(s,req)=>{
  if(req.headers.origin && URLSafe(req.headers.origin).host!==req.headers.host)return s.close()
  if(waiting?.readyState===1){
    const a=waiting
    waiting=null
    match(a,s)
  }else{
    waiting=s
    s.on('close',()=>{if(waiting===s)waiting=null})
  }
})
function URLSafe(value){
  try{return new URL(value)}catch{return {host:''}}
}
server.listen(Number(process.env.PORT||8787),process.env.HOST||'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port))

