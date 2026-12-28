import {arms} from "./goods"
import {state as s} from "./state"
import {ink,blue,red,paper,hatch} from "./ink"
type Pen=CanvasRenderingContext2D
// One drawing per item for the doodle and plain pen styles. A row is "flags path": pen k/b/r,
// width, fill p paper / k r b solid / R B K scribble, and a leading m to draw the mirrored half too.
const tone:Record<string,string>={k:ink,b:blue,r:red,p:paper}
type Row={m:boolean,col:string,w:number,fill:string,path:string}
const read=(t:string):Row[]=>t.trim().split("\n").map(l=>{const [,m,col,w,fill,path]=/^(m?)([kbrp])([\d.]+)([pkrbRBKo]) (.*)$/.exec(l.trim())!;return {m:!!m,col:tone[col],w:+w,fill,path}})
const book=(t:string)=>Object.fromEntries(t.trim().split("\n#").map(b=>{const n=b.indexOf("\n");return [b.slice(0,n).replace("#","").trim(),read(b.slice(n+1))]}))
// Every piece is inked once per style and size, then pasted: nothing is rebuilt while the fight runs.
const prints=new Map<string,HTMLCanvasElement>()
function stamp(c:Pen,key:string,x:number,y:number,w:number,h:number,draw:(c:Pen)=>void){
 const m=c.getTransform(),k=Math.min(8,Math.max(1,Math.ceil(Math.hypot(m.a,m.b)))),id=key+k+(s.rough?"r":"l")
 let v=prints.get(id)
 if(!v){v=document.createElement("canvas");v.width=Math.ceil(w*k);v.height=Math.ceil(h*k);const g=v.getContext("2d")!;g.scale(k,k);g.translate(-x,-y);draw(g);prints.set(id,v);if(prints.size>90)prints.delete(prints.keys().next().value!)}
 c.drawImage(v,x,y,w,h)
}
function lay(c:Pen,rows:Row[],fine:number,bold:number){
 c.lineCap=c.lineJoin="round"
 for(const r of rows){
  if(r.w<fine)continue
  for(const k of r.m?[1,-1]:[1]){
   const one=new Path2D(r.path);let p=one
   if(k<0){p=new Path2D();p.addPath(one,new DOMMatrix([-1,0,0,1,0,0]))}
   if(r.fill!=="o"){
    c.fillStyle=tone[r.fill]??paper;c.fill(p)
    if(r.fill<"a")hatch(c,p,s.rough?1.25:1.7,-.8,tone[r.fill.toLowerCase()],40)
   }
   c.strokeStyle=r.col;c.lineWidth=r.w*bold;c.stroke(p)
   if(s.rough&&r.w>=1.2){c.save();c.globalAlpha*=.55;c.rotate(-.028);c.translate(.4,-.5);c.lineWidth=r.w*.4;c.stroke(p);c.restore()}
  }
 }
}

