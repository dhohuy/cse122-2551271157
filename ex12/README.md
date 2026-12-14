# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description
Ứng dụng web mô phỏng **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu Ngày – Tháng – Năm. Khi người dùng nhập ngày bất kỳ và bấm **In lịch**, JavaScript sử dụng `new Date(year, month - 1, day)` cùng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để tính chính xác thứ trong tuần và cập nhật ngay lập tức không tải lại trang (`event.preventDefault()`), đồng thời kiểm tra hợp lệ ngày tháng (ví dụ chặn ngày `30/02`) và hiển thị lời chào tự động theo giờ hệ thống.

## Structure
```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── Nen.gif
└── js/
    └── script.js
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex12/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Nhập Ngày, Tháng, Năm bất kỳ và nhấn **In lịch** để xem thứ trong tuần tương ứng.

## Screenshot
![Giao diện Bài 12 — Ứng dụng In lịch tờ](../docs/screenshots/ex12.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
