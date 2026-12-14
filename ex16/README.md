# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description
Ứng dụng **Danh sách việc cần làm (To-do App)** bằng HTML5, CSS3 và JavaScript thuần. Người dùng có thể thêm công việc mới qua phím `Enter` hoặc nút **Thêm**, bấm vào công việc để bật/tắt trạng thái hoàn thành (`done` — ô đánh dấu tím `#6D28D9` và gạch ngang chữ `#9CA3AF`), bấm nút **Xoá** để gỡ khỏi danh sách và theo dõi bộ đếm tự động *"Còn X việc chưa hoàn thành"*. Ứng dụng thao tác DOM an toàn (`createElement`/`textContent`), lưu trạng thái vào `localStorage`, dùng biến màu `:root` và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Structure
```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex16/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Nhập tên công việc rồi nhấn `Enter` hoặc **Thêm**, bấm vào dòng công việc để đánh dấu hoàn thành, hoặc bấm **Xoá**.

## Screenshot
![Giao diện Bài 16 — Danh sách việc cần làm To-do List](../docs/screenshots/ex16.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