const shields=book(`#wood
k1.8p M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0Z
k1.1o M-14 -10H14M-17 -3.5H17M-17 4H17M-14 11H14
k.8o M-9 -7H-3M6 -6H11M-12 8H-6M5 7.5H10M-4 -13H3M-3 14H4M-13 0H-8M9 0H13
mk1.2k M9 -15L14 -11L12 -9L7 -13Z
mk1.2k M9 15L14 11L12 9L7 13Z
k1.6p M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0Z
k1.2k M-1.5 0A1.5 1.5 0 1 0 1.5 0A1.5 1.5 0 1 0 -1.5 0Z
#tower
k1.8p M-12 19V-8Q-12 -20 0 -20Q12 -20 12 -8V19Z
k1.2o M-8.5 16V-7Q-8.5 -16.5 0 -16.5Q8.5 -16.5 8.5 -7V16Z
k1.5p M-3.5 -10A3.5 3.5 0 1 0 3.5 -10A3.5 3.5 0 1 0 -3.5 -10Z
mr1.6o M0 -5Q-9 -10 -9 -3Q-7 1 0 -4
r1.7o M-1 -4L-4 7M1 -4L4 9
mr1.1o M3 7L2 14M4 8L5 14
k1.1o M-10 13h.1M10 13h.1M-10 0h.1M10 0h.1
#thorn
mk1.3k M-14 -10L-21 -13L-15 -5ZM-13 2L-20 3L-11 8ZM-8 12L-13 17L-5 16Z
k1.8p M-14 -16L0 -20L14 -16Q16 6 0 21Q-16 6 -14 -16Z
r2.6o M5 -11Q-7 -15 -7 -7Q-6 -1 2 -1Q8 1 5 6Q2 10 -4 8
r1.6r M4 -14L11 -12L8 -8L3 -8Z
r1.3o M8 -14L10 -18M5 -14L5 -18M-7 -6L-10 -4M3 0L6 -4M-1 9L-2 14M5 6L9 8M-4 8L-6 12
k1p M7 -11.5h.8
#spike
mk1.3p M-13 -13L-19 -18L-9 -16ZM-15 -6L-23 -7L-15 -1ZM-15 6L-22 9L-12 12Z
k1.3p M-3 -18L0 -25L3 -18ZM-3 18L0 25L3 18Z
k1.8p M-15 0A15 19 0 1 0 15 0A15 19 0 1 0 -15 0Z
b1.3B M-15 -4H15V4H-15Z
mk1.1p M-10 -7L-8 -12L-6 -7ZM-3 -9L-1 -15L1 -9ZM-10 13L-8 8L-6 13ZM-3 15L-1 9L1 15Z
k1.5p M-4 0A4 4 0 1 0 4 0A4 4 0 1 0 -4 0Z
#runeShield
k1.8p M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0Z
b1.7o M-16 -5Q-12 -13 -6 -8Q-3 -4 -7 -4Q-10 -5 -8 -8M-6 -4Q0 -14 6 -8Q9 -4 5 -4Q2 -5 4 -8M6 -4Q10 -11 16 -5
b1.7o M-16 5Q-10 -4 -4 2Q-1 6 -5 6Q-8 5 -6 2M-3 6Q3 -4 9 2Q12 6 8 6Q5 5 7 2M9 6L16 4
b1.5o M-13 11Q-6 5 0 11Q6 16 13 10M-8 15Q-2 11 5 15
b1.2o M-6 -13h.1M2 -14h.1M10 -11h.1
#wall
k1.9p M-13 -18Q0 -22 13 -18V18Q0 22 -13 18Z
r1.2R M-10 -16Q-4 -18 -3 -18V-3H-10ZM10 -16Q4 -18 3 -18V-3H10ZM-10 16Q-4 18 -3 18V4H-10ZM10 16Q4 18 3 18V4H10Z
k1.2k M-13 -2H13V3H-13ZM-1.8 -20H1.8V20H-1.8Z
k1.4p M-4 .5A4 4 0 1 0 4 .5A4 4 0 1 0 -4 .5Z
#round
mk1.4k M-11 -12L-17 -18L-8 -15ZM-16 -4L-24 0L-16 4ZM-11 12L-17 18L-8 15Z
k1.4k M-4 -16L0 -24L4 -16ZM-4 16L0 24L4 16Z
k1.8p M-16 0A16 16 0 1 0 16 0A16 16 0 1 0 -16 0Z
r1.3o M-11 0A11 11 0 1 0 11 0A11 11 0 1 0 -11 0Z
k1.2o M0 -11V11M-11 0H11M-8 -8L8 8M8 -8L-8 8
k1.4r M-3.5 0A3.5 3.5 0 1 0 3.5 0A3.5 3.5 0 1 0 -3.5 0Z
#lion
k1.6p M0 -20L5 -16L11 -18L13 -12L19 -10L16 -4L20 1L16 6L17 12L11 13L8 19L3 16L0 20L-3 16L-8 19L-11 13L-17 12L-16 6L-20 1L-16 -4L-19 -10L-13 -12L-11 -18L-5 -16Z
k1.6p M-12 -1Q-12 -12 0 -12Q12 -12 12 -1Q11 13 0 14Q-11 13 -12 -1Z
mk1.6o M-10 -6Q-7 -10 -2 -6
mr1.5r M-8 -3L-3 -2L-6 1Z
k1.2k M-3 2H3L0 5Z
r1.3r M-7 7Q0 4 7 7Q5 12 0 12Q-5 12 -7 7Z
mk1p M-5 6L-4 10L-2.5 6Z
#heavy
k1.9p M-8 -20H8L15 -12V12L8 20H-8L-15 12V-12Z
k1.2o M-6 -16H6L11 -10V10L6 16H-6L-11 10V-10Z
r1.5o M-8 -6Q-9 -11 -4 -10Q-1 -14 3 -10Q8 -10 7 -6ZM-7 -6Q-3 -9 -2 -6
r1.5o M-8 3Q-9 -2 -4 -1Q-1 -5 3 -1Q8 -1 7 3ZM-1 3Q3 0 4 3
r1.5o M-8 12Q-9 7 -4 8Q-1 4 3 8Q8 8 7 12ZM-7 12Q-3 9 -2 12
#wheel
k1.2k M-2 -17L0 -22L2 -17ZM-2 17L0 22L2 17ZM-17 -2L-22 0L-17 2ZM17 -2L22 0L17 2Z
k1.9p M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0Z
r1r M0 0L0 -14A14 14 0 0 1 9.9 -9.9ZM0 0L14 0A14 14 0 0 1 9.9 9.9ZM0 0L0 14A14 14 0 0 1 -9.9 9.9ZM0 0L-14 0A14 14 0 0 1 -9.9 -9.9Z
b1b M0 0L9.9 -9.9A14 14 0 0 1 14 0ZM0 0L9.9 9.9A14 14 0 0 1 0 14ZM0 0L-9.9 9.9A14 14 0 0 1 -14 0ZM0 0L-9.9 -9.9A14 14 0 0 1 0 -14Z
k1.4o M0 -17V17M-17 0H17M-12 -12L12 12M12 -12L-12 12
k1.5p M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0Z
#knight
k1.9p M-15 -17Q0 -21 15 -17Q17 6 0 21Q-17 6 -15 -17Z
k1.5p M-10 -8L-10 -14L-5 -11Q0 -13 5 -11L10 -14L10 -8Q12 4 0 11Q-12 4 -10 -8Z
k1.2o M-3 -9H3M-3 -7H3M-2.5 -5H2.5M0 -9V-5
mk1.4o M-7 -3L-3 -2M-10 1L-6 2M-9 5L-5 4
k1.1k M-1.8 0H1.8L0 2Z
r1.3r M-4 4Q0 2 4 4Q3 9 0 9Q-3 9 -4 4Z
#fort
k1.9p M-13 19V-15H-13V-20H-8V-16H-3V-20H3V-16H8V-20H13V19Z
b1.2o M-13 -8H13M-13 1H13M-13 10H13M-4 -14V-8M5 -14V-8M-8 -8V1M1 -8V1M8 -8V1M-4 1V10M5 1V10M-8 10V18M2 10V18
k1.3k M-13 -10L13 6V10L-13 -6Z
k1.3p M-3 -2L3 -3L4 3L-2 4Z
`)

