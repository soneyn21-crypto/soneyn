import {createFighter,step,launch,outcome,type Gates,type Hit} from "./engine"
import {duelBlade} from "./registry"

declare const DUEL_HOST:string, DUEL_CLIENT:string
const host=DUEL_HOST
const apikey=DUEL_CLIENT
type Move=[number,number,number,number]
type Room={state:string,room:string,id:number,edges:Gates,tick:number,seq:number,actions:Move[],departed:number|null}
const initial=()=>({
  pair:[createFighter(true,190,416,115),createFighter(false,190,164,115)],
  tick:0,cursor:0,freeze:0,result:"",
  queued:[null,null] as ([number,number]|null)[]
})

// Roll back late inputs to the last half-second checkpoint. Never accept peer positions or damage.
class Replay {
  moves:Move[]=[]
  current=initial()
  checkpoints=[initial()]
  lastEffect=-1
  append(r:Room){
    const extra=r.actions.slice(this.moves.length-(r.seq-r.actions.length))
    if(!extra.length)return
    this.moves.push(...extra)
    if(extra[0][0]<this.current.tick){
      while(this.checkpoints.at(-1)!.tick>extra[0][0])this.checkpoints.pop()
      this.current=structuredClone(this.checkpoints.at(-1)!)
    }
  }
  advance(to:number,edges:Gates){
    const s=this.current
    let effect:Hit|null=null
    while(s.tick<to&&!s.result){
      while(this.moves[s.cursor]?.[0]===s.tick){
        const [,i,x,y]=this.moves[s.cursor++]
        if(s.freeze)s.queued[i]=[x,y]
        else launch(s.pair[i],x,y)
      }
      s.tick++
      if(s.freeze){
        if(!--s.freeze)s.queued.forEach((v,i)=>{
          if(v)launch(s.pair[i],...v)
          s.queued[i]=null
        })
      }else{
        const hit=step(s.pair,[duelBlade,duelBlade],1/60,edges)
        if(hit){
          s.freeze=hit.kind==="clash"?6:4
          if(s.tick>this.lastEffect){effect=hit;this.lastEffect=s.tick}
        }
      }
      s.result=outcome(s.pair,edges)||(s.tick>=5400?"draw":"")
      if(s.tick%30===0)this.checkpoints.push(structuredClone(s))
    }
    return effect
  }
}

