# CSE122-2551271157 — Bài tập Phát triển Ứng dụng Web cơ bản

## Description
Kho lưu trữ bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** (Trường Đại học Thủy lợi — TLU), gồm đầy đủ **30 bài tập** (`ex01` đến `ex30`) trải dài qua 4 chương:
- **Chương 1 (`ex01`–`ex11`)**: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa
- **Chương 2 (`ex12`–`ex17`)**: Lập Trình Tương Tác Với JavaScript
- **Chương 3 (`ex18`–`ex24`)**: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao
- **Chương 4 (`ex25`–`ex30`)**: Thiết Kế Giao Diện Responsive Với Bootstrap 6

Toàn bộ 30 bài làm đều tuân thủ chặt chẽ quy chuẩn nộp bài và các tiêu chí chất lượng mã nguồn hiện đại:
- Tổ chức thư mục chuẩn hóa cho từng bài (`exNN/index.html`, `exNN/css/style.css`, `exNN/js/script.js` khi có JS, `exNN/images/`, `exNN/README.md`).
- Sử dụng thẻ ngữ nghĩa HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`), phân cấp tiêu đề tuần tự (`h1 → h2 → h3`), thuộc tính ARIA, `<caption>` cho bảng, kích thước tường minh (`width`/`height`, `decoding="async"`) cho mọi hình ảnh và siêu dữ liệu (`description`, `color-scheme`, Open Graph).
- Quản lý bảng màu tập trung bằng biến CSS `:root`, tên lớp tiếng Anh chuẩn hóa, hỗ trợ tự động chế độ tối (`@media (prefers-color-scheme: dark)`), tối ưu hiển thị tiếng Việt sắc nét trên Windows và bố cục responsive không tràn ngang trên di động.
- JavaScript thuần an toàn (không dùng `eval()`, thao tác DOM qua `createElement`/`textContent`, xác thực biểu mẫu bằng RegExp).

## Structure
```text
cse122-2551271157/
├── .gitignore
├── package.json
├── README.md
├── docs/
│   └── screenshots/
│       └── ex01.png ... ex30.png
├── ex01/ ... ex11/   # Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa
├── ex12/ ... ex17/   # Chương 2: Lập Trình Tương Tác Với JavaScript
├── ex18/ ... ex24/   # Chương 3: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao
└── ex25/ ... ex30/   # Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6
```

## Danh sách bài tập

### Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa (`ex01`–`ex11`)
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

### Chương 2: Lập Trình Tương Tác Với JavaScript (`ex12`–`ex17`)
| Bài | Tên bài tập | Tệp chính | Tài liệu |
| :--- | :--- | :--- | :--- |
| **ex12** | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | [ex12/index.html](ex12/index.html) | [ex12/README.md](ex12/README.md) |
| **ex13** | Đồng hồ số điện tử thời gian thực (`setInterval`) | [ex13/index.html](ex13/index.html) | [ex13/README.md](ex13/README.md) |
| **ex14** | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | [ex14/index.html](ex14/index.html) | [ex14/README.md](ex14/README.md) |
| **ex15** | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | [ex15/index.html](ex15/index.html) | [ex15/README.md](ex15/README.md) |
| **ex16** | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | [ex16/index.html](ex16/index.html) | [ex16/README.md](ex16/README.md) |
| **ex17** | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) | [ex17/index.html](ex17/index.html) | [ex17/README.md](ex17/README.md) |

### Chương 3: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao (`ex18`–`ex24`)
| Bài | Tên bài tập | Tệp chính | Tài liệu |
| :--- | :--- | :--- | :--- |
| **ex18** | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | [ex18/index.html](ex18/index.html) | [ex18/README.md](ex18/README.md) |
| **ex19** | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | [ex19/index.html](ex19/index.html) | [ex19/README.md](ex19/README.md) |
| **ex20** | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | [ex20/index.html](ex20/index.html) | [ex20/README.md](ex20/README.md) |
| **ex21** | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | [ex21/index.html](ex21/index.html) | [ex21/README.md](ex21/README.md) |
| **ex22** | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | [ex22/index.html](ex22/index.html) | [ex22/README.md](ex22/README.md) |
| **ex23** | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | [ex23/index.html](ex23/index.html) | [ex23/README.md](ex23/README.md) |
| **ex24** | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | [ex24/index.html](ex24/index.html) | [ex24/README.md](ex24/README.md) |

### Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6 (`ex25`–`ex30`)
| Bài | Tên bài tập | Tệp chính | Tài liệu |
| :--- | :--- | :--- | :--- |
| **ex25** | Trang du lịch với Navbar & Grid | [ex25/index.html](ex25/index.html) | [ex25/README.md](ex25/README.md) |
| **ex26** | Form đăng ký CLB Lập trình Web với Bootstrap | [ex26/index.html](ex26/index.html) | [ex26/README.md](ex26/README.md) |
| **ex27** | Trang sản phẩm du lịch với Card, Modal & Accordion | [ex27/index.html](ex27/index.html) | [ex27/README.md](ex27/README.md) |
| **ex28** | Trình chiếu ảnh Carousel & Tabs | [ex28/index.html](ex28/index.html) | [ex28/README.md](ex28/README.md) |
| **ex29** | Bảng dữ liệu sinh viên & Phân trang | [ex29/index.html](ex29/index.html) | [ex29/README.md](ex29/README.md) |
| **ex30** | Bảng điều khiển quản trị Admin Dashboard | [ex30/index.html](ex30/index.html) | [ex30/README.md](ex30/README.md) |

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

### Chương 1 (`ex01`–`ex11`)
![Bài 01 — Trang thơ Bốn mùa](docs/screenshots/ex01.png)
![Bài 02 — Quảng cáo tour du lịch Hành trình Trung Hoa](docs/screenshots/ex02.png)
![Bài 03 — Trang giới thiệu Di sản Vịnh Hạ Long](docs/screenshots/ex03.png)
![Bài 04 — Trang giới thiệu thành phố Đà Nẵng](docs/screenshots/ex04.png)
![Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái](docs/screenshots/ex05.png)
![Bài 06 — Bảng danh sách Các món ngon Hà Nội](docs/screenshots/ex06.png)
![Bài 07 — Chương trình khuyến mãi Double Rich](docs/screenshots/ex07.png)
![Bài 08 — Cổng thông tin chuyên mục](docs/screenshots/ex08.png)
![Bài 09 — Hồ sơ cá nhân trực tuyến CV Online](docs/screenshots/ex09.png)
![Bài 10 — Biểu mẫu liên hệ khách hàng](docs/screenshots/ex10.png)
![Bài 11 — Thư viện ảnh danh thắng Việt Nam](docs/screenshots/ex11.png)

### Chương 2 (`ex12`–`ex17`)
![Bài 12 — Ứng dụng In lịch tờ](docs/screenshots/ex12.png)
![Bài 13 — Đồng hồ số điện tử thời gian thực](docs/screenshots/ex13.png)
![Bài 14 — 6 kỳ quan thiên nhiên Việt Nam](docs/screenshots/ex14.png)
![Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản](docs/screenshots/ex15.png)
![Bài 16 — Danh sách việc cần làm To-do List](docs/screenshots/ex16.png)
![Bài 17 — Đăng ký tài khoản Form Validation](docs/screenshots/ex17.png)

### Chương 3 (`ex18`–`ex24`)
![Bài 18 — Bài viết Bông điên điển](docs/screenshots/ex18.png)
![Bài 19 — Mũi Né Huyền bí và quyến rũ](docs/screenshots/ex19.png)
![Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter](docs/screenshots/ex20.png)
![Bài 21 — Bố cục cổng thông tin 4 vùng CSS Grid Areas](docs/screenshots/ex21.png)
![Bài 22 — Chuyển đổi chế độ Sáng và Tối](docs/screenshots/ex22.png)
![Bài 23 — Thư viện ảnh hiệu ứng Hover Zoom](docs/screenshots/ex23.png)
![Bài 24 — Bảng giá khoá học 3 gói dịch vụ](docs/screenshots/ex24.png)

### Chương 4 (`ex25`–`ex30`)
![Bài 25 — Trang du lịch với Navbar và Grid](docs/screenshots/ex25.png)
![Bài 26 — Form đăng ký CLB Lập trình Web](docs/screenshots/ex26.png)
![Bài 27 — Danh lam thắng cảnh Card, Modal và Accordion](docs/screenshots/ex27.png)
![Bài 28 — Trình chiếu ảnh Carousel và Tabs](docs/screenshots/ex28.png)
![Bài 29 — Bảng dữ liệu sinh viên và Phân trang](docs/screenshots/ex29.png)
![Bài 30 — Bảng điều khiển quản trị Admin Dashboard](docs/screenshots/ex30.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi — TLU)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
