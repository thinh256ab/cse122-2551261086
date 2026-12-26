# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Giới thiệu

Trang **Bảng kết quả học tập** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript. Trang trình bày bảng dữ liệu sinh viên đáp ứng kèm huy hiệu trạng thái, thanh phân trang tương tác và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Khung thẻ nội dung (`.container > .card.shadow-sm > .card-body.p-7`):** đặt trên nền xám nhạt `body.bg-1.py-7`.
- **Thanh tiêu đề:** hiển thị tiêu đề *"Bảng kết quả học tập"* bên trái; huy hiệu *"Học kỳ 2 - 2026"* (`badge badge-lg theme-primary`) và nút chuyển đổi sáng/tối bên phải.
- **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):**
  - Đầu bảng nền tối (`<thead data-bs-theme="dark">`) gồm 6 cột: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
  - Hiển thị 5 sinh viên kèm huy hiệu `.badge.theme-success` (*Đạt*) và `.badge.theme-warning` (*Thi lại*):
    1. `2251172001` — Nguyễn Văn An — `64KTPM1` — `8.6` — **Đạt**
    2. `2251172002` — Trần Thị Bình — `64KTPM1` — `7.9` — **Đạt**
    3. `2251172003` — Lê Hoàng Cường — `64KTPM2` — `6.5` — **Đạt**
    4. `2251172004` — Phạm Minh Dũng — `64KTPM2` — `4.2` — **Thi lại**
    5. `2251172005` — Hoàng Thu Hà — `64CNTT1` — `9.1` — **Đạt**
- **Thanh phân trang tương tác (`ul.pagination`):** gồm nút **Trước**, các trang **1**, **2**, **3** và nút **Sau**; cho phép chuyển trạng thái `.active` giữa các trang và tự động cập nhật trạng thái `.disabled` của nút **Trước** / **Sau**.
- **Chế độ sáng/tối & Responsive:** tự động bật thanh cuộn ngang cho bảng trên màn hình nhỏ (`< 576px`), lưu lựa chọn `data-bs-theme` (`light`/`dark`) vào `localStorage`.
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`main`, `section`, `header`, `table`, `thead`, `tbody`, `th`, `nav`) và các thuộc tính `scope="col|row"`, `aria-label`, `aria-current="page"`, `aria-disabled`, `aria-pressed`.

## Công nghệ

- HTML5 ngữ nghĩa và các thuộc tính hỗ trợ trợ năng.
- Bootstrap `6.0.0-alpha.2` (CSS và JS ES Module qua CDN): bảng đáp ứng, huy hiệu theo chủ đề và phân trang.
- CSS3 tùy chỉnh (`css/style.css`): chống vỡ cột bảng, Dark Mode và responsive.
- JavaScript thuần (nhúng dạng ES Module trong `index.html`) để xử lý phân trang và quản lý chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex29` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
