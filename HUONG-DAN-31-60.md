# Hướng dẫn bộ ngày 31 đến 60

Các quy định trong `HUONG-DAN.md` (nhãn quảng cáo, không để bé bán hàng, mặt hàng không được làm affiliate) vẫn áp dụng.

## Khác gì bộ cũ
- Mỗi video ghi rõ là **chủ đề mới** hay **mở rộng video nào**. Video mở rộng nói tình huống hoặc cách làm khác, không kể lại bài cũ.
- Không còn chỗ [NGOẶC VUÔNG]. Video C chỉ cách chọn và cách thử, không nhận là đã dùng món nào.
- Mỗi hook có nhãn kiểu: cảnh quen, ngược đời, cảnh báo, thách thức, câu hỏi, tò mò, con số. Lọc cột này trong Excel cùng cột "% xem qua 3 giây" để biết kiểu nào hợp kênh.

## Lịch
Ngày 31 đang tính là 23/1/2027, tức ngày 1 là 24/12/2026. Bắt đầu khác thì sửa `NGAY_31` trong `xuat_kich_ban_2.py` rồi chạy lại. Script chỉ đổi ngày, không tự dời nội dung. Các video dính ngày cần tự đổi chỗ:

| Video | Nên đăng |
|---|---|
| 38B ông Táo | 23 tháng Chạp, 30/1 |
| 40C, 41B, 41C, 43A, 43B chuẩn bị Tết | Trước 5/2 |
| 44A giao thừa, 44B năm con dê | 5/2 (năm nay không có 30 Tết) |
| 45A, 45C, 46A, 46C, 47C trong Tết | 6/2 đến 8/2 |
| 47A, 48A về từ nhà ông bà | Khoảng 8/2 đến 9/2 |
| 49A đi học lại | Trước hôm lớp của bé mở lại |
| 50A táo bón sau Tết | Sau Tết |
| 59B trăng rằm | Rằm tháng Giêng, 20/2 |

## Hook
- Hook dài 3 đến 4 giây theo ước tính, tối đa cho phép là 5 giây. Script báo lỗi nếu viết quá.
- Hình trong khung đầu phải đang chuyển động. Chữ hiện từ giây 0.
- Câu hỏi ở hook được trả lời trong video. Đừng cắt mất cảnh trả lời khi rút ngắn.

## Nguồn đã đối chiếu
- 37A, 37B mốc 3 tuổi: CDC, đọc qua bản chép lại của https://understood.org/articles/developmental-milestones-for-typical-3-year-olds vì trang CDC không mở được bằng công cụ. Trang gốc: https://www.cdc.gov/act-early/milestones/3-years.html
- 33C áo phao và ghế ô tô: https://www.healthychildren.org/English/safety-prevention/on-the-go/Pages/Winter-Car-Seat-Safety-Tips.aspx
- 38A bỏng: https://www.healthychildren.org/English/safety-prevention/all-around/Pages/First-Aid-For-Burns.aspx và https://www.aboutkidshealth.ca/burns-first-aid. Các nguồn khác nhau về thời gian xả nước (3-5 phút hoặc 20 phút), kịch bản dùng mốc 20 phút. Phần không bôi kem đánh răng chưa thấy ghi đích danh trong nguồn.
- 39A đuối nước: https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Water-Safety-And-Young-Children.aspx
- 40A pin cúc áo: https://www.chop.edu/news/health-tip/swallowed-button-battery-emergency
- 41A chảy máu cam: https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/how-to-stop-a-nosebleed.aspx
- 32A nói lắp: https://www.healthychildren.org/English/ages-stages/toddler/Pages/Stuttering-in-Toddlers-Preschoolers.aspx và https://www.health.harvard.edu/blog/stuttering-in-children-how-parents-can-help-202110182619
- 50A táo bón: https://www.healthychildren.org/English/health-issues/conditions/abdominal/Pages/Constipation.aspx
- 46C bóng bay hydro: https://voh.com.vn/doi-song/canh-bao-hiem-hoa-tu-bong-bay-bom-khi-hydro-phat-no-btv143-469907.html
- 42C mũ bảo hiểm: https://thuvienphapluat.vn/hoi-dap-phap-luat/tre-em-bao-nhieu-tuoi-phai-doi-non-bao-hiem-138100379.html
- Ngày Tết 2027: https://vtcnews.vn/tet-nguyen-dan-2027-la-ngay-nao-duong-lich-ar1053523.html

Phần còn lại (ban công, xe đẩy, gối, cũi, vùng riêng tư, dạy con...) viết theo kiến thức phổ thông, chưa đối chiếu từng nguồn. Nội dung không thay lời khuyên của bác sĩ.

## Sửa kịch bản
Sửa trong `nguon-31-60/tuan*.txt` rồi chạy `python3 xuat_kich_ban_2.py`. Lệnh ghi đè `kich-ban-ngay-31-60.md` và `.xlsx`, không đụng bộ ngày 1-30.
