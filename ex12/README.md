# Bài 12: Ứng dụng lịch theo Ngày - Tháng - Năm

## 1. Giới thiệu

Trang web hiển thị ngày, tháng, năm và thứ trong tuần được tính bằng JavaScript. Người dùng nhập ngày, tháng, năm trong biểu mẫu rồi nhấn nút **In lịch** để cập nhật thông tin.

## 2. Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript
- CSS Grid

## 3. Yêu cầu giao diện

- Thẻ lịch hiển thị năm bằng chữ đỏ, tháng bằng chữ xanh, ngày bằng chữ đỏ cỡ lớn và thứ bằng chữ xanh.
- Khung ngày nằm trên khung điều khiển, có nền trắng, bo góc `8px` và bóng đổ nhẹ.
- Dòng chào nằm dưới khung ngày.
- Biểu mẫu nhập gồm ba ô `Ngày`, `Tháng`, `Năm` và nút `In lịch`.
- JavaScript tạo đối tượng `Date` theo cú pháp `new Date(year, monthIndex, day)`.
- Ngày được tính lại bằng `toLocaleDateString("vi-VN", { weekday: "long" })`.
- Tự chuyển sang bố cục phù hợp với màn hình nhỏ.

## 4. Cấu trúc thư mục

```text
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Men.gif
```

## 5. Cách chạy

1. Mở thư mục `ex12` trong Visual Studio Code.
2. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích Live Server.
3. Nhập ngày, tháng, năm hợp lệ.
4. Nhấn nút **In lịch** để cập nhật kết quả.

## 6. Thông tin tác giả

- Họ và tên: Vũ Hưng Thịnh
- Mã sinh viên: 2551261086
- Lớp: 67TTNT1
- Trường: Đại học Thủy lợi

© 2026 - Dự án phục vụ mục đích học tập.
