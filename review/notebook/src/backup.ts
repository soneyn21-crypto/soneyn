import {saveKey} from "./keys"
// Moving the notebook to another phone, and the trouble notes. Nothing here talks to a server: the notebook leaves as a
// file the player keeps, and trouble notes stay on the device until the player copies them into a mail.
const root=saveKey.split(".")[0]+".",skip=[".outbox",".basket",".account",".waiting",".trouble"]
const mine=(k:string)=>k.startsWith(root)&&!skip.some(e=>k.endsWith(e))
const troubleKey=saveKey+".trouble",KEEP=20
type Pack={app:"mumyeong",v:1,at:string,keys:Record<string,string>,sum:string}
function sum(keys:Record<string,string>){let h=2166136261;for(const k of Object.keys(keys).sort())for(const c of k+"\u0001"+keys[k]+"\u0002mumyeong-backup-1"){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
export function backupPack():Pack{
 const keys:Record<string,string>={}
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i)!;if(mine(k))keys[k]=localStorage.getItem(k)!}
 return {app:"mumyeong",v:1,at:new Date().toISOString(),keys,sum:sum(keys)}
}
export function backupRead(text:string):{why:string}|{pack:Pack,wins:number}{
 let p:Pack
 try{p=JSON.parse(text)}catch{return {why:"무명전 저장 파일이 아닙니다."}}
 if(!p||p.app!=="mumyeong"||p.v!==1||!p.keys||typeof p.keys!=="object")return {why:"무명전 저장 파일이 아닙니다."}
 const names=Object.keys(p.keys)
 if(!names.length||names.some(k=>!mine(k)||typeof p.keys[k]!=="string"))return {why:"저장 파일이 맞지 않습니다."}
 if(sum(p.keys)!==p.sum)return {why:"파일이 잘렸거나 바뀌었습니다. 다시 내보내 주세요."}
 let wins=0
 for(const k of names)try{const v=JSON.parse(p.keys[k]);if(v&&typeof v.unlocked==="number")wins=Math.max(wins,v.unlocked-1)}catch{}
 return {pack:p,wins}
}
// Everything of ours is replaced, so the two notebooks never mix. The page must be loaded again straight after.
export function backupApply(p:Pack){
 const old:Record<string,string>={}
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i)!;if(mine(k))old[k]=localStorage.getItem(k)!}
 try{for(const k of Object.keys(old))localStorage.removeItem(k);for(const k of Object.keys(p.keys))localStorage.setItem(k,p.keys[k]);return true}
 catch{try{for(const k of Object.keys(p.keys))localStorage.removeItem(k);for(const k of Object.keys(old))localStorage.setItem(k,old[k])}catch{}return false}
}
type Trouble={t:string,m:string,w:string}
const troubles=():Trouble[]=>{try{const v=JSON.parse(localStorage.getItem(troubleKey)??"[]");return Array.isArray(v)?v:[]}catch{return []}}
function jot(m:string,w=""){
 try{const list=troubles(),e={t:new Date().toISOString().slice(0,19),m:String(m).slice(0,200),w:String(w).replace(/https?:\/\/[^/]+/g,"").replace(/\?[^:\s)]*/g,"").slice(0,160)}
  if(list.some(o=>o.m===e.m))return;list.push(e);localStorage.setItem(troubleKey,JSON.stringify(list.slice(-KEEP)))}catch{}
}
export function watchTrouble(){
 window.addEventListener("error",e=>{if(e.message)jot(e.message,(e.filename??"")+":"+(e.lineno??0)+":"+(e.colno??0))})
 window.addEventListener("unhandledrejection",e=>{const r=e.reason;jot(r?.message??String(r),String(r?.stack??"").split("\n")[1]??"")})
}
export const troubleText=()=>troubles().map(e=>e.t+" "+e.m+(e.w?" @"+e.w.trim():"")).join("\n")
const make=<K extends keyof HTMLElementTagNameMap>(tag:K,text="")=>{const e=document.createElement(tag);e.textContent=text;return e}
const stamp=()=>{const d=new Date(),two=(n:number)=>String(n).padStart(2,"0");return d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())}
async function hand(text:string,name:string){
 const file=new File([text],name,{type:"text/plain"})
 try{if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return true}}catch(e){if((e as Error)?.name==="AbortError")return false}
 const a=make("a"),url=URL.createObjectURL(file);a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);return true
}
export function openBackup(save:()=>unknown,build:string){
 document.querySelector("#backup")?.remove()
 const d=make("dialog");d.id="backup";d.className="paperInfo"
 const out=make("button","저장 파일 내보내기"),into=make("button","저장 파일 불러오기"),pick=make("input"),note=make("output"),shut=make("button","닫기"),sure=make("div")
 out.type=into.type=shut.type="button";pick.type="file";pick.accept=".txt,.json,text/plain,application/json";pick.hidden=true;note.setAttribute("aria-live","polite");sure.className="sure";sure.hidden=true
 out.onclick=async()=>{save();if(await hand(JSON.stringify(backupPack()),"mumyeong-save-"+stamp()+".txt"))note.textContent="파일을 잘 보관해 주세요."}
 into.onclick=()=>{pick.value="";pick.click()}
 pick.onchange=async()=>{
  const f=pick.files?.[0];if(!f)return
  if(f.size>8e6){note.textContent="무명전 저장 파일이 아닙니다.";return}
  const got=backupRead(await f.text());if("why" in got){note.textContent=got.why;sure.hidden=true;return}
  const yes=make("button","덮어쓰고 불러오기"),no=make("button","그만두기");yes.type=no.type="button";yes.className="danger"
  note.textContent="";sure.replaceChildren(make("p","이 기기의 공책을 지우고 파일의 공책("+got.wins.toLocaleString("ko-KR")+"승)으로 바꿉니다."),yes,no);sure.hidden=false;out.hidden=into.hidden=shut.hidden=true
  no.onclick=()=>{sure.hidden=true;out.hidden=into.hidden=shut.hidden=false}
  yes.onclick=()=>{if(backupApply(got.pack)){location.reload()}else{note.textContent="불러오지 못했습니다. 저장 공간을 확인해 주세요.";sure.hidden=true;out.hidden=into.hidden=shut.hidden=false}}
 }
 d.append(make("h3","저장 옮기기"),make("p","공책을 파일로 보관해 두면 다른 기기에서 이어 할 수 있습니다."),out,into,pick,sure,note)
 const log=troubleText()
 if(log){const b=make("button","오류 기록 복사");b.type="button";b.className="plain"
  b.onclick=async()=>{const text="무명전 "+build+"\n"+navigator.userAgent+"\n"+log;try{await navigator.clipboard.writeText(text)}catch{const t=make("textarea");t.value=text;d.append(t);t.select();document.execCommand("copy");t.remove()}note.textContent="복사했습니다. 문의 메일에 붙여 주세요."}
  d.append(b)}
 shut.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(shut)
 document.body.append(d);d.showModal();out.blur()
}
