# Bài 11: Thư viện ảnh danh thắng Việt Nam

## 1. Giới thiệu

Trang web giới thiệu sáu danh thắng Việt Nam bằng hình ảnh. Mỗi ảnh được trình bày trong phần tử HTML `<figure>` cùng chú thích `<figcaption>`.

## 2. Danh sách hình ảnh

| STT | Danh thắng | Tệp hình ảnh |
|---|---|---|
| 1 | Vịnh Hạ Long | `images/1-vinh-ha-long.jpg` |
| 2 | Hang Sơn Đoòng | `images/2-son-doong.jpg` |
| 3 | Thác Bản Giốc | `images/3-thac-ban-gioc.jpg` |
| 4 | Fansipan | `images/4-fansipan.jpg` |
| 5 | Đồng bằng sông Cửu Long | `images/5-mekong.jpg` |
| 6 | Động Phong Nha | `images/6-phongnha.jpg` |

## 3. Yêu cầu giao diện

- Nền trang màu xanh đậm `#0f172a`, màu chữ chính `#e2e8f0` và màu chữ phụ `#94a3b8`.
- Khung nội dung rộng tối đa `1000px`, được căn giữa trang.
- Bố cục ảnh gồm 3 cột bằng nhau trên màn hình lớn, sử dụng CSS Grid với khoảng cách `18px`; tự chuyển thành 2 cột và 1 cột trên màn hình nhỏ.
- Mỗi ảnh nằm trong một thẻ `<figure>` có nền `#1e293b` và bo góc `10px`.
- Ảnh chiếm toàn bộ chiều rộng thẻ, cao `170px`, hiển thị bằng `object-fit: cover` để giữ ảnh đồng đều mà không méo.
- Chú thích `<figcaption>` ghi số thứ tự và tên danh thắng.

## 4. Cấu trúc thư mục

```text
ex11/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phongnha.jpg
```

## 5. Cách xem trang

1. Mở thư mục `ex11` trong Visual Studio Code.
2. Mở `index.html` bằng trình duyệt, hoặc chạy bằng tiện ích Live Server.

## 6. Thông tin tác giả

- Họ và tên: Vũ Hưng Thịnh
- Mã sinh viên: 2551261086
- Lớp: 67TTNT1
- Trường: Đại học Thủy lợi

© 2026 - Bài tập phục vụ mục đích học tập.
