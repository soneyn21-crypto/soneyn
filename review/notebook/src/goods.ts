import data from "./goods.json" with {type:"json"}
// The one ledger of sold goods. A weapon, an outfit or a cut is written here once; the shelves, the battle, the saddle,
// the price table and the store's list all read it. `like` names the ordinary weapon a new one moves like.
export type Arm={id:string,name:string,price:number,say:string,role:string,like:string,grip:string,body:number[],balance:number[],handling:(number|string)[],spin:number[],sound:number[],form:string[],sheet:string,box:number[],mote?:number}
export type Coat={id:string,name:string,price:number,say:string,volume:number,mote?:number}
export type Cut={id:string,name:string,price:number,say:string,fx:{flick?:number,chain?:boolean,linger:number}}
// Which drawing a figure was taken from, written down only while a test is watching: every screen must use the same one.
export const witness:{log?:Set<string>}={}
// The paper under the figures: white in the first volume, black in the second.
export const underlay={black:false}
export const arms=data.weapons as Arm[],coats=data.looks as Coat[],cuts=data.cuts as Cut[]
