// These are the same contact calculations used by the live preview and the isolated fixtures.
export const cooldown=[.38,.73,.24,.35,.46]
export const radius=[67,39,34,48,62]
export const tempo=[1.13,.82,1.23,1.1,1]
export type Target='boss'|'shield'|'soldier'|'archer'
export function edge(i:number,d:number,type:Target,speed:number,count:number,wall=false,opening=false){
 let value=[30,34,22,25,25][i]
 if(i===0)value*=d>=61?1.48:d<41?.48:.85
 if(i===1)value*=wall?1.36:1
 if(i===2)value*=opening?1.62:1
 if(i===3)value*=speed>220?1+Math.min(3,count)*.09:.55
 if(i===4)value*=wall?1.8:1
 if(type==='shield')value*=[.7,1.12,.41,.64,.89][i]
 return Math.round(value)
}
