# Bài 27: Trang du lịch với Card, Dialog & Accordion (Bootstrap 6)

## Giới thiệu

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác cốt lõi của **Bootstrap 6 (`6.0.0-alpha.2`)** gồm **Card**, **Dialog** (`<dialog>` gốc của trình duyệt) và **Accordion** dựng trên thẻ `<details>`. Trang hỗ trợ bố cục đáp ứng nhiều kích thước màn hình và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Tiêu đề trang (`<header class="container page-header">`):** hiển thị tiêu đề *"Danh lam thắng cảnh"* căn giữa màu đỏ kèm nút chuyển đổi sáng/tối ở góc phải.
- **Lưới 3 thẻ địa danh (`.row.g-7` / `sm:col-6 lg:col-4`):**
  - **Hang Sơn Đoòng:** Hang động tự nhiên lớn nhất thế giới tại Quảng Bình.
  - **Đồng bằng sông Cửu Long:** Chợ nổi, miệt vườn trái cây và văn hóa sông nước miền Tây.
  - **Động Phong Nha:** Hệ thống thạch nhũ kỳ ảo bên dòng sông Son xanh biếc.
- **Căn chỉnh thẻ đồng đều:** mỗi thẻ dùng `<article class="card h-100 shadow-sm">`, ảnh `.card-img-top` cao cố định `175px` (`object-fit: cover`) và nút **Chi tiết** (`mt-auto w-100`) mở hộp thoại thông tin tương ứng.
- **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** lắng nghe sự kiện `show.bs.dialog` để đọc `data-title` và `data-info` từ nút vừa bấm và cập nhật động tiêu đề, nội dung.
- **Câu hỏi thường gặp (`#ac.accordion.theme-primary.shadow-sm`):** dựng bằng 2 thẻ `<details class="accordion-item" name="ac">` gồm *Kinh nghiệm du lịch* (mặc định mở) và *Chi phí dự kiến* (mặc định đóng); dùng chung `name="ac"` để tự đóng mục còn lại mà không cần JavaScript.
- **Chế độ sáng/tối & Responsive:** co giãn 1 cột (`< 576px`), 2 cột (`>= 576px`) và 3 cột (`>= 1024px`); lưu lựa chọn `data-bs-theme` (`light`/`dark`) vào `localStorage`.
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `details`, `summary`, `dialog`), khai báo `width`/`height` cho ảnh và các thuộc tính `aria-label`, `aria-labelledby`, `aria-pressed`.

## Công nghệ

- HTML5 ngữ nghĩa cùng hộp thoại gốc `<dialog>` và `<details>`/`<summary>`.
- Bootstrap `6.0.0-alpha.2` (CSS và JS ES Module qua CDN).
- CSS3 tùy chỉnh (`css/style.css`): định dạng `.card-img-top`, Dark Mode và responsive.
- JavaScript thuần (nhúng dạng ES Module trong `index.html`) để cập nhật nội dung hộp thoại và quản lý chế độ sáng/tối.

## Tài nguyên hình ảnh

Trang tham chiếu các hình ảnh trong thư mục `images/`:

- `images/2-son-doong.jpg` — Hang Sơn Đoòng.
- `images/5-mekong.jpg` — Đồng bằng sông Cửu Long.
- `images/6-phong-nha.jpg` — Động Phong Nha.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex27` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
