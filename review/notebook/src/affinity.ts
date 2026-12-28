import {arms} from "./goods"
// Coefficients apply to invested points, never to equipment or to arena rules.
function style(title:string,edge:string,range:number,might:number,guard:number,speed:number,skill:number,force:number){
 return {title,edge,range,might,guard,speed,skill,force}
}
const schools={
 short:style("근접 기습","세 번 연달아 침 · 측후방 피해 +25%",.12,.93,.87,1.24,1.24,.72),
 twin:style("쌍수 연격","되치는 두 번째 칼 · 빈틈 피해 +25%",.18,.96,.89,1.14,1.28,.7),
 sword:style("검술","정면 맞대결 피해 +18%",.26,1,1.12,1.04,1.08,.82),
 saber:style("발도","측후방 피해 +18%",.28,1.04,.93,1.12,1.06,.85),
 pole:style("장창","끝거리 피해 +18%",.4,.96,.93,1.06,.96,.96),
 blunt:style("중병기","땅울림에 병사 비틀 · 방패 절반 무시",.2,1.14,1.02,.76,.8,1.25),
 sweep:style("언월도","등 뒤까지 벰 · 회전참 피해 +20%",.32,1.08,1,.88,.86,1.12),
 ji:style("파진","돌진 중 두 번째 적부터 +25%",.3,1.02,.89,.84,.89,1.2),
 chain:style("변칙 병기","가장 먼 사거리 · 빈틈 피해 +25%",.3,.97,.95,1.04,1.13,1.04),
 ward:style("수비 반격","바람에 밀려남 · 맞대결 피해 +20%",.16,.94,1.24,1.02,1.08,.87)
}
export type School=keyof typeof schools
const ids:Record<School,string>={
 short:"fist claw katar kris ring",
 twin:"twins ironji baton pairjian nunchaku",
 sword:"jeokso yongyeon cutter han qing jade tassel yitian saw fork",
 saber:"saber willow tiger katana hook rings",
 pole:"leaf silver serpent lance cross ge trident",
 blunt:"hammer club axe breaker maul morning dragon cleaver",
 sweep:"moon glaive spade crescent wheelblade",
 ji:"skyji halberd",
 chain:"whip chain gourd whips staff",
 ward:"tonfa fan"
}
export const schoolOf=new Map<string,School>()
for(const key of Object.keys(ids) as School[])for(const id of ids[key].split(" "))schoolOf.set(id,key)
for(const a of arms)schoolOf.set(a.id,schoolOf.get(a.like)!)
export const affinity=(id:string)=>schools[schoolOf.get(id)??"sword"]
export const roundStat=(n:number)=>Math.round(n*100)/100
export function reachGain(id:string,points:number){return roundStat(affinity(id).range*points)}
export function traitText(id:string,key:string,n:number,other:string){
 const a=affinity(id)
 if(key==="range")return "사거리 +"+reachGain(id,n)+" · 1점당 +"+a.range
 if(key==="might"||key==="guard")return (key==="might"?"공격":"방어")+" +"+Math.round(n*a[key])+" · 1점당 "+a[key]
 if(key==="speed"||key==="skill"||key==="force"){
   const rate=a[key]*(key==="force"?1:.5)
   return ({speed:"돌진 속도 +",skill:"공격 간격 −",force:"밀기 +"})[key]+roundStat(rate*n)+"% · 1점당 "+rate+"%"
 }
 return other
}
