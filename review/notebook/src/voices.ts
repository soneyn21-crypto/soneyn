// Voiced pulses and breath pass through the same vocal-tract and field reflections.
// No speech samples. Short buffers are shared across waves.
const rate=22050
type Call="charge"|"hurt"|"down"
function vocal(kind:Call,k:number){
 const duration=kind==="charge"?1.27:kind==="down"?.39+k*.048:.21
 const data=new Float32Array(Math.round(rate*duration))
 let phase=0,prev=0,pitch=0,slope=0
 const random=()=>Math.random()*2-1
 const scale=.9+k*.056
 const bands=[0,1,2,3].map(()=>({a:0,b:0,r:0,y:0,z:0}))
 for(let i=0;i<data.length;i++){
   const t=i/rate,u=t/duration
   if(i%90===0){
     const opening=kind==="charge"?Math.min(1,t*5):kind==="down"?Math.min(1,u*8)*(1-u*.86):.32*(1-u)
     const f=kind==="charge"?151+97*opening-62*u*u:kind==="down"?182+k*14+(27+k*7)*Math.sin(u*(4+k))-105*u:146+39*Math.sin(u*5)-60*u
     pitch=scale*(f+7*Math.sin(31*t+k)+random()*5)/rate
     slope=.25+.12*u
     const frequencies=[430+430*opening,995+330*opening,2530,3470]
     for(let j=0;j<4;j++){
       const b=bands[j],r=Math.exp(-Math.PI*[121,158,238,360][j]/rate)
       b.a=2*r*Math.cos(2*Math.PI*frequencies[j]*scale/rate)
       b.b=-r*r;b.r=(1-r)*[1,.96,.66,.37][j]
     }
   }
   phase=(phase+pitch)%1
   const glottis=phase<.64?Math.sin(phase*Math.PI/.64)**2:0
   const breath=random()*(.052+slope*glottis+.17*u**3)
   const source=(glottis-prev)*10+breath
   prev=glottis
   let v=0
   for(const b of bands){
     const y=b.r*source+b.a*b.y+b.b*b.z
     b.z=b.y;b.y=y;v+=y
   }
   const env=Math.min(1,u*(kind==="charge"?6:12))*Math.min(1,(1-u)*2.1)**1.6
   data[i]=env*Math.tanh(v*2.4)
 }
 return data
}
export function voices(c:AudioContext,out:GainNode){
 const bus=c.createGain(),distance=c.createBiquadFilter(),echo=c.createDelay(),wet=c.createGain()
 distance.frequency.value=4050;echo.delayTime.value=.083;wet.gain.value=.14
 bus.connect(distance).connect(out);distance.connect(echo).connect(wet).connect(out)
 const cache=new Map<string,AudioBuffer>()
 let last=-1,lastDown=-1,variant=0,pending=false
 function sample(kind:Call,k:number){
   const key=kind+k
   const cached=cache.get(key)
   if(cached)return cached
   const data=vocal(kind,k)
   const buffer=c.createBuffer(1,data.length,rate)
   buffer.getChannelData(0).set(data);cache.set(key,buffer)
   return buffer
 }
 function play(kind:Call,k:number,delay:number,volume:number,pan:number){
   const src=c.createBufferSource(),level=c.createGain(),place=c.createStereoPanner()
   src.buffer=sample(kind,k)
   src.playbackRate.value=.86+Math.random()*.27
   level.gain.value=volume
   place.pan.value=pan
   src.connect(level).connect(place).connect(bus)
   src.start(c.currentTime+delay)
 }
 return {
   begin(){pending=true;last=lastDown=-1},
   update(playing:boolean,paused:boolean){
     if(!playing)pending=false
     bus.gain.setTargetAtTime(playing&&!paused?1:0,c.currentTime,.026)
     if(!pending||paused||c.state==="closed")return
     pending=false
     for(let j=0;j<22;j++)play("charge",j%5,.06+Math.random()*.39,.047,(Math.random()-.5)*1.65)
   },
   reaction(down:boolean,x:number){
     const now=c.currentTime
     if(down?now-lastDown<.32:now-last<.42)return
     if(down)lastDown=now
     last=now
     variant=(variant+1+Math.floor(Math.random()*3))%4
     play(down?"down":"hurt",variant,down?.084:.046,down?.34:.17,Math.min(.65,Math.max(-.65,(x-190)/250)))
   }
 }
}
