import {state as s} from "./state"
export const honors=["선봉","파진","백전","호걸","무쌍","군신"]
export const marks=[3,5,10,20,35,50]
export function honor(){
  return honors[s.sealIndex]||""
}
export function progress(){
  const next=marks.findIndex(n=>n>s.warClear)
  return next<0?"전장 낙인 완성":marks[next]+"파 돌파 시 「"+honors[next]+"」 낙인"
}
export function award(wave:number){
  if(wave<=s.warClear)return ""
  const previous=s.warClear
  s.warClear=wave
  const i=marks.filter(n=>n<=wave).length-1
  if(i<0||marks[i]<=previous)return ""
  if(previous<marks[0]||s.sealIndex===i-1)s.sealIndex=i
  return honors[i]
}
export function stamp(c:CanvasRenderingContext2D){
 const word=honor()
 if(!word||s.mode==="battle")return
 c.save();c.translate(302,62);c.rotate(-.14)
 c.strokeStyle=c.fillStyle="#aa182d";c.lineWidth=3
 c.strokeRect(-24,-42,48,84);c.lineWidth=1;c.strokeRect(-20,-38,40,76)
 c.textAlign="center";c.font="900 36px Gaegu"
 c.fillText(word[0],0,-6);c.fillText(word[1],0,29)
 for(let i=0;i<31;i++)c.clearRect(-23+(i*37)%47,-40+(i*23)%81,1.6,1.1)
 c.restore()
}
