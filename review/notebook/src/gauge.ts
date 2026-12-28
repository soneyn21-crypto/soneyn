// How a health bar should feel: it never jumps. A hit leaves a pale stretch that follows a moment later,
// the bar jolts and goes dark for a blink, the last quarter throbs, and a living fighter always shows a sliver.
// Only the bar is dressed up; every number elsewhere stays the true value.
type Seen={shown:number,ghost:number,hit:number,last:number}
const seen=new WeakMap<object,Seen>()
export type Gauge={fill:number,ghost:number,jolt:number,flash:boolean,low:number}
export function gauge(f:object,ratio:number,now=performance.now()/1000):Gauge{
 const r=Math.min(1,Math.max(0,ratio));let s=seen.get(f)
 if(!s){s={shown:r,ghost:r,hit:-9,last:now};seen.set(f,s)}
 const dt=Math.min(.1,Math.max(0,now-s.last));s.last=now
 if(r<s.shown-.004)s.hit=now
 // Healing climbs smoothly; damage lands at once so the hit reads on the frame it happens.
 s.shown=r<s.shown?r:Math.min(r,s.shown+dt*1.6)
 if(s.ghost<s.shown)s.ghost=s.shown
 else if(now-s.hit>.28)s.ghost=Math.max(s.shown,s.ghost-dt*Math.max(.35,(s.ghost-s.shown)*3.2))
 const since=now-s.hit,sliver=r>0?Math.max(s.shown,.06):0
 return {fill:sliver,ghost:Math.max(sliver,s.ghost),jolt:since<.16?Math.sin(since*95)*(1-since/.16)*1.6:0,flash:since<.07,low:r>0&&r<=.25?.5+.5*Math.sin(now*9):0}
}
