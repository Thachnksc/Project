## Tính năng

- **Cuộn dọc** – Scroll mượt mà giữa các video, snap vào từng video
- **Auto-play/Pause** – Video tự phát khi cuộn vào màn hình, tự dừng khi cuộn qua
- **Like** – Nhấn tim để thích video, số lượng cập nhật realtime
- **Bình luận** – Mỗi video có bình luận riêng, có thể thêm bình luận mới
- **Chia sẻ** – Sao chép link video vào clipboard
- **Tắt/Bật âm thanh** – Nút mute/unmute nổi góc trên
- **Responsive** – Giao diện thích nghi desktop (khung 9:16) và mobile

---

## Hướng dẫn chạy project

1. Clone hoặc mở thư mục project

```bash
cd đường/dẫn/tới/project
```

2. Cài đặt dependencies

```bash
npm install
```

3. Chạy môi trường development

```bash
npm run dev
```

Mở trình duyệt và truy cập: [http://localhost:3000]

---

## Cách hoạt động Auto-play

Sử dụng `IntersectionObserver` để theo dõi video nào đang hiển thị trong vùng nhìn thấy của người dùng.

- Mỗi video được gắn `data-id` và được observer theo dõi.
- Khi một video đạt ít nhất `60%` diện tích hiển thị (`threshold: 0.6`), `activeVideoId` sẽ được cập nhật bằng ID của video đó.
- Component `VideoCard` nhận prop `isActive`.
- Nếu `isActive = true`, video sẽ tự động phát (play).
- Nếu `isActive = false`, video sẽ tạm dừng (pause).
