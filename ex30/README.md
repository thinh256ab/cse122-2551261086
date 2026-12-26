# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu

Trang **Bảng điều khiển quản trị — CSE.TLU Admin** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript. Trang trình bày bố cục **Admin Dashboard** toàn màn hình gồm thanh bên (Sidebar), thẻ chỉ số thống kê (KPI), thanh tiến độ (Progress Bar), danh sách tiến độ theo chương, hỗ trợ đáp ứng nhiều màn hình và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Khung toàn màn hình (`.container-fluid.px-0 > .row.g-0.min-vh-100`):** trải rộng 100% chiều ngang và cao tối thiểu `100vh` trên nền `body.bg-1`.
- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`):** cố định chiều rộng `230px` trên desktop với tiêu đề *CSE.TLU Admin* và menu dọc 4 mục (**Tổng quan**, **Sinh viên**, **Bài tập**, **Báo cáo**), hỗ trợ bấm chuyển mục đang chọn bằng JavaScript.
- **Thanh tiêu đề nội dung chính (`main.col.p-7`):** hiển thị tiêu đề *"Bảng điều khiển học phần Web"* bên trái; nút chuyển đổi sáng/tối và nút **+ Thêm bài tập** (`btn-solid theme-primary btn-sm`) bên phải.
- **Hàng 4 thẻ chỉ số thống kê (`.row.g-5.mb-7` / `md:col-3`):** mỗi thẻ kèm thanh tiến độ cao `6px` (`--bs-progress-height: 6px`):
  - **Sinh viên:** `128` — thanh tiến độ `80%`.
  - **Đã nộp:** `96` — thanh tiến độ `75%`.
  - **Chưa nộp:** `32` — thanh tiến độ `25%`.
  - **Điểm TB:** `7.8` — thanh tiến độ `78%`.
- **Khối Tiến độ theo chương (`ul.list-group.list-group-flush`):** hiển thị danh sách 4 chương học kèm huy hiệu `.badge.theme-*` (*Hoàn thành 100%*, *Đang học 85%*, *Đang học 70%*, *Mới mở 50%*).
- **Chế độ sáng/tối & Responsive:** chuyển thanh bên thành thanh điều hướng ngang và xếp các thẻ KPI thành 1 cột trên màn hình nhỏ (`< 768px`), lưu lựa chọn `data-bs-theme` (`light`/`dark`) vào `localStorage`.
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`aside`, `nav`, `main`, `header`, `section`, `article`) và các thuộc tính `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-current="page"`, `aria-pressed`.

## Công nghệ

- HTML5 ngữ nghĩa và các thuộc tính hỗ trợ trợ năng.
- Bootstrap `6.0.0-alpha.2` (CSS và JS ES Module qua CDN): khung toàn màn hình, lưới responsive, các lớp `theme-*`, `list-group-flush` và thanh tiến độ.
- CSS3 tùy chỉnh (`css/style.css`): dùng `@layer` để tùy chỉnh `.sidebar`, `--bs-progress-height`, Dark Mode và responsive.
- JavaScript thuần (nhúng dạng ES Module trong `index.html`) để chọn mục menu và quản lý chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex30` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
