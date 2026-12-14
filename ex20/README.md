# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description
Ứng dụng thử nghiệm **13 hiệu ứng ảnh hiện đại** thay thế bộ lọc IE cũ bằng **CSS3 `filter`**, **`transform`** và bộ lọc **`<svg><filter id="song">`** tạo hiệu ứng gợn sóng (Wave). Khung trưng bày nền tối (`#1C2226`, bo góc `12px`) hiển thị `images/hoahong.gif` cùng dòng chữ nghệ thuật *"Special For You"* ánh kim chuyển sắc bằng `background-clip: text`. Thanh điều khiển gồm 13 nút (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`), mặc định kích hoạt `Gray` (`#0D6EFD`) và chuyển hiệu ứng mượt bằng `transition`.

## Structure
```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
└── js/
    └── script.js
```

## Installation
```bash
git clone https://github.com/dhohuy/cse122-2551271157.git
cd cse122-2551271157
```

## Usage
1. Mở tệp `ex20/index.html` trực tiếp bằng trình duyệt (Microsoft Edge / Google Chrome).
2. Bấm vào từng nút trong 13 hiệu ứng để quan sát sự thay đổi trực tiếp trên ảnh hoa hồng.

## Screenshot
![Giao diện Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 và SVG Filter](../docs/screenshots/ex20.png)

## Author / Contact
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi)
- **Mã sinh viên**: `2551271157`
- **GitHub**: [dhohuy/cse122-2551271157](https://github.com/dhohuy/cse122-2551271157)
