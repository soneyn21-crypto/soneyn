import numpy as np;from PIL import Image
O='u/west-u-'
def L(n):return np.array(Image.open(O+n+'.webp').convert('RGBA'))
def W(n,a):Image.fromarray(a).save(O+n+'.webp',quality=86,method=6)
a=L('nezha');r=a[96:138,868:924];c=r.astype(int);r[(c[...,0]-c[...,2]>95)|(np.arange(56)[None,:]<34)]=0;W('nezha',a)
a=L('peng');t=a[140:186,972:1036].copy();a[140:186,972:1036]=0;d=a[140:186,902:966];m=t[...,3:]>d[...,3:];d[:]=np.where(m,t,d);W('peng',a)
a=L('elephant')
for x0,x1,y0,y1 in[(1048,1089,200,224),(1020,1046,238,256)]:a[y0:y1,x0:x1]=0
W('elephant',a)
