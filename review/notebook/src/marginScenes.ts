import {scratch,cartoonHat,cartoonMount,cartoonWeapon} from "./marginArt"
import {blue,ink,paper,red} from "./ink"
type Pen=CanvasRenderingContext2D
// Plate number => cast and the single object that tells this beat on a small screen.
const scenes:Record<number,[number,number,string]>={
 0:[5,11,"wine"],1:[10,11,"empty"],2:[11,5,"box"],
 10:[16,5,"peach"],11:[6,4,"duel"],12:[11,16,"storm"],13:[16,10,"hut"],
 14:[7,0,"child"],15:[6,0,"bridge"],16:[10,12,"arrows"],17:[13,0,"fire"],18:[10,11,"lute"],19:[10,0,"stars"],
 20:[11,1,"escape"],21:[16,4,"rope"],22:[5,1,"gates"],23:[12,10,"lament"],24:[5,2,"flood"],
 25:[1,11,"bone"],26:[1,11,"beans"],27:[16,10,"bed"],28:[10,15,"seven"],29:[3,2,"blade"],
 30:[9,0,"shaft"],31:[6,5,"drum"],32:[10,2,"debate"],33:[10,0,"wind"],34:[5,11,"pass"],
 35:[16,7,"camp"],36:[10,11,"scroll"],37:[10,1,"tears"],38:[10,11,"rain"],39:[11,2,"song"],40:[1,0,"home"]
}
export function sceneCard(plate:number){
 const canvas=document.createElement("canvas")
 canvas.width=720;canvas.height=350
 const c=canvas.getContext("2d")!,d=scratch(c)
 const [a,b,prop]=scenes[plate]
 c.scale(2,2);c.translate(180,93)
 function at(x:number,y:number,size:number,paint:()=>void,flip=1){
   c.save();c.translate(x,y);c.scale(size*flip,size);paint();c.restore()
 }
 function actor(n:number,x:number,k:number,flip=1){
   at(x,0,k,()=>{
     d("M0 -2L-3 19L-16 31H-10M-3 19L9 25L12 31H16M-1 4L-12 12L-16 5M0 5L14 9L21 -2",ink,2)
     d("M-10 2L4 3L7 19L-12 17Z",blue,1.6,paper)
     d("M-10 4L5 17M-10 17L4 4",n%2?blue:red,1.7)
     at(0,-11,1.25,()=>{
       d("M-1 12C-19 12 -14 -16 2 -12C17 -10 14 12 -1 12Z",ink,1.45,n===5?red:paper)
       cartoonHat(c,n)
       if(n===16)d("M-10 0Q-23 -6 -12 13L-9 8M11 -1Q18 1 13 11",ink,1.3,paper)
       if(n===5||n===10||n===6||n===11)d(n===6?"M-11 4Q-19 10 -9 13Q-8 21 -1 15Q7 23 9 12Q19 10 10 5L0 9Z":"M-8 7Q0 11 10 6L7 14L4 12L-6 "+(n===5?33:21)+"Z",ink,1.4,ink)
     })
   },flip)
 }
 const water=["arrows","fire","flood"].includes(prop)
 c.save();c.globalAlpha=.54
 if(water){
   for(let i=0;i<4;i++)d("M-170 "+(47+i*9)+"q14 -11 28 -1t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0",blue)
 }else{
   d("M-170 54L-24 51L-68 56L162 54M-124 65L-60 63M74 61L150 59",ink)
   d("M-175 5L-125 -45L-97 -20L-66 -39L-18 -7M62 -9L124 -59L173 -3",blue)
 }
 c.restore()
 if(["gates","hut","camp","lute","pass"].includes(prop)){
   for(let j=0;j<(prop==="gates"?5:1);j++)at(-6+(j?j%2?-1:1:0)*Math.ceil(j/2)*65,-28,prop==="gates"?.45:1,()=>d("M-42 49V-3H44V48ZM-53 -3L0 -36L54 -2ZM-15 49V12H14V49",blue,2,paper))
 }
 if(prop==="bridge")d("M-165 68Q0 21 165 68M-162 74Q0 37 162 75M-147 41V64M146 39V63",ink,3)
 if(["escape","child","pass","gates"].includes(prop))at(-70,20,2.3,()=>cartoonMount(c,.9,0))
 if(prop==="arrows"||prop==="fire")d("M-165 28L135 25L102 62L-132 60Z",ink,2,paper)
 actor(a,b?-86:-44,prop==="child"?1.05:1.55)
 if(b)actor(b,95,prop==="box"?.82:1.35,-1)
 if(prop==="peach")actor(6,4,1.19)
 if(prop==="duel"||prop==="blade"||prop==="gates"||prop==="child"||prop==="pass"){
   at(-56,4,2,()=>{c.rotate(-.35);cartoonWeapon(c,a===5?"moon":a===7?"silver":"serpent")})
   if(prop==="duel")at(63,-5,2,()=>{c.rotate(-.5);cartoonWeapon(c,"skyji")},-1)
 }
 if(prop==="wine"||prop==="storm"||prop==="song"){
   d("M-33 -5Q0 48 33 -5ZM-34 -5Q0 -14 33 -5M0 20V37M-16 38H16",ink,2,paper)
   d("M-8 -14Q-20 -24 -8 -36M7 -16Q22 -26 10 -39",red,1.65)
 }
 if(prop==="empty"||prop==="box")d("M-44 8L18 -2L51 12L-7 26ZM-44 9L-41 39L-7 52L49 38L51 12M-7 27V52M-44 3L-57 -31L8 -38L18 -5Z",red,2,paper)
 if(prop==="rope"||prop==="seven"||prop==="tears")d("M64 -1Q145 8 67 12Q156 26 61 21L117 31",red,2)
 if(prop==="seven")d("M-13 -41H31L3 23",red,4)
 if(prop==="shaft"||prop==="arrows")for(let i=0;i<(prop==="arrows"?14:1);i++)at(19+(i%4)*34,5-i*5,1,()=>d("M-74 1L46 -20L59 -31L47 -22L64 -18M-62 -7L-76 1L-60 5",red,2))
 if(prop==="fire"||prop==="rain")for(let i=0;i<6;i++)at(-32+28*i,33,1+i%3*.24,()=>d("M0 0Q-24 -8 -14 -34L-6 -19L1 -55L9 -23L15 -30Q26 -6 0 0",red,2,paper))
 if(prop==="rain")for(let i=0;i<28;i++)at(i*12-157,-72+i%5*16,1,()=>d("M0 0L-23 50",blue))
 if(prop==="wind"||prop==="debate"||prop==="flood")at(-22,8,1.8,()=>{c.rotate(-.54);cartoonWeapon(c,"fan")})
 if(prop==="wind"||prop==="camp")d("M68 39V-65Q96 -78 150 -58L119 -45L143 -29L68 -37",red,2)
 if(prop==="drum"||prop==="beans")d("M-40 -19Q0 -40 40 -19L38 33Q0 54 -38 33ZM-40 -19Q0 5 40 -19M-24 44L-31 60M25 44L32 59",red,2,paper)
 if(prop==="scroll"||prop==="lute"||prop==="bed")d("M-56 -13L58 -25L52 23L-53 38ZM-42 -4L42 -12M-44 7L45 -3M-40 17L33 8",blue,2,paper)
 if(prop==="child")d("M-31 4C-42 -22 -5 -26 -7 -2L-1 26L-28 21Z",red,2,paper)
 if(prop==="bone")d("M-28 16Q-46 15 -37 3L-25 7L12 -22Q22 -38 33 -28Q49 -23 27 -14L-17 16Q-14 36 -28 32Z",ink,2,paper)
 if(prop==="storm"||prop==="lament"||prop==="debate")d("M-9 -78L-29 -47L-6 -53L-24 -22L17 -63L-5 -59L10 -80",red,2)
 if(prop==="peach"||prop==="stars"||prop==="song"||prop==="tears")for(let i=0;i<10;i++)at(-145+i*32,-69+i%3*11,1,()=>d(prop==="song"?"M0 0V-12L9 -8M0 0Q-10 -5 -6 4Z":"M0 -7L3 -2L8 0L2 2L0 7L-2 2L-8 0L-3 -2Z",red))
 if(prop==="home"){d("M-160 70Q72 33 -81 4Q-108 -6 -22 -22M-35 71Q93 36 -69 2Q-87 -6 -21 -22",blue,2);d("M-68 -22L-40 -44L-9 -22ZM-58 -22V-4H-19V-22M59 53L78 -52L82 -37L71 -40L78 -52",ink,2,paper);d("M76 -34Q56 -29 31 -39L47 -25L77 -28",red,2)}
 return canvas
}
