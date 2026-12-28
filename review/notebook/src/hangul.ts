// Names are written the way a hand writes them: every letter is a list of strokes in their proper order.
type P=[number,number];export type Stroke=P[]
const arc=(cx:number,cy:number,rx:number,ry:number):Stroke=>Array.from({length:19},(_,i)=>{const a=-1.75-i/18*6.4;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]})
const G:Stroke=[[0,0],[1,0],[.92,.5],[.72,1]]
const cons:Record<string,Stroke[]>={
 ㄱ:[G],ㄴ:[[[0,0],[0,1],[1,.94]]],ㄷ:[[[0,0],[1,0]],[[0,0],[0,1],[1,1]]],ㄹ:[[[0,0],[1,0],[.97,.5]],[[0,.5],[.97,.5]],[[0,.5],[0,1],[1,.98]]],
 ㅁ:[[[0,0],[.04,1]],[[0,0],[1,0],[.95,1]],[[.04,1],[.95,1]]],ㅂ:[[[0,0],[.04,1]],[[1,0],[.96,1]],[[.02,.48],[.98,.48]],[[.04,1],[.96,1]]],
 ㅅ:[[[.52,0],[.42,.5],[0,1]],[[.46,.42],[1,1]]],ㅇ:[arc(.5,.5,.5,.5)],ㅈ:[[[.04,.02],[.94,.02],[.6,.5],[0,1]],[[.55,.52],[1,1]]],
 ㅊ:[[[.36,0],[.64,.02]],[[.04,.26],[.94,.26],[.6,.62],[0,1]],[[.55,.64],[1,1]]],ㅋ:[G,[[.04,.48],[.92,.46]]],
 ㅌ:[[[0,0],[1,0]],[[0,.5],[.95,.5]],[[0,0],[0,1],[1,1]]],ㅍ:[[[0,0],[1,0]],[[.3,.02],[.34,.98]],[[.7,.02],[.66,.98]],[[0,1],[1,1]]],
 ㅎ:[[[.36,0],[.64,.02]],[[.02,.24],[.98,.24]],arc(.5,.7,.36,.3)]}
const twin=(a:string,b:string)=>[...cons[a].map(s=>s.map(([x,y])=>[x*.46,y] as P)),...cons[b].map(s=>s.map(([x,y])=>[.54+x*.46,y] as P))]
const pairs:Record<string,string>={ㄲ:"ㄱㄱ",ㄸ:"ㄷㄷ",ㅃ:"ㅂㅂ",ㅆ:"ㅅㅅ",ㅉ:"ㅈㅈ",ㄳ:"ㄱㅅ",ㄵ:"ㄴㅈ",ㄶ:"ㄴㅎ",ㄺ:"ㄹㄱ",ㄻ:"ㄹㅁ",ㄼ:"ㄹㅂ",ㄽ:"ㄹㅅ",ㄾ:"ㄹㅌ",ㄿ:"ㄹㅍ",ㅀ:"ㄹㅎ",ㅄ:"ㅂㅅ"}
for(const k in pairs)cons[k]=twin(pairs[k][0],pairs[k][1])
const V:Stroke=[[.5,0],[.5,1]],tick=(y:number,side:1|-1):Stroke=>side>0?[[.5,y],[1.2,y]]:[[-.2,y],[.5,y]]
// Upright vowels stand to the right of the first letter, flat ones lie under it.
const up:Record<string,Stroke[]>={ㅏ:[V,tick(.46,1)],ㅑ:[V,tick(.34,1),tick(.6,1)],ㅓ:[tick(.46,-1),V],ㅕ:[tick(.34,-1),tick(.6,-1),V],ㅣ:[V],
 ㅐ:[[[.1,.02],[.1,.96]],[[.1,.47],[.9,.47]],[[.9,0],[.9,1]]],ㅒ:[[[.1,.02],[.1,.96]],[[.1,.36],[.9,.36]],[[.1,.6],[.9,.6]],[[.9,0],[.9,1]]],
 ㅔ:[[[-.25,.47],[.35,.47]],[[.35,.02],[.35,.96]],[[.95,0],[.95,1]]],ㅖ:[[[-.25,.36],[.35,.36]],[[-.25,.6],[.35,.6]],[[.35,.02],[.35,.96]],[[.95,0],[.95,1]]]}
