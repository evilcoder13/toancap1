# Tàu Toán

Game trình duyệt giúp học sinh tiểu học luyện toán. Bé lái đoàn tàu qua 9 ga từ Lào Cai vào Sài Gòn, mỗi ga là một chủ đề trong sách.

**Chơi ngay: https://evilcoder13.github.io/toancap1/**

![Bản đồ các ga, đặt tính từng chữ số và xoay kim đồng hồ](docs/man-hinh.jpg)

Hiện có trọn **Toán lớp 3, học kỳ 2**: 37 bài (Bài 45–81), theo mục lục Toán 3 tập 2 bộ *Kết nối tri thức với cuộc sống*. Các lớp 1, 2, 4, 5 sẽ bổ sung sau.

## Nội dung

| Ga | Chủ đề | Bài |
|---|---|---|
| Lào Cai | Các số đến 10 000, chữ số La Mã, làm tròn số | 45–49 |
| Hà Nội | Chu vi, diện tích một số hình phẳng | 50–53 |
| Ninh Bình | Cộng, trừ, nhân, chia trong phạm vi 10 000 | 54–58 |
| Vinh | Các số đến 100 000 | 59–62 |
| Huế | Cộng, trừ trong phạm vi 100 000 | 63–65 |
| Đà Nẵng | Xem đồng hồ, tháng – năm, tiền Việt Nam | 66–69 |
| Quy Nhơn | Nhân, chia trong phạm vi 100 000 | 70–72 |
| Nha Trang | Làm quen với thống kê, xác suất | 73–75 |
| Sài Gòn | Ôn tập cuối năm | 76–81 |

## Cách chơi

Mỗi bài có 8 câu, đề sinh ngẫu nhiên nên học lại không bị trùng. Phần lớn câu hỏi để bé tự làm: xếp số bằng thẻ hàng, đặt tính từng chữ số, chia từng bước, vẽ hình trên lưới ô vuông, xoay kim đồng hồ, trả tiền, bỏ bóng vào túi.

- **Sai lần đầu** thì có gợi ý. **Sai lần hai** thì game chỉ cách làm.
- Đúng ngay lần đầu từ 7 câu trở lên được 3 sao. Học hết các bài của một ga thì nhận tem.
- **Tốc hành** là trò luyện nhanh: bẻ ghi cho tàu chạy vào đường có đáp án đúng.
- **Nháp** mở giấy nháp để tính tay. **Đọc đề** hiện ra khi máy có giọng đọc tiếng Việt.

Chơi được bằng chuột, cảm ứng hoặc bàn phím (phím số để nhập, Enter để kiểm tra và đi tiếp).

## Dành cho phụ huynh, thầy cô

- Mọi bài đều mở sẵn để học theo tiến độ trên lớp.
- Mục **Phụ huynh** cho biết tỉ lệ đúng từng bài và bài nào nên ôn lại.
- Kết quả chỉ nằm trong trình duyệt đang dùng, không gửi đi đâu, và sẽ mất nếu xoá dữ liệu trang. Hai bé dùng chung một trình duyệt thì chung kết quả.
- Để chuyển sang máy khác: **Phụ huynh → Chuyển sang máy khác**, chép mã ngắn rồi nhập ở máy mới. Mã giữ số sao, tem và kỷ lục, không giữ tỉ lệ đúng chi tiết. Đây là mã rút gọn, không phải mã bảo mật.

## Chạy trên máy

Tải mã nguồn về rồi mở `index.html` bằng trình duyệt. Không cần cài đặt, không cần mạng.

```sh
git clone https://github.com/evilcoder13/toancap1.git
```

## Mã nguồn

HTML, CSS và JavaScript thuần, không dùng thư viện. Tranh và tiếng trong game đều do mã tạo ra lúc chạy.

| Tệp | Nội dung |
|---|---|
| `index.html`, `css/style.css` | Khung trang và giao diện |
| `js/lop3-ky2.js` | Nội dung 37 bài và bộ sinh câu hỏi |
| `js/widgets.js` | Các dạng thao tác: đặt tính, đồng hồ, tiền, lưới ô vuông… |
| `js/app.js` | Bản đồ, bài học, sổ tem, góc phụ huynh, liên hệ |
| `js/express.js` | Trò Tốc hành |
| `js/transfer.js` | Mã chuyển máy |
| `js/core.js`, `js/art.js` | Đọc số, lưu tiến độ, âm thanh, giọng đọc, hình vẽ |

Thêm lớp hoặc học kỳ khác: viết một tệp giống `js/lop3-ky2.js`, gọi `T.addCourse({...})` rồi nạp trong `index.html`. Phần chọn lớp trong `js/app.js` hiện mới trỏ tới `l3k2`. Mã chuyển máy phụ thuộc thứ tự bài, nên nếu đổi danh sách bài thì phải đổi `code` của khoá học.

## Ghi chú

- Câu hỏi và lời văn do dự án tự soạn, không chép từ sách giáo khoa và không phải sản phẩm của nhà xuất bản. Nội dung chưa được giáo viên hiệu đính, rất mong được góp ý.
- Phông chữ Quicksand theo giấy phép [SIL OFL 1.1](fonts/OFL-Quicksand.txt).
- Ảnh `img/momo-qr.png` là mã nhận tiền và chân dung của tác giả. Nếu làm bản riêng, xin bỏ ảnh này và thay thông tin liên hệ.

## Liên hệ

- Email: [daomanhthang1986@gmail.com](mailto:daomanhthang1986@gmail.com)
- Điện thoại: [0989 993 597](tel:+84989993597)
- Báo lỗi hoặc góp ý: [mở một issue](https://github.com/evilcoder13/toancap1/issues)

Game miễn phí. Nếu thấy vui và muốn mời tác giả ly cà phê, mục **Liên hệ** trong game có chỉ cách. Không mời cũng không sao, bé ghé chơi là quý rồi.
