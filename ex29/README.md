# Bài 29 — Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Description
Trang **Bảng kết quả học tập** Học kỳ 2 - 2026 xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, trình bày danh sách sinh viên dạng bảng đáp ứng (`.table-responsive`, `.table-striped`, `.table-hover`), huy hiệu trạng thái (`.badge.theme-success` / `.badge.theme-warning`) và thanh phân trang tương tác.

## Structure
```text
ex29/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Technical Highlights
- Sử dụng cú pháp **Bootstrap 6**: `thead[data-bs-theme="dark"]`, `.badge.badge-lg.theme-primary`, `.badge.theme-success`, `.badge.theme-warning`.
- Bổ sung `<caption class="visually-hidden">` và `scope="col"` chuẩn bảng dữ liệu trợ năng.
- Tích hợp `<script type="module">` nhỏ để chuyển đổi trạng thái `.active` / `aria-current="page"` và trạng thái vô hiệu của nút `Trước` / `Sau` khi bấm phân trang.
- Biến CSS `:root`, skip-link bàn phím và hỗ trợ chế độ tối.

## Checklist yêu cầu
- [x] Tiêu đề `Bảng kết quả học tập` và huy hiệu `Học kỳ 2 - 2026`.
- [x] Bảng 6 cột và đủ 5 dòng dữ liệu sinh viên chính xác.
- [x] Thanh phân trang `Trước`, `1`, `2`, `3`, `Sau` có tương tác đổi trang đang chọn.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex29/index.html` bằng trình duyệt web.
2. Bấm vào các nút trang `1`, `2`, `3`, `Trước`, `Sau` để kiểm tra tương tác phân trang.

## Screenshot
![Giao diện Bài 29 — Bảng dữ liệu sinh viên và Phân trang](../docs/screenshots/ex29.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
