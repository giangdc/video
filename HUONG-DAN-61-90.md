# Hướng dẫn bộ kịch bản ngày 61 đến 90

- `kich-ban-ngay-61-90.xlsx`: lịch đăng, chỗ theo dõi trạng thái, và kịch bản từng cảnh.
- `kich-ban-ngay-61-90.md`: bản đọc liền mạch.

## Khác hai bộ trước

- **Dài hơn.** Video A khoảng 55 đến 72 giây, B 35 đến 46, C 43 đến 58. Bộ cũ khoảng 20 đến 42 giây. Thời lượng là ước tính 3,6 âm tiết mỗi giây, lên giọng thật có thể lệch vài giây.
- **Hook** 3 đến 5 giây, nằm trọn trong cảnh 1.
- **Lời kể là "ba" hoặc "mình", dùng từ miền Nam**, hợp giọng nam đang dùng.
- Bài ghi "Mở rộng 23A" là đi tiếp từ video 23A. Khi đăng có thể ghim link video cũ ở bình luận.

## Video gắn với ngày (đừng đổi chỗ)

Ngày 61 = 22/2/2027. Nếu lịch đăng bị lùi thì giữ các bài này đúng ngày dương lịch, bài khác xê dịch được.

| Ngày | Mã | Dịp |
|---|---|---|
| 27/2 | 66A | Ngày Thầy thuốc Việt Nam |
| 3/3 | 70A | Ngày Thính giác Thế giới |
| 7/3 | 74B | Làm hoa trước 8/3 |
| 8/3 | 75A, 75B | Quốc tế Phụ nữ |
| 20/3 | 87A | Ngày Quốc tế Hạnh phúc |
| 22/3 | 89B | Ngày Nước Thế giới |
| 23/3 | 90A | Tổng kết 90 ngày |

62C (mùa nồm) hợp nhất khi miền Bắc đang nồm, dời vài ngày cũng được.

## ⚠️ Bài phải kiểm lại trước khi gen

Các bài này có dòng **KIỂM LẠI TRƯỚC KHI GEN** trong bản `.md` và ô đỏ trong Excel. Danh sách: `can-kiem-lai.tsv`.

1. Trước khi dựng, chạy `python3 kiem_truoc_khi_gen.py 61-67` (đổi số ngày). Báo danh sách cho người dùng rồi **dừng chờ trả lời**.
2. Người dùng kiểm xong hoặc chọn gen luôn thì ghi lại: `python3 kiem_truoc_khi_gen.py --xac-nhan 72A "đã xem"`.
3. Bài chưa xác nhận thì `video/tao_loi.py` tự dừng.

## Bài sức khỏe, an toàn

Đã kiểm ngày 23/12/2026, kịch bản đã sửa theo nguồn. Bảng nguồn từng bài, câu nào đã sửa và câu nào chưa mở được trang gốc: xem [`NGUON-SUC-KHOE.md`](NGUON-SUC-KHOE.md). Khi dựng, chỉ cần kiểm lại các bài có dấu ⚠️.

Kiểm nguồn không thay cho bác sĩ. Nếu nhờ được người trong ngành thì ưu tiên 63A, 72A, 78A.

## Đồ dùng (video C)

- Video chỉ dạy cách chọn và cách thử, không nói là đã dùng món nào. Nếu bạn dùng thật thì thêm một câu của chính bạn, sẽ thuyết phục hơn.
- Không gắn link bình bú, ti giả, sữa cho bé dưới 24 tháng (Nghị định 100/2014). 64C chỉ nói sữa cho bé trên 2 tuổi, 81C chỉ nói cốc. Không gắn link thuốc ở 66C.
- Có giỏ hàng thì đổi `CO_GIO_HANG=True` trong `xuat_kich_ban_3.py` để thêm nhãn quảng cáo.

## Sửa kịch bản

Sửa trong `nguon-61-90/tuan09.txt` đến `tuan12.txt`, rồi chạy `python3 xuat_kich_ban_3.py`. Script báo lỗi nếu hook quá 5 giây, thiếu video hoặc trùng tên, trùng hook với 60 ngày trước. Chạy lại sẽ ghi đè file Excel, nên nếu đã điền trạng thái thì sao lưu trước.