const suits=book(`#paper
k1.8p M-9 -17L-4 -14Q0 -10 4 -14L9 -17L12 -9L11 0L12 15H-12L-11 0L-12 -9Z
r2.8o M-8 -14L10 9M8 -14L-10 9
k1.3k M-12 10H12V14H-12Z
k1.2p M-3 9H3V15H-3Z
#plate
mk1.6B M-9 -14Q-18 -18 -20 -7Q-18 -3 -11 -4Z
mk1.1o M-19 -9Q-14 -11 -10 -8
k1.8p M-9 -15Q0 -9 9 -15Q13 -6 11 3L9 9H-9L-11 3Q-13 -6 -9 -15Z
b2o M0 -11V9
mb1.4o M-2 -8Q-9 -5 -8 5
k1.6B M-9 9H9L13 17Q0 21 -13 17Z
k1.1o M-11 13Q0 16 11 13
#rune
mr1.7r M-10 -12Q-22 -12 -19 -22Q-16 -16 -8 -17Z
k1.8k M-10 -15L0 -9L10 -15L14 -6L9 4L11 10L4 12L0 19L-4 12L-11 10L-9 4L-14 -6Z
r1.7o M-9 -8L0 -2L9 -8M-8 -1L0 5L8 -1M-6 6L0 11L6 6
#shadow
k1.8k M0 -21Q9 -20 9 -11L16 -4L19 13L14 11L11 17L6 13L1 19L-4 14L-9 18L-12 12L-18 14L-15 -4L-9 -11Q-9 -20 0 -21Z
k1.3p M-5 -11Q-5 -17 0 -17Q5 -17 5 -11Q0 -5 -5 -11Z
mk1.4o M-3 -12L-1 -11
r2.2r M-13 3L13 0V4L-13 7Z
r1.8o M6 4L10 14M4 5L5 13
#guard
mk1.5B M-9 -15H-18L-20 -4H-11Z
mk1.1o M-19 -10H-10
k1.7p M-9 -16H9L10 1H-10Z
k1.7p M-10 1H10L15 20H-15Z
b1.6o M-9 -11H9M-10 -6H10M-10 -1H10M-12 6H12M-13 11H13M-14 16H14
b1o M-5 -16V-1M0 -16V-1M5 -16V-1M-5 1L-7 20M0 1V20M5 1L7 20
r1.7o M-10 1H10
#holy
mb1.6p M-7 -8L-13 -20L-14 -14L-19 -18L-18 -11L-23 -12L-20 -5L-23 -3L-19 1L-21 5L-16 6L-16 11L-9 7Z
mb1.1o M-9 -6L-17 -12M-9 -2L-19 -5M-9 2L-17 2
k1.7p M-7 -15Q0 -10 7 -15L10 -5L8 12L0 19L-8 12L-10 -5Z
r1.6r M-4 -1A4 4 0 1 0 4 -1A4 4 0 1 0 -4 -1Z
r1.4o M0 -7V-9M0 5V8M-6 -1H-8M6 -1H8M-4 -5L-6 -7M4 -5L6 -7M-4 3L-6 5M4 3L6 5
#merc
k1.7p M-9 -14L-15 -18L-14 -13L-20 -14L-17 -8L-22 -5L-17 -3L-20 2L-14 1L-15 7L-10 4L-11 12L-7 10L-5 17L-1 13L3 18L6 11L11 13L10 5L15 6L12 0Z
k1.7p M1 -8L3 -19L7 -15L12 -19L14 -13L21 -9L20 -5L14 -4L10 1L5 -2Z
k1.4k M11 -11L14 -10L12 -9ZM19 -9L21 -8L20 -6Z
k1.1p M14 -4L15 -1L17 -5
r2.2o M-12 6L10 6
k1.1o M-12 -9L-10 -5M-15 -5L-12 -2M-7 0L-6 4M0 1L0 5M-9 -12L-7 -9
#cloak
b1.7B M-6 -10H10Q12 4 21 13L12 13L13 18L4 15L-2 19L-6 14L-13 17Q-8 4 -6 -10Z
b1.2o M2 -4Q4 6 9 12M-2 -3Q-3 6 -5 12M7 -4Q9 4 14 10
k1.5k M0 -8L-4 -19L-7 -12L-12 -18L-12 -11L-18 -13L-15 -7L-20 -5L-13 -3L-15 1L-7 -2L0 3L7 -2L15 1L13 -3L20 -5L15 -7L18 -13L12 -11L12 -18L7 -12L4 -19Z
r1.4r M-2 -4H2V0H-2Z
#lord
mk1.6R M-8 -16L-20 -18L-22 -4L-10 -5Z
mk1.1o M-21 -13L-9 -12M-21 -8L-10 -8
k1.8p M-9 -17H9L12 9H-12Z
mk1.4p M-8 -9L-10 -15L-4 -11Z
mr1.5r M-7 -5L-2 -3L-6 -1Z
k1.2k M-2 -1H2L0 1Z
r1.4r M-7 3H7L5 8H-5Z
mk1p M-5 3L-4 7L-2.5 3ZM-1.5 3L-.8 6L0 3Z
k1.6R M-13 11H13L16 20H-16Z
k1.2o M-5 11L-6 20M5 11L6 20
#yun
b1.6B M4 -15Q-10 -18 -14 -8Q-15 2 -23 7L-18 8L-21 14Q-9 11 -6 0L0 -9Z
k1.7p M-8 -14Q0 -9 8 -14L15 -10L13 -3L10 -4L10 14L0 19L-9 14L-9 -3Z
b1.2o M-8 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0M-6 5q2 3 4 0q2 3 4 0q2 3 4 0M-8 10q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0M-4 -5q2 3 4 0q2 3 4 0q2 3 4 0
b2.6o M-8 -9Q2 -4 8 -14
#guan
mk1.4B M-9 9L-15 20H-3L-1 10Z
k1.7B M-9 -15Q0 -10 8 -15L11 8H-11Z
k1.1o M-8 -6Q0 -2 9 -6M-10 0Q0 4 10 0
k1.5B M-9 -14L-18 -14L-20 -4L-11 -5Z
b1.7p M6 -12L8 -19L11 -15L15 -20L16 -14L23 -12L22 -8L16 -8L20 -4L14 -4L9 -6Z
k1.5k M14 -13h1.3
r2.2o M-11 8H11
b1.4o M22 -11Q26 -13 25 -17M21 -8Q26 -6 25 -2
k1.4p M-3 8A3 3 0 1 0 3 8A3 3 0 1 0 -3 8Z
#fei
mk1.6k M-7 -13L-11 -20L-13 -14L-19 -17L-18 -11L-23 -9L-19 -5L-22 0L-16 -1L-16 4L-9 -1Z
k1.7p M-9 -14Q0 -9 9 -14L11 14Q0 19 -11 14Z
mk1.4k M-7 -8L-7 -3L-3 -6Z
mk1.4o M-6 0L-2 1M-9 4L-6 4M-8 8L-5 6
r1.4r M-3 5Q0 3 3 5Q2 9 0 9Q-2 9 -3 5Z
k1.2o M-2 -5H2M-2 -3H2M0 -5V-3
r2o M-11 13Q0 17 11 13
#lu
mk3.4o M-6 -14Q-6 -27 -17 -24Q-24 -21 -22 -11
mr1.5o M-6 -14Q-6 -27 -17 -24Q-24 -21 -22 -11
mr1.6r M-8 -14L-18 -17L-15 -12L-21 -10L-16 -7L-19 -2L-10 -5Z
k1.8R M-9 -15Q0 -10 9 -15L11 4L7 10L11 19L4 15L0 20L-4 15L-11 19L-7 10L-11 4Z
k1.6p M0 -9L5 -3L0 5L-5 -3Z
#ma
mk1.6p M-6 -13Q-9 -21 -15 -17Q-22 -19 -21 -12Q-26 -8 -21 -4Q-22 3 -15 1Q-10 4 -8 -2Z
mk1.4o M-17 -10L-14 -9M-12 -10h.1M-16 -5Q-13 -3 -11 -5
k1.7p M-8 -14Q0 -9 8 -14L10 6L14 19H-14L-10 6Z
b1.6o M-5 -2A5 5 0 1 0 5 -2A5 5 0 1 0 -5 -2Z
k1.2o M-2 -4L1 -6M-1 -1L3 -4
mb2o M-12 5V15M-10 6V14
b1.8o M-11 7H11
#huang
k1.7k M-9 -15Q0 -10 9 -15L11 8L14 19H-14L-11 8Z
p1.1o M-9 -5H9M-10 1H10M-11 12H11
k1.5p M-9 -14H-17L-18 -5H-10Z
r1.8r M3 -17Q17 -24 23 -11Q23 0 17 3L4 -5Z
p1.3o M7 -14Q15 -16 20 -9M6 -10Q13 -11 18 -4
r2.2o M-11 8H11
#cao
mk1.6B M-9 -15L-18 -17L-21 -8L-19 -2L-10 -5Z
k1.7B M-9 -16Q0 -11 9 -16L12 6L15 19H-15L-12 6Z
k1.7p M-6 -6A6 6 0 1 0 6 -6A6 6 0 1 0 -6 -6Z
k1.7p M-5 8A5 5 0 1 0 5 8A5 5 0 1 0 -5 8Z
b1.2o M-3 -6L1 -9M-1 -3L3 -6M-2 8L1 6
k1.3o M-11 2H-5M11 2H5M-12 14L12 14
mr1.4o M-9 -13L-5 -9
#sun
r1.7r M4 -15Q18 -19 19 -5Q19 6 24 14L17 13L16 19L10 14L5 17Q8 0 4 -15Z
p1.2o M10 -10Q14 0 17 9M7 -8Q11 2 11 11
k1.7p M-9 -15Q0 -10 6 -15L8 5L9 17H-14L-11 5Z
k1.5p M-9 -14H-17L-19 -4L-11 -5Z
r1.5o M-10 -6H7M-11 0H8M-11 6H8
b1.7b M-4 6A3 3 0 1 0 2 6A3 3 0 1 0 -4 6Z
#liu
k1.7p M-6 -16L-14 -13L-24 6L-14 11L-10 3L-12 19H12L10 3L14 11L24 6L14 -13L6 -16L0 -11Z
b2.2o M-6 -16L4 3M6 -16L-3 0
b1.8o M-23 6L-14 10M23 6L14 10M-12 17H12
b1.7B M-10 3H10V7H-10Z
b1.6o M2 7L4 15M-1 7V14
#reed
k1.8p M-8 -17L-4 -17Q0 -7 4 -17L8 -17L12 -9V16H-12V-9Z
k1.2o M-12 -5L-3 -12M-12 2L3 -9M-12 9L11 -8M-12 16L12 -1M-4 16L12 6M4 16L12 12
k1.2o M12 -5L3 -12M12 2L-3 -9M12 9L-11 -8M12 16L-12 -1M4 16L-12 6M-4 16L-12 12
mr1.6o M-12 0L-17 -2M-12 0L-16 3M-12 9L-17 7M-12 9L-16 12
#scales
k1.7p M-7 -16Q0 -11 7 -16L18 -13L20 -3L12 -2L12 16H-12L-12 -2L-20 -3L-18 -13Z
b1.4o M-11 -4q2.7 5 5.5 0q2.7 5 5.5 0q2.7 5 5.5 0q2.7 5 5.5 0M-9 1q2.7 5 5.5 0q2.7 5 5.5 0q2.7 5 5.5 0M-11 6q2.7 5 5.5 0q2.7 5 5.5 0q2.7 5 5.5 0q2.7 5 5.5 0M-7 -9q2.7 5 5 0q2.7 5 5 0q2.7 5 5 0
r2.2o M-12 12H12
#falcon
mr1.5p M-6 -14L-13 -21L-13 -16L-19 -19L-18 -13L-24 -13L-20 -8L-25 -5L-19 -4L-22 1L-15 -1L-9 -5Z
mr1.2o M-9 -12L-16 -15M-10 -9L-20 -9M-11 -6L-19 -4
k1.7p M-7 -14Q0 -9 7 -14L10 4L6 11H-6L-10 4Z
k1.3o M-9 -4H9M-10 2H10M-7 7H7M-3 -11V10M3 -11V10
#gate
k2p M-14 -17H-5Q0 -13 5 -17H14L15 17H-15Z
k1.7o M0 -14V17
k1.3o M-14 -6H14M-15 7H15
mk1.6o M-13 -14h.1M-3 -10h.1M-13 -2h.1M-13 3h.1M-13 14h.1M-3 14h.1
mk1.7p M-7 1A3 3 0 1 0 -1.4 1A3 3 0 1 0 -7 1Z
mk1.5K M-14 -16L-20 -13V-3L-14 -5Z
#tidecoat
k1.7p M-6 -16Q0 -12 6 -16L18 -11L22 1L14 4L11 -3L12 18H-12L-11 -3L-14 4L-22 1L-18 -11Z
b1.5o M0 -13V8
mb1.5o M0 -9H-5M0 -4H-5M0 1H-5
b1.7o M-12 14Q-9 8 -5 12Q-3 15 -6 15M-4 14Q0 8 4 12Q6 15 3 15M5 14Q8 9 12 13
mb1.5o M-21 -1L-13 1
r2r M-11 5H11V7H-11Z
#flamecoat
mr1.6r M-7 -12L-9 -22L-13 -16L-17 -23L-17 -15L-23 -16L-20 -10L-24 -5L-18 -4L-10 -3Z
k1.7R M-8 -14Q0 -9 8 -14L12 5L9 18L0 14L-9 18L-12 5Z
k1.5p M-6 -7Q0 -10 6 -7L8 -2L5 5H-5L-8 -2Z
mk1.4k M-5 -4L-2 -3L-4 -1Z
r1.4r M-3 1H3L1.5 4H-1.5Z
`)

