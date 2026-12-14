# CSE122-2551271157 — Bài tập Phát triển Ứng dụng Web cơ bản

## Description
Kho lưu trữ bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** (Trường Đại học Thủy lợi — TLU), gồm đầy đủ 11 bài tập **Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa** (`ex01` đến `ex11`).

Toàn bộ 11 bài làm đều tuân thủ chặt chẽ quy chuẩn nộp bài và các tiêu chí chất lượng mã nguồn hiện đại:
- Tổ chức thư mục chuẩn hóa cho từng bài (`exNN/index.html`, `exNN/css/style.css`, `exNN/images/`, `exNN/README.md`).
- Sử dụng thẻ ngữ nghĩa HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`), phân cấp tiêu đề tuần tự (`h1 → h2 → h3`), thuộc tính ARIA, `<caption>` cho bảng, kích thước tường minh (`width`/`height`, `decoding="async"`) cho toàn bộ hình ảnh và siêu dữ liệu (`description`, `color-scheme`, Open Graph).
- Quản lý bảng màu tập trung bằng biến CSS trong `:root`, tên lớp tiếng Anh chuẩn hóa, hỗ trợ tự động chế độ tối (`@media (prefers-color-scheme: dark)`), tối ưu hiển thị tiếng Việt sắc nét trên Windows và bố cục responsive không tràn ngang trên di động.

## Structure
```text
cse122-2551271157/
├── .gitignore
├── package.json
├── README.md
├── docs/
│   └── screenshots/
│       ├── ex01.png
│       ├── ex02.png
│       ├── ex03.png
│       ├── ex04.png
│       ├── ex05.png
│       ├── ex06.png
│       ├── ex07.png
│       ├── ex08.png
│       ├── ex09.png
│       ├── ex10.png
│       └── ex11.png
├── ex01/ (index.html, css/style.css, README.md)
├── ex02/ (index.html, css/style.css, images/greatwall.jpg, README.md)
├── ex03/ (index.html, css/style.css, images/vinh-ha-long.jpg, README.md)
├── ex04/ (index.html, css/style.css, images/da-nang.jpg, README.md)
├── ex05/ (index.html, css/style.css, images/Rose.gif, README.md)
├── ex06/ (index.html, css/style.css, images/Bat.gif, README.md)
├── ex07/ (index.html, css/style.css, images/DoubleRich.jpg, README.md)
├── ex08/ (index.html, css/style.css, images/*.jpg, README.md)
├── ex09/ (index.html, css/style.css, README.md)
├── ex10/ (index.html, css/style.css, README.md)
└── ex11/ (index.html, css/style.css, images/1..6-*.jpg, README.md)
```

## Danh sách bài tập (Chương 1)
| Bài | Tên bài tập | Tệp chính | Tài liệu |
| :--- | :--- | :--- | :--- |
| **ex01** | Trang thơ “Bốn mùa” | [ex01/index.html](ex01/index.html) | [ex01/README.md](ex01/README.md) |
| **ex02** | Quảng cáo tour du lịch “Hành trình Trung Hoa” | [ex02/index.html](ex02/index.html) | [ex02/README.md](ex02/README.md) |
| **ex03** | Trang giới thiệu Di sản Vịnh Hạ Long | [ex03/index.html](ex03/index.html) | [ex03/README.md](ex03/README.md) |
| **ex04** | Trang giới thiệu thành phố Đà Nẵng | [ex04/index.html](ex04/index.html) | [ex04/README.md](ex04/README.md) |
| **ex05** | Trang giới thiệu Công ty Hoa tươi Nhân Ái | [ex05/index.html](ex05/index.html) | [ex05/README.md](ex05/README.md) |
| **ex06** | Bảng danh sách “Các món ngon Hà Nội” | [ex06/index.html](ex06/index.html) | [ex06/README.md](ex06/README.md) |
| **ex07** | Trang chương trình khuyến mãi dầu gội Double Rich | [ex07/index.html](ex07/index.html) | [ex07/README.md](ex07/README.md) |
| **ex08** | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | [ex08/index.html](ex08/index.html) | [ex08/README.md](ex08/README.md) |
| **ex09** | Trang Hồ sơ cá nhân trực tuyến (CV Online) | [ex09/index.html](ex09/index.html) | [ex09/README.md](ex09/README.md) |
| **ex10** | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | [ex10/index.html](ex10/index.html) | [ex10/README.md](ex10/README.md) |
| **ex11** | Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) | [ex11/index.html](ex11/index.html) | [ex11/README.md](ex11/README.md) |

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `exNN/index.html` của bài tương ứng trực tiếp bằng trình duyệt web (Microsoft Edge / Google Chrome).
2. Hoặc chạy máy chủ cục bộ nhanh bằng lệnh `npm start` (dùng `npx serve .`) hoặc mở bằng tiện ích **Live Server** trong VS Code.
3. Để kiểm tra chế độ tối (Dark Mode), chuyển giao diện hệ điều hành sang Dark Mode hoặc bật giả lập `prefers-color-scheme: dark` trong DevTools.

## Screenshots

### Bài 01 — Trang thơ “Bốn mùa”
![Giao diện Bài 01 — Trang thơ Bốn mùa](docs/screenshots/ex01.png)

### Bài 02 — Quảng cáo tour du lịch “Hành trình Trung Hoa”
![Giao diện Bài 02 — Quảng cáo tour du lịch Hành trình Trung Hoa](docs/screenshots/ex02.png)

### Bài 03 — Trang giới thiệu Di sản Vịnh Hạ Long
![Giao diện Bài 03 — Trang giới thiệu Di sản Vịnh Hạ Long](docs/screenshots/ex03.png)

### Bài 04 — Trang giới thiệu thành phố Đà Nẵng
![Giao diện Bài 04 — Trang giới thiệu thành phố Đà Nẵng](docs/screenshots/ex04.png)

### Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái
![Giao diện Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái](docs/screenshots/ex05.png)

### Bài 06 — Bảng danh sách “Các món ngon Hà Nội”
![Giao diện Bài 06 — Bảng danh sách Các món ngon Hà Nội](docs/screenshots/ex06.png)

### Bài 07 — Trang chương trình khuyến mãi dầu gội Double Rich
![Giao diện Bài 07 — Chương trình khuyến mãi Double Rich](docs/screenshots/ex07.png)

### Bài 08 — Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”
![Giao diện Bài 08 — Cổng thông tin chuyên mục](docs/screenshots/ex08.png)

### Bài 09 — Trang Hồ sơ cá nhân trực tuyến (CV Online)
![Giao diện Bài 09 — Hồ sơ cá nhân trực tuyến CV Online](docs/screenshots/ex09.png)

### Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)
![Giao diện Bài 10 — Biểu mẫu liên hệ khách hàng](docs/screenshots/ex10.png)

### Bài 11 — Thư viện ảnh danh thắng Việt Nam (figure / figcaption)
![Giao diện Bài 11 — Thư viện ảnh danh thắng Việt Nam](docs/screenshots/ex11.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi — TLU)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
