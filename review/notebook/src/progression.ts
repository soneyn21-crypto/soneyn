// Levels never stop. Up to 300 they cost what they always did; after that each one costs a little more than the last.
export const maxLevel=300
export const maxXP=9e14
const shelf=44900
export function costAt(level:number){return level<100?100:level<200?150:level<300?200:200+4*(level-300)}
export function xpAt(level:number){const m=level-300;return level<=100?(level-1)*100:level<=200?9900+(level-100)*150:level<=300?24900+(level-200)*200:shelf+2*m*m+198*m}
export function progress(xp:number){
 const x=Math.max(0,Math.min(maxXP,Math.floor(xp)))
 if(x>=shelf){
  const y=x-shelf;let m=Math.floor((Math.sqrt(39204+8*y)-198)/4);while(xpAt(300+m)>x)m--;while(xpAt(301+m)<=x)m++
  return {level:300+m,current:x-xpAt(300+m),cost:costAt(300+m)}
 }
 const [base,offset,cost]=x<9900?[1,0,100]:x<24900?[100,9900,150]:[200,24900,200]
 return {level:base+Math.floor((x-offset)/cost),current:(x-offset)%cost,cost}
}
