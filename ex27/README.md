# Bài 27 — Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Description
Trang giới thiệu **Danh lam thắng cảnh** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** với lưới 3 thẻ đáp ứng (`sm:col-6 lg:col-4`), hộp thoại chi tiết gốc `<dialog class="dialog">` và Accordion độc quyền thuần HTML `<details class="accordion-item" name="ac">` không cần JS.

## Structure
```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Technical Highlights
- Áp dụng thành phần mới của **Bootstrap 6**: `<dialog class="dialog">` thay thế `.modal`, `<details name="ac">` thay thế `.collapse`.
- Lắng nghe sự kiện `show.bs.dialog` qua `<script type="module">` để truyền động `data-title` và `data-info` vào hộp thoại bằng `textContent`.
- Tuân thủ phân cấp heading tuần tự (`h1 → h2`), bọc `<svg>` biểu tượng mũi tên với `aria-hidden="true"`, và đặt `<footer>` ngoài `<main>`.
- Quản lý màu và kích thước ảnh bằng biến CSS `:root`, hỗ trợ chế độ tối.

## Checklist yêu cầu
- [x] Lưới 3 thẻ: Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha.
- [x] Nút `Chi tiết` mở `<dialog id="md">` đúng tiêu đề và mô tả riêng.
- [x] Accordion 2 mục (`Kinh nghiệm du lịch` mở sẵn, `Chi phí dự kiến` đóng mặc định) hoạt động loại trừ nhau.

## Installation & Usage
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```
1. Mở trực tiếp `ex27/index.html` bằng trình duyệt web (Edge / Chrome).
2. Bấm nút **Chi tiết** trên từng thẻ để mở hộp thoại thông tin và bấm tiêu đề Accordion để đóng/mở.

## Screenshot
![Giao diện Bài 27 — Danh lam thắng cảnh Card, Modal và Accordion](../docs/screenshots/ex27.png)

## Author / Contact
- **Họ và tên**: Đỗ Hoành Quang Huy
- **Mã sinh viên**: `2551271157`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (TLU)
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
