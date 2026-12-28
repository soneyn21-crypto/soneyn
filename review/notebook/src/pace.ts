// How strong a player who spends about three quarters of what they earn is on the way through
// each difficulty, played in order. Enemies are cut to that measure. Made by balance-table.mjs.
// [battle, damage per cut on a general, defence, health, damage on a soldier, combat power]
type Knot=[number,number,number,number,number,number]
const table:Knot[][]=[
 [[1,33,10,120,29,43776],[30,55,53,172,50,81430],[60,62,82,210,58,104402],[100,73,85,228,74,121853],[200,119,133,309,114,183962],[350,167,174,404,154,246098],[500,220,212,499,194,308183],[650,252,241,567,224,354094]],
 [[1,271,241,567,225,354902],[30,268,246,578,230,362207],[60,271,251,592,235,370304],[100,275,257,607,241,380474],[200,294,274,645,258,406075],[350,327,300,710,286,448649],[500,367,325,771,315,491393],[650,397,348,827,344,531856]],
 [[1,415,350,832,345,534081],[30,411,353,841,349,540116],[60,413,357,851,352,546163],[100,416,365,865,358,555209],[200,430,374,892,371,573623],[350,457,387,932,394,605135],[500,489,401,973,416,635379],[650,515,415,1014,442,668512]],
 [[1,534,415,1014,443,669277],[30,529,417,1022,446,674073],[60,530,420,1031,449,679941],[100,532,423,1037,454,685583],[200,542,432,1067,464,702670],[350,555,443,1105,475,723908],[500,571,446,1129,485,739174],[650,578,448,1131,494,747044]]
]
export function player(tier:number,n:number){
 const t=table[tier]??table[1],m=Math.max(1,Math.min(n,650)),k=Math.max(1,t.findIndex(a=>a[0]>=m)),a=t[k-1],b=t[k],u=(m-a[0])/(b[0]-a[0])
 const at=(i:number)=>a[i]+(b[i]-a[i])*u
 return {cut:at(1),def:at(2),hp:at(3),sweep:at(4),power:at(5)}
}
// Easy forgives, normal asks for care, hard punishes, hell is for a finished build.
export const pace=[
 {cuts:7.2,takes:17,soldier:1.2,sting:.052,wait:1,rush:0},
 {cuts:8,takes:13,soldier:1.4,sting:.058,wait:.98,rush:8},
 {cuts:9,takes:9.6,soldier:1.55,sting:.068,wait:.92,rush:20},
 {cuts:10,takes:7,soldier:1.75,sting:.086,wait:.85,rush:34}
]
