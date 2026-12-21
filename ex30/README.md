# Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Description
Giao diện **Bảng điều khiển học phần Web** (`CSE.TLU Admin`) xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm thanh menu bên trái cố định `230px`, 4 thẻ chỉ số thống kê kèm thanh tiến trình và khối danh sách tiến độ học tập theo 4 chương.

## Structure
```text
ex30/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Technical Highlights
- Sử dụng đầy đủ quy ước **Bootstrap 6**: `.container-fluid.px-0`, `.row.g-0.min-vh-100`, `.md:col-3`, `.btn-solid.theme-primary`, `.progress-bar.theme-*`, `.list-group-flush`.
- Thanh tiến trình dùng biến `--bs-progress-height: 6px;` và đầy đủ thuộc tính ARIA (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`).
- Sửa triệt để độ tương phản ở chế độ tối (`prefers-color-scheme: dark`) cho sidebar, tiêu đề thẻ `Tiến độ theo chương` và các dòng danh sách mà không cần dùng `!important`.
- Phân cấp heading chuẩn (`h1 → h2`), `<footer>` ngoài `<main>`, và skip-link hỗ trợ bàn phím.

## Checklist yêu cầu
- [x] Sidebar trái rộng `230px` gồm `CSE.TLU Admin` và 4 mục menu.
- [x] Header `Bảng điều khiển học phần Web` và nút `+ Thêm bài tập`.
- [x] 4 thẻ chỉ số (128, 96, 32, 7.8) kèm progress bar tương ứng (80%, 75%, 25%, 78%).
- [x] Danh sách 4 chương học kèm huy hiệu phần trăm tiến độ.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex30/index.html` bằng trình duyệt web.
2. Thu hẹp cửa sổ màn hình dưới `768px` hoặc chuyển đổi chế độ Sáng/Tối để kiểm tra bố cục responsive.

## Screenshot
![Giao diện Bài 30 — Bảng điều khiển quản trị Admin Dashboard](../docs/screenshots/ex30.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
