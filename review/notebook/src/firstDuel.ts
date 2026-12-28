import {state as s} from "./state"

const hint=document.createElement("div")
hint.id="firstDuel"
hint.hidden=true
hint.setAttribute("role","status")
document.body.append(hint)
let phase=0, moving=0
const prompts=["이동 · 아래로 당겼다 놓으면 앞으로!","회피 · 왼쪽으로 당겨 오른쪽으로 피하세요","공격 · 적 쪽으로 조준하고 놓으세요"]
export function teachFirst(enabled:boolean){
  phase=enabled?1:0
  moving=0
  show()
}
function show(){
  hint.hidden=!phase||moving>0
  if(hint.hidden)return
  hint.dataset.step=String(phase)
  hint.textContent=prompts[phase-1]
}
export function lessonShot(x:number,y:number){
  if(!phase)return null
  if(moving)return false
  const p=s.player!, e=s.enemy!
  if(phase===1&&y>=-Math.abs(x))return false
  if(phase===2&&x<=Math.abs(y))return false
  const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1
  if(phase===3&&dx*x+dy*y<=0){
    hint.textContent="적의 반대 방향으로 당겼다 놓으세요"
    return false
  }
  moving=phase===3?.62:.42
  show()
  if(phase===2){e.aiCd=0;e.aimX=0;e.aimY=1}
  return phase===1?[0,-95]:phase===2?[125,0]:[160*dx/d,160*dy/d]
}
export function learning(){return phase>0}
export function waitForGesture(dt:number){
  if(!phase)return false
  if(!moving)return true
  moving=Math.max(0,moving-dt)
  const p=s.player!,e=s.enemy!
  p.hp=p.maxHp
  if(phase<3)e.hp=e.maxHp
  if(phase===1)e.aiCd=2
  if(!moving){
    p.vx=p.vy=e.vx=e.vy=0
    if(phase===3)e.hp=0
    else{
      phase++
      if(phase===2){e.aiCd=.35;e.aimX=0;e.aimY=1}
      show()
      return true
    }
  }
  return false
}