// Blades and clubs, from the guard (x 4) to the point (x 44). Stretched to each weapon's reach.
const blades=book(`#club
k1.5p M9 -3Q22 -9 38 -7Q46 -5 46 0Q46 5 38 7Q22 9 9 3Z
k1.1k M14 -5L16 -10L19 -6ZM23 -7L26 -12L28 -7ZM32 -7L35 -12L37 -7ZM14 5L16 10L19 6ZM23 7L26 12L28 7ZM32 7L35 12L37 7ZM45 -3L50 0L45 3Z
r1.6r M18 0h.1M26 -2h.1M34 1h.1M40 -2h.1M29 4h.1
#saber
k1.5p M4 -3Q22 3 33 -8Q38 -14 37 -20Q49 -9 42 1Q32 13 4 5Z
b1.4o M8 2Q28 8 39 -7
r1.4r M20 0Q24 0 25 -4Q28 2 22 4Q20 3 20 0Z
k2o M4 -6L5 8
#jade
k1.4b M7 -2.6L38 -3L47 0L38 3L7 2.6Z
p1o M9 0H41
k1.5p M7 0L2 -9Q8 -9 10 -4L10 4Q8 9 2 9Z
r1.4r M3 0h2
#willow
k1.4p M4 -1.6Q24 -2 46 -11Q38 3 24 4Q12 4 4 2Z
k.95o M6 0Q24 2 42 -8M13 0L10 -1M19 1L16 -1.4M25 1L22 -2M31 -2L28 -4M16 1L14 3M23 1L21 3.6M30 -1L29 3
k1.6k M3.4 -4.5Q6 0 3.4 4.5Q1.5 0 3.4 -4.5Z
b1.6o M-9 2Q-12 6 -10 11M-9 2Q-8 7 -6 9
#rings
k1.5p M5 -3L30 -8Q40 -9 46 -15Q47 1 36 6Q22 9 5 4Z
k1.1o M7 2Q28 6 42 -7
r1.5o M10 -5a2.6 2.6 0 1 1 .1 0M16.4 -6.4a2.6 2.6 0 1 1 .1 0M22.8 -7.8a2.6 2.6 0 1 1 .1 0M29.2 -9.2a2.6 2.6 0 1 1 .1 0M35.6 -10.6a2.6 2.6 0 1 1 .1 0
k2.4o M5 -6L4 7
#twins
k1.4p M4 -1.5Q22 -3 34 -10L46 -15Q42 -4 32 1Q20 5 4 2.5Z
k1.2k M22 1Q28 3 27 10L32 3Q38 2 36 -3Z
b1.3o M7 .6Q24 0 38 -9
r1.4r M5 -5L8 0L5 5L2 0Z
#whips
k1.4p M5 -3.4H12V3.4H5ZM13 -3H20V3H13ZM21 -2.7H28V2.7H21ZM29 -2.3H36V2.3H29ZM37 -1.8H44L47 0L44 1.8H37Z
k2.2o M12.5 -4.4V4.4M20.5 -4V4M28.5 -3.5V3.5M36.5 -3V3
r1.7o M4 -5V5
#baton
k1.5p M5 -2.8H45V2.8H5Z
b2o M10 -2.6L14 2.6M18 -2.6L22 2.6M26 -2.6L30 2.6M34 -2.6L38 2.6
k1.5k M3 -5H6V5H3ZM43 -3.6H47V3.6H43Z
#tassel
k1.4p M6 -3.2H37L47 0L37 3.2H6Z
r1o M10 1.4L15 -1.2L20 1L25 .2L27 -1.6L34 -1.6L34 1.4L27 1.4
r1.9o M10 1.4h.1M15 -1.2h.1M20 1h.1M25.5 0h.1M28 -1.6h.1M34 -1.6h.1M34 1.4h.1
k1.5b M7 0L2 -7L8 -5V5L2 7Z
r1.7o M-10 1Q-14 3 -13 9M-13 8L-16 17M-13 8L-13 18M-13 8L-10 17
r1.4r M-15 7H-11V10H-15Z
#cleaver
k1.7p M6 -5L38 -12L46 -2L41 9L6 6Z
k1.2o M9 3L40 5
k1.5k M12 -3L30 -7L20 -1Z
r1.5r M8 -8L2 -9L6 0L2 9L9 8L6 0Z
k1.3o M34 -6h.1M36 -2h.1
#pairjian
k1.4p M6 -2.4L38 -2L46 0L38 2L6 2.4Z
r1.5o M9 0H38
r1.6r M6 -7Q11 0 6 7Q3 0 6 -7Z
#pairjian2
k1.4p M6 -2.4L38 -2L46 0L38 2L6 2.4Z
b1.5o M9 0H38
b1.6b M3 -7H7V7H3Z
#tiger
k1.5p M5 -3Q28 -2 40 -9L46 -17Q48 -2 38 4Q24 9 5 4Z
k1.7o M11 -2Q14 1 12 4M17 -2Q21 1 18 6M24 -3Q28 0 25 6M31 -5Q35 -1 32 5M38 -8Q41 -4 39 1
r1.5r M4 -6L8 -4V5L4 7Z
r1.6o M-10 1a3.4 3.4 0 1 1 -.1 .1
#qing
k1.5B M6 -3.6L35 -4L41 -4.6L48 0L41 4.6L35 4L6 3.6Z
p1.5o M10 0L16 -1.6L15 1L24 -1.2L23 1.4L33 -.6L42 0
k1.5k M8 -6L3 -5L5 0L3 5L8 6Z
r1.3r M5.4 0h.1
#yitian
k1.6p M9 -4.8L36 -4.2L48 0L36 4.2L9 4.8Z
r1.6o M12 0L15 -2.6L18 1.6L21 -2.6L24 1.6L27 -2.4L30 1.4L33 -1.4L39 0
k1.5r M10 0L9 -6L4 -12L5 -6L0 -8L3 0L0 8L5 6L4 12L9 6Z
b1.5b M4.5 0h2
`)
// Pole weapons: only the head, with the point at x 6 of the shaft end.
const heads=book(`#leaf
r2r M-13 1Q-22 3 -20 11L-16 6L-14 13L-11 6L-8 10Q-8 3 -13 1Z
k1.4p M-12 0Q-6 -7 1 -4L7 0L1 4Q-6 7 -12 0Z
k1o M-10 0H4
#ge
k1.4p M-8 -2.4L0 -2.4L6 0L0 2.4H-8Z
k1.5p M-12 -1L-5 -1Q-6 9 -15 18Q-14 8 -12 -1Z
b1.6b M-13 -1V-8H-6V-1Z
#hammer
k1.7p M-16 -13H4V13H-16Z
k1.4k M-18 -14H-13V14H-18ZM1 -14H6V14H1Z
r1.6r M-4.5 -6L-3 -2L1 -2L-2 1L-1 6L-4.5 3L-8 6L-7 1L-10 -2L-6 -2Z
#trident
k1.5p M-14 -1.6L-12 -10L3 -10L7 -8L3 -6H-8L-8 -1.6H4L8 0L4 1.6H-8L-8 6H3L7 8L3 10H-12L-14 1.6Z
b1.6b M-16 -3H-13V3H-16Z
#halberd
k1.4k M-12 -1Q-10 -12 -24 -17L-20 -11L-27 -12L-21 -6L-27 -5L-15 0ZM-12 1Q-10 12 -24 17L-20 11L-27 12L-21 6L-27 5L-15 0Z
k1.5p M-12 -2.6L-2 -3L7 0L-2 3L-12 2.6Z
r1.6r M-13 0h2
#cross
k1.5p M-12 -2L-10 -15L-7 -2L0 -2.6L7 0L0 2.6L-7 2L-10 15L-12 2Z
k1.3o M-11 -9L-8.4 -8M-11 -6L-8 -5M-11 9L-8.4 8M-11 6L-8 5
b1.6b M-12 0h3
#glaive
k1.5p M-21 3Q-23 -6 -17 -5L-15 -9L-11 -6Q-3 -8 3 -18Q15 -5 4 4Q-8 12 -21 3Z
k1.1o M-16 0Q-1 1 7 -9
r1.4o M-15 -7h.1
b1.6b M-24 -3H-20V3H-24Z
#silver
b2.2o M-44 2Q-40 -6 -36 1Q-32 7 -28 0Q-24 -6 -20 1
b1.5b M-20 2L-22 -5L-17 -3L-16 -8L-11 -3L-10 2Z
k1.5p M-11 -3L-4 -4L8 0L-4 4L-11 3L-8 0Z
b1.6o M-22 2L-25 9M-20 2L-21 10M-18 2L-17 9
#crescent
k1.5p M-10 -3L-2 -2.6L6 0L-2 2.6L-10 3Z
b1.5p M-12 0Q-10 -9 1 -15Q-14 -17 -18 -7Q-20 0 -18 7Q-14 17 1 15Q-10 9 -12 0Z
r1.6r M-16 0h1.4
#maul
k1.4p M-20 0Q-15 -12 -4 -15Q-6 -6 -1 0Q-6 6 -4 15Q-15 12 -20 0Z
r1.5r M-20 0Q-12 -9 3 -10Q0 -4 6 0Q0 4 3 10Q-12 9 -20 0Z
k1.4p M-19 0Q-8 -6 8 0Q-8 6 -19 0Z
b1.4o M-15 0H1
k1.4k M-22 -3H-18V3H-22Z
#breaker
k1.6p M-16 -3L-9 -3Q-6 8 9 3Q12 17 -3 25Q-20 30 -31 17Q-19 13 -16 -3Z
r1.6o M7 8Q6 17 -4 21Q-16 25 -25 17
r1.5r M-13 9L-8 8L-8 13L-13 14Z
k1.6k M-16 -3L-15 -11L-11 -7L-8 -11L-8 -3Z
r1.7r M-13 0h2
#moon
b1.5B M-22 0L-20 -5L-16 -4L-12 -6Q0 -6 3 -18Q14 -3 2 4Q-9 9 -19 3Z
k1.4k M-26 -4L-19 -7L-20 -3L-15 -5L-17 0L-15 5L-20 3L-19 6L-26 4L-22 0Z
r1.8o M-25 3L-31 12M-24 3L-27 13M-23 3L-23 12
#skyji
k1.4p M-13 -2.4L-3 -2.8L7 0L-3 2.8L-13 2.4Z
k1.5p M-16 -5Q-7 -7 -4 -16Q3 -5 -8 -3ZM-16 5Q-7 7 -4 16Q3 5 -8 3Z
r1.6o M-14 -6V6M-9 -4V4
r2o M-17 2L-24 11M-16 2L-19 12M-15 3L-14 12
#serpent
k1.5p M-32 -2.6Q-28 -9 -24 -4T-15 -5T-6 -5T2 -4L10 -5Q7 3 1 4T-8 4T-17 5T-26 4L-32 2.6Z
r1.4o M-29 0Q-25 -5 -20 0T-11 0T-3 -1L4 -2
b1.6b M-34 -4H-30V4H-34Z
#ironji
k1.5p M-14 -2L-3 -2.4L6 0L-3 2.4L-14 2Z
k1.5p M-14 -2Q-13 -13 -1 -13Q-8 -9 -7 -2Z
r1.7r M-16 -3H-13V3H-16Z
`)
// The famous swords are scribbled as their nearest relatives.
for(const [a,b] of [...arms.flatMap(a=>[[a.id,a.like],[a.id+"2",a.like+"2"]]),["jeokso","yitian"],["yongyeon","qing"]])blades[a]=blades[b]
const once=(p:Record<string,Row[]>,id:string)=>p[id]
export const knows=(id:string)=>!!(blades[id]||heads[id]||id==="fan"||id==="gourd")
const kept=read(`k4o M-10 1L6 0
r1.5o M-7 -2L-5 2M-3 -2L-1 2.4M1 -2L3 2`)
const fan=read(`${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(j=>{const a=j*.13-.05,x=Math.cos(a),y=Math.sin(a),q=(r:number,o:number)=>(x*r-y*o).toFixed(1)+" "+(y*r+x*o).toFixed(1);return "k1.2p M"+q(5,0)+"Q"+q(22,-4)+" "+q(35,0)+"Q"+q(22,4)+" "+q(5,0)+"Z\n"+(j%2?"b1.1o":"k.95o")+" M"+q(8,0)+"L"+q(31,0)}).join("\n")}
r1.6r M6 -4Q11 0 6 4Q3 0 6 -4Z`)
const gourd=read(`k3.4o M4 0H17
k1.3p M18 -1a2 2 0 1 1 0 .1M22 2a2 2 0 1 1 0 .1M26 -1a2 2 0 1 1 0 .1M20 5a2 2 0 1 1 0 .1M23 9a2 2 0 1 1 0 .1
k1.3k M34 -14L38 -20L41 -14ZM45 -9L52 -9L46 -4ZM30 -9L25 -12L32 -13ZM43 0L46 5L39 2Z
k1.6p M30 -6A8 8 0 1 0 46 -6A8 8 0 1 0 30 -6Z
r1.4o M31 -7Q38 -2 45 -7M38 -14V2
k1.3k M21 14L16 16L21 19ZM32 13L37 14L32 18ZM25 22L27 27L30 22Z
k1.5p M20 16.5A6.5 6.5 0 1 0 33 16.5A6.5 6.5 0 1 0 20 16.5Z
r1.3o M21 16Q26 20 32 16`)
export function doodleBlade(c:Pen,id:string,reach:number,second=false){
 stamp(c,"w"+id+second,-24,-32,reach+44,64,g=>bladeRows(g,id,reach,second))
}
function bladeRows(c:Pen,id:string,reach:number,second:boolean){
 lay(c,kept,0,1)
 if(id==="fan")return lay(c,fan,0,1)
 if(id==="gourd")return lay(c,gourd,0,1)
 const head=heads[id]
 if(head){
  const end=reach-1,stop=end-(id==="hammer"||id==="maul"?14:8)
  lay(c,read("k3o M2 -.5L"+stop+" 0\n"+(["leaf","skyji","breaker","halberd","serpent"].includes(id)?"r":"b")+".95o M2 -.5L"+stop+" 0"),0,1)
  c.translate(end,0);if(second)c.scale(1,-1);lay(c,head,0,1);return
 }
 c.scale(reach/44,1);lay(c,(second&&blades[id+"2"])||blades[id],0,1)
}
// Shields and suits: figure size keeps the outline and emblem, the shop shows every stroke.
export function drawnGear(c:Pen,id:string,size:number,shield:boolean){
 const rows=shield?once(shields,id):once(suits,id)
 if(!rows)return false
 const small=size<50
 c.save();c.scale(size/(shield?43:46),size/(shield?43:46));if(!shield)c.translate(0,1);stamp(c,"g"+id+small,-30,-32,60,62,g=>lay(g,rows,small?1.25:0,small?1.35:1));c.restore();return true
}

