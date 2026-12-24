import json,os,hashlib
L=json.load(open('vo/lines.json'));M={};F=[];buf=bytearray();cur=0
for f in os.listdir('vo/pack'): os.remove('vo/pack/'+f)
def strip(d):
    if d[:3]==b'ID3': d=d[10+((d[6]&127)<<21|(d[7]&127)<<14|(d[8]&127)<<7|(d[9]&127)):]
    return d
miss=0
def flush():
    global buf
    if buf: open(f'vo/pack/p{len(F)}.mp3','wb').write(buf);F.append(f'p{len(F)}.mp3');buf=bytearray()
for k in L:
    p='vo/mp3/'+hashlib.md5(k.encode()).hexdigest()[:12]+'.mp3'
    if not os.path.exists(p): miss+=1;continue
    d=strip(open(p,'rb').read());M[k]=f'p{len(F)}.mp3#{len(buf)},{len(d)}';buf+=d
    if len(buf)>220000: flush()
flush();json.dump({'files':F,'map':M},open('vo/packs.json','w'),ensure_ascii=False);print(len(M),'없음',miss,'묶음',len(F),sum(os.path.getsize('vo/pack/'+f) for f in F)//1024,'KB')
