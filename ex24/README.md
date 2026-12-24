# Bài 24: Bảng giá khoá học (Pricing Table)

## Giới thiệu

Trang bảng giá dịch vụ 3 gói khoá học (**Starter**, **Pro**, **Team**) xây dựng bằng HTML và CSS thuần, sử dụng CSS Grid và Flexbox để căn chỉnh bố cục cân đối. Trang hỗ trợ hiệu ứng chuyển động khi di chuột, làm nổi bật gói phổ biến, hiển thị responsive và chuyển đổi chế độ sáng/tối.

## Chức năng & Giao diện

- **Bố cục 3 gói bằng CSS Grid:**
  - **Starter (Cơ bản — `0 đ`):** 12 bài HTML/CSS, video hướng dẫn, hỗ trợ qua email.
  - **Pro (Phổ biến nhất — `499 k/tháng`):** 30 bài HTML/CSS/JS, Bootstrap 6, chấm bài + phản hồi, hỗ trợ 1-1.
  - **Team (Nâng cao — `1.2 tr/tháng`):** mọi quyền lợi gói Pro, dự án nhóm, mentor riêng.
- **Làm nổi bật gói phổ biến (`.plan.hot`):** viền xanh tím (`#4f46e5`), đổ bóng sâu hơn và nâng nhẹ thẻ lên bằng `transform: translateY(-10px)`.
- **Căn thẳng nút hành động:** mỗi thẻ dùng Flexbox dọc với danh sách quyền lợi `flex: 1` để các nút ở đáy luôn thẳng hàng.
- **Hiệu ứng tương tác:** nâng nhẹ thẻ và nút khi hover; có `focus-visible` hỗ trợ điều hướng bằng bàn phím.
- **Responsive:** trên màn hình `<= 768px`, bảng giá tự chuyển thành 1 cột và bỏ dịch chuyển `translateY` của gói nổi bật.
- **Chế độ sáng/tối:** nút chuyển đổi ở góc trên bên phải dùng JavaScript nội tuyến, tự động nhận theo hệ thống (`prefers-color-scheme`) và lưu lựa chọn vào `localStorage` (`ex24-theme`).

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex24` với Live Server trong Visual Studio Code. Ứng dụng không cần cài đặt thư viện ngoài.
