import {state} from "./state"
export function pullVector(canvas:HTMLCanvasElement,px:number,py:number){
  const x=(state.drag.startX-px)*380/canvas.clientWidth
  const y=(state.drag.startY-py)*580/canvas.clientHeight
  const len=Math.hypot(x,y)
  if(len<4)return {x:0,y:0,length:0}
  const gain=state.sensitivity/100
  // Keep a fine low-power region before ramping up to the selected gain.
  const u=Math.min(1,(len-4)*gain/156)
  const length=16+144*u*(.74+.26*u)
  return {x:x/len*length,y:y/len*length,length}
}
