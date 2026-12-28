// The ledger belongs to the reader. Story progress and rivals are scoped to a volume.
export type Deed={id:string,name:string,condition:string,line:string}
export type LegendBook={id:string,title:string,deeds:Record<string,Deed>,voices:Record<string,string>}
export type RecordPage={cleared:number,rivals:Record<string,number>,deeds:string[]}
export function freshLegend(){
 return {books:{} as Record<string,RecordPage>,defeats:0,chain:0,streak:0,best:0,chosen:""}
}
export type Legend=ReturnType<typeof freshLegend>
export function recordFor(l:Legend,book:LegendBook){
 return l.books[book.id]??={cleared:0,rivals:{},deeds:[]}
}
export function tally(l:Legend){
 let score=Math.floor(l.defeats/5)+Math.floor(l.chain/5)*3,distinct=0,leaders=0
 for(const b of Object.values(l.books)){
  score+=b.cleared*3+b.deeds.length*20
  for(const n of Object.values(b.rivals)){
   distinct++;leaders+=n;score+=12+Math.min(n-1,3)*2
  }
 }
 return {score,distinct,leaders}
}
export const ranks=[["무명",0],["신예",12],["맹장",60],["명장",240],["영웅",750],["천하무쌍",2000]] as const
export const renownRankOf=(score:number)=>ranks.filter(r=>score>=r[1]).length-1
export function titles(l:Legend,books:LegendBook[]){
 const {distinct}=tally(l)
 const entries=[
  {id:"novice",name:"무명",condition:"첫 출정",open:true},
  {id:"first",name:"선봉장",condition:"첫 적장 격파",open:distinct>0},
  {id:"streak",name:"파죽지세",condition:"패배 없이 적장 3명 격파",open:l.best>=3},
  {id:"ghost",name:"귀신",condition:"8연참 달성",open:l.chain>=8},
  {id:"hundred",name:"백인참",condition:"누적 100명 격파",open:l.defeats>=100},
  ...books.flatMap(book=>Object.values(book.deeds).map(d=>({
   id:book.id+"/"+d.id,name:d.name,condition:d.condition,open:!!l.books[book.id]?.deeds.includes(d.id)
  }))),
  {id:"lord",name:"군신",condition:"서로 다른 적장 20명 격파",open:distinct>=20}
 ]
 const automatic=entries.filter(t=>t.open).at(-1)!
 const active=entries.find(t=>t.id===l.chosen&&t.open)??automatic
 return {entries,active,automatic}
}
export function remember(l:Legend,book:LegendBook,page:number,key:string,leader?:string){
 const b=recordFor(l,book),d=book.deeds[key]
 if(page<=b.cleared)return
 b.cleared=page
 if(d&&!b.deeds.includes(d.id))b.deeds.push(d.id)
 if(leader)recordRival(l,book,leader)
}
export function recordRival(l:Legend,book:LegendBook,name:string){
 const b=recordFor(l,book)
 b.rivals[name]=(b.rivals[name]??0)+1
 l.best=Math.max(l.best,++l.streak)
}
export function recognition(l:Legend,book:LegendBook,name:string,epithet:string){
 const b=recordFor(l,book)
 if(b.rivals[name])return "지난번의 빚, 오늘 갚겠다!"
 const deed=Object.values(book.deeds).reverse().find(d=>b.deeds.includes(d.id))
 if(deed&&(name==="조운"||!book.voices[name]&&Object.keys(b.rivals).length%3===0))return deed.line
 if(l.streak>=3)return "연승은 여기까지다. 나와 겨뤄라!"
 if(tally(l).score>=60)return book.voices[name]??"「"+epithet+"」! 그 이름값을 보자."
 return ""
}
