# Bài 15: Máy tính bỏ túi

## Giới thiệu

Máy tính bỏ túi thực hiện các phép tính cơ bản, hiển thị biểu thức đang nhập và kết quả trên hai dòng riêng biệt. Bài tập tập trung vào CSS Grid, xử lý sự kiện bàn phím và phân tích biểu thức toán học an toàn.

## Đặc tả giao diện

- Màn hình `.man-hinh` có nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace và căn phải.
- Dòng `.phep-tinh` hiển thị biểu thức hiện tại; dòng `.ket-qua` hiển thị kết quả cỡ chữ `34px`.
- Bàn phím bố trí theo lưới 4 cột và 5 hàng (`grid-template-columns: repeat(4, 1fr)`).
- Các nút số và dấu thập phân có nền xám xanh `#25313f`; nút `0` chiếm hai cột.
- Các nút phép tính `+`, `−`, `×`, `÷`, `%` và ngoặc có nền xanh dương `#0d6efd`.
- Nút `C` xóa biểu thức và kết quả; nút `=` tính toán.
- Không sử dụng hình ảnh ngoài.

## Tính toán và thao tác

Máy tính hỗ trợ số thập phân, dấu ngoặc, số âm, thứ tự ưu tiên phép nhân/chia và cộng/trừ. Dấu `%` hỗ trợ phần trăm và phép chia lấy dư. Biểu thức được phân tích bằng bộ phân tích cú pháp JavaScript, không dùng `eval`.

Có thể thao tác bằng cách bấm các nút trên giao diện hoặc dùng bàn phím:

- `0`–`9`, `.` và các phím `+`, `-`, `*`, `/`, `%`
- `(` hoặc `)` để nhập ngoặc
- `Enter` hoặc `=` để tính
- `Backspace` để xóa ký tự cuối
- `Escape` hoặc `C` để xóa toàn bộ

## Tệp trong thư mục

```text
ex15/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

Mở `index.html` bằng trình duyệt hoặc Live Server để chạy. Đặc tả bài tập ghi tên tệp là `bai15.html`; trong thư mục hiện tại, trang chính có tên `index.html`.