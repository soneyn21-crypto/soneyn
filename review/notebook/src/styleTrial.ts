// This entitlement stays local to the current book profile. The day boundary
// matches attendance (Korea), while the trial itself lasts 24 elapsed hours.
const dayMs=86_400_000
const koreaDay=(at:number)=>Math.floor((at+9*3_600_000)/dayMs)
type Trial={firstDay:number,until:number,notified:boolean}
// Owners of the painted style keep it on for good.
export function styleTrial(profile:string,owned:()=>boolean=()=>false){
 const key=profile+".style-trial.v1"
 function read():Trial|undefined{
   try{
     const t=JSON.parse(localStorage.getItem(key)||"null")
     if(t&&Number.isSafeInteger(t.firstDay)&&Number.isSafeInteger(t.until)&&t.until>=0&&typeof t.notified==="boolean")return t
   }catch{}
 }
 function write(t:Trial){
   try{localStorage.setItem(key,JSON.stringify(t));return true}catch{return false}
 }
 // The very first opening starts it (2026-12-24): the taste fight and page one must look alike.
 // Only opening the book or resuming it counts. A timer crossing midnight
 // in a running game must not silently start the next day's trial.
 function visit(now=Date.now()){
   if(owned())return false
   const t=read(),day=koreaDay(now)
   if(t?.until)return false
   return write({firstDay:t?.firstDay??day,until:now+dayMs,notified:false})
 }
 function status(now=Date.now()){
   if(owned())return {active:true,label:"",remaining:60_000,used:true}
   const t=read(),left=(t?.until??0)-now
   const active=!!t?.until&&!t.notified&&left>0&&left<=dayMs
   const minutes=active?Math.ceil(left/60_000):0
   const hours=Math.floor(minutes/60)
   const label=active?"명화 무료 · "+(hours?hours+"시간 ":"")+(minutes%60?minutes%60+"분 ":"")+"남음":""
   return {active,label,remaining:active?left:0,used:!!t?.until}
 }
 function takeNotice(now=Date.now()){
   if(owned())return false
   const t=read()
   if(!t?.until||t.notified||now<t.until)return false
   return write({...t,notified:true})
 }
 return {visit,status,takeNotice,key}
}
