#!/usr/bin/env python3
"""tao_loi.py <file>: tach file loi gon (@ma|tieu de, canh|cau=>phu de) thanh <ma>/loi.txt + <ma>/index.html"""
import os,sys,subprocess
R=os.path.dirname(os.path.abspath(__file__)); V=[]
for ln in open(sys.argv[1],encoding='utf8'):
    ln=ln.rstrip('\n')
    if ln.startswith('@'): i,t=ln[1:].split('|'); V.append((i,t,[]))
    elif ln: s,x=ln.split('|',1); a,_,b=x.partition('=>'); V[-1][2].append((int(s),a,b or '-'))
if subprocess.run([sys.executable,R+'/../kiem_truoc_khi_gen.py',*[v[0] for v in V]]).returncode: sys.exit('DUNG: con bai chua duoc nguoi dung xac nhan, chua tao file nao.')
for i,t,L in V:
    n=L[-1][0]; assert sorted({l[0] for l in L})==list(range(n+1)),i
    os.makedirs(f'{R}/{i}/out',exist_ok=True); o=[]; k=0
    for j,(s,a,b) in enumerate(L):
        k=k+1 if j and L[j-1][0]==s else 0; cuoi=j==len(L)-1 or L[j+1][0]!=s
        r,p,g=(14,8,.36 if cuoi else .05) if s==0 else (8,6,.9) if s==n else (10,3 if k%2 else 0,.36 if cuoi else .12)
        o.append(f'{s}|{a}|{b}|{r}|{p}|{g}')
    open(f'{R}/{i}/loi.txt','w',encoding='utf8').write('\n'.join(o)+'\n')
    open(f'{R}/{i}/index.html','w',encoding='utf8').write(f'<!doctype html>\n<html lang="vi">\n<head><meta charset="utf-8"><title>{i} · {t}</title>\n<script type="importmap">{{"imports":{{"three":"/node_modules/three/build/three.module.js"}}}}</script></head>\n<body><script type="module" src="./canh.js"></script></body>\n</html>\n')
print(' '.join(v[0] for v in V))
