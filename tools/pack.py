from pathlib import Path
import numpy as np,struct
root=Path(__file__).resolve().parent/'cache'
raw=(root/'full.onnx').read_bytes()
def var(p):
    j=0
    for k in range(0,71,7):
        byte=raw[p];p+=1
        j+=(byte&127)<<k
        if byte<128:return j,p
    raise Exception(p)
def fields(p,end):
    while p<end:
        id,p=var(p)
        n,t=id>>3,id&7
        if t==0:
            a=p;v,p=var(p)
        elif t==2:
            size,p=var(p);a=p;p+=size
        elif t in [1,5]:
            a=p;p+=8 if t==1 else 4
        else: raise Exception((p,t))
        yield n,a,p
blocks=[]
for n,a,b in fields(0,len(raw)):
    if n!=7:continue
    for k,c,d in fields(a,b):
        if k!=5:continue
        fieldsT={f:(u,v) for f,u,v in fields(c,d)}
        if 9 not in fieldsT or var(fieldsT[2][0])[0]!=1:continue
        u,v=fieldsT[9]
        if v-u>=65536 and (v-u)%256==0:blocks.append([u,v])
print(len(blocks),sum(v-u for u,v in blocks))
p=0
with (root/'packed.bin').open('wb') as f:
    f.write(struct.pack('<II',len(raw),len(blocks)))
    for u,v in blocks:
        f.write(struct.pack('<II',u,v))
        f.write(raw[p:u])
        weights=np.frombuffer(raw,dtype='<f4',count=(v-u)//4,offset=u).reshape(-1,64)
        scale=np.maximum(np.max(abs(weights),axis=1,keepdims=True)/127,1e-18)
        f.write(scale.astype('<f4').tobytes())
        f.write(np.rint(weights/scale).astype('i1').tobytes())
        p=v
    f.write(raw[p:])
print((root/'packed.bin').stat().st_size)
