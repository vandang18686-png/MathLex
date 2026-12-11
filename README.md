# MathLex · Từ điển Toán Anh–Việt

Webapp tĩnh cho 644 mục thuộc 79 bài Toán lớp 10–12. Mỗi mục có nghĩa tiếng Việt, IPA Anh–Mỹ và Anh–Anh, ví dụ tiếng Anh và hai tệp MP3 riêng. Âm thanh dùng giọng Anh–Mỹ tổng hợp. Các câu ví dụ được lấy từ bảng gốc hoặc bổ sung cho các mục chỉ có thuật ngữ và nghĩa.

## Mở ứng dụng

Chạy từ thư mục chứa tệp cấu hình Vercel để giải nén âm thanh và mở webapp:

```sh
node scripts/prepare-audio.mjs
python -m http.server 8000 --directory public
```

Truy cập [http://localhost:8000](http://localhost:8000).

## Đưa lên Vercel

**Qua Git**

1. Giải nén và đưa toàn bộ thư mục dự án lên một repository Git. Đặt `vercel.json` ở thư mục gốc dự án.
2. Trong Vercel, chọn **Add New → Project** và chọn repository. Nếu dự án nằm trong thư mục con, chọn thư mục chứa `vercel.json` làm **Root Directory**.
3. Chọn **Deploy**. Cấu hình đi kèm phục vụ nội dung trong thư mục `public`. Vercel giải nén MP3 trước khi triển khai. Ứng dụng chạy không cần khóa API hoặc biến môi trường.

**Qua CLI**

Chạy trong thư mục chứa `vercel.json`. Đăng nhập và liên kết dự án Vercel khi được hỏi.

```sh
npx vercel --prod
```

## Nội dung

- `public/entries.js` chứa dữ liệu thuật ngữ, phiên âm, ví dụ và đường dẫn MP3.
- `audio-packs/` chứa 1.288 bản đọc. Khi cập nhật từ hoặc câu tiếng Anh, đặt MP3 tương ứng trong `public/audio/` để bản mới được ưu tiên.
- Danh sách từ đánh dấu lưu trong trình duyệt thiết bị đang dùng.
- Tệp giấy phép phông chữ nằm trong `public/assets/`.
