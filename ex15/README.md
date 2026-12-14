# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description
Ứng dụng **Máy tính bỏ túi** mô phỏng giao diện thiết bị thực tế với vỏ tối màu (`#111827`, rộng `320px`, bo góc `16px`), màn hình hiển thị 2 dòng nền xanh rêu tối (`#022C22`) – chữ xanh lá sáng (`#4ADE80`) dùng phông monospace và bàn phím lưới CSS Grid 4 cột × 5 hàng (nút `0` kéo dài 2 cột `grid-column: span 2`). JavaScript cài đặt bộ phân tích cú pháp biểu thức toán học an toàn (recursive-descent parser, **không dùng `eval()`**), hỗ trợ dấu ngoặc, `%`, xử lý lỗi chia 0 và nhập từ bàn phím máy tính.

## Structure
```text
ex15/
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
1. Mở tệp `ex15/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Bấm trực tiếp các phím trên màn hình hoặc dùng bàn phím (`0–9`, `+`, `-`, `*`, `/`, `(`, `)`, `Enter`, `Backspace`, `Esc`) để tính toán.

## Screenshot
![Giao diện Bài 15 — Ứng dụng Máy tính bỏ túi](../docs/screenshots/ex15.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
