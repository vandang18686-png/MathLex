# DANG360 · Từ điển Toán Anh–Việt

Webapp tĩnh cho 644 mục thuộc 79 bài Toán lớp 10–12. Mỗi mục có nghĩa tiếng Việt, IPA Anh–Mỹ và Anh–Anh, ví dụ tiếng Anh và bản đọc MP3 riêng cho thuật ngữ và câu ví dụ ở cả hai giọng Anh–Mỹ và Anh–Anh. Các câu ví dụ được lấy từ bảng gốc hoặc bổ sung cho các mục chỉ có thuật ngữ và nghĩa.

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
- Các gói math-*.tar.gz trong audio-packs/ ghi đè bản cũ khi triển khai. Cập nhật tệp trong gói tương ứng khi sửa lời đọc. Bản math3 thay 1.288 bản Mỹ và 5 bản Anh, có chỉnh sửa nhịp và âm đầu.
- Danh sách từ đánh dấu lưu trong trình duyệt thiết bị đang dùng.
- Tệp giấy phép phông chữ nằm trong `public/assets/`.

## Nguồn giọng đọc

- **UK** — [Piper Cori](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/cori/medium/MODEL_CARD), sử dụng dữ liệu Hi-Fi Multi-Speaker English TTS Dataset của NVIDIA Corporation theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **US** — [Piper LibriTTS-R, speaker 0](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/libritts_r/medium/MODEL_CARD), dữ liệu [LibriTTS-R](https://www.openslr.org/141/) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Gói cũ giữ lại bản LJSpeech để có thể khôi phục.

Các tệp trên trang được tổng hợp từ lời đọc đã hiệu chỉnh cho thuật ngữ và ký hiệu Toán, sau đó mã hóa thành MP3.
