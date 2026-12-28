// One notebook volume = one full game. Everything a later volume needs to change lives here.
// Growth (levels, points, weapons, enhancement) belongs to a volume; looks and purchases belong to the account.
import {saveKey} from "./keys"
import {west} from "./thirdGate"
export type Trait="might"|"guard"|"life"|"speed"|"skill"|"force"|"wit"|"range"
export const volume={
 id:1,
 maxLevel:300,
 // Attack, guard and health run deep. The other four change how the game controls, so they stay short.
 caps:{might:240,guard:160,life:240,speed:60,skill:50,force:75,wit:45,range:30} as Record<Trait,number>,
 perLevel:3
}
// Volume one keeps the original save name.
export const volumeKey=(base:string)=>volume.id===1?base:base+".v"+volume.id
const total=Object.values(volume.caps).reduce((a,b)=>a+b,0)
// The last level hands over whatever is still missing, so a maxed player can always fill every line.
export const pointsAt=(level:number)=>level>=volume.maxLevel?total:Math.min(total,Math.max(0,level-1)*volume.perLevel)
// Saved apart from the volume so the next notebook can open with the same wardrobe.
export const accountKey=saveKey+".account"
export const accountFields=["desk","equippedSlash","equippedSkin","equippedTrail","showSkin","master","rough","diamonds","music","haptic","sensitivity","horse","mount","ownedHorses","ownedSkins","ownedTrails"]

// The books on the shelf. A new volume is one more row here: every screen keeps the frame of volume one
// and only takes these colours. `dark` turns black pen to white on black paper.
export type Look={id:number,name:string,dark:boolean,colours:Record<"paper"|"ruled"|"margin"|"ring"|"name"|"tab"|"tabInk",string>}
export const volumes:Look[]=[
 {id:1,name:"무명전",dark:false,colours:{paper:"#faf7eb",ruled:"#19489722",margin:"#bb233455",ring:"#1c1c24",name:"#c1272d",tab:"#e9e4d2",tabInk:"#5a6076"}},
 {id:2,name:"무명야행",dark:true,colours:{paper:"#13141b",ruled:"#e5e9f530",margin:"#d4475a99",ring:"#d9dce6",name:"#fffdf4",tab:"#2a2c38",tabInk:"#a9adbd"}}
]
// The third notebook: yellowed paper, ink pen and vermilion. Kept off the shelf (not in `volumes`) until the owner opens it;
// only the private build has it (thirdGate.ts).
export const third:Look={id:3,name:"무명서행",dark:false,colours:{paper:"#efe3bf",ruled:"#6b4a1e2e",margin:"#b5301f66",ring:"#2a2118",name:"#b5301f",tab:"#e2d3a6",tabInk:"#6a5a3c"}}
export function thirdOpen():boolean{return !!west}
export function wear(n:number){
 const v=(n===3&&thirdOpen()?third:volumes.find(v=>v.id===n))??volumes[0],root=document.documentElement
 for(const [k,c] of Object.entries(v.colours))if(k!=="tab"&&k!=="tabInk")root.style.setProperty("--"+k,c)
 document.body.classList.toggle("darkBook",v.dark);document.body.classList.toggle("westBook",v.id===3)
}

// The second notebook is open to everyone since 24 December 2026, by the owner's word.
// A declaration, not a constant: the lists of goods ask it while modules are still loading.
export function secondOpen():boolean{return true}
// Goods that belong to volume two stay off every shelf until it opens. Cuts carry the prefix "cut-".
export const secondGoods=new Set(["gumiho","reaper","dokkaebi","navy","cut-wisp","cut-crow","wisp","crow"])
export const onShelf=(id:string)=>!secondGoods.has(id)||secondOpen()