const pieces=book(`#1-1
k1.7p M-9 20L-11 3L-14 -4Q-15 -9 -11 -8L-8 -4L-8 -14Q-7 -17 -4 -15L-3 -7L-3 -18Q-1 -21 1 -18L1 -7L3 -17Q6 -19 7 -15L6 -6L9 -12Q12 -13 12 -9L10 3L9 20Z
k1.2o M-8 3Q0 6 8 2M-8 9L8 13M8 9L-8 13M-8 14L8 18M8 14L-8 18
#1-2
k1.7p M-10 20L-12 4H10L9 20Z
b1.4B M-11 7H10V11H-11ZM-10 14H9V18H-10Z
k1.7p M-12 4L-13 -8Q-12 -16 -4 -15H7Q12 -14 11 -6L10 4Z
k1.4o M-12 -5H11M-6 -14V-5M0 -15V-5M6 -14V-5
k1.6p M10 0L17 -6Q20 -10 15 -11L10 -6
b2o M-8 0h.1M-2 0h.1M4 0h.1
#1-3
k1.8p M-13 20L-10 -2L-15 -8L-9 -9L-12 -17L-5 -13L-2 -21L3 -14L9 -18L9 -10L15 -9L11 -2L13 20Z
r2.2o M4 -7Q-6 -8 -5 -1Q-3 4 3 5Q6 9 1 12Q-3 14 -7 12
r1.5r M3 -9L9 -7L5 -4Z
r1.3o M6 -9L9 -13M-6 -2L-9 -3M4 6L8 6M-1 13L-1 16
k1.4k M-13 17H13V20H-13Z
#2-1
k1.7p M-9 -18H5L5 4L17 9Q20 13 17 17H-9Z
k1.3o M-9 -13L5 -9M-9 -7L5 -3M-9 -1L5 3M5 -13L-9 -9M5 -7L-9 -3M5 -1L-9 3M-9 14H18
#2-2
k1.7p M-10 -19H6L7 2L20 8Q24 13 20 18H-11Z
r1.4R M-10 -19H6V-14H-10Z
k1.5k M-11 15H22V19H-11Z
mk1o M0 0h.1
k1.3o M-10 -8H6M-10 -2H7M7 3L3 10M12 5L9 12
r1.7o M-15 6L-20 3M-15 6L-20 9M-11 6H-15
#2-3
k1.8k M-9 -14L6 -19L5 2L16 6L25 -3Q27 10 19 18H-10Z
r1.6p M-9 -10L-21 -18L-18 -10L-24 -9L-17 -4L-20 1L-9 2Z
r1.3o M-10 -6L-19 -13M-10 -3L-19 -7
p1.4o M-6 -8Q0 -5 4 -10M-7 -1Q0 2 5 -3M-7 7Q2 10 12 8M-7 13H18
#3-1
k1.6o M-13 -20Q-8 -10 0 -9Q8 -10 13 -20
b1.7p M-11 4A11 11 0 1 0 11 4A11 11 0 1 0 -11 4Z
b1.5p M-4 4A4 4 0 1 0 4 4A4 4 0 1 0 -4 4Z
b1.1o M-8 0Q-6 -4 -2 -5M8 8Q6 12 2 13
k1.4o M0 -9V-7M0 15V18M-2 18L-3 23M0 18V24M2 18L3 23
#3-2
k1.6o M-14 -20Q-8 -12 0 -11Q8 -12 14 -20
r1.7r M0 14L-3 5L-16 -5Q-6 -6 -1 0L0 -5Q0 -10 4 -9L8 -7L4 -5L3 0Q8 -6 17 -4L4 6Z
k1.5o M-1 13L-5 21M1 13L5 21
k1k M4 -7.4h.4
#3-3
k1.6o M-14 -22Q-9 -14 0 -13Q9 -14 14 -22
k1.7p M-17 1L-18 -7L-14 -5L-10 -9L-7 -5Q2 -9 11 -5Q18 -6 16 -13Q22 -12 20 -4Q19 0 15 2V14H9V8H-5V14H-11V7Q-16 6 -17 1Z
k1.4o M-3 -5L-2 0M2 -6L3 0M7 -6L8 0M12 -4L11 1
k1.3k M-14 -1L-11 0L-13 1Z
r1.6r M-3 4H7L6 7H-2Z
r1.6o M-17 3L-13 3M2 14V20M2 20L-1 24M2 20L5 24
`)
export function drawnPart(c:Pen,i:number,tier:number){const rows=pieces[i+"-"+tier];if(rows)lay(c,rows,0,1)}
