#!/usr/bin/env python3
"""Giong nam vi-VN-NamMinhNeural, tung cum ngan -> voice.wav + cues.js (moc thoi gian that)."""
import asyncio, hashlib, io, json, os, subprocess, sys
import numpy as np, edge_tts
from scipy.io import wavfile
SR=48000; V="vi-VN-NamMinhNeural"
# (canh, loi doc, chu phu de, rate%, pitch Hz, nghi sau)
L=[
(0,"Hôm qua ăn hết bát,",None,14,6,.06),
(0,"hôm nay úp bát lên bàn!",None,10,10,.40),
(1,"Con mình hai tuổi rưỡi,",None,8,0,.08),
(1,"và ngày nào mình cũng như ngày đầu đi làm.",None,10,0,.35),
(2,"Ăn đã vậy, ngủ cũng thế.",None,10,2,.18),
(2,"Hôm nay tám rưỡi ngủ ngoan,","Hôm nay 8 rưỡi ngủ ngoan,",10,0,.10),
(2,"mai mười một giờ vẫn đòi đọc truyện.","mai 11 giờ vẫn đòi đọc truyện.",10,5,.35),
(3,"Nên mình mở kênh này để ghi lại ba thứ:","Nên mình mở kênh này để ghi lại 3 thứ:",12,0,.12),
(3,"chuyện nuôi con hằng ngày,",None,8,0,.12),
(3,"trò chơi ở nhà,",None,8,0,.12),
(3,"và đồ dùng nào đáng tiền.",None,8,2,.35),
(4,"Mình không phải chuyên gia.",None,8,-2,.18),
(4,"Cái gì liên quan sức khỏe,",None,12,0,.06),
(4,"mình sẽ nói rõ nguồn,",None,12,0,.06),
(4,"và nhắc bạn hỏi bác sĩ.",None,12,0,.35),
(5,"Nhà bạn bé mấy tuổi rồi?",None,6,8,.22),
(5,"Bình luận để mình làm video đúng tuổi con bạn nhé.",None,10,2,.9),
]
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
    wavfile.write("voice.wav",SR,(np.stack([a,a],1)*32767).astype(np.int16))
    open("cues.js","w",encoding="utf8").write("export const DUR=%.3f;\nexport const CUES=%s;\n"%(n/SR,json.dumps(cues,ensure_ascii=False,indent=0)))
    print(n/SR); [print(c) for c in cues]
asyncio.run(main())
