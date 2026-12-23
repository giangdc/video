#!/usr/bin/env python3
"""python giong.py <ma>: doc <ma>/loi.txt. Giong nam vi-VN-NamMinhNeural, tung cum ngan -> voice.wav + cues.js (moc thoi gian that)."""
import asyncio, hashlib, io, json, os, subprocess, sys
import numpy as np, edge_tts
from scipy.io import wavfile
SR=48000; V="vi-VN-NamMinhNeural"
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),sys.argv[1])
L=[]
for ln in open(D+"/loi.txt",encoding="utf8"):
    if ln.strip():
        a,x,c,r,p,g=ln.rstrip("\n").split("|"); L.append((int(a),x,None if c=="-" else c,int(r),int(p),float(g)))
CACHE=os.path.expanduser("~/.cache/explainer-tts"); os.makedirs(CACHE,exist_ok=True)
GATE=asyncio.Semaphore(3)
async def mp3(x,r,p):
    f=os.path.join(CACHE,hashlib.sha1(f"{V}|{r}|{p}|{x}".encode()).hexdigest()+".mp3")
    if os.path.exists(f): return open(f,"rb").read()
    async with GATE:
        # dich vu luc nhanh luc treo: cu 3 giay gui them mot luot, luot nao ve truoc thi lay
        async def go(d):
            await asyncio.sleep(d); b=io.BytesIO()
            async for c in edge_tts.Communicate(x,V,rate=f"{r:+d}%",pitch=f"{p:+d}Hz",proxy=os.environ.get("HTTPS_PROXY")).stream():
                if c["type"]=="audio": b.write(c["data"])
            return b.getvalue()
        ts=[asyncio.create_task(go(3*i)) for i in range(8)]; err=""
        try:
            for t in asyncio.as_completed(ts,timeout=35):
                try: raw=await t
                except TimeoutError: raise
                except Exception as e: err=str(e)[:90]; continue
                if raw: open(f,"wb").write(raw); return raw
        except TimeoutError: err=err or "het gio"
        finally: [t.cancel() for t in ts]
        print("THIEU:",x,"|",err); return None
def pcm(raw):
    d=subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-f","f32le","-ac","1","-ar",str(SR),"pipe:1"],input=raw,stdout=subprocess.PIPE,check=True).stdout
    a=np.frombuffer(d,np.float32); k=np.where(np.abs(a)>.012)[0]
    a=a[max(0,k[0]-600):k[-1]+2400].copy(); a[-1200:]*=np.linspace(1,0,1200); return a
async def main():
    o=[np.zeros(int(.08*SR),np.float32)]; n=len(o[0]); cues=[]
    raws=await asyncio.gather(*[mp3(x,r,p) for _,x,_,r,p,_ in L])
    if None in raws: sys.exit("con cau thieu, chay lai")
    for (s,x,c,r,p,g),raw in zip(L,raws):
        a=pcm(raw); cues.append(dict(s=s,start=round(n/SR,3),end=round((n+len(a))/SR,3),text=c or x))
        z=np.zeros(int(g*SR),np.float32); o+=[a,z]; n+=len(a)+len(z)
    a=np.concatenate(o); a*=.85/np.abs(a).max()
    wavfile.write(D+"/voice.wav",SR,(np.stack([a,a],1)*32767).astype(np.int16))
    open(D+"/cues.js","w",encoding="utf8").write("export const DUR=%.3f;\nexport const CUES=%s;\n"%(n/SR,json.dumps(cues,ensure_ascii=False,indent=0)))
    print(n/SR); [print(c) for c in cues]
asyncio.run(main())