export class OnlineDuel {
  onmessage?:(e:{data:string})=>void
  onclose?:()=>void
  private ticket=crypto.randomUUID()
  private replay=new Replay()
  private room?:Room
  private channel?:WebSocket
  private subscribed=false
  private closed=false
  private syncing=false
  private pending=false
  private timer=0
  private heartbeat=0
  private frame=0
  private confirmAfter=0
  private origin=0
  private lastOK=performance.now()
  private started=this.lastOK
  private exit=()=>this.fail("연결 종료")
  constructor(){
    window.addEventListener("pagehide",this.exit)
    if(!host||!apikey) queueMicrotask(()=>this.fail("온라인 연결을 사용할 수 없습니다"))
    else void this.request("join")
  }
  private post(op:string,dx=0,dy=0){
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),4000)
    return fetch("https://"+host+"/rest/v1/rpc/notebook_duel_v1",{
      method:"POST",headers:{apikey,"Content-Type":"application/json"},
      body:JSON.stringify({ticket:this.ticket,op,since_n:this.replay.moves.length,dx,dy}),
      keepalive:op==="leave",signal:controller.signal
    }).then(res=>{
      if(!res.ok)throw Error(String(res.status))
      return res.json() as Promise<Room>
    }).finally(()=>clearTimeout(timeout))
  }
  private emit(data:object){this.onmessage?.({data:JSON.stringify(data)})}
  private fail(error:string){
    if(this.closed)return
    this.emit({error})
    this.close()
  }
  close(){
    if(this.closed)return
    this.closed=true
    window.removeEventListener("pagehide",this.exit)
    clearTimeout(this.timer)
    clearInterval(this.heartbeat)
    cancelAnimationFrame(this.frame)
    this.channel?.close()
    void this.post("leave").catch(()=>{})
  }
  send(data:string){
    if(!this.room||this.closed)return
    const {x,y}=JSON.parse(data)
    void this.request("move",Math.round(x),Math.round(y))
  }
  // Broadcast is only a wake-up signal. Poll if Realtime is unavailable.
  private watch(room:string){
    const ws=this.channel=new WebSocket("wss://"+host+"/realtime/v1/websocket?apikey="+apikey+"&vsn=1.0.0")
    ws.onopen=()=>{
      ws.send(JSON.stringify({topic:"realtime:notebook:"+room,event:"phx_join",ref:"1",join_ref:"1",
        payload:{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}}}))
      this.heartbeat=window.setInterval(()=>{
        if(ws.readyState===1)ws.send(JSON.stringify({topic:"phoenix",event:"heartbeat",payload:{},ref:"2"}))
      },20000)
    }
    ws.onclose=()=>{this.subscribed=false;clearInterval(this.heartbeat)}
    ws.onmessage=e=>{
      const m=JSON.parse(e.data)
      if(m.event==="phx_reply"&&m.ref==="1")this.subscribed=m.payload.status==="ok"
      if(m.event==="phx_error")this.subscribed=false
      if(m.event==="broadcast"&&m.payload?.event==="wake")this.poll(10)
    }
  }
  private poll(delay:number){
    if(this.closed)return
    clearTimeout(this.timer)
    this.timer=window.setTimeout(()=>this.request("sync"),delay)
  }
  private async request(op:string,x=0,y=0){
    if(this.closed)return
    const sync=op!=="move"
    if(sync&&this.syncing){this.pending=true;return}
    if(sync)this.syncing=true
    const sent=performance.now()
    let delay=800
    try{
      const r=await this.post(op,x,y)
      if(this.closed){
        if(op==="join")void this.post("leave").catch(()=>{})
        return
      }
      const now=this.lastOK=performance.now()
      if(r.state==="waiting"){
        if(now-this.started>120000)return this.fail("매칭 시간 초과")
        this.emit({waiting:"실시간 1 대 1 · 대기 "+Math.floor((now-this.started)/1000)+"초"})
        return
      }
      if(r.state!=="playing")return this.fail(r.state==="busy"?"대전 서버 혼잡":"연결 종료")
      delay=this.subscribed?650:220
      if(this.room&&(r.seq<this.room.seq||r.tick<this.room.tick))return
      this.replay.append(r)
      const first=!this.room
      this.room=r
      this.origin=now-Math.min(180,(now-sent)/2)-r.tick*1000/60
      if(first){
        this.frame=requestAnimationFrame(this.draw)
        this.watch(r.room)
      }
    }catch{
      delay=450
      if(performance.now()-this.lastOK>7500||!navigator.onLine)return this.fail("서버 연결 실패")
      if(op==="join")op="retry"
    }finally{
      if(sync){
        this.syncing=false
        if(!this.closed&&op==="retry")this.timer=window.setTimeout(()=>this.request("join"),delay)
        else this.poll(this.pending?10:delay)
        this.pending=false
      }
    }
  }
  private draw=()=>{
    if(this.closed)return
    this.frame=requestAnimationFrame(this.draw)
    const {id,edges,departed,tick}=this.room!
    const target=Math.floor((performance.now()-this.origin)*.06)
    if(target<0&&departed===null){
      this.emit({waiting:"상대 발견!  아래쪽에서 "+Math.ceil(-target/60)+"초 후 시작"})
      return
    }
    const s=this.replay.current
    const hit=this.replay.advance(departed===null?target:tick,edges)
    if(s.result&&tick<s.tick&&departed===null){
      if(!this.syncing&&performance.now()>=this.confirmAfter){
        this.confirmAfter=performance.now()+350
        void this.request("sync")
      }
      return
    }
    if(departed!==null&&!s.result)return this.fail(departed===id?"연결 종료":"상대가 나갔습니다")
    this.emit({id,edges,pair:s.pair,hit,result:s.result,seconds:Math.ceil((5400-s.tick)/60)})
    if(s.result)this.close()
  }
}

