import {state} from "./state"

const slots=["pen","impact","sound","digits","theme"]
const base=["삼색 볼펜","기본 타격","기본 타격음","기본 숫자","공책 종이"]
export const effectCatalog=[
 ...slots.map((slot,i)=>({slot,id:"default-"+slot,name:base[i],tier:"기본",description:"기본 연출로 돌아갑니다.",ready:true,wins:0})),
 ...[
 ["gold","pen","금펜","일반","황금빛 펜촉으로 그은 궤적",5],
 ["neon","pen","형광펜","일반","겹쳐 칠한 형광 잉크",5],
 ["brush","pen","먹물 붓","일반","먹을 머금은 짙은 붓끝",5],
 ["script","digits","손글씨 숫자","일반","한 획씩 쓴 피해 숫자",5],
 ["night","theme","감청 공책","일반","감청색 표지와 차분한 속지",5],
 ["tear","impact","찢어진 종이","고급","갈라지는 종이와 흩어진 조각",15],
 ["seal","impact","붉은 낙관","고급","마지막 일격에 찍히는 낙관",15],
 ["bloom","impact","먹물 번짐","고급","쓰러진 자리에 퍼지는 먹빛",15],
 ["stamp","sound","낙관 타격음","고급","둔탁한 도장 소리",15],
 ["hero","impact","관우 · 청룡언월","명장 에디션","초승달 참격과 관우의 한마디 · 전용 타격음",40]
 ].map(([id,slot,name,tier,description,wins])=>({id:String(id),slot:String(slot),name:String(name),tier:String(tier),description:String(description),wins:Number(wins),ready:true}))
]
const byId=new Map(effectCatalog.map(item=>[item.id,item]))
const find=(id:string)=>byId.get(id)
const key="notebook.duel.v1.effects.v1"
type Book={worn:Record<string,string>,used:string[],pending:string}
function read():Book{
 try{
  const value=JSON.parse(localStorage.getItem(key)||"null")
  if(value&&Array.isArray(value.used)&&value.worn&&typeof value.worn==="object"&&typeof value.pending==="string")return value
 }catch{}
 return {worn:{},used:[],pending:""}
}
let book=read()
let active:typeof effectCatalog[number]|undefined
function write(next:Book){
 
 try{localStorage.setItem(key,JSON.stringify(next))}catch{return false}
 book=next
 window.dispatchEvent(new Event("effectsChanged"))
 return true
}
export function currentEffect(slot:string){
 if(state.mode==="battle")return "default"
 if(active?.slot===slot)return active.id
 const id=book.worn[slot]
 const item=byId.get(id)
 return item?.slot===slot&&item.wins&&canEquip(id)?id:"default"
}
export function canEquip(id:string){
 const item=find(id)
 return !!item?.ready&&(state.trialBook.bosses??0)>=item.wins
}
export function equipEffect(id:string){
 const item=find(id)
 if(!item||!canEquip(id))return false
 return write({...book,worn:{...book.worn,[item.slot]:id}})
}
export function tryEffect(id:string){
 const item=find(id)
 if(!item?.ready||!item.wins||book.used.includes(id)||book.pending)return false
 return write({...book,pending:id})
}
export function beginEffects(){
 active=undefined
 if(state.mode!=="solo")return
 const next=find(book.pending)
 if(!next?.ready||!next.wins||book.used.includes(next.id))return
 active=next
 if(!write({...book,pending:"",used:[...book.used,next.id]}))active=undefined
}
export function endEffects(){
 if(active){active=undefined;window.dispatchEvent(new Event("effectsChanged"))}
}
export function effectTrialState(id:string){
 if(book.used.includes(id))return "used"
 if(book.pending===id)return "pending"
 return book.pending?"busy":"available"
}
