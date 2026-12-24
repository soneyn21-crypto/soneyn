import numpy as np,cv2,os,sys
from PIL import Image
D='/home/claude/gpt/ar/';O=D+'out/';os.makedirs(O,exist_ok=True)
G={'x_animals_one':'dog cat pig cow sheep frog chick bear elephant giraffe lion monkey','x_animals_two':'rabbit squirrel panda horse duck parrot owl snail ladybug bee butterfly turtle',
'x_clean_sheet':'spray sponge vacuum broom bucket mop dustpan laundry washo washc shower towels','x_crops_sheet':'cr_carrot0 cr_berry0 cr_tomato0 cr_potato0 cr_carrot1 cr_berry1 cr_tomato1 cr_potato1 cr_carrot2 cr_berry2 cr_tomato2 cr_potato2',
'x_feed_sheet':'fbowl0 fbowl1 fbowl2 fbowl3 fbot0 fbot1 fbot2 fbot3 fspoon1 fspoon0 ftowel fbib','x_fruits':'strawberry banana apple grapes lemon watermelon cherry blueberry pineapple orange pear peach',
'x_germ_sheet':'gm0a gm1a gm2a gm3a gm0b gm1b gm2b gm3b gm0c gm1c gm2c gm3c','x_mess_items':'paperball peel oldmilk crumbs dust mud juicespot leaves trash toybox books blocks',
'x_music_items':'drum tambourine triangle maracas xylo trumpet bell guitar cymbals castanets flute toypiano','x_nature':'tree pine palm tulip sunflower blossom clover leaf rock log hut box',
'x_reward_sheet':'chest0 chest1 album0 album1 star star0 medal crown paw bulb popper stamp','x_shape_sheet':'sh_circle sh_tri sh_square sh_star sh_heart sh_rect sh_oval sh_hexa sh_moon sh_flower sh_cloud sh_diam',
'x_snacks':'cookie icecream cheese pizza burger riceball donut cakeslice cupcake lollipop egg juice','x_story_items':'trex bearcub ghost puppy sled glider tent campfire tv pitcher capsule castle',
'x_things':'bread choco rice chicken cart bag register light backpack raincoat overalls socks','x_topcars':'tc_red tc_taxi tc_bus tc_truck tc_van tc_police tc_cone tc_puddle tc_tree tc_bush tc_crate tc_star',
'x_veggies':'carrot potato tomato cucumber corn broccoli onion lettuce mushroom eggplant pumpkin radish','x_vehicles':'car taxi bus tractor plane heli train ship bike digger rocket hotair',
'x_home_items':'toothbrush soap comb bed umbrella scarf cap sneakers crayon palette book spoon balloon soccer beachball kite basket bone honey magnify circus carousel ferris slide'}
def cut(n,names,rows=None):
    im=np.array(Image.open(D+n+'.png').convert('RGBA'));h,w=im.shape[:2];N=names.split();C=4;R=len(N)//4
    a=im[...,3];m=(a>90).astype(np.uint8);k,lab,st,ce=cv2.connectedComponentsWithStats(m,8)
    big=[i for i in range(1,k) if st[i,4]>60];
    # 행·열 중심을 큰 덩어리에서 구함
    cy=np.array([(r+.5)*h/R for r in range(R)]);cx=np.array([(c+.5)*w/C for c in range(C)])
    main=sorted(big,key=lambda i:-st[i,4])[:R*C]
    ys=np.sort([ce[i][1] for i in main]);
    for r in range(R): cy[r]=np.median(ys[r*C:(r+1)*C])
    for c in range(C):
        v=[ce[i][0] for i in main if abs(ce[i][0]-cx[c])<w/C*.5];cx[c]=np.median(v) if v else cx[c]
    if n=='x_home_items': cy=np.array([(r+.5)*h/R for r in range(R)]);cx=np.array([(c+.5)*w/C for c in range(C)])
    cell={}
    centers={}
    for i in main:
        r=int(np.argmin(abs(cy-ce[i][1])));c=int(np.argmin(abs(cx-ce[i][0])));centers.setdefault((r,c),[]).append(i)
    for i in big:
        x,y,ww,hh=st[i,:4]
        if n=='x_home_items':
            cell.setdefault((int(ce[i][1]*R//h),int(ce[i][0]*C//w)),[]).append(i);continue
        best=min(centers,key=lambda k:min((max(st[j,0]-x-ww,x-st[j,0]-st[j,2],0))**2+(max(st[j,1]-y-hh,y-st[j,1]-st[j,3],0))**2 for j in centers[k]))
        cell.setdefault(best,[]).append(i)
    if len(cell)!=len(N): print('!!',n,len(cell),len(N))
    for (r,c),L in cell.items():
        q=r*C+c
        if q>=len(N): continue
        x0=min(st[i,0] for i in L);y0=min(st[i,1] for i in L);x1=max(st[i,0]+st[i,2] for i in L);y1=max(st[i,1]+st[i,3] for i in L)
        mk=np.isin(lab[y0:y1,x0:x1],L).astype(np.uint8);mk=cv2.dilate(mk,np.ones((5,5),np.uint8))
        p=4;o=np.zeros((y1-y0+2*p,x1-x0+2*p,4),np.uint8);s=im[y0:y1,x0:x1].copy();s[...,3]=np.where(mk>0,s[...,3],0);s[...,3][s[...,3]<20]=0;o[p:-p,p:-p]=s
        Image.fromarray(o).save(O+N[q]+'.png')
if __name__=='__main__':
    for n,v in G.items(): cut(n,v)
    fs=[x for v in G.values() for x in v.split()];print(len(fs),[f for f in fs if not os.path.exists(O+f+'.png')])
    P=Image.new('RGB',(20*96,-(-len(fs)//20)*96),(70,80,120))
    for i,f in enumerate(fs):
        t=Image.open(O+f+'.png');t.thumbnail((90,90));P.paste(t,((i%20)*96+3,(i//20)*96+3),t)
    P.save('/tmp/cutar.png')
