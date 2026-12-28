import {plans,plan,preparePlan,tickPlan,paintPlan,linkedHit} from './plans'
import {pressure,tickPressure,paintPressure,paintPressureHint} from './pressure'
import type {Fighter} from './types'
import {state} from './state'
export const traps=['stone','fire','spike','wire','log','oil','arrows','barrel','cross'] as const
type Event='survive'|'ambush'|'flag'|'drum'|'pair'|'bridge'
export type Trial={name:string,page?:number,hp?:number,officer?:string,stances?:string[],art?:'무쌍'|'일섬'|'대역',ink?:'ring'|'fire',events?:Event[],seconds?:number,waves?:number,tip:string,plan?:number,trap?:typeof traps[number]}
const duel=['돌격','방어','노림']
export const table:Trial[]=[
 {name:'여포',page:30,officer:'여포',stances:duel,art:'무쌍',tip:'직선은 맞충돌 · 반원은 측후방 · 점은 기다리기'},
 {name:'관우',page:205,officer:'관우',stances:duel,art:'일섬',tip:'일섬을 피하고 뒤를 치세요'},
 {name:'조조',page:110,hp:1430,officer:'조조',stances:duel,art:'대역',tip:'본체 발밑의 먹을 확인하세요'},
 {name:'제갈량',page:495,officer:'제갈량',ink:'ring',tip:'먹 병사를 승상 쪽으로 밀기'},
 {name:'주유',page:245,hp:1360,officer:'주유',ink:'fire',tip:'병사에 불길 전파 · 주유에게 날리기'},
 {name:'버티기',page:10,events:['survive'],seconds:35,tip:'35초 동안 버티기 · 처치마다 10점'},
 {name:'매복과 기수',page:20,events:['ambush','flag'],waves:3,tip:'발자국을 미리 베거나 기수를 노리세요'},
 {name:'고수의 북',page:50,events:['drum'],waves:3,tip:'북소리 뒤 두 명 돌진 · 고수부터 베세요'},
 {name:'짝패',page:80,events:['pair'],waves:3,tip:'교대하는 적의 빈틈을 치세요'},
 {name:'무너지는 다리',page:160,events:['bridge'],waves:3,tip:'다리 가운데서 적을 옆으로 밀어내세요'}
]
// plan is the original battle page, so repeated plan types keep their own script.
export function gadget(row:Trial){
 const book=row.plan
 if(book&&!plans.has(book))throw Error('계책 번호 '+book)
 let localPlan={...plan},localTrap={...pressure},seen=new Set<string>()
 function scoped(run:()=>void){
  if(!book&&!row.trap)return
  const a={...plan},b={...pressure},s=state.seenDevices
  Object.assign(plan,localPlan);Object.assign(pressure,localTrap);state.seenDevices=seen
  try{run()}finally{localPlan={...plan};localTrap={...pressure};Object.assign(plan,a);Object.assign(pressure,b);state.seenDevices=s}
 }
 return {
  init:(fs:Fighter[])=>scoped(()=>{preparePlan(book??0,fs);Object.assign(pressure,{pool:row.trap?[row.trap]:[],active:[],next:2,last:'',level:.45,read:0,wave:0})}),
  tick:(dt:number,fs:Fighter[])=>scoped(()=>{if(book)tickPlan(dt,fs);if(row.trap)tickPressure(dt,0,false,fs)}),
  contact:(f:Fighter,n:number,fs:Fighter[])=>scoped(()=>{if(book)linkedHit(f,n,fs)}),
  draw:(c:CanvasRenderingContext2D,fs:Fighter[])=>scoped(()=>{if(book)paintPlan(c,fs);if(row.trap){paintPressure(c);paintPressureHint(c)}})
 }
}
