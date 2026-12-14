# Bài 09 — Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Description
Trang **Hồ sơ cá nhân trực tuyến (CV Online)** bố cục 2 cột bằng CSS Grid (`280px 1fr`), cột trái nền chuyển sắc xanh dương (`#1565C0 → #0D3F7A`) hiển thị ảnh đại diện chữ viết tắt (`role="img"`), họ tên và danh sách liên hệ (các biểu tượng trang trí được ẩn khỏi trình đọc màn hình bằng `aria-hidden="true"`). Cột phải trình bày các mục **Giới thiệu**, **Kỹ năng** (nhãn chip Flexbox), **Học vấn** và **Liên kết** (đầy đủ `target="_blank" rel="noopener noreferrer"`), tuân thủ phân cấp tiêu đề `h1 → h2`, biến màu `:root` và chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex09/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex09/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Thu hẹp màn hình dưới `640px` để kiểm tra giao diện CV 1 cột trên di động hoặc chuyển chế độ sáng/tối.

## Screenshot
![Giao diện Bài 09 — Hồ sơ cá nhân trực tuyến CV Online](../docs/screenshots/ex09.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
