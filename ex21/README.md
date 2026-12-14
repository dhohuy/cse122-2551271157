# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description
Trang cổng thông tin **Hệ thống bài tập Lập trình Web** thay thế hoàn toàn thẻ `<frameset>` lỗi thời bằng bản đồ vùng **CSS Grid Areas** (`grid-template-areas: "banner banner banner" "menu main qc"`):
1. **Banner (`banner`)**: Kéo dài 3 cột, nền đỏ `#C62828` kết hợp ảnh `Nen_banner.jpg` và `LogoTT.gif`.
2. **Menu dọc (`menu`, `200px`)**: Nền chuyển sắc đỏ `#C62828 → #8E0000` gồm 4 chuyên mục học tập.
3. **Nội dung chính (`main`)**: Tiêu đề chuyên mục, dải phụ màu vàng dịu và thẻ bài tập minh họa.
4. **Quảng cáo (`qc`)**: Hai biểu ngữ `Qcao01.gif` và `Qcao02.gif`.

Hỗ trợ `@media (max-width: 768px)` gộp gọn về 1 cột, biến CSS `:root` và chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex21/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Thu hẹp màn hình xuống dưới `768px` để quan sát bố cục 4 vùng tự động xếp dọc 1 cột.

## Screenshot
![Giao diện Bài 21 — Bố cục cổng thông tin 4 vùng CSS Grid Areas](../docs/screenshots/ex21.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
