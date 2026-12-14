# Bài 04 — Trang giới thiệu thành phố Đà Nẵng

## Description
Trang web giới thiệu **Đà Nẵng — Thành phố đáng sống** gồm tiêu đề 2 dòng in hoa căn giữa, ảnh banner toàn chiều rộng bo góc `8px` (`images/da-nang.jpg`) kèm hiệu ứng phóng nhẹ bằng `transform`, chữ cái đầu rơi (drop cap) màu đỏ có phạm vi rõ ràng (`.lead-paragraph::first-letter`), và dải tiêu đề phụ căn phải bằng Flexbox. Bài làm dùng thẻ ngữ nghĩa HTML5 (`<header>`, `<article>`, `<h2>`, `<footer>`), lớp CSS tiếng Anh, biến `:root` và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex04/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Di chuột vào ảnh banner hoặc dải tiêu đề phụ để xem hiệu ứng `transform`, hoặc chuyển chế độ sáng/tối của trình duyệt.

## Screenshot
![Giao diện Bài 04 — Trang giới thiệu thành phố Đà Nẵng](../docs/screenshots/ex04.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
