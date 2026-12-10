# CSE122-2551271157 — Bài tập Phát triển Ứng dụng Web cơ bản

## Description
Kho lưu trữ bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** (Trường Đại học Thủy lợi — TLU), gồm đầy đủ 11 bài tập **Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa** (`ex01` đến `ex11`).

Các bài làm tuân thủ quy chuẩn nộp bài của môn học:
- Tổ chức thư mục chuẩn hóa cho từng bài (`exNN/index.html`, `exNN/css/style.css`, `exNN/images/`).
- Sử dụng thẻ ngữ nghĩa HTML5 (`<main>`, `<header>`, `<article>`, `<section>`, `<footer>`), phân cấp tiêu đề tuần tự (`h1 → h2 → h3`), thuộc tính ARIA và `<meta name="description">`.
- Quản lý bảng màu tập trung bằng biến CSS trong `:root`, hỗ trợ tự động chế độ tối (`@media (prefers-color-scheme: dark)`) và hiển thị tiếng Việt sắc nét trên Windows.

## Structure
```text
cse122-2551271157/
├── .gitignore
├── README.md
├── docs/
│   └── screenshots/
│       ├── ex01.png
│       ├── ex04.png
│       ├── ex05.png
│       ├── ex07.png
│       └── ex10.png
├── ex01/
│   ├── index.html
│   ├── README.md
│   └── css/style.css
├── ex02/ ... ex03/
├── ex04/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/da-nang.jpg
├── ex05/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/Rose.gif
├── ex06/
├── ex07/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/DoubleRich.jpg
├── ex08/ ... ex09/
├── ex10/
│   ├── index.html
│   ├── README.md
│   └── css/style.css
└── ex11/
```

## Danh sách bài tập (Chương 1)
| Bài | Tên bài tập | Tệp chính | Tài liệu |
| :--- | :--- | :--- | :--- |
| **ex01** | Trang thơ “Bốn mùa” | [ex01/index.html](ex01/index.html) | [ex01/README.md](ex01/README.md) |
| **ex02** | Quảng cáo tour du lịch “Hành trình Trung Hoa” | [ex02/index.html](ex02/index.html) | — |
| **ex03** | Trang giới thiệu Di sản Vịnh Hạ Long | [ex03/index.html](ex03/index.html) | — |
| **ex04** | Trang giới thiệu thành phố Đà Nẵng | [ex04/index.html](ex04/index.html) | [ex04/README.md](ex04/README.md) |
| **ex05** | Trang giới thiệu Công ty Hoa tươi Nhân Ái | [ex05/index.html](ex05/index.html) | [ex05/README.md](ex05/README.md) |
| **ex06** | Bảng danh sách “Các món ngon Hà Nội” | [ex06/index.html](ex06/index.html) | — |
| **ex07** | Trang chương trình khuyến mãi dầu gội Double Rich | [ex07/index.html](ex07/index.html) | [ex07/README.md](ex07/README.md) |
| **ex08** | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | [ex08/index.html](ex08/index.html) | — |
| **ex09** | Trang Hồ sơ cá nhân trực tuyến (CV Online) | [ex09/index.html](ex09/index.html) | — |
| **ex10** | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | [ex10/index.html](ex10/index.html) | [ex10/README.md](ex10/README.md) |
| **ex11** | Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) | [ex11/index.html](ex11/index.html) | — |

## Usage
1. Clone repository về máy:
   ```bash
   git clone https://github.com/dhohuy/cse122-2551271157.git
   cd cse122-2551271157
   ```
2. Mở tệp `exNN/index.html` của bài tương ứng trực tiếp bằng trình duyệt web (Microsoft Edge / Google Chrome) hoặc mở thư mục trong VS Code và chạy bằng tiện ích **Live Server**.
3. Để kiểm tra chế độ tối (Dark Mode), chuyển giao diện hệ điều hành sang Dark Mode hoặc bật giả lập `prefers-color-scheme: dark` trong DevTools.

## Screenshots

### Bài 01 — Trang thơ “Bốn mùa”
![Giao diện Bài 01 — Trang thơ Bốn mùa](docs/screenshots/ex01.png)

### Bài 04 — Trang giới thiệu thành phố Đà Nẵng
![Giao diện Bài 04 — Trang giới thiệu thành phố Đà Nẵng](docs/screenshots/ex04.png)

### Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái
![Giao diện Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái](docs/screenshots/ex05.png)

### Bài 07 — Trang chương trình khuyến mãi dầu gội Double Rich
![Giao diện Bài 07 — Chương trình khuyến mãi Double Rich](docs/screenshots/ex07.png)

### Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)
![Giao diện Bài 10 — Biểu mẫu liên hệ khách hàng](docs/screenshots/ex10.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi — TLU)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
