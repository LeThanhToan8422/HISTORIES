# HISTORIES — đăng loạt "Một Phút Sử Việt"

Repo chỉ chứa công cụ đăng bài (không chứa video/code dựng; chúng nằm ở repo `VIDEOS`, nhánh `histories`).
Mỗi ngày workflow `hist-daily` (08:00 giờ VN) đăng 1 trận (2–3 phần): YouTube trực tiếp, TikTok/Facebook/Instagram qua Buffer.

- Kế hoạch 71 phần: `publish/hist_plan.json` (sinh từ `episodes/*/script.md` bên repo VIDEOS bằng `hist_daily.py plan`). Trạng thái: `publish/hist_state.json` (workflow tự commit).
- Media: Release công khai `hist-media` của repo này (`<phần>.mp4`, `<phần>_b.mp4`, `<phần>.jpg`), tải lên từ máy có `output/`: `python -X utf8 studio/tools/hist_daily.py media --go` (đặt `HIST_REPO=LeThanhToan8422/HISTORIES`).
- Secrets: `HIST_PUBLISH_JSON` (YouTube, kênh Một Phút Sử Việt), `HIST_BUFFER_JSON`. Biến `HIST_PLATFORMS` để tạm tắt kênh.
- Chạy thử: `python -X utf8 studio/tools/hist_daily.py run` (không gửi gì). Chỉ `--go` khi đã duyệt.
