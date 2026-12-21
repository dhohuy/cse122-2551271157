# Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Description
Trang trình chiếu **Khám phá điểm đến** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, tích hợp băng chuyền ảnh `.carousel.carousel-overlay.slide` tự động chuyển slide và thanh chuyển đổi 3 tab `.nav-pills` (**Giới thiệu**, **Lịch trình**, **Chi phí**).

## Structure
```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Technical Highlights
- Tuân thủ cấu trúc **Bootstrap 6**: `data-bs-autoplay="true"`, lớp phủ điều khiển `.carousel-overlay-controls`, chú thích định vị tuyệt đối thay thế `.carousel-caption`.
- Tích hợp đầy đủ thuộc tính ARIA cho cả Carousel (`aria-current`, `aria-label`, `visually-hidden`) và Tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-selected`).
- Giới hạn chiều rộng container `900px`, chiều cao ảnh `360px` (`object-fit: cover`), co gọn `240px` trên di động.
- Đặt `<footer>` ngoài `<main>` và giữ phân cấp heading chuẩn `h1 → h2`.

## Checklist yêu cầu
- [x] Carousel 3 slide: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc kèm chú thích nền mờ.
- [x] Đầy đủ nút lùi/tiến và 3 chấm chỉ báo `.carousel-indicators`.
- [x] 3 tab `Giới thiệu`, `Lịch trình`, `Chi phí` căn giữa và chuyển nội dung mượt mà.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex28/index.html` bằng trình duyệt web.
2. Nhấn nút `<` / `>`, các chấm chỉ báo hoặc chuyển giữa 3 tab để xem thông tin.

## Screenshot
![Giao diện Bài 28 — Trình chiếu ảnh Carousel và Tabs](../docs/screenshots/ex28.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
