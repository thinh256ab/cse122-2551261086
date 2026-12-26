# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Giới thiệu

Trang giới thiệu hành trình du lịch **Khám phá điểm đến** kết hợp **Carousel** (dựng trên CSS `scroll-snap` của Bootstrap 6) và **Nav Pills / Tab Content** với **Bootstrap 6 (`6.0.0-alpha.2`)**. Trang hỗ trợ tự động chuyển slide, điều hướng bằng nút/chỉ mục, bố cục đáp ứng và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Khung trang & tiêu đề (`<header class="container page-header">`):** giới hạn `.container` tối đa `900px` trên nền `.bg-1`, hiển thị tiêu đề *"Khám phá điểm đến"* căn giữa kèm nút chuyển đổi sáng/tối.
- **Trình chiếu ảnh (`#trinh.carousel.carousel-overlay.slide`):**
  - Tự động phát khi mở trang với `data-bs-autoplay="true"`.
  - Gồm 3 slide ảnh cao cố định `360px` (`object-fit: cover`) kèm chú thích `<figcaption>` nền đen mờ:
    - **Vịnh Hạ Long:** Kỳ quan thiên nhiên thế giới.
    - **Hang Sơn Đoòng:** Khám phá lòng đất kỳ vĩ.
    - **Thác Bản Giốc:** Vẻ đẹp biên cương Việt Nam.
  - Điều khiển phủ trên ảnh gồm nút lùi, thanh chỉ mục 3 slide và nút tiến.
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):**
  - **Giới thiệu (`#t1`, mặc định mở):** mô tả hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.
  - **Lịch trình (`#t2`):** lịch trình 3 ngày (*Hà Nội - Hạ Long*, *Quảng Bình - Sơn Đoòng*, *Cao Bằng - Bản Giốc*).
  - **Chi phí (`#t3`):** thông tin trọn gói `4.900.000đ/người` (gồm vé tham quan, khách sạn và xe đưa đón).
- **Chế độ sáng/tối & Responsive:** thu gọn chiều cao ảnh trình chiếu (`240px`) trên màn hình di động (`< 576px`), lưu lựa chọn `data-bs-theme` (`light`/`dark`) vào `localStorage`.
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`header`, `main`, `section`, `figure`, `figcaption`), khai báo `width`/`height` cho ảnh và các thuộc tính `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-selected`, `aria-current`.

## Công nghệ

- HTML5 ngữ nghĩa và các thuộc tính hỗ trợ trợ năng.
- Bootstrap `6.0.0-alpha.2` (CSS và JS ES Module qua CDN): Carousel `scroll-snap`, Nav Pills & Tab Content, utility classes.
- CSS3 tùy chỉnh (`css/style.css`): giới hạn khung nội dung, chiều cao ảnh slide, Dark Mode và responsive.
- JavaScript thuần (nhúng dạng ES Module trong `index.html`) để quản lý chế độ sáng/tối.

## Tài nguyên hình ảnh

Trang tham chiếu các hình ảnh trong thư mục `images/`:

- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long.
- `images/2-son-doong.jpg` — Hang Sơn Đoòng.
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc.

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex28` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
