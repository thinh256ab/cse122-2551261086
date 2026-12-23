# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Trang web trưng bày thư viện 6 ảnh danh thắng Việt Nam trên bố cục lưới 3 cột. Khi rê chuột (hoặc focus bằng bàn phím) vào từng ô ảnh, ảnh sẽ phóng to mượt mà bên trong khung bo góc mà không bị tràn ra ngoài, đồng thời lớp phủ tên địa danh ở đáy ảnh trượt lên và hiện rõ.

## Chức năng

- Hiển thị 6 ảnh danh thắng trên lưới 3 cột bằng CSS Grid:
  - Vịnh Hạ Long
  - Hang Sơn Đoòng
  - Thác Bản Giốc
  - Fansipan
  - Đồng bằng sông Cửu Long
  - Động Phong Nha
- Hiệu ứng phóng to ảnh mượt mà khi rê chuột (`transform: scale(1.12)`) và cắt tràn khung bằng `overflow: hidden`.
- Lớp phủ chú thích địa danh ở đáy mỗi ô ảnh dùng `position: absolute` và nền chuyển sắc `linear-gradient` từ trong suốt sang đen mờ.
- Chuyển đổi giữa giao diện sáng và tối; lựa chọn được lưu trong `localStorage`.
- Tự chọn giao diện theo thiết lập sáng/tối của hệ điều hành nếu chưa có lựa chọn được lưu.
- Hỗ trợ điều hướng bàn phím (`tabindex="0"`, `:focus-visible`) và đáp ứng nhiều kích thước màn hình (2 cột trên tablet, 1 cột trên mobile).

## Công nghệ

- HTML5 ngữ nghĩa (`header`, `main`, `section`, `figure`, `figcaption`, `footer`) và thuộc tính hỗ trợ trợ năng.
- CSS3: CSS Grid, biến CSS, `object-fit: cover`, `overflow: hidden`, `transform`, `transition`, `linear-gradient` và media queries.
- JavaScript thuần (nhúng trực tiếp trong `index.html`) để quản lý chế độ sáng/tối.

## Tài nguyên hình ảnh

Trang tham chiếu các hình ảnh trong thư mục `images/`:

- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long.
- `images/2-son-doong.jpg` — Hang Sơn Đoòng.
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc.
- `images/4-fansipan.jpg` — Fansipan.
- `images/5-mekong.jpg` — Đồng bằng sông Cửu Long.
- `images/6-phong-nha.jpg` — Động Phong Nha.

## Cấu trúc thư mục

```text
ex23/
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
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc sử dụng Live Server trong Visual Studio Code. Đảm bảo các ảnh được đặt đúng tên trong thư mục `images`.
