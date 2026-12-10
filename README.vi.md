<div align="center">

# 🎬 CPU vs GPU Studio (`cpu-gpu-meme`)

**Biến mọi tấm ảnh thành video đua vẽ 60fps chuẩn viral ngay trên trình duyệt** — 100% chạy phía client, không cần đăng nhập, không watermark, mã nguồn mở MIT.

<p>
  <a href="./README.md">🇺🇸 English</a> ·
  <b>🇻🇳 Tiếng Việt</b> ·
  <a href="./README.ja.md">🇯🇵 日本語</a> ·
  <a href="./README.zh.md">🇨🇳 简体中文</a> ·
  <a href="./README.ko.md">🇰🇷 한국어</a> ·
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

[![Mở Studio](https://img.shields.io/badge/▶_Mở_Studio-minhanh.fun/cpu--gpu--meme-FACC15?style=for-the-badge&labelColor=0F172A)](https://minhanh.fun/cpu-gpu-meme/)
[![Mian Arcade](https://img.shields.io/badge/🕹️_Mian_Arcade-minhanh.fun-3B82F6?style=for-the-badge&labelColor=0F172A)](https://minhanh.fun/?lang=vi)
[![Theo dõi @mianmakes](https://img.shields.io/badge/Theo_dõi-@mianmakes-FFFFFF?style=for-the-badge&logo=x&logoColor=white&labelColor=0F172A)](https://x.com/mianmakes)

<br />

<a href="https://minhanh.fun/cpu-gpu-meme/">
  <img src="./assets/demo.gif" alt="CPU vs GPU Studio — Demo đua vẽ 60fps" width="760" />
</a>

</div>

---

## Tính năng nổi bật
- **Nét mực bám sát ngòi bút 100%:** Tự trích xuất nét viền liên tục (`contourStrokes`) có nhấc bút tự nhiên + đánh bóng chì zic-zac (`hatchStrokes`) chạy mượt theo từng pixel ngay dưới đầu bút.
- **28+ Logo Vector AI & Chip thật + Tự tải Icon:** Chọn logo cho từng card — **AI Models** (ChatGPT/OpenAI, Claude, Gemini, Grok, DeepSeek, Meta Llama, Mistral, Qwen, Perplexity, Kimi, Cohere, Hugging Face), **AI Coding & Agents** (Cursor, Copilot, Windsurf, Ollama, Midjourney, Replit, v0, Devin, Suno, OpenClaw), **Phần cứng** (NVIDIA, AMD, Intel, Apple Silicon, ARM, Potato PC), 14 emoji troll hoặc tải ảnh PNG/SVG riêng.
- **6 Preset Meme 1-Click:** Phần cứng cổ điển (mặc định không icon), Đại chiến AI Model, Open-Source AI, Đại chiến IDE AI, Đại chiến Chip, và Người vs AI.
- **8 Chiêu thức Super GPU:** Súng sơn Gatling, Quét Laser siêu tốc, Dập Dấu Titan (rung màn hình), Hố đen lượng tử, Mưa Ma Trận Tensor, Lật Gạch CUDA, Pháo Hoa Siêu Tân Tinh, In 3D Hologram — kèm **Slow-Mo Replay** và âm thanh Foley tự tổng hợp.
- **4 Chế độ chạy · 5 Công cụ vẽ · 5 Cách vẽ:** Tuần tự (mặc định), Đua Song Song, Đuổi Bắt, Chỉ Chiêu Cuối × Bút vẽ tay, Tay máy Plotter, Cọ sơn vẩy mực, Tia Laser CNC, Bút MS Paint 98 × Nét tay từng đường, Quét dòng X-Y, Xoắn ốc, Ô lưới đa nhân, Chấm điểm.
- **12 Nhân vật vẽ tay bựa + 5 cách nhập ảnh:** Kéo thả Dropzone, chọn file máy, dán ảnh `Cmd/Ctrl+V` mọi nơi, dán link ảnh trên mạng (kèm proxy chống lỗi CORS), Lightbox xem lớn và nút **Copy Prompt** gửi AI Agent tạo ảnh.
- **Xuất Video 60fps MP4 / WebM:** WebCodecs H.264 + `mp4-muxer` (tự dự phòng `MediaRecorder` kèm âm thanh), khóa toàn bộ UI khi đang xuất chống trùng lặp + nút Hủy sạch.
- **5 Ngôn ngữ giao diện:** English, Tiếng Việt, 日本語, 中文, 한국어.

## Chạy thử trên máy
```bash
npm install
npm run dev
npm run build
```

## Giấy phép
MIT
