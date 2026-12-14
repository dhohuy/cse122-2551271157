# Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Description
Trang bài viết ẩm thực **Bông điên điển – Món ngon mùa nước nổi** áp dụng bố cục CSS Grid tỉ lệ `2fr 1fr`, tiêu đề 2 dòng màu cam đậm (`#E65100`), chữ cái đầu rơi chỉ áp dụng riêng cho đoạn mở đầu (`p:first-of-type::first-letter`), ảnh minh họa (`images/Diendien.jpg`) bo góc `8px` và hộp `<aside>` **Hương vị miền Nam** viền xanh lá (`2px solid #2E7D32`, nền `#F4FBF4`) chia danh sách 7 đặc sản thành 2 cột bằng `columns: 2`. Hỗ trợ responsive, biến CSS `:root` và chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex18/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Thu hẹp màn hình dưới `680px` để kiểm tra bố cục bài viết và danh sách chuyển về 1 cột.

## Screenshot
![Giao diện Bài 18 — Bài viết Bông điên điển](../docs/screenshots/ex18.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
