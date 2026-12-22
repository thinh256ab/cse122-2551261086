# Bài 20: Phòng thí nghiệm hiệu ứng ảnh

## Giới thiệu

Trang web trình diễn 13 hiệu ứng CSS3 trên ảnh hoa hồng. Chọn một nút hiệu ứng để áp dụng hiệu ứng lên ảnh và xem tên hiệu ứng cùng thuộc tính CSS tương ứng ở cuối trang.

## Các hiệu ứng

- **Gray:** chuyển ảnh sang đen trắng.
- **Xray:** đen trắng và đảo màu.
- **Invert:** đảo màu.
- **FlipH / FlipV:** lật ảnh theo chiều ngang hoặc chiều dọc.
- **Glow:** tạo ánh sáng xung quanh ảnh.
- **Shadow / Bold Shadow / DropShadow:** các kiểu đổ bóng.
- **Blur:** làm mờ ảnh.
- **Wave:** làm biến dạng ảnh bằng SVG Filter.
- **Mask:** tạo mặt nạ chuyển sắc kết hợp với bộ lọc màu.
- **Alpha:** giảm độ mờ của ảnh.

## Chức năng và kỹ thuật

- 13 nút điều khiển cập nhật hiệu ứng và trạng thái nút đang chọn.
- Hiển thị tên hiệu ứng và mô tả thuộc tính CSS đang áp dụng.
- Chuyển đổi giữa giao diện tối và sáng.
- Ghi nhớ chế độ giao diện trong `localStorage`; mặc định là chế độ tối.
- Bố cục đáp ứng với nhiều kích thước màn hình.
- Sử dụng CSS3 Filter, Transform, Mask và SVG Filter.

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── hoahong.gif
```

JavaScript điều khiển các hiệu ứng và giao diện được đặt trực tiếp trong `index.html`.

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc sử dụng Live Server trong Visual Studio Code. Trang không yêu cầu cài đặt thư viện ngoài.