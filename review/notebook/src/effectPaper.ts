import {syncPage} from "./desk"
import {currentEffect} from "./effectLoadout"

// The local numeral face contains digits and punctuation only. Labels keep
// their Korean font. No network request or font lookup in the render loop.
export function effectFont(id:string,size:number):string{
  return "900 "+size+(id==="script"?"px MumyeongNib, Gaegu":"px Gaegu")
}

let primed=false
export function syncPaper():void{
  syncPage()
  if(!primed&&document.fonts){
    primed=true
    void document.fonts.load("900 26px MumyeongNib","0123456789").catch(()=>{})
  }
  if(currentEffect("theme")==="night")document.body.dataset.paper="night"
  else delete document.body.dataset.paper
}
