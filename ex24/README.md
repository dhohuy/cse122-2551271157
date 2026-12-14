# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description
Trang **Bảng giá khoá học** bằng **CSS3 thuần (không dùng Bootstrap)** trình bày 3 gói dịch vụ (**Starter**, **Pro**, **Team**) trên lưới CSS Grid 3 cột (`repeat(3, 1fr)`). Ba thẻ có chiều cao bằng nhau và các nút hành động thẳng hàng ở đáy nhờ Flexbox dọc (`flex: 1` trên danh sách quyền lợi). Gói **Pro** ở giữa (`.plan.hot`, đã cập nhật nội dung **Bootstrap 6** theo đề 10/12/2026) được làm nổi bật bằng viền chàm `2px solid #4F46E5`, nhấc cao `transform: translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`. Trên màn hình `≤ 768px`, lưới gộp về 1 cột và bỏ `translateY`. Hỗ trợ biến CSS `:root` và chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex24/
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
1. Mở tệp `ex24/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Thu hẹp màn hình xuống dưới `768px` để kiểm tra lưới 1 cột và hiệu ứng bỏ `translateY`, hoặc thử chế độ tối.

## Screenshot
![Giao diện Bài 24 — Bảng giá khoá học 3 gói dịch vụ](../docs/screenshots/ex24.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
