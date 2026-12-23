#!/usr/bin/env python3
"""Doc nguon/tuan*.txt -> kich-ban-30-ngay.md + kich-ban-30-ngay.xlsx"""
import re, glob, os
from collections import Counter
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
R=os.path.dirname(os.path.abspath(__file__))
LOAI={'A':('Kinh nghiệm nuôi con','07:00'),'B':('Trò chơi & kỹ năng','11:30'),'C':('Đồ dùng','20:00')}
TAG={'A':'#nuoicon #mevabe #be2tuoi #kinhnghiemnuoicon','B':'#choicungcon #mevabe #be2tuoi #trochoichobe','C':'#dodungchobe #mevabe #be2tuoi #reviewmevabe'}
NHAN='Quảng cáo · có link tiếp thị liên kết'
CO_GIO_HANG=False # co gio hang thi doi thanh True roi chay lai: tu them nhan quang cao cho video C
SPD=4.3 # am tiet/giay, uoc tinh
S=[]
for f in sorted(glob.glob(R+'/nguon/tuan*.txt')):
    for ln in open(f,encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln: continue
        if ln[0]=='#':
            i,t,p=[x.strip() for x in ln[1:].split(' | ')]
            s=dict(id=i,ngay=int(i[:-1]),k=i[-1],ten=t,sp='' if p=='-' else p,beats=[]); S.append(s)
        elif ln.startswith('H:'): s['hook']=ln[2:].strip()
        elif ln.startswith('C:'): s['cap']=ln[2:].strip()
        else:
            v,n=ln[2:].split(' :: '); s['beats'].append((v.strip(),n.strip()))
assert [s['id'] for s in S]==[f'{d}{k}' for d in range(1,31) for k in 'ABC'], 'thieu/sai thu tu'
for s in S:
    assert s['hook'] and s['cap'] and 6<=len(s['beats'])<=7, s['id']
    s['aff']=bool(s['sp']); t=0; s['tl']=[]
    n0=len(re.findall(r'\w+',s['beats'][0][1])); assert n0<=13, (s['id'],n0,'hook doc qua 3 giay')
    assert len(re.findall(r'\S+',s['hook']))<=12, (s['id'],'chu mo dau qua dai')
    for v,n in s['beats']:
        d=3 if not s['tl'] else max(2,round(len(re.findall(r'\w+',n))/SPD)); s['tl'].append((t,t+d,v,n)); t+=d
    s['dur']=t; s['tag']=TAG[s['k']]
    s['dien']=list(dict.fromkeys(re.findall(r'\[([^\]]+)\]',' '.join(n for _,n in s['beats']))))
    s['quay']='Quay sản phẩm thật' if s['aff'] else 'Làm bằng code/hình vẽ được'
m=['# Kịch bản TikTok 30 ngày · 90 video\n','Đọc `HUONG-DAN.md` trước khi quay. Chỗ trong [NGOẶC VUÔNG] phải điền bằng trải nghiệm thật.\n']
for s in S:
    if s['k']=='A': m.append(f"\n---\n\n# Ngày {s['ngay']}\n")
    l,g=LOAI[s['k']]
    m.append(f"## {s['id']} · {s['ten']}\n\n**{l}** · đăng {g} · khoảng {s['dur']} giây · {s['quay']}\n")
    if s['aff']: m.append(f"**Sản phẩm:** {s['sp']}"+(f"  \n**Nhãn trên hình suốt video:** {NHAN}" if CO_GIO_HANG else '')+"\n")
    m.append(f"**HOOK 3 giây đầu**  \nChữ trên hình: {s['hook']}  \nLời đọc: {s['tl'][0][3]}\n\n| Giây | Hình | Lời đọc |\n|---|---|---|")
    m+= [f"| {a}-{b} | {v} | {n} |" for a,b,v,n in s['tl']]
    m.append(f"\n**Caption:** {s['cap']} {s['tag']}\n")
    if s['dien']: m.append('**Cần điền:** '+', '.join(s['dien'])+'\n')
open(R+'/kich-ban-30-ngay.md','w',encoding='utf8').write('\n'.join(m))
wb=Workbook(); hd=PatternFill('solid',fgColor='2F4858'); th=Side(style='thin',color='D0D0D0')
MAU={'A':'FDF3E1','B':'E8F4EA','C':'FBE6E6'}
def sheet(ws,cols,rows):
    ws.append([c for c,_ in cols])
    for r in rows: ws.append(r[1:])
    for i,(c,w) in enumerate(cols): ws.column_dimensions[ws.cell(1,i+1).column_letter].width=w
    for c in ws[1]: c.fill=hd; c.font=Font(bold=True,color='FFFFFF'); c.alignment=Alignment(wrap_text=True,vertical='center')
    for r,row in zip(rows,ws.iter_rows(min_row=2)):
        for c in row:
            c.alignment=Alignment(wrap_text=True,vertical='top'); c.border=Border(bottom=th); 
        for c in row[:3]: c.fill=PatternFill('solid',fgColor=MAU[r[0]])
    ws.freeze_panes='D2'; ws.auto_filter.ref=ws.dimensions
ws=wb.active; ws.title='Lịch đăng'
sheet(ws,[('Mã',7),('Ngày',7),('Loại',22),('Giờ gợi ý',10),('Tên video',34),('Hook: chữ trên hình',38),('Hook: lời đọc 3 giây đầu',42),('Hook: hình mở đầu',38),('Sản phẩm',28),('Giây (ước tính)',10),('Cách làm',22),('Cần điền thật',34),('Caption + hashtag',55),('Trạng thái',14),('Link video',22),('Lượt xem',10),('% xem qua 3 giây',12),('Lượt lưu',10),('Đơn hàng',10)],
 [(s['k'],s['id'],s['ngay'],LOAI[s['k']][0],LOAI[s['k']][1],s['ten'],s['hook'],s['tl'][0][3],s['tl'][0][2],s['sp'],s['dur'],s['quay'],', '.join(s['dien']),s['cap']+' '+s['tag'],'Chưa làm') for s in S])
dv=DataValidation(type='list',formula1='"Chưa làm,Đã điền,Đã quay,Đã đăng"'); ws.add_data_validation(dv); dv.add('N2:N91')
sheet(wb.create_sheet('Kịch bản chi tiết'),[('Mã',7),('Cảnh',7),('Tên video',30),('Giây',9),('Hình',45),('Lời đọc',75),('Chữ trên hình',38)],
 [(s['k'],s['id'],i+1,s['ten'],f'{a}-{b}',v,n,' | '.join(([s['hook']] if i==0 else [])+([NHAN] if s['aff'] and CO_GIO_HANG else []))) for s in S for i,(a,b,v,n) in enumerate(s['tl'])])
wb.save(R+'/kich-ban-30-ngay.xlsx')
d=[s['dur'] for s in S]
print(len(S),'video; giay min/tb/max',min(d),sum(d)//len(d),max(d),'; affiliate',sum(s['aff'] for s in S),'; can dien',sum(bool(s['dien']) for s in S))
print('dai >50s:',[(s['id'],s['dur']) for s in S if s['dur']>50]); print('trung hook:',[h for h,c in Counter(s['hook'] for s in S).items() if c>1])
