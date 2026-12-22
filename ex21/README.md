# Bài 21: Hệ thống bài tập Lập trình Web

## Giới thiệu

Trang cổng thông tin bài tập minh họa bố cục CSS Grid gồm banner, menu điều hướng, nội dung bài học và khu vực quảng cáo. Người dùng có thể chọn chủ đề để cập nhật nội dung bài tập mà không cần tải lại trang.

## Chức năng

- Chuyển đổi giữa giao diện sáng và tối; lựa chọn được lưu trong `localStorage`.
- Tự chọn giao diện theo thiết lập sáng/tối của hệ điều hành nếu chưa có lựa chọn được lưu.
- Menu hiển thị bốn chủ đề:
  - Ngôn ngữ HTML
  - Ngôn ngữ JavaScript
  - Các đối tượng trong JavaScript
  - CSS và bố cục hiện đại
- Khi chọn chủ đề, trang cập nhật tiêu đề, danh sách nội dung và phần giới thiệu bài tập.
- Bố cục tự điều chỉnh trên máy tính bảng và điện thoại.

## Công nghệ

- HTML5 với các phần tử ngữ nghĩa và thuộc tính hỗ trợ trợ năng.
- CSS3: CSS Grid, Grid Areas, biến CSS và media queries.
- JavaScript thuần, được nhúng trực tiếp trong `index.html`.

## Tài nguyên hình ảnh

Trang tham chiếu các hình ảnh sau:

- `images/LogoTT.gif` — logo trên banner.
- `images/Nen_banner.jpg` — ảnh nền banner.
- `images/Qcao01.gif` và `images/Qcao02.gif` — hình quảng cáo.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc sử dụng Live Server trong Visual Studio Code. Đảm bảo các ảnh được đặt đúng tên trong thư mục `images`.