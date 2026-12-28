import {state} from "./state"
// Phones only switch the motor on and off, so force is told by length and rhythm.
let until=0,rank=0
export function rumble(pattern:number|number[],weight:number){
 if(!state.haptic||typeof navigator.vibrate!=="function")return
 const now=performance.now()
 // A weaker contact never cuts a stronger one short.
 if(now<until&&weight<=rank)return
 navigator.vibrate(pattern)
 rank=weight;until=now+(typeof pattern==="number"?pattern:pattern.reduce((a,b)=>a+b,0))
}
// power: how hard the finger was pulled. charge: how long the blow was held back.
export function strikePattern(power:number,charge:number,body=1,kill=false):[number|number[],number]{
 const p=Math.min(1,Math.max(0,power)),q=Math.min(1,Math.max(0,charge))
 const v=.32*p*p+.68*q
 // A motor needs about 20 ms to be felt at all; every clean hit starts above that.
 const ms=Math.round((24+34*p*p+46*q**1.3)*body)
 if(q>=.95)return [[Math.round(104*body),24,52,20,26],1.2+(kill?.1:0)]
 if(q>.55)return [kill?[ms,18,34]:[ms,18,Math.round(ms*.4)],v+(kill?.1:0)]
 return [kill?[ms,18,30]:ms,v+(kill?.1:0)]
}
export const hurtPattern=[38,16,34]
export const decisivePattern=[125,34,62,30,30]
