// Volume three as a book: nine chapters of nine crossings, one battle per spoken line.
// Data only. The screens of volume two (nightBook) take this shape when the pictures arrive.
import {tales,threads,coda} from "./westTales"
export type Mood="희"|"노"|"애"|"락"
export type Chapter={n:number,title:string,road:string,foe:string,year:string,first:number}
export type Crossing={n:number,chapter:Chapter,step:number,title:string,name:string,mood:Mood,lines:string[],source:string,first:number,boss:boolean,link:string,goal:string}
export const chapters:Chapter[]=[],book:Crossing[]=[]
const links=threads.split("\n").map(r=>r.split("|").slice(1))
let at=1
for(const row of tales.split("\n")){
 if(row[0]==="#"){const [n,title,road,foe,year]=row.slice(1).split("|");chapters.push({n:+n,title,road,foe,year,first:at});continue}
 const [title,name,mood,...rest]=row.split("|"),chapter=chapters.at(-1)!,step=book.length%9+1
 book.push({n:book.length+1,chapter,step,title,name,mood:mood as Mood,lines:rest.slice(0,-1),source:rest.at(-1)!,first:at,boss:step===9,link:links[book.length][0],goal:links[book.length][1]});at+=rest.length-1
}
export const lastPage=at-1
export const crossingAt=(page:number)=>{let lo=0;for(let i=0;i<book.length&&book[i].first<=page;i++)lo=i;return book[lo]}
export const ending=coda.split("\n")
