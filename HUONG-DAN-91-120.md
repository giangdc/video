# Hướng dẫn bộ kịch bản ngày 91 đến 120

- `kich-ban-ngay-91-120.xlsx`: lịch đăng, chỗ theo dõi trạng thái, và kịch bản từng cảnh.
- `kich-ban-ngay-91-120.md`: bản đọc liền mạch.

Hook 3 đến 5 giây, lời kể là "ba" hoặc "mình", dùng từ miền Nam (từ ngày 38). Thời lượng là ước tính 3,6 âm tiết mỗi giây, lên giọng thật có thể lệch vài giây. Bài ghi "Mở rộng 42A" là đi tiếp từ video 42A.

## Video gắn với ngày (đừng đổi chỗ)

Ngày 91 = 24/3/2027.

| Ngày | Mã | Dịp |
|---|---|---|
| 1/4 | 99A, 99B, 99C | Cá tháng Tư |
| 2/4 | 100A | Ngày Thế giới nhận thức về tự kỷ |
| 5/4 | 103A | Thanh minh |
| 7/4 | 105A | Ngày Sức khỏe Thế giới |
| 9/4 | 107A, 107B | Tết Hàn thực (3/3 âm) |
| 16/4 | 114A, 114B, 114C | Giỗ Tổ Hùng Vương (10/3 âm) |
| 21/4 | 119A | Ngày Sách và Văn hóa đọc |
| 22/4 | 120A | Ngày Trái Đất |

100A và 100B có nhắc "ngày thứ 100", 120A nhắc "ngày thứ 120". Kênh bỏ sót ngày thì sửa lại câu đó.

## ⚠️ Bài phải kiểm lại trước khi gen

Các bài này có dòng **KIỂM LẠI TRƯỚC KHI GEN** trong bản `.md` và ô đỏ trong Excel. Danh sách: `can-kiem-lai.tsv`.

1. Trước khi dựng, chạy `python3 kiem_truoc_khi_gen.py 61-67` (đổi số ngày). Báo danh sách cho người dùng rồi **dừng chờ trả lời**.
2. Người dùng kiểm xong hoặc chọn gen luôn thì ghi lại: `python3 kiem_truoc_khi_gen.py --xac-nhan 72A "đã xem"`.
3. Bài chưa xác nhận thì `video/tao_loi.py` tự dừng.

## Bài sức khỏe, an toàn

Đã kiểm ngày 23/12/2026, kịch bản đã sửa theo nguồn. Bảng nguồn từng bài, câu nào đã sửa và câu nào chưa mở được trang gốc: xem [`NGUON-SUC-KHOE.md`](NGUON-SUC-KHOE.md). Khi dựng, chỉ cần kiểm lại các bài có dấu ⚠️.

Kiểm nguồn không thay cho bác sĩ. Nếu nhờ được người trong ngành thì ưu tiên 93A, 96A, 100A, 102A, 106A, 110A.

## Đồ dùng (video C)

- Video chỉ dạy cách chọn và cách thử, không nói là đã dùng món nào.
- Không gắn link thuốc, siro, kem bôi ở 99C, 110C. 112C chỉ nói cho bé trên 2 tuổi.
- Có giỏ hàng thì đổi `CO_GIO_HANG=True` trong `xuat_kich_ban_4.py`.

## Sửa kịch bản

Sửa trong `nguon-91-120/tuan13.txt` đến `tuan16.txt`, rồi chạy `python3 xuat_kich_ban_4.py`. Script báo lỗi nếu hook quá 5 giây, thiếu video, hoặc trùng tên, trùng hook với 90 ngày trước. Chạy lại sẽ ghi đè file Excel, nên nếu đã điền trạng thái thì sao lưu trước.
