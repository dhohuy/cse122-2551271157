# Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)

## Description
Trang du lịch **Khám phá Việt Nam** (`CSE.TLU Travel`) xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp thanh điều hướng đáp ứng (`.navbar` + `lg:navbar-expand`), ngăn kéo di động gốc `<dialog class="drawer drawer-end">` và hệ thống lưới 12 cột (`.row.g-7` với `.md:col-4`) trưng bày 3 danh thắng nổi bật: **Vịnh Hạ Long**, **Thác Bản Giốc** và **Đỉnh Fansipan**.

## Structure
```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Technical Highlights
- Sử dụng CDN chính thức **Bootstrap 6 (`6.0.0-alpha.2`)** với `<script type="module">` cho `bootstrap.bundle.min.js`.
- Áp dụng đúng quy ước class Bootstrap 6: `lg:navbar-expand`, `md:col-4`, `bg-1`, `fg-3`, `btn-outline theme-primary`, `drawer`.
- Tối ưu trợ năng (A11y): liên kết nhảy nhanh (skip-link), phân cấp heading chuẩn (`h1 → h2`), `<footer>` ngoài `<main>`, thuộc tính `rel="noopener noreferrer"` cho liên kết ngoài.
- Hỗ trợ biến CSS `:root`, ảnh `loading="lazy"`/`decoding="async"` và chế độ tối (`prefers-color-scheme: dark`).

## Checklist yêu cầu
- [x] Thanh điều hướng `.navbar` nền `bg-primary`, menu drawer `#menu` với 3 liên kết.
- [x] Hero banner `Khám phá Việt Nam` và mô tả ngắn.
- [x] Lưới 3 thẻ địa danh đúng ảnh và nội dung mô tả.
- [x] Footer `© 2026 CSE.TLU - Bootstrap 6`.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex25/index.html` bằng trình duyệt web (Edge / Chrome).
2. Thu hẹp màn hình dưới ngưỡng `lg` để kiểm tra nút mở menu drawer bên phải.

## Screenshot
![Giao diện Bài 25 — Trang du lịch với Navbar và Grid](../docs/screenshots/ex25.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
