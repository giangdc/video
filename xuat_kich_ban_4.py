#!/usr/bin/env python3
"""Doc nguon-91-120/tuan*.txt -> kich-ban-ngay-91-120.md + .xlsx. Ba bo cu (ngay 1-90) khong bi dung toi."""
import re, glob, os
from collections import Counter
from datetime import date, timedelta
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
R=os.path.dirname(os.path.abspath(__file__)); RA=R+'/kich-ban-ngay-91-120'
NGAY_91=date(2027,3,24) # doi ngay nay neu bat dau khac; cac video gan ngay le xem HUONG-DAN-91-120.md
CO_GIO_HANG=False # co gio hang thi doi thanh True: them nhan quang cao cho video C co san pham
NHAN='Quảng cáo · có link tiếp thị liên kết'
LOAI={'A':('Kinh nghiệm nuôi con','07:00'),'B':('Trò chơi & kỹ năng','11:30'),'C':('Đồ dùng','20:00')}
TAG={'A':'#nuoicon #mevabe #be2tuoi #kinhnghiemnuoicon','B':'#choicungcon #mevabe #be2tuoi #trochoichobe','C':'#dodungchobe #mevabe #be2tuoi #reviewmevabe'}
SPD=3.6 # am tiet/giay ke ca nghi, do tu giong that cua 89 video bo cu
KIEU={'Cảnh quen','Ngược đời','Cảnh báo','Thách thức','Câu hỏi','Tò mò','Con số'}
CAN=dict(l.rstrip('\n').split('\t') for l in open(R+'/can-kiem-lai.tsv',encoding='utf8') if l.strip() and l[0]!='#') # bai phai kiem lai truoc khi dung
am=lambda x:len(re.findall(r'\w+',x))
CU={} # ten + hook bo cu, de doi chieu
for f in glob.glob(R+'/nguon/tuan*.txt')+glob.glob(R+'/nguon-31-60/tuan*.txt')+glob.glob(R+'/nguon-61-90/tuan*.txt'):
    for ln in open(f,encoding='utf8'):
        if ln[0]=='#': i,t=[x.strip() for x in ln[1:].split(' | ')][:2]; CU[i]=[t]
        elif ln.startswith('H:'): CU[i].append(ln[2:].strip())
