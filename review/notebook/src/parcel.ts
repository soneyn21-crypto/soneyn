// Presents the owner sends to a person he chose. A parcel is a short text with his seal on it: the game knows the public
// half only, so it can tell a real one from a made-up one but can never make one. Nothing is asked of any server.
import {saveKey} from "./keys"
export type Load={all?:1,w?:string[],l?:string[],m?:string[],c?:string[],k?:string[],g?:number,d?:number,t?:number}
export type Parcel=Load&{n:string,x:number,to?:string}
const seal={kty:"EC",crv:"P-256",x:"5EhlezOxZuQJPPvwS-_21jkOleX1_yzKUVf52NVuE6o",y:"tBR9Rov96EruJZQv3ibcxA4WOT_Aa29Ma8HaFq-h2Wg"}
const how={name:"ECDSA",hash:"SHA-256"}
const bookKey=saveKey+".parcels",meKey=saveKey+".me"
const letters="ABCDEFGHJKMNPQRSTUVWXYZ23456789"
const pick=(n:number)=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>letters[b%letters.length]).join("")
const pack=(b:Uint8Array)=>btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")
const unpack=(t:string)=>Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))
const today=()=>Math.floor(Date.now()/864e5)
type Kept={got:string[],own:string[]}
function kept():Kept{try{const v=JSON.parse(localStorage.getItem(bookKey)??"{}");return {got:Array.isArray(v.got)?v.got:[],own:Array.isArray(v.own)?v.own:[]}}catch{return {got:[],own:[]}}}
// Things that are not on any shelf of owned goods: no advertisements, and the doodle style.
export const given=(id:string)=>kept().own.includes(id)
export function myNumber(){let v=localStorage.getItem(meKey);if(!v||!/^[A-Z2-9]{6}$/.test(v)){v=pick(6);try{localStorage.setItem(meKey,v)}catch{}}return v}
export const tidy=(t:string)=>(t.match(/[A-Za-z0-9_-]{24,}\.[A-Za-z0-9_-]{80,}/)??[""])[0]
export async function wrap(load:Load,secret:string,days=7,to=""):Promise<string>{
 const key=await crypto.subtle.importKey("jwk",{...seal,d:secret.trim()},{name:"ECDSA",namedCurve:"P-256"},false,["sign"])
 const body=new TextEncoder().encode(JSON.stringify({...load,n:pick(10),x:today()+days,...(to?{to}:{})}))
 return pack(body)+"."+pack(new Uint8Array(await crypto.subtle.sign(how,key,body)))
}
export type Read={parcel:Parcel}|{why:string}
export async function read(text:string):Promise<Read>{
 const code=tidy(text);if(!code)return {why:"선물 코드가 아닙니다. 받은 글을 그대로 붙여 넣어 주세요."}
 try{
  const [a,b]=code.split("."),body=unpack(a),key=await crypto.subtle.importKey("jwk",seal,{name:"ECDSA",namedCurve:"P-256"},false,["verify"])
  if(!await crypto.subtle.verify(how,key,unpack(b),body))return {why:"코드가 잘렸거나 맞지 않습니다. 끝까지 복사했는지 봐 주세요."}
  const parcel=JSON.parse(new TextDecoder().decode(body)) as Parcel
  if(parcel.to&&parcel.to!==myNumber())return {why:"다른 사람에게 보낸 선물입니다. 내 번호는 "+myNumber()+"입니다."}
  if(kept().got.includes(parcel.n))return {why:"이미 받은 선물입니다."}
  if(today()>parcel.x)return {why:"받을 수 있는 날이 지났습니다."}
  return {parcel}
 }catch{return {why:"코드를 읽지 못했습니다. 다시 붙여 넣어 주세요."}}
}
export function sign(p:Parcel){const v=kept();v.got=[...v.got,p.n].slice(-400);for(const id of p.all?["clear","scrawl"]:p.k??[])if(!v.own.includes(id))v.own.push(id);localStorage.setItem(bookKey,JSON.stringify(v))}
