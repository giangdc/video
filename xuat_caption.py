#!/usr/bin/env python3
"""xuat_caption.py 1-30 : gom CAPTION-NGAY-*.md thanh 1 file Excel, moi ngay 1 sheet, copy o Caption la dang duoc."""
import glob,os,re,sys
from openpyxl import Workbook
from openpyxl.styles import Alignment,Border,Font,PatternFill,Side
from openpyxl.worksheet.datavalidation import DataValidation
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a,b=map(int,(sys.argv[1] if len(sys.argv)>1 else '1-30').split('-'))
D={}
for f in glob.glob('CAPTION-NGAY-*.md'):
    for g,ma,ten,p,c in re.findall(r'^\*\*(\d\d:\d\d) · (\w+) · (.+?)\*\* \(`(.+?)`\)\s*\n(.+)$',open(f,encoding='utf8').read(),re.M):
        D.setdefault(int(ma[:-1]),[]).append((g,ma,c.strip(),ten,p))
w=Workbook(); w.remove(w.active)
v=Side(style='thin',color='D0D0D0'); vien=Border(v,v,v,v); mau={'A':'FFF4E0','B':'E6F4EA','C':'E8F0FE'}
for n in range(a,b+1):
    R=sorted(D.get(n,[])); assert [r[1][-1] for r in R]==['A','B','C'],f'ngay {n} thieu caption'
    s=w.create_sheet(f'Ngày {n}'); s.append(['Giờ đăng','Mã','Caption (copy nguyên ô này)','Tên video','File video','Ảnh bìa','Đã đăng'])
    for g,ma,c,ten,p in R:
        bia=os.path.dirname(p)+'/bia.jpg'; assert os.path.exists(p) and os.path.exists(bia),p
        s.append([g,ma,c,ten,'Mở '+ma+'.mp4','Mở ảnh bìa','']); k=s.max_row
        for o,l in((5,p),(6,bia)): s.cell(k,o).hyperlink=l
        for x in s[k]:
            x.alignment=Alignment(wrap_text=True,vertical='center',horizontal='left' if x.column in(3,4) else 'center'); x.border=vien; x.font=Font(size=12)
        s.cell(k,3).fill=PatternFill('solid',fgColor=mau[ma[-1]]); s.cell(k,3).font=Font(size=14)
        for o in(5,6): s.cell(k,o).font=Font(size=12,color='0563C1',underline='single')
        s.row_dimensions[k].height=84
    for x in s[1]: x.font=Font(bold=True,color='FFFFFF',size=12); x.fill=PatternFill('solid',fgColor='333333'); x.alignment=Alignment(horizontal='center',vertical='center'); x.border=vien
    s.row_dimensions[1].height=26; s.freeze_panes='A2'
    for c,z in zip('ABCDEFG',(11,8,70,34,16,14,11)): s.column_dimensions[c].width=z
    dv=DataValidation(type='list',formula1='"Xong"',allow_blank=True); s.add_data_validation(dv); dv.add('G2:G4')
    s.page_setup.orientation='landscape'; s.page_setup.fitToHeight=0; s.sheet_properties.pageSetUpPr.fitToPage=True
o=f'CAPTION-NGAY-{a}-{b}.xlsx'; w.save(o); print(o,len(w.sheetnames),'sheet')
