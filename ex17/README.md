# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Description
Trang biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu phía trình duyệt (Client-side Validation) bằng JavaScript thuần cho 4 trường: **Họ và tên** (≥ 2 ký tự), **Email** (biểu thức chính quy chuẩn), **Mật khẩu** (≥ 6 ký tự) và **Xác nhận mật khẩu** (khớp chính xác). Khi người dùng bấm **Đăng ký** hoặc gõ sửa (`input`), từng ô phản hồi tức thì bằng viền xanh `#16A34A` (`✓ Hợp lệ`) hoặc viền đỏ `#DC2626` nền `#FEF2F2` (`✗ Lý do lỗi`), tự động đưa tiêu điểm về trường lỗi đầu tiên, dùng biến màu `:root` và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex17/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Thử để trống hoặc nhập sai email/mật khẩu rồi bấm **Đăng ký** để xem cảnh báo đỏ và nhập lại cho tới khi hiện xanh `✓ Hợp lệ`.

## Screenshot
![Giao diện Bài 17 — Đăng ký tài khoản Form Validation](../docs/screenshots/ex17.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
