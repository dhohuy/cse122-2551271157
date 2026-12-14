# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description
Trang minh họa kỹ thuật **Dark / Light Theme** hiện đại sử dụng biến CSS trong `:root` (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`), ghi đè khi bật lớp `body.toi`, kết hợp nút gạt viên thuốc (`64px × 32px`, `role="switch"`) có chấm tròn trượt mượt bằng `transform` + `transition`. JavaScript tự động đồng bộ theo sở thích hệ điều hành (`prefers-color-scheme`), cập nhật `<meta name="color-scheme">`, lưu tùy chọn người dùng trong `localStorage` và đồng bộ giữa các tab.

## Structure
```text
ex22/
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
1. Mở tệp `ex22/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Bấm vào nút gạt ở góc trên bên phải để chuyển đổi mượt mà giữa chế độ **SÁNG** và **TỐI**.

## Screenshot
![Giao diện Bài 22 — Chuyển đổi chế độ Sáng và Tối](../docs/screenshots/ex22.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
