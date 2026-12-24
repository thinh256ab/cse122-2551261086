# Bài 17: Đăng ký tài khoản & Kiểm tra hợp lệ dữ liệu

## Giới thiệu

Biểu mẫu đăng ký tài khoản sử dụng HTML, CSS và JavaScript thuần để kiểm tra tính hợp lệ của dữ liệu phía trình duyệt. Giao diện hỗ trợ phản hồi trực quan theo thời gian thực, khả năng truy cập (ARIA), hiển thị tốt trên thiết bị di động và chuyển đổi chế độ sáng/tối.

## Chức năng

- **Kiểm tra Họ và tên:** bắt buộc nhập, tối thiểu 2 ký tự (loại bỏ khoảng trắng thừa ở đầu và cuối).
- **Kiểm tra Email:** bắt buộc nhập và kiểm tra chi tiết từng lỗi phổ biến (khoảng trắng, thiếu/thừa ký tự `@`, thiếu tên người dùng hoặc tên miền, thiếu/sai vị trí dấu chấm, phần mở rộng dưới 2 ký tự, sai định dạng).
- **Kiểm tra Mật khẩu:** bắt buộc nhập, tối thiểu 6 ký tự.
- **Kiểm tra Xác nhận mật khẩu:** bắt buộc nhập và phải khớp với mật khẩu đã nhập; tự động kiểm tra lại khi mật khẩu thay đổi nếu ô xác nhận đã có dữ liệu hoặc đang báo lỗi.
- **Phản hồi tức thời và khi gửi:**
  - Kiểm tra ngay khi người dùng gõ sửa (sự kiện `input`) và khi bấm **Đăng ký** (sự kiện `submit`, dùng `novalidate` để hiển thị thông báo tùy chỉnh).
  - Hiển thị trạng thái trực quan bằng viền đỏ/xanh và thông báo lỗi/hợp lệ dưới từng ô nhập (`aria-invalid`, `aria-live`).
  - Tự động đưa con trỏ (focus) về ô lỗi đầu tiên nếu biểu mẫu chưa hợp lệ; hiển thị thông báo thành công kèm họ tên khi tất cả các trường hợp lệ.
- **Chế độ sáng/tối:** nút chuyển đổi ở góc trên bên phải, tự động nhận theo giao diện hệ thống (`prefers-color-scheme`) và lưu lựa chọn vào `localStorage` (`ex17-theme`).

## Cấu trúc thư mục

```text
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc chạy thư mục `ex17` với Live Server trong Visual Studio Code. Ứng dụng không cần cài đặt thư viện ngoài.
