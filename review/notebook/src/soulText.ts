export const numberText=(w:string,k:number)=>w==="guard"?"−"+Math.round((1-1/k)*100)+"%":"+"+Math.round((k-1)*100)+"%"
