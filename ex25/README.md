# Bài 25: CSE.TLU Travel (Bootstrap 6)

## Giới thiệu

Trang web giới thiệu 3 điểm đến du lịch nổi bật tại Việt Nam (**Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan**) được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh. Trang sử dụng thanh điều hướng đáp ứng (`navbar` + `drawer`), hệ thống lưới 12 cột, thẻ (`card`) đồng đều chiều cao và chế độ chuyển đổi sáng/tối.

## Chức năng & Giao diện

- **Thanh điều hướng (Navbar & Drawer):**
  - Thương hiệu `CSE.TLU Travel` và các liên kết: **Trang chủ**, **Điểm đến**, **Liên hệ**.
  - Trên màn hình hẹp (`< 1024px`), menu tự thu gọn vào ngăn kéo bên phải (`<dialog class="drawer drawer-end">`) mở bằng nút hamburger (`data-bs-toggle="drawer"`).
- **Khối tiêu đề mở đầu (Hero Banner):** giới thiệu chủ đề *"Khám phá Việt Nam"* với nền sáng, bo góc (`rounded-5`) và đổ bóng nhẹ (`shadow-sm`).
- **Lưới 3 điểm đến trên hệ thống Grid 12 cột (`.row.g-7` / `.md:col-4`):**
  - **Vịnh Hạ Long:** Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi.
  - **Thác Bản Giốc:** Thác nước hùng vĩ bậc nhất vùng biên giới phía Bắc.
  - **Đỉnh Fansipan:** Nóc nhà Đông Dương giữa biển mây Tây Bắc.
- **Căn chỉnh thẻ đồng đều:** ảnh địa danh cao cố định `180px` (`object-fit: cover`), phần thân thẻ dùng Flexbox dọc với `.card-text { flex: 1; }` để nút **Xem thêm** luôn thẳng hàng ở đáy.
- **Chân trang bám đáy (Sticky Footer):** bố cục `body` dạng Flexbox dọc (`min-height: 100vh`) và `main { flex: 1; }`.
- **Chế độ sáng/tối:** nút `#theme-toggle` trên thanh điều hướng dùng JavaScript nội tuyến để đổi thuộc tính `data-bs-theme` (`light`/`dark`), tự động nhận theo hệ điều hành (`prefers-color-scheme`) và lưu lựa chọn vào `localStorage` (`ex25-theme`).
- **Hỗ trợ trợ năng:** dùng thẻ HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`), `aria-label`, `aria-labelledby`, `aria-current`, `aria-pressed` và `focus-visible`.

## Công nghệ

- HTML5 ngữ nghĩa và hộp thoại gốc `<dialog>`.
- Bootstrap `6.0.0-alpha.2` (CSS và JS bundle qua CDN jsDelivr).
- CSS3 tùy chỉnh (`css/style.css`): Flexbox, `object-fit: cover`, biến giao diện Dark Mode theo `data-bs-theme="dark"`, media query cho màn hình `< 1024px`.
- JavaScript thuần (nhúng trong `index.html`) để quản lý trạng thái sáng/tối.

## Tài nguyên hình ảnh

Trang tham chiếu các hình ảnh trong thư mục `images/`:

- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long.
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc.
- `images/4-fansipan.jpg` — Đỉnh Fansipan.

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex25` với Live Server trong Visual Studio Code. Cần kết nối Internet để tải Bootstrap 6 từ CDN.
