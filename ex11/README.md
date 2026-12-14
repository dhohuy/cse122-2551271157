# Bài 11 — Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Description
Trang **Thư viện ảnh Việt Nam** trưng bày bộ sưu tập 6 danh thắng tiêu biểu trên nền tối (`#0F172A`), bố cục lưới CSS Grid `3×2` (`gap: 18px`), mỗi mục sử dụng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>` (nền `#1E293B`, bo góc `10px`, chú thích `#94A3B8`, ảnh cao `170px` chuẩn `object-fit: cover` có `width`/`height` chống nhảy bố cục và hiệu ứng nổi nhẹ khi hover). Bài làm hỗ trợ responsive 3 → 2 → 1 cột, tên lớp tiếng Anh, biến màu `:root` và `prefers-color-scheme: dark`.

## Structure
```text
ex11/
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
1. Mở tệp `ex11/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Di chuột lên từng thẻ ảnh để xem hiệu ứng nổi nhẹ và thu hẹp cửa sổ để kiểm tra bố cục responsive (3 cột → 2 cột → 1 cột).

## Screenshot
![Giao diện Bài 11 — Thư viện ảnh danh thắng Việt Nam](../docs/screenshots/ex11.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
