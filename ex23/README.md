# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description
Trang **Thư viện ảnh — Hiệu ứng Hover** hiển thị 6 bức ảnh danh thắng Việt Nam trên lưới CSS Grid 3 cột × 2 hàng. Mỗi khung ảnh bo góc `12px` dùng `overflow: hidden` kết hợp `transform: scale(1.12)` mượt mà khi rê chuột và lớp phủ `position: absolute` chuyển sắc `linear-gradient` ở đáy ảnh để làm nổi bật tên địa danh. Hỗ trợ responsive 3 → 2 → 1 cột, tôn trọng `prefers-reduced-motion`, biến CSS `:root` và chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex23/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Rê chuột lên từng ảnh để quan sát hiệu ứng phóng to mượt và thu hẹp màn hình để kiểm tra bố cục responsive.

## Screenshot
![Giao diện Bài 23 — Thư viện ảnh hiệu ứng Hover Zoom](../docs/screenshots/ex23.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