S=[]
for f in sorted(glob.glob(R+'/nguon-91-120/tuan*.txt')):
    for ln in open(f,encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln: continue
        if ln[0]=='#':
            i,t,p,kieu,noi=[x.strip() for x in ln[1:].split(' | ')]
            S.append(dict(id=i,ngay=int(i[:-1]),k=i[-1],ten=t,sp='' if p=='-' else p,kieu=kieu,noi=noi,beats=[])); s=S[-1]
        elif ln.startswith('H:'): s['hook']=ln[2:].strip()
        elif ln.startswith('C:'): s['cap']=ln[2:].strip()
        else: v,n=ln[2:].split(' :: '); s['beats'].append((v.strip(),n.strip()))
assert [s['id'] for s in S]==[f'{d}{k}' for d in range(91,121) for k in 'ABC'],'thieu/sai thu tu'
ten={**{i:v[0] for i,v in CU.items()},**{s['id']:s['ten'] for s in S}}
loi=[]
for s in S:
    i=s['id']
    if not 7<=len(s['beats'])<=14: loi.append((i,'so canh'))
    if s['kieu'] not in KIEU: loi.append((i,'kieu hook',s['kieu']))
    m=re.fullmatch(r'Mở rộng (\d+[ABC])',s['noi'])
    if m and m[1] in ten: s['goc']=f"Mở rộng {m[1]} ({ten[m[1]]})"
    elif s['noi']=='Mới': s['goc']='Chủ đề mới'
    else: loi.append((i,'noi sai',s['noi']))
    n0=am(s['beats'][0][1]); d0=max(3,round(n0/SPD))
    if n0>20 or d0>5: loi.append((i,'hook qua 5 giay',n0))
    if len(s['hook'].split())>12: loi.append((i,'chu hook dai',len(s['hook'].split())))
    if '[' in ' '.join(n for _,n in s['beats']): loi.append((i,'con cho trong'))
    if s['hook'] in {v[1] for v in CU.values()} or s['ten'] in {v[0] for v in CU.values()}: loi.append((i,'trung bo cu'))
    t=0; s['tl']=[]
    for v,n in s['beats']:
        d=d0 if not s['tl'] else max(2,round(am(n)/SPD)); s['tl'].append((t,t+d,v,n)); t+=d
    s['dur']=t; s['tag']=TAG[s['k']]; s['ngaythat']=NGAY_91+timedelta(days=s['ngay']-91)
assert not loi, loi
m=['# Kịch bản TikTok ngày 91 đến 120 · 90 video\n','Tiếp nối bộ ngày 1-90. Đọc `HUONG-DAN-91-120.md` trước khi dựng.\n']
for s in S:
    if s['k']=='A': m.append(f"\n---\n\n# Ngày {s['ngay']} · {s['ngaythat']:%d/%m/%Y}\n")
    l,g=LOAI[s['k']]
    m.append(f"## {s['id']} · {s['ten']}\n\n**{l}** · đăng {g} · khoảng {s['dur']} giây · {s['goc']}\n")
    if s['id'] in CAN: m.append(f"> ⚠️ **KIỂM LẠI TRƯỚC KHI GEN:** {CAN[s['id']]}\n")
    if s['sp']: m.append(f"**Sản phẩm:** {s['sp']}"+(f"  \n**Nhãn trên hình suốt video:** {NHAN}" if CO_GIO_HANG else '')+"\n")
    m.append(f"**HOOK {s['tl'][0][1]} giây đầu · kiểu {s['kieu'].lower()}**  \nHình: {s['tl'][0][2]}  \nChữ trên hình: {s['hook']}  \nLời đọc: {s['tl'][0][3]}\n\n| Giây | Hình | Lời đọc |\n|---|---|---|")
    m+=[f"| {a}-{b} | {v} | {n} |" for a,b,v,n in s['tl']]
    m.append(f"\n**Caption:** {s['cap']} {s['tag']}\n")
open(RA+'.md','w',encoding='utf8').write('\n'.join(m))
wb=Workbook(); hd=PatternFill('solid',fgColor='2F4858'); th=Side(style='thin',color='D0D0D0')
MAU={'A':'FDF3E1','B':'E8F4EA','C':'FBE6E6'}
def sheet(ws,cols,rows):
    ws.append([c for c,_ in cols])
    for r in rows: ws.append(r[1:])
    for i,(c,w) in enumerate(cols): ws.column_dimensions[ws.cell(1,i+1).column_letter].width=w
    for c in ws[1]: c.fill=hd; c.font=Font(bold=True,color='FFFFFF'); c.alignment=Alignment(wrap_text=True,vertical='center')
    for r,row in zip(rows,ws.iter_rows(min_row=2)):
        for c in row:
            c.alignment=Alignment(wrap_text=True,vertical='top'); c.border=Border(bottom=th)
            if isinstance(c.value,date): c.number_format='dd/mm/yyyy'
        for c in row[:3]: c.fill=PatternFill('solid',fgColor=MAU[r[0]])
    ws.freeze_panes='D2'; ws.auto_filter.ref=ws.dimensions
ws=wb.active; ws.title='Lịch đăng'
sheet(ws,[('Mã',7),('Ngày',7),('Ngày đăng',12),('Loại',22),('Giờ gợi ý',10),('Tên video',34),('Kiểu hook',13),('Hook: chữ trên hình',38),('Hook: lời đọc',42),('Hook: hình mở đầu',38),('Nối bộ cũ',32),('Sản phẩm',26),('Giây (ước tính)',10),('Caption + hashtag',55),('Trạng thái',14),('Link video',22),('Lượt xem',10),('% xem qua 3 giây',12),('Lượt lưu',10),('Đơn hàng',10),('⚠ Kiểm lại trước khi gen',60)],
 [(s['k'],s['id'],s['ngay'],s['ngaythat'],LOAI[s['k']][0],LOAI[s['k']][1],s['ten'],s['kieu'],s['hook'],s['tl'][0][3],s['tl'][0][2],s['goc'],s['sp'],s['dur'],s['cap']+' '+s['tag'],'Chưa làm','','','','','',CAN.get(s['id'],'')) for s in S])
for r in ws.iter_rows(min_row=2):
    if r[20].value:
        for c in (r[0],r[20]): c.fill=PatternFill('solid',fgColor='E5533D'); c.font=Font(bold=True,color='FFFFFF')
dv=DataValidation(type='list',formula1='"Chưa làm,Đã dựng,Đã đăng"'); ws.add_data_validation(dv); dv.add('O2:O91')
sheet(wb.create_sheet('Kịch bản chi tiết'),[('Mã',7),('Cảnh',7),('Tên video',30),('Giây',9),('Hình',45),('Lời đọc',75),('Chữ trên hình',38)],
 [(s['k'],s['id'],j+1,s['ten'],f'{a}-{b}',v,n,' | '.join(([s['hook']] if j==0 else [])+([NHAN] if s['sp'] and CO_GIO_HANG else []))) for s in S for j,(a,b,v,n) in enumerate(s['tl'])])
wb.save(RA+'.xlsx')
d=[s['dur'] for s in S]; h=[s['tl'][0][1] for s in S]
print(len(S),'video; giay min/tb/max',min(d),sum(d)//len(d),max(d),'; hook giay',dict(Counter(h)),'; kieu',dict(Counter(s['kieu'] for s in S)),'; moi',sum(s['noi']=='Mới' for s in S))
print('tren 60s:',sum(s['dur']>60 for s in S)); [print(k,'giay min/tb/max',min(x),sum(x)//len(x),max(x)) for k in 'ABC' for x in [[s['dur'] for s in S if s['k']==k]]]; print('trung hook:',[x for x,c in Counter(s['hook'] for s in S).items() if c>1])
