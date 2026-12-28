import {sheetImage} from "./sheetImage"
import {arms} from "./goods"
import {penSurface} from "./ink"
import {WEAPONS} from "./registry"
declare const STEEL_ART:string[]
export const steelSheets=STEEL_ART.map(data=>sheetImage(data))
// Sprite bounds and hand pivot in the 1536 x 1024 originals.
// Individual gutters follow ribbons and prongs, never neighbouring cells.
const rows=`han 14 9 745 143 143 79
jade 786 6 1531 142 911 76
saber 10 151 750 289 133 213
willow 789 152 1529 284 909 215
rings 8 299 751 435 145 367
twins 820 302 1474 435 936 370
tassel 10 444 750 600 132 514
cleaver 783 444 1528 585 898 515
pairjian 9 601 748 735 126 664
tiger 782 600 1528 720 920 661
qing 10 737 745 873 134 806
yitian 777 721 1532 873 890 803
katana 6 878 761 1022 119 942
kris 782 873 1530 1023 900 941
leaf 4 28 740 179 191 81
ge 799 5 1530 170 984 76
trident 3 182 744 315 185 242
halberd 787 173 1534 343 978 243
cross 8 308 739 500 192 407
glaive 788 344 1527 462 980 409
silver 6 501 751 652 210 545
ironji 794 490 1523 614 984 542
crescent 7 611 730 768 185 690
moon 784 613 1529 760 988 690
skyji 6 770 747 909 190 833
serpent 787 778 1522 868 981 832
staff 5 920 735 1000 338 956
spade 788 869 1513 1024 987 955
club 23 6 710 165 166 76
hammer 836 2 1514 167 984 78
whips 13 184 709 300 128 224
baton 808 180 1524 304 929 228
gourd 31 290 622 454 189 375
maul 810 296 1484 454 994 373
breaker 31 456 670 620 197 529
axe 818 443 1434 614 979 528
morning 27 619 642 790 194 698
fan 826 612 1506 778 987 696
cutter 20 798 710 887 133 842
dragon 776 767 1533 912 890 839
lance 6 888 717 1024 119 955
hook 786 912 1533 1024 904 956
claw 6 1 715 162 256 82
nunchaku 819 3 1483 153 1067 43
wheelblade 30 162 692 359 158 255
tonfa 829 164 1475 332 976 230
katar 92 359 664 527 138 444
chain 819 333 1449 530 935 420
whip 5 558 755 693 112 602
fist 899 530 1337 689 1075 615
saw 6 697 736 851 127 748
fork 771 690 1531 844 883 753
ring 56 818 513 1024 374 927`.split("\n")
// The famous swords have a page of their own. Ganjang carries Makya in the other hand.
const famous=[...arms.map(a=>[a.id,...a.box].join(" ")),...`makya 7 259 875 507 149 354
jeokso 7 514 1019 762 183 607
yongyeon 7 769 1314 1017 218 892`.split("\n")]
const pages=["steel-legend","steel-myth"],pageOf=new Map(arms.map(a=>[a.id,4+pages.indexOf(a.sheet)]))
const reach=new Map(WEAPONS.map(w=>[w.id,w.reach]))
reach.set("makya",reach.get("ganjang")!)
const sprites=new Map([...rows,...famous].map((row,i)=>{
 const [id,...values]=row.split(" ")
 return [id,{sheet:i<rows.length?Math.floor(i/14):pageOf.get(id)??4,box:values.map(Number)}]
}))
if(WEAPONS.some(w=>!sprites.has(w.id)))throw Error("Missing master artwork")
type Pen=CanvasRenderingContext2D
export function engravedSteel(c:Pen,id:string){
 const data=sprites.get(id)
 if(!data)return false
 const {sheet,box:[l,t,r,b,x,y]}=data,img=steelSheets[sheet]
 if(!img.naturalWidth)return false
 const k=id==="ring"?.09:reach.get(id)!/(r-x),g=img.naturalWidth/1536
 c.save();c.imageSmoothingQuality="high"
 c.translate(-x*k,-y*k);c.scale(k,k)
 c.beginPath()
 const cut=(a:number,v:number,w:number,h:number)=>c.rect(a,v,w-a,h-v)
 if(id==="axe"){cut(l,461,r,b);cut(1095,t,r,461)}
 else if(id==="dragon"){cut(l,786,r,b);cut(890,t,1085,786)}
 else if(id==="whips"||id==="baton"){cut(l,t,r,276);cut(l,276,l+92,b)}
 else if(id==="cross"){cut(l,325,r,b);cut(520,t,610,325)}
 else if(id==="silver"){cut(l,t,r,606);cut(l,606,230,b)}
 else if(id==="crescent"){cut(l,657,r,b);cut(505,t,r,657)}
 else if(id==="gourd"||id==="maul"){cut(l,310,r,b);cut(l+360,t,r,310)}
 else if(id==="fan"){cut(l,t,r,766);cut(1100,766,r,b)}

 else if(id==="ring"){cut(l,854,r,b);cut(290,t,r,854)}
 else cut(l,t,r,b)
 c.clip()
 c.drawImage(penSurface(img,false,true),l*g,t*g,(r-l)*g,(b-t)*g,l,t,r-l,b-t)
 c.restore()
 return true
}
