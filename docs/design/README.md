# VEX Tech — Bộ file thiết kế & triển khai giao diện

Mọi dữ liệu trong giao diện đều là DỮ LIỆU MINH HỌA, không phải khách hàng/số liệu thật.

## Cấu trúc
- 01-homepage-S2A/        Prototype trang chủ (HTML đơn file) + logo
- 02-showcase-F3.1/       Prototype Product Showcase đầy đủ tương tác (showcase.html),
                          dữ liệu mẫu có kiểu (showcase.data.ts), tài liệu bàn giao
                          (F3.1-handoff.md), ảnh preview 1440/1024/390
- 03-implementation-F3.2A/ Code đã tích hợp vào repo Davinci-MP/vex-tech:
                          src/ (bản sao file), f3.2a.patch (git diff so với main),
                          screenshots/ (ảnh thực tế 1440/1024/390/320)

## Quy ước thương hiệu
Màu: #1597EF (chính), #0754C3 (đậm), #EAF7FF (nhạt), trắng. Font: Be Vietnam Pro + Inter.
Slogan: "Build Smarter. Grow Faster."

## Cách giao cho Claude Code trên PC
1. Code F3.2A đã có trên GitHub: nhánh `feat/f3-product-showcase-shell` (commit b20026f).
   git fetch origin && git checkout feat/f3-product-showcase-shell
2. Chép thư mục này vào repo, ví dụ docs/design/ (không đưa vào src/).
3. Prompt gợi ý: "Đọc AGENTS.md và docs/design/02-showcase-F3.1/F3.1-handoff.md.
   Prototype HTML chỉ là tham chiếu thiết kế; code thật phải dùng Container,
   SectionHeading và token trong globals.css. Làm từng milestone nhỏ (F3.2B...),
   chạy npm run lint và npm run build, không deploy, không merge."

## Trạng thái kiểm thử
- Lint + tsc: đạt. Build trên repo thật: CHƯA kiểm (sandbox chặn Google Fonts); build bản sao font local: đạt.
- Chưa kiểm: screen reader, axe/Lighthouse, Safari/Firefox.
