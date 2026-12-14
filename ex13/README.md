# Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)

## Description
Trang web hiển thị **đồng hồ điện tử LED 7 thanh thời gian thực** theo định dạng `hh:mm:ss` trong khung nền đen (`#000000`) gồm 6 chữ số ánh xạ tới các tệp ảnh `images/00.gif` → `images/09.gif` và 2 dấu hai chấm nhấp nháy `images/haicham.gif`. JavaScript tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`), cập nhật mỗi giây qua `setInterval`, kèm thẻ lời chào theo giờ hệ thống, biến CSS `:root` và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif
└── js/
    └── script.js
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex13/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Quan sát đồng hồ tự động cập nhật từng giây và lời chào đổi theo khung giờ hệ thống.

## Screenshot
![Giao diện Bài 13 — Đồng hồ số điện tử thời gian thực](../docs/screenshots/ex13.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
