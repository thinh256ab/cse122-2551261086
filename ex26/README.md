# Bài 26: Form đăng ký CLB Lập trình Web (Bootstrap 6)

## Giới thiệu

Trang biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript. Trang hỗ trợ kiểm tra hợp lệ trực tiếp trên biểu mẫu, hiển thị kết quả đăng ký ngay trên trang, bố cục đáp ứng (responsive) và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Khung thẻ căn giữa (`.card.club-card.shadow-sm.mx-auto`):** giới hạn chiều rộng tối đa `720px` trong `.container` trên nền `body.bg-1.py-7`.
- **Tiêu đề biểu mẫu (`.card-header`):** nền xanh lá (`.bg-success.fg-contrast-success`) hiển thị tiêu đề *"Đăng ký Câu lạc bộ Lập trình Web"* kèm nút chuyển đổi sáng/tối.
- **Lưới biểu mẫu (`<form id="frmClb" class="row g-5" data-bs-validate>`):**
  - **Họ và tên** (`#hoTen`, bắt buộc) và **Mã sinh viên** (`#maSv`, bắt buộc) trên 2 cột `md:col-6`.
  - **Email** (`#email`, `type="email"`, bắt buộc) và danh sách chọn **Lớp** (`#lop`) gồm `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`.
  - **Kỹ năng yêu thích:** nhóm radio bọc bằng `<fieldset>` / `<legend>`, sắp xếp nằm ngang gồm *HTML5 / CSS3* (mặc định chọn), *JavaScript* và *Bootstrap 6*.
  - **Mục tiêu tham gia:** ô nhập văn bản `textarea.form-control` (`rows="3"`).
  - **Cam kết tham gia:** ô đánh dấu bắt buộc (`checked`, `required`).
  - **Nút hành động:** **Nhập lại** (`theme-secondary`) và **Đăng ký ngay** (`theme-success`) căn phải.
- **Kiểm tra hợp lệ & thông báo kết quả (`js/script.js`):** khi nhấn **Đăng ký ngay**, chặn tải lại trang (`e.preventDefault()`), kiểm tra hợp lệ (`checkValidity()`), nếu đạt sẽ hiển thị `#ketQua` (`.alert.theme-success`) với nội dung tóm tắt thông tin đã đăng ký; khi nhấn **Nhập lại**, thông báo tự động ẩn.
- **Chế độ sáng/tối & Responsive:** tự động xếp 1 cột trên màn hình nhỏ (`< 768px` và `< 576px`), đổi thuộc tính `data-bs-theme` (`light`/`dark`) và lưu lựa chọn vào `localStorage`.
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`main`, `section`, `header`, `form`, `fieldset`, `legend`, `label`) cùng các thuộc tính `role="alert"`, `aria-live="polite"`, `aria-labelledby`, `aria-pressed`.

## Công nghệ

- HTML5 ngữ nghĩa và các thuộc tính hỗ trợ trợ năng.
- Bootstrap `6.0.0-alpha.2` (CSS và JS ES Module qua CDN).
- CSS3 tùy chỉnh (`css/style.css`): giới hạn `.club-card`, Dark Mode và media queries.
- JavaScript thuần (`js/script.js`) để xử lý submit/reset biểu mẫu, hiển thị `#ketQua` và quản lý chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex26` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
