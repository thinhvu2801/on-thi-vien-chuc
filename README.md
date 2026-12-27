# Ôn Thi Viên Chức CNTT Hạng III – Sở KH&CN Tỉnh X (Đề Cương 2026)

Ứng dụng web tĩnh (HTML/CSS/JS thuần, chạy offline `file://` hoặc GitHub Pages không cần máy chủ) hỗ trợ ôn tập, tự kiểm tra và luyện phỏng vấn cho kỳ tuyển dụng viên chức vị trí **Công nghệ thông tin hạng III** năm 2026, bám sát 100% giới hạn Điều, Khoản, Mục, Phụ lục trong Đề cương chính thức.

## Tính năng chính
- **800 câu trắc nghiệm Nâng cao chuẩn Đề cương (4 bộ đề × 200 câu):**
  - **Vòng 1 (Kiến thức chung — 400 câu):** Phủ 100% các Điều, Khoản, Phụ lục của 7 văn bản (`Luật 129/2025`, `Luật 72/2025`, `NĐ 27/2026`, `NĐ 232/2026` kèm PL II mục V & PL III 43–61, `NĐ 233/2026`, `NĐ 234/2026`, `NĐ 30/2020` kèm PL I 1–7 & PL II).
  - **Vòng 2 (Chuyên ngành CNTT — 400 câu):** Phủ 100% các Điều, Chương/Mục/Điểm, Phụ lục của 13 văn bản trọng tâm (`Luật 148/2025`, `NĐ 224/2026`, `TT 39/2026`, `TT 41/2026`, `Luật 60/2024`, `NĐ 165/2025`, `NĐ 194/2025`, `NĐ 278/2025`, `QĐ 2439/QĐ-TTg`, `Luật 116/2025`, `NĐ 331/2026`, `NĐ 333/2026`, `QĐ 1964/QĐ-TTg` Phụ lục I & II). **Loại bỏ hoàn toàn `NĐ 363/2026/NĐ-CP`** khỏi bài thi theo Đề cương (chỉ giữ PDF tham khảo).
- **Thi thử chuẩn Đề cương `60 câu / 90 phút` (`1 phút 30 giây/câu`):** Tách riêng Vòng 1 và Vòng 2, ẩn tên văn bản & tự động xáo trộn A/B/C/D chống đoán mò; sau khi trả lời hiển thị trích dẫn gốc, phân tích điểm sai của 3 phương án nhiễu và nút **Mở PDF gốc** trực tiếp.
- **60 thẻ luyện phỏng vấn chuẩn 4 bước (15 phút chuẩn bị / 30 phút phỏng vấn):** 20 thẻ Vòng 1 + 40 thẻ Vòng 2 theo công thức `Căn cứ – Phân tích – Xử lý – Kết luận`, tích hợp thanh 5 chặng chuẩn bị 15 phút (`0–3p`, `3–6p`, `6–11p`, `11–13p`, `13–15p`).
- **Kế hoạch ôn tập 7 / 14 / 21 ngày** & **Sổ tay Đề cương 5 mục** (Phạm vi 20 VB, Phân biệt khái niệm & Từ khóa, Luật cũ vs Mới, Con số & Mẹo nhớ, Phỏng vấn 4 bước).
- **Tối ưu di động & lưu tiến độ cục bộ (`localStorage`):** Thanh điều hướng dưới, bảng câu hỏi dạng bottom-sheet, vuốt chuyển câu, đổi cỡ chữ `Aa / Aa+ / Aa++` và xuất/nhập file sao lưu `.json`.

## Triển khai GitHub Pages
1. Push thư mục này lên repository **Public** trên GitHub (nhánh `main`).
2. Vào **Settings → Pages → Build and deployment**: chọn Branch `main`, thư mục `/ (root)` → **Save**.
