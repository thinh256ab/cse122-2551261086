# Bài 13: Đồng hồ số điện tử thời gian thực

## 1. Giới thiệu

Trang hiển thị đồng hồ số gồm **6 ô số**: 2 ô giờ, 2 ô phút và 2 ô giây. Giữa các cặp số có hai ảnh `haicham.gif`. Thời gian được cập nhật mỗi giây bằng `setInterval`.

## 2. Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript
- Hình ảnh GIF cho các chữ số `00.gif` đến `09.gif`

## 3. Cấu trúc hiển thị

- 2 ô đầu là giờ.
- 2 ô giữa là phút.
- 2 ô cuối là giây.
- Hai ảnh `haicham.gif` ngăn cách giờ, phút và giây.
- Có lời chào buổi sáng, buổi chiều hoặc buổi tối theo giờ hiện tại.

## 4. Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── ...
    └── 09.gif
```

## 5. Cách chạy

1. Mở thư mục `ex13` bằng Visual Studio Code.
2. Mở `index.html` bằng trình duyệt hoặc Live Server.
3. Đồng hồ tự động cập nhật mỗi giây.

## 6. Thông tin tác giả

- Họ và tên: Vũ Hưng Thịnh
- Mã sinh viên: 2551261086
- Lớp: 67TTNT1
- Trường: Đại học Thủy lợi