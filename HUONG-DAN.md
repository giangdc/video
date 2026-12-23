# Hướng dẫn dùng bộ kịch bản

## Mỗi ngày 3 video
| Mã | Loại | Giờ gợi ý | Mục đích |
|---|---|---|---|
| A | Kinh nghiệm nuôi con | 07:00 | Kéo người xem, bình luận. Không bán hàng |
| B | Trò chơi & kỹ năng | 11:30 | Kéo lượt lưu, chia sẻ. Không bán hàng |
| C | Đồ dùng | 20:00 | Review, tạo lòng tin. Có giỏ hàng rồi mới gắn sản phẩm |

Giờ đăng chỉ là điểm bắt đầu. Sau 2 tuần, đổi theo giờ người theo dõi hoạt động trong TikTok Studio.

Ngày 25-29 nói về Tết (mùng 1 là 6/2/2027). Bắt đầu cuối tháng 12 hoặc đầu tháng 1 là vừa. Bắt đầu muộn hơn thì đẩy các ngày này lên trước.

## 3 giây đầu
Mỗi video có sẵn ba phần cho 3 giây đầu: hình mở đầu, chữ trên hình, lời đọc (tối đa 13 âm tiết).
- Vào thẳng câu hook. Không chào, không giới thiệu kênh, không logo.
- Hình phải có chuyển động ngay từ khung đầu tiên.
- Chữ hiện ngay từ giây 0, cỡ to, nằm giữa hình, tránh mép dưới và cột nút bên phải.
- Đọc nhanh và có sức hơn phần còn lại. Đọc quá 3 giây thì cắt bớt chữ.
- Đăng xong, ghi tỷ lệ xem qua 3 giây vào Excel. Sau tuần đầu, so các video với nhau và viết thêm hook theo kiểu của nhóm cao nhất.

## Kênh chưa có giỏ hàng
- Bản này không nhắc link hay giỏ hàng. Video C kết bằng câu hỏi để kéo bình luận.
- Chưa có link, chưa nhận tiền hay hàng thì không cần nhãn quảng cáo. Nếu shop tặng hàng hoặc trả tiền thì phải công khai.
- Khi có giỏ hàng: mở `xuat_kich_ban.py`, đổi `CO_GIO_HANG=False` thành `True` rồi chạy lại, nhãn quảng cáo tự thêm vào video C. Câu nhắc giỏ hàng thì tự thêm ở cuối lời đọc.

## Trước khi quay
1. Điền mọi chỗ trong [NGOẶC VUÔNG] bằng trải nghiệm thật. Món nào chưa dùng thì đổi món, đừng đọc kịch bản như đã dùng.
2. Các câu "nhà mình", "con mình", "tối qua" là lời viết mẫu. Câu nào không đúng với nhà bạn thì sửa.
3. Người quay là bố thì đổi "mẹ" thành "bố".
4. Số giây là ước tính theo tốc độ đọc, chưa đo bằng giọng thật.

## Quy định cần giữ
- **Gắn nhãn quảng cáo.** Từ 1/1/2026, Luật Quảng cáo sửa đổi yêu cầu nội dung quảng cáo trên mạng phải nhận diện được. Người có ảnh hưởng phải thông báo ngay trước và trong khi quảng cáo, và không được giới thiệu sản phẩm mình chưa dùng hoặc chưa hiểu rõ. Áp dụng từ lúc bạn gắn link hoặc nhận tài trợ: bật nhãn như mục trên và bật mục công khai nội dung thương mại của TikTok khi đăng.
- **Không làm affiliate** sữa thay thế sữa mẹ cho bé dưới 24 tháng, bình bú, ti giả (Nghị định 100/2014 cấm quảng cáo). Bộ kịch bản cũng tránh thuốc và thực phẩm chức năng.
- **Không để bé bán hàng.** Ở Mỹ, TikTok Shop được đưa tin là đã cấm trẻ dưới 18 giới thiệu hay lồng tiếng bán hàng. Chưa xác nhận được quy định này ở Việt Nam, nhưng nên để người lớn nói và cầm sản phẩm, chỉ quay tay bé, không lộ mặt, tên thật, tên trường.
- **Điều kiện affiliate.** Nhiều nguồn ghi 1.000 người theo dõi và đủ 18 tuổi. Kiểm tra lại trong ứng dụng.
- Thu nhập affiliate phải kê khai thuế.

## Nguồn
- Mốc 30 tháng: https://cdc.gov/act-early/milestones/30-months.html
- Giờ ngủ, màn hình: https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html
- Đồ dễ hóc: https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Choking-Prevention.aspx
- Ghế ô tô: https://luatvietnam.vn/giao-thong/lap-ghe-an-toan-cho-tre-em-tren-o-to-863-105344-article.html (các nguồn nói khác nhau về mức phạt nên kịch bản 11C không nêu)
- Luật Quảng cáo: https://luatvietnam.vn/linh-vuc-khac/kols-quang-cao-san-pham-can-luu-y-04-quy-dinh-moi-tu-01-01-2026-883-106335-article.html
- Nghị định 100/2014: https://lawnet.vn/thong-tin-phap-luat/en/chinh-sach-moi/advertising-of-breast-milk-substitutes-for-under-24-month-infants-is-strictly-prohibited-in-vietnam-127812.html
- Tin về TikTok Shop và trẻ em (Mỹ): https://ppc.land/tiktok-shop-bans-minors-from-selling-in-creator-videos-and-livestreams/

Các mẹo còn lại (lượng kem đánh răng, sơ cứu, tập bô, dỗ con...) viết theo kiến thức phổ thông, chưa đối chiếu từng nguồn. Nội dung không thay lời khuyên của bác sĩ.

## Sửa kịch bản
Sửa trong `nguon/tuan*.txt` rồi chạy `python3 xuat_kich_ban.py`. Lệnh này ghi đè cả file Markdown và Excel, nên nếu đã ghi trạng thái, lượt xem trong Excel thì sao ra bản khác trước.
