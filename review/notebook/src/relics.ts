import {dear} from "./cost"
import {loan} from "./loan"
import {engravedShield} from "./forge"
import goods from "./products.json" with {type:"json"}
const mountName=(id:string)=>goods.find(x=>x.id===id)!.name
import {layInk} from "./ink"

import {state} from "./state"
import {blue,red,ink,paper,hatch} from "./ink"

// Eight on the open shelf, each a drawing of its own (대표 2026-12-25: 말만 많고 색만 다르다). Six more horses that differed only in colour
// left the shop; their numbers stay so that no save points at the wrong animal, and whoever had bought one is paid back in full.
export const retiredHorse=(i:number)=>i>7&&i<14
export function payBackHorses(){let sum=0;for(let i=8;i<14;i++)if(state.ownedHorses.delete(String(i)))sum+=horses[i][1];if(retiredHorse(state.horse))state.horse=0;state.coins+=sum;return sum}
export const horses=([["백마",120],["적토마",1250],["적로",720],["절영",720],["조황비전",980],["서량 낙타",185],["남만 물소",350],["목우유마",620],["강동 설총",850],["흑풍 기린마",1180],["헌제의 소요마",1050],["낙봉파 백마",680],["손권의 비마",965],["백마의종 선봉마",590],[mountName("14"),0],[mountName("15"),0],[mountName("16"),0],["먹빛 흑마",0],["칠흑 흑룡",0],["맹호 흑호",0],["카피바라",0],["대숲 판다",0],["레서판다",0],["창해 해룡",0],["홍염 주작",0],["잿빛 늑대",0],["저승 해치",0],["밤 삼족오",0]] as const).map(([name,price])=>[name,dear("horse",price)] as const)
export const rewards=[
  {slot:"cape",name:"홍련 망토",stage:3,bonus:"방어 +3"},
  {slot:"wings",name:"묵익 잔상",stage:7,bonus:"대시 연출"},
  {slot:"mount",name:"백마",stage:10,bonus:"체력 +800"}
] as const
export type Extra=typeof rewards[number]["slot"]
export function ownsHorse(i:number){return state.ownedHorses.has(String(i))||i===0&&Math.max(state.unlocked,...state.routes)>10}
export function active(slot:Extra){
  if(loan.on&&slot==="mount")return true
  if(slot==="mount")return state.mode!=="battle"&&state.mount&&ownsHorse(state.horse)
  return state.mode!=="battle"&&state[slot]&&(state.ownedParts.has(slot)||Math.max(state.unlocked,...state.routes)>rewards.find(r=>r.slot===slot)!.stage)
}
export function extras(c:CanvasRenderingContext2D,time:number,dashing:boolean,preview?:Extra){
  c.save()
  c.lineJoin="round"
  function shape(d:string,color:string,fill:string,width=.6){
    const p=new Path2D(d)
    c.fillStyle=fill;layInk(c,p)
    c.strokeStyle=color;c.lineWidth=width;c.stroke(p)
    return p
  }
  if(preview==="cape"&&state.master&&!state.rough){c.translate(-18,4);engravedShield(c,"cape",36);c.restore();return}
  if(preview?preview==="cape":!state.showSkin&&active("cape")&&(!state.master||state.rough)){
    c.save();c.translate(-3,-5);c.rotate(.08*Math.sin(time*10)+(active("mount")&&!preview?.38:dashing?.2:0))
    if(state.rough){shape("M2 0L-16 6L-37 3L-27 13L-12 10L-17 15Z",red,"transparent",1.6)}else{
    const cloth=shape("M2 0C-10 -7 -15 6 -29 -1L-24 5L-39 6Q-34 13 -20 11L-26 16Q-12 16 -4 5Z",ink,red)
    hatch(c,cloth,1.15,.86,ink,46)
    shape("M0 1Q-11 6 -22 5M-7 6Q-23 14 -35 7M-15 10L-19 13",paper,"transparent",.46)
    if(state.master){
      hatch(c,cloth,.83,-.7,blue,45)
      shape("M-4 2Q-14 12 -34 7M-6 5Q-14 15 -23 15M-5 3L-9 4L-12 7L-8 6Z",paper,"transparent",.64)
    }
    }
    c.restore()
  }
  if((preview?preview==="wings":active("wings"))&&dashing){
    c.save();c.translate(-5,-3);if(!preview&&active('mount'))c.scale(.75,.75);c.rotate(.12*Math.sin(time*15))
    for(let j=0;j<(state.rough?3:state.master?8:6);j++){
      c.rotate(-.17)
      const d=34-j*2
      const feather=shape("M0 0Q-6 -14 -"+d+" -27Q-18 -6 0 0Z",ink,paper)
      hatch(c,feather,1,-.6,ink,50)
      if(state.master)hatch(c,feather,.77,.64,blue,50)
      shape("M-1 -1L-"+(d-4)+" -23",blue,"transparent",.55)
    }
    c.restore()
  }
  c.restore()
}

export function mountStats(i:number){
 if(i>=14)i=0 // Costume mounts use the free white horse's profile.
 const speed=[6,12,6,11,9,4,3,5,7,8,6,7,9,8,2,13,5][i]??0
 const travel=[4,3,8,4,6,9,2,5,7,5,6,4,5,5,1,2,11][i]??0
 const brace=[0,0,0,0,0,2,14,8,0,4,4,5,0,3,20,0,0][i]??0
 return {speed,travel,brace,description:"속도 +"+speed+"% · 거리 +"+travel+"%"+(brace?" · 밀림 −"+brace+"%":"")}
}