const flat:Record<string,Stroke[]>={ㅗ:[[[.5,0],[.5,.94]],[[0,1],[1,1]]],ㅛ:[[[.34,0],[.34,.94]],[[.66,0],[.66,.94]],[[0,1],[1,1]]],ㅜ:[[[0,0],[1,0]],[[.5,0],[.5,1]]],ㅠ:[[[0,0],[1,0]],[[.35,0],[.33,1]],[[.65,0],[.67,1]]],ㅡ:[[[0,.4],[1,.4]]]}
const both:Record<string,string>={ㅘ:"ㅗㅏ",ㅙ:"ㅗㅐ",ㅚ:"ㅗㅣ",ㅝ:"ㅜㅓ",ㅞ:"ㅜㅔ",ㅟ:"ㅜㅣ",ㅢ:"ㅡㅣ"}
const first=[..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"],mid=[..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"],last=["",..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"]
const put=(list:Stroke[],x:number,y:number,w:number,h:number)=>list.map(s=>s.map(([a,b])=>[x+a*w,y+b*h] as P))
const known=new Map<string,Stroke[]>()
// Strokes of one letter in a 100 x 100 square.
export function letter(ch:string):Stroke[]{
 const old=known.get(ch);if(old)return old
 const n=ch.charCodeAt(0)-0xac00;if(n<0||n>11171)return []
 const a=first[Math.floor(n/588)],v=mid[Math.floor(n%588/28)],z=last[n%28],out:Stroke[]=[]
 if(up[v]){const wide="ㅐㅒㅔㅖ".includes(v)?18:14;out.push(...z?put(cons[a],12,12,40,34):put(cons[a],12,24,40,46),...z?put(up[v],64,5,wide,50):put(up[v],64,8,wide,84))}
 else if(flat[v])out.push(...z?put(cons[a],27,6,46,26):put(cons[a],25,10,50,36),...put(flat[v],8,z?(v==="ㅜ"||v==="ㅠ"?43:37):v==="ㅜ"||v==="ㅠ"?62:55,84,z?v==="ㅜ"||v==="ㅠ"?16:14:v==="ㅜ"||v==="ㅠ"?32:24))
 else{const [h,u]=both[v],low=h==="ㅜ";out.push(...z?put(cons[a],12,7,38,25):put(cons[a],12,12,40,34),...put(flat[h],5,z?low?42:37:low?62:56,56,z?13:low?26:18),...z?put(up[u],70,4,14,54):put(up[u],70,6,14,86))}
 if(z)out.push(...put(cons[z],26,66,52,27))
 known.set(ch,out);return out
}
export type Script={strokes:Stroke[],lengths:number[],total:number,ends:number[],size:number}
// A whole name laid out in a box; `ends` marks how much ink each letter needs.
export function script(name:string,x:number,y:number,w:number,h:number):Script{
 const chars=[...name],units=chars.reduce((a,c)=>a+(c===" "?.4:1),0),size=Math.min(h,w/Math.max(1,units)),strokes:Stroke[]=[],ends:number[]=[],lengths:number[]=[]
 let cx=x+(w-size*units)/2,total=0;const top=y+(h-size)/2
 for(const c of chars){
  if(c===" "){cx+=size*.4;continue}
  for(const s of letter(c)){const q=s.map(([a,b])=>[cx+a*size/100,top+b*size/100] as P);let l=0;for(let i=1;i<q.length;i++)l+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);strokes.push(q);lengths.push(l);total+=l}
  ends.push(total);cx+=size
 }
 return {strokes,lengths,total,ends,size}
}
// Lay down `ink` units of the name and report where the pen stands.
export function write(c:CanvasRenderingContext2D,s:Script,ink:number,width:number):P|undefined{
 let left=ink,tip:P|undefined;c.lineCap=c.lineJoin="round"
 for(let i=0;i<s.strokes.length;i++){
  if(left<=0){tip??=s.strokes[i][0];break}
  const q=s.strokes[i],len=s.lengths[i];let run=0
  for(let k=1;k<q.length;k++){
   const [ax,ay]=q[k-1],[bx,by]=q[k],d=Math.hypot(bx-ax,by-ay),use=Math.min(d,left-run),n=Math.max(1,Math.ceil(use/(width*.8)))
   if(use<=0)break
   for(let j=0;j<n;j++){
    const u=use*j/n,v=use*(j+1)/n,at=(run+v)/len
    // Pressed at the start, lighter through the middle, pressed again at the end.
    c.lineWidth=width*(.84+.2*Math.abs(at-.5)*2)
    c.beginPath();c.moveTo(ax+(bx-ax)*u/d,ay+(by-ay)*u/d);c.lineTo(ax+(bx-ax)*v/d,ay+(by-ay)*v/d);c.stroke()
   }
   tip=[ax+(bx-ax)*use/d,ay+(by-ay)*use/d];run+=d;if(run>=left)break
  }
  left-=len
 }
 return tip
}
