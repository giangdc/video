#!/usr/bin/env python3
"""Canh bao bai can kiem lai TRUOC khi dung video. Danh sach: can-kiem-lai.tsv; da xac nhan: da-xac-nhan.tsv
  python3 kiem_truoc_khi_gen.py 61-67            xem ca khoang ngay (hoac tung ma: 72A 78A)
  python3 kiem_truoc_khi_gen.py --xac-nhan 72A 78A "chi Lan dieu duong da xem"   chi chay sau khi NGUOI DUNG da dong y
Con bai chua xac nhan thi thoat ma 1 (video/tao_loi.py se dung lai)."""
import os,re,sys
from datetime import date
R=os.path.dirname(os.path.abspath(__file__)); A=sys.argv[1:]
def doc(f): return [l.rstrip('\n').split('\t') for l in open(f,encoding='utf8') if l.strip() and l[0]!='#'] if os.path.exists(f) else []
CAN=dict(doc(R+'/can-kiem-lai.tsv')); X=R+'/da-xac-nhan.tsv'
def ma(a):
    a=a.upper(); m=re.fullmatch(r'(\d+)(?:-(\d+))?',a)
    if m: return [f'{d}{k}' for d in range(int(m[1]),int(m[2] or m[1])+1) for k in 'ABC']
    if re.fullmatch(r'\d+[ABC]',a): return [a]
    sys.exit(f'Khong hieu "{a}". Dung 61-67 hoac 72A')
if not A: sys.exit(__doc__)
if A[0]=='--xac-nhan':
    if len(A)<3: sys.exit('Can ma va ghi chu: ai da kiem, hoac nguoi dung chon gen luon')
    ids=[i for a in A[1:-1] for i in ma(a) if i in CAN]
    if not ids: sys.exit('Khong co ma nao trong danh sach can kiem')
    with open(X,'a',encoding='utf8') as f:
        for i in ids: f.write(f'{i}\t{date.today()}\t{A[-1]}\n')
    print('Da ghi xac nhan:',*ids); sys.exit()
xong={r[0] for r in doc(X)}; ids=[i for a in A for i in ma(a)]; con=[i for i in ids if i in CAN and i not in xong]
if con:
    print(f'⚠️  CẦN KIỂM LẠI TRƯỚC KHI GEN ({len(con)} bài):'); [print(f'  {i}: {CAN[i]}') for i in con]
    sys.exit(1)
print('OK: không có bài nào cần kiểm lại.')
