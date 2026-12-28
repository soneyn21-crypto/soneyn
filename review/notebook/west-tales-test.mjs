// Volume three manuscript: nine chapters of nine crossings, every field filled, every crossing has its road and its footnote.
import {readFileSync} from 'node:fs'
const src=readFileSync(new URL('./src/westTales.ts',import.meta.url),'utf8'),pick=k=>{const a=src.indexOf(k+'=`')+k.length+2;return src.slice(a,src.indexOf('`',a))}
const tales=pick('tales').split('\n'),threads=pick('threads').split('\n'),coda=pick('coda').split('\n');let bad=0;const no=(m)=>{bad++;console.log('FAIL',m)}
const heads=tales.filter(r=>r[0]==='#'),rows=tales.filter(r=>r[0]!=='#')
if(heads.length!==9)no('chapters '+heads.length);if(rows.length!==81)no('crossings '+rows.length);if(threads.length!==81)no('threads '+threads.length)
heads.forEach((h,i)=>{const f=h.slice(1).split('|');if(f.length!==5||+f[0]!==i+1||f.some(x=>!x.trim()))no('chapter head '+h.slice(0,30))})
let chapter=0,step=0,battles=0;const titles=new Set
for(const r of tales){
 if(r[0]==='#'){if(chapter&&step!==9)no('chapter '+chapter+' has '+step);chapter++;step=0;continue}
 step++;const f=r.split('|'),[title,name,mood]=f,lines=f.slice(3,-1),source=f.at(-1)
 if(f.length<12||f.length>13)no(title+' fields '+f.length);if(f.some(x=>!x.trim()))no(title+' empty field')
 if(!'희노애락'.includes(mood)||mood.length!==1)no(title+' mood '+mood);if(!/^서유기 제\d+(~\d+)?회$/.test(source))no(title+' source '+source)
 if(titles.has(title))no('twice '+title);titles.add(title);battles+=lines.length
 // The nameless one never speaks, and nobody speaks a name for them.
 for(const l of lines.slice(1,-1)){if(!/^[^:]{1,9}: .+/.test(l))no(title+' unspoken line: '+l.slice(0,24));if(/^(무명|나): /.test(l))no(title+' the nameless one speaks')}
 if(/[A-Za-z]/.test(r))no(title+' latin letters');if(/  |\s\||\|\s/.test(r))no(title+' stray space')
}
if(step!==9)no('last chapter has '+step)
threads.forEach((t,i)=>{const f=t.split('|');if(f.length!==3||+f[0]!==i+1||f.some(x=>!x.trim()))no('thread '+(i+1))})
if(coda.length<6||coda.at(-1)!=='다음 공책에서.')no('coda')
// What the wolf calls the nameless one changes once, and never goes back.
const all=rows.join('\n'),firstBrother=rows.findIndex(r=>/아우/.test(r)),lastPorter=rows.findLastIndex(r=>/오공: [^|]*짐꾼[.,!]/.test(r))
if(firstBrother<0||lastPorter>firstBrother)no('address order: porter '+lastPorter+' brother '+firstBrother)
// Every chapter has all four ranks, no name appears twice in a chapter, and a habit or a master belongs to a foe on the list.
{const f=readFileSync(new URL('./src/westFoes.ts',import.meta.url),'utf8'),rows=[...f.matchAll(/row\((\d),"(\w+)","([^"]+)"\)/g)].map(m=>({c:+m[1],r:m[2],names:m[3].split(', ').map(t=>t.split('/')[0])}))
 const all=new Set(rows.flatMap(r=>r.names));for(let c=1;c<=9;c++){const mine=rows.filter(r=>r.c===c);for(const k of ['small','middle','large','boss'])if(!mine.some(r=>r.r===k))no('chapter '+c+' has no '+k+' foe');const seen=new Set;for(const n of mine.flatMap(r=>r.names)){if(seen.has(n))no('twice in chapter '+c+': '+n);seen.add(n)}}
 for(const block of ['habits','masters']){const body=f.slice(f.indexOf('export const '+block));for(const m of body.slice(0,body.indexOf('\n}')+2).matchAll(/"([^"]+)":/g))if(!all.has(m[1]))no(block+' names a stranger: '+m[1])}
 // The boss of each ninth crossing is on that chapter's list.
 let ch=0,st=0;for(const r of tales){if(r[0]==='#'){ch++;st=0;continue}st++;if(st===9){const who=r.split('|')[1];if(!['여래','진원대선','흑웅정','관음','오계국 왕','독각시대왕','우마왕','다목괴','봉선군 군수','오공'].includes(who)&&!rows.some(x=>x.c===ch&&x.names.includes(who)))no('ninth crossing of chapter '+ch+' meets '+who+', who is on no list')}}
}
// Every crossing with a fight has a trial of this volume's own, and nothing of the second volume's hells runs there (대표 2026-12-28).
{const f=readFileSync(new URL('./src/westTrials.ts',import.meta.url),'utf8'),n=readFileSync(new URL('./src/night.ts',import.meta.url),'utf8'),w=readFileSync(new URL('./src/west.ts',import.meta.url),'utf8')
 const plan=f.match(/const plan=`([\s\S]*?)`/)[1].replace(/\n/g,'|').split('|'),kinds=new Set(f.match(/type Kind=([^\n]+)/)[1].match(/\w+/g)),cast=w.match(/const rows=`([\s\S]*?)`/)[1].split('\n');if(plan.length!==81)no('trials '+plan.length)
 plan.forEach((r,i)=>{for(const k of r.split(' ').filter(Boolean))if(!kinds.has(k))no('trial '+(i+1)+' '+k);if(!r&&!cast[i].startsWith('scene')&&cast[i].trim()!=='scene')no('no trial at '+(i+1))})
 cast.forEach((r,i)=>{if(r!=='scene'&&r.split('|')[1]==='-')no('nobody bigger than the crowd at '+(i+1))})
 for(let c=0;c<8;c++){const a=new Set(plan.slice(c*9,c*9+9).flatMap(r=>r.split(' '))),b=plan.slice(c*9+9,c*9+18).flatMap(r=>r.split(' ')).filter(Boolean);if(b.every(k=>a.has(k)))no('chapter '+(c+2)+' brings nothing new')}
 if(!n.includes('const rule=()=>night.west?0:night.hell'))no('the hells of volume two run in volume three')
 for(const x of ['trap=','woeNames','relics','yard='])if(w.includes('export const '+x))no('volume two part in west.ts: '+x)}
if(bad)process.exit(1);console.log('PASS volume three: 9 chapters, 81 crossings, '+battles+' battles, 81 roads')
