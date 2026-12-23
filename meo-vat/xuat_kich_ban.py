"""Doc nguon/ngay-*.txt, tinh so giay theo do dai loi doc, xuat kich-ban-ngay-XX.md."""
import glob, re, sys
from pathlib import Path

GOC = Path(__file__).parent
TOC_DO = 4.6  # am tiet moi giay, giong doc nhanh vua
NGHI = 0.4  # giay nghi sau moi canh
NHOM = {"A": ("Điện thoại", "06:30"), "B": ("Quần áo, đồ dùng", "11:00"), "C": ("Bếp", "16:30"),
        "D": ("Dọn dẹp", "19:30"), "E": ("Bảo quản & tiết kiệm", "21:30")}
KET = [("Theo dõi để mai có thêm mẹo", "Theo dõi kênh, mai có thêm mẹo hay nhé!"),
       ("Theo dõi: mỗi ngày 5 mẹo", "Theo dõi để mỗi ngày có thêm mẹo nhé!"),
       ("Thấy hữu ích? Theo dõi nhé", "Thấy hữu ích thì theo dõi kênh nhé!"),
       ("Theo dõi để không lỡ mẹo mới", "Theo dõi để không lỡ mẹo mới nhé!")]

am_tiet = lambda s: len(re.findall(r"\w+", re.sub(r"\[.*?\]", "", s)))
video, loi = [], []
for f in sorted(glob.glob(str(GOC / "nguon" / "ngay-*.txt"))):
    for khoi in re.split(r"^@", Path(f).read_text(encoding="utf-8"), flags=re.M)[1:]:
        dong = [d.strip() for d in khoi.splitlines() if d.strip()]
        ma, ten = (x.strip() for x in dong[0].split("|"))
        v = {"ma": ma, "ten": ten, "canh": []}
        for d in dong[1:]:
            if m := re.match(r"(CHU|CAP|YT): (.*)", d):
                v[m[1]] = m[2]
            else:
                p = [x.strip() for x in d.split("|")]
                if len(p) != 2: sys.exit(f"{ma}: dong sai dinh dang: {d}")
                v["canh"].append(p)
        video.append(v)

ngay = {}
for i, v in enumerate(video):
    n, loai = int(v["ma"][:-1]), v["ma"][-1]
    chu, doc = KET[i % len(KET)]
    canh = v["canh"] + [[f'Chữ lớn: "{chu}"', doc]]
    t, hang = 0.0, []
    for j, (h, l) in enumerate(canh):
        dai = am_tiet(l) / TOC_DO
        if j == 0 and not 3 <= dai <= 5: loi.append(f"{v['ma']} hook {dai:.1f}s: {l}")
        if j == len(canh) - 1 and not 1 <= dai <= 2.05: loi.append(f"{v['ma']} ket {dai:.1f}s")
        hang.append(f"| {round(t)}-{round(t + dai)} | {h} | {l} |")
        t += dai + (NGHI if j < len(canh) - 1 else 0)
    v["giay"] = round(t)
    if t > 175: loi.append(f"{v['ma']} dai {t:.0f}s, vuot 3 phut cua Shorts")
    nhom, gio = NHOM[loai]
    ngay.setdefault(n, []).append((v, "\n".join([
        f"## {v['ma']} · {v['ten']}", "", f"**{nhom}** · đăng {gio} · khoảng {v['giay']} giây", "",
        f"**Chữ hook trên hình:** {v['CHU']}", "", "| Giây | Hình | Lời đọc |", "|---|---|---|", *hang, "",
        f"**Caption TikTok:** {v['CAP']}  ", f"**Tiêu đề YouTube:** {v['YT']} #Shorts", ""])))

for n, ds in ngay.items():
    if len(ds) != 5: loi.append(f"Ngay {n} co {len(ds)} video")
    dau = [f"# Kênh mẹo vặt cuộc sống · Ngày {n} · 5 video", "",
           "Dòng đầu mỗi bảng là hook 3-5 giây, dòng cuối là câu kêu gọi theo dõi khoảng 2 giây. "
           "Đọc `HUONG-DAN.md` trước khi quay.", "", "| Mã | Mẹo | Dài |", "|---|---|---|",
           *[f"| {v['ma']} | {v['ten']} | {v['giay']}s |" for v, _ in ds], ""]
    (GOC / f"kich-ban-ngay-{n:02d}.md").write_text("\n".join(dau) + "\n" + "\n---\n\n".join(m for _, m in ds), encoding="utf-8")

g = [v["giay"] for v in video]
print(f"{len(video)} video, {len(ngay)} ngay, dai {min(g)}-{max(g)}s, trung binh {sum(g)/len(g):.0f}s")
print("\n".join(loi) or "Khong co loi")
