# Bài 26 — Form đăng ký CLB Lập trình Web (Bootstrap 6)

## Description
Ứng dụng biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp JavaScript ES Module thuần. Biểu mẫu thu thập thông tin họ tên, mã sinh viên, email, lớp, kỹ năng yêu thích, mục tiêu tham gia và cam kết sinh hoạt, kiểm tra tính hợp lệ và hiển thị kết quả an toàn trực tiếp trên trang.

## Structure
```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Technical Highlights
- Sử dụng CDN **Bootstrap 6 (`6.0.0-alpha.2`)** với `data-bs-validate`, lưới `.row.g-5`, `.md:col-6`, `.form-field`, `.radio`, `.check`.
- Mã JavaScript tách riêng trong `js/script.js` nạp bằng `type="module"`, dùng `const`/`let`, arrow function, `addEventListener` và `textContent` (an toàn chống XSS).
- Bọc nhóm radio bằng `<fieldset>`/`<legend>` chuẩn trợ năng, thêm skip-link và `aria-live="polite"` cho hộp kết quả.
- Giới hạn chiều rộng thẻ `.club-card { max-width: 720px; }` và hỗ trợ biến CSS `:root` + dark mode.

## Checklist yêu cầu
- [x] Header card xanh lá `Đăng ký Câu lạc bộ Lập trình Web`.
- [x] Đầy đủ các trường: Họ tên, Mã SV, Email, Lớp, Radio kỹ năng, Textarea, Checkbox cam kết.
- [x] Nút `Nhập lại` (ẩn kết quả) và `Đăng ký ngay` (kiểm tra & hiển thị kết quả).
- [x] Thông báo kết quả đúng định dạng trong `#ketQua`.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex26/index.html` bằng trình duyệt web (hoặc chạy qua Live Server).
2. Điền đầy đủ thông tin và nhấn **Đăng ký ngay** để xem kết quả; nhấn **Nhập lại** để đặt lại biểu mẫu.

## Screenshot
![Giao diện Bài 26 — Form đăng ký CLB Lập trình Web](../docs/screenshots/ex26.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
