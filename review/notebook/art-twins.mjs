// node art-twins.mjs : no two pictures of one shelf may be the same idea in another colour.
// Hit bursts and dash trails are compared by outline alone (a recolour is a twin); sold cuts by outline and colour together.
// Prints the closest pairs; anything over the line stops ship.sh. A new picture too close to an old one must be redrawn, not renamed.
import {readdirSync} from "node:fs"
import sharp from "sharp"
const N=28,LINE=+(process.argv[2]||.93)
async function cell(file,cols,rows,i){
 const m=await sharp(file).metadata(),w=Math.floor(m.width/cols),h=Math.floor(m.height/rows)
 const cut=sharp(file).extract({left:i%cols*w,top:Math.floor(i/cols)*h,width:w,height:h}).ensureAlpha()
 const t=await cut.clone().toBuffer()
 const {data}=await sharp(t).resize(N,N,{fit:"fill"}).raw().toBuffer({resolveWithObject:true})
 // Three readings of the shape: how full each column is, each row, and each ring out from the middle.
 const col=Array(N).fill(0),row=Array(N).fill(0),ring=Array(N/2).fill(0),seen=Array(N/2).fill(0),rgb=[0,0,0];let k=0
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=(y*N+x)*4,a=data[p+3]/255;col[x]+=a/N;row[y]+=a/N;const r=Math.min(N/2-1,Math.floor(Math.hypot(x-N/2+.5,y-N/2+.5)));ring[r]+=a;seen[r]++;if(a>.2){k++;for(let c=0;c<3;c++)rgb[c]+=data[p+c]}}
 return {m:m.width/cols/(m.height/rows),col,row,ring:ring.map((v,i)=>v/seen[i]),rgb:rgb.map(v=>v/Math.max(1,k))}
}
// Best match over the four mirror images, so a flipped copy is still a copy.
function alike(a,b){
 let best=0
 for(const [fx,fy] of [[0,0],[1,0],[0,1],[1,1]]){const A=[...a.col,...a.row,...a.ring],B=[...(fx?[...b.col].reverse():b.col),...(fy?[...b.row].reverse():b.row),...b.ring];let d=0;for(let i=0;i<A.length;i++)d+=Math.abs(A[i]-B[i]);best=Math.max(best,1-d/A.length*2.2)}
 return best
}
const far=(a,b)=>Math.hypot(...a.rgb.map((v,i)=>v-b.rgb[i]))
const shelves=[
 ["타격",readdirSync("hits").filter(f=>f.endsWith(".png")).map(f=>["hits/"+f,4,1,1]),LINE,0],
 ["대시",readdirSync("dashes").filter(f=>f.endsWith(".png")).map(f=>["dashes/"+f,2,1,0]),LINE,0],
 ["베기 폭발",readdirSync(".").filter(f=>/^cut-.*\.webp$/.test(f)).map(f=>[f,3,2,3]),LINE+.04,46],
 ["베기 기둥",readdirSync(".").filter(f=>/^cut-.*\.webp$/.test(f)).map(f=>[f,3,2,5]),LINE+.04,46]
]
let bad=0
for(const [name,files,line,tint] of shelves){
 const cells=await Promise.all(files.map(async([f,c,r,i])=>[f,await cell(f,c,r,i)])),pairs=[]
 for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++)pairs.push([alike(cells[i][1],cells[j][1]),far(cells[i][1],cells[j][1]),cells[i][0],cells[j][0]])
 pairs.sort((a,b)=>b[0]-a[0]);const twins=pairs.filter(([s,d])=>s>line&&(!tint||d<tint))
 if(!pairs.length)continue
 console.log(name,cells.length+"장 · 가장 닮은 둘",pairs[0][2],pairs[0][3],pairs[0][0].toFixed(2),"색 차이",Math.round(pairs[0][1]),twins.length?"":"· 통과")
 for(const [s,d,a,b] of twins){bad++;console.log(" - 닮은 그림:",a,b,"겹침",s.toFixed(2),"색 차이",Math.round(d))}
}
if(bad)process.exit(1)
