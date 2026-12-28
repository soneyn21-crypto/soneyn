// Original score. Eight symbols per bar. A dot rests, a dash holds.
// I, II, III, V, VI pentatonic degrees, or i, bIII, IV, V, bVII.
const pieces=[
 ["첫 장에 내린 달",82,50,0,"0-124-32 1-0--.12 3-456-54 3---.21. 0-124-32 1-0--.34 5-421-2. 0----...","05230430","X.......","p"],
 ["깃발을 올려라",116,50,1,"012.4-32 1.023-2. 35-4321. 2-1-0-.. 012.4-35 6-5.3-2. 134.32-1 0---..30","04310430","X..tX.t.","f"],
 ["장판의 흰 갈기",146,50,1,"00124.32 1-0.3023 5-535432 3-2.1-.. 00124.35 656.5-43 2.123421 0--.3.10","00432140","X.tX.tXt","s"],
 ["갈대밭의 복병",96,47,1,".3.2.10. ..4-3-.. .3.2.13. 2--.10.. .0.3.45. 6-5.3--- 4-2.1.2. 0----...","02040230","X...t..k","p"],
 ["두 장수와 한 길",130,45,1,"5--.543. 4-3.2.12 3.335-64 3---.23. 5--.543. 7-65.43. 23.412-1 0---3.4.","04120340","X..XX.tt","s"],
 ["비단 골목",102,53,0,"2.432.10 1--.3.4. 5.6.54.2 3--...10 2.432.10 1--.3.45 6.542.1. 0---..1.","02530240","..k...k.","p"],
 ["돌아오지 않은 편지",68,48,1,"5---4-3- 2---..12 3-2-1-0- 1----... 5---4-35 6---5-43 2-1-2--- 0-----..","04210430","........","s"],
 ["강 안개 너머",92,50,0,"3--.2-10 1-2-3-.. 4--.3-24 5---.65. 3--.2-10 1-2-3-45 6-5-42.1 0-----..","35023540","X..k..t.","f"],
 ["적벽에 부는 바람",126,50,1,"3.03..23 5-43..10 1.24..32 3---..54 3.03..25 6-75..43 4.32.1.2 0---..30","02430240","X.t.Xt.k","p"],
 ["만군의 북소리",138,48,1,"0.0.3132 0.0.4154 3-235.43 2-1.0-.. 0.0.3132 5.5.6576 5-434.21 0--.303.","01040230","X.xtXx.t","s"]
] as const
type Voice="p"|"s"|"f"|"b"|"X"|"x"|"t"|"k"
const samples=new Map<Voice,AudioBuffer>()
// Short reusable instrument samples. The tempo clock never runs in the render loop.
function sample(c:BaseAudioContext,v:Voice){
 const old=samples.get(v);if(old)return old
 const drum="Xxtk".includes(v),rate=24000
 const a=c.createBuffer(1,rate*(drum?1:2),rate),d=a.getChannelData(0)
 let seed=917,air=0,prev=0
 for(let n=0;n<d.length;n++){
   const t=n/rate,w=t*Math.PI*440,s=Math.sin,e=Math.exp
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const noise=seed/2147483648-1
   air+=.32*(noise-air)
   if(drum){
     const hz={X:65,x:93,t:141,k:690}[v as 'X'|'x'|'t'|'k'],p=6.283185*(hz*t+1.65*(1-e(-45*t)))
     d[n]=(.64*s(p)+.27*s(p*1.56)+.15*s(p*2.17))*e(-(v==="k"?43:v==="X"?6:12)*t)+air*.88*e(-35*t)+.18*noise*e(-115*t)
   }else if(v==="p"||v==="b"){
     const r=v==="p"?1:.59
     d[n]=(.54*s(w)+.18*s(w*1.003)+.31*s(2.002*w)*e(-4*t)+.24*s(w*3.009)*e(-6*t)+.16*s(5.04*w)*e(-12*t)+air*.39*e(-100*t)+(v==="p"?(.19*s(6.03*w)+.13*s(7.09*w)+.11*s(9.13*w)+.09*s(11.19*w))*e(-14*t):0))*e(-2.55*r*t)
   }else{
     const p=w+(v==="s"?.31:.19)*s(20*t)
     d[n]=v==="s"?.42*s(p)+.21*s(1.004*p)+.19*s(p*2)+.12*s(p*3)+.086*s(p*4)+.055*s(p*6)+.052*s(7*p)+.054*s(9*p)+.045*air:
       .62*s(p)+.21*s(2*p)+.09*s(3*p)+.08*(air-prev)+air*.05
     prev=air
   }
 }
 samples.set(v,a);return a
}
function band(c:BaseAudioContext,out:AudioNode,id:number,at:number){
 const [,bpm,key,minor,theme,bass,beat,lead]=pieces[id],tick=30/bpm
 const bars=theme.split(" "),soft=[0,5,6,7].includes(id)
 const scale=minor?[0,3,5,7,10]:[0,2,4,7,9]
 const pitch=(n:number)=>key+scale[(n+50)%5]+12*Math.floor(n/5)
 const master=c.createGain(),send=c.createGain(),delay=c.createDelay(1),echo=c.createGain()
 master.gain.value=0;master.connect(out)
 send.gain.value=.21;delay.delayTime.value=tick*1.5;echo.gain.value=.24
 send.connect(delay).connect(master);delay.connect(echo).connect(delay)
 function play(v:Voice,n:number,start:number,len:number,amp:number,pan=0){
   const src=c.createBufferSource(),gain=c.createGain(),stereo=c.createStereoPanner()
   src.buffer=sample(c,v)
   const sustain=v==="f"||v==="s",drum="Xxtk".includes(v)
   const rate=drum?1:2**((pitch(n)-57)/12),end=start+len
   src.playbackRate.value=rate
   if(sustain){
     src.loop=true;src.loopStart=.25;src.loopEnd=1.5
     src.playbackRate.setValueAtTime(rate*.982,start);src.playbackRate.linearRampToValueAtTime(rate,start+.055)
   }
   gain.gain.setValueAtTime(0,start)
   gain.gain.linearRampToValueAtTime(amp,start+(sustain?Math.min(.09,len*.35):.003))
   gain.gain.setTargetAtTime(0,end,sustain?.065:.032)
   stereo.pan.value=pan;src.connect(gain).connect(stereo).connect(master)
   if(!drum&&v!=="b")stereo.connect(send)
   src.start(start);src.stop(end+.32)
 }
 function step(i:number){
   const bar=(i>>3)%32,j=i%8,k=bar%8,bridge=bar%16>=8&&bar%16<12
   const line=bridge?(minor?["7-65.435","6--.5-43","4.325.43","2---.123"]:["5-67.654","3--.2-34","5.421.23","1---.012"])[k]:bars[k]
   const root=+bass[k],time=at+i*tick+(id===5&&j%2?.029:0)
   const decrescendo=bar%16===15&&j>=4
   if(!j||(!soft&&j===4)){
     play("b",root-5,time,tick*4,.34)
     if(bar%4!==3||!j)play("s",root-2,time,tick*(soft?7:3),soft?.085:.105,-.29)
   }
   if(decrescendo)return
   const hit=beat[j] as Voice|"."
   if(hit!=="."&&(!bridge||!j))play(hit,0,time,.68,hit==="X"?.51:hit==="k"?.12:.25,j%3*.13)
   if(!soft&&!bridge&&j%2===1){
     play("k",0,time+tick*.48,.1,j===7?.11:.062,-.38)
     if(id===2||id===9)play("x",0,time+tick*.69,.16,.17,.24)
   }
   if(!soft&&k%4===3&&j>=6)for(let q=0;q<2;q++)play("t",0,time+tick*q/2,.22,.12+.08*(j-6)+q*.04,-.24)
   if(!bridge&&(j%2===0||!soft&&j===5||id===5&&j===7))
     play("p",root+[0,2,3,2,0,3,2,4][(j+(bar>=16?2:0))%8],time,tick*2,.145,.38)
   if(/\d/.test(line[j])){
     const n=+line[j]+5,len=1+(line.slice(j+1).match(/^-*/)?.[0].length??0)
     const v=bridge||bar>=16&&k<4?(lead==="f"?"s":"f"):lead
     play(v,n,time,tick*(v==="p"?len+1:len*.89),v==="p"?.39:.25,-.1)
     if(id===8&&len===1&&j===1)for(let q=1;q<=2;q++)play("p",n,time+tick*q/3,.15,.19,.3)
     if((bar>=16||id===8)&&len>=2)play("p",n-5,time+tick*.52,tick*1.6,.22,.32)
   }else if(j>=5&&k%2===1&&line[j]===".")play("p",root+7-(j-5),time,tick*2,.18,.23)
 }
 return {master,step,tick,at,idx:0,id,dispose(){delay.disconnect();echo.disconnect();master.disconnect()}}
}
let active:ReturnType<typeof band>|undefined
export function score(c:AudioContext|undefined,out:GainNode|undefined,id:number,volume:number){
 if(!c||!out||c.state!=="running")return
 const now=c.currentTime
 if(active&&(active.id!==id||!volume)){
   const old=active;active=undefined
   old.master.gain.setTargetAtTime(0,now,volume?.15:.018)
   setTimeout(()=>old.dispose(),volume?950:150)
 }
 if(!volume)return
 const b=active??=band(c,out,id,now+.04)
 b.master.gain.setTargetAtTime(volume/100,now,.074)
 if(b.at+b.idx*b.tick<now)b.at=now+.025-b.idx*b.tick
 while(b.at+b.idx*b.tick<now+.25)b.step(b.idx++)
}
