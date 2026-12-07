# BHT CNPM Frontend (Reconstructed with Next.js + API-Ready Mock Layer)

Dự án Next.js (App Router + TypeScript + Tailwind CSS) tái dựng giao diện và luồng hoạt động của `bhtcnpm.com` với dữ liệu mock tách lớp sạch sẽ, sẵn sàng kết nối Backend API thật.

## Cấu trúc chính

- `src/types/` — Định nghĩa TypeScript contracts (`common.ts`, `home.ts`, `about.ts`, `document.ts`)
- `src/lib/api/` — Cấu hình (`config.ts`), danh sách endpoints (`endpoints.ts`), và `apiClient` (`client.ts`) hỗ trợ timeout, query params và chuẩn hóa `ApiResponse<T>`
- `src/services/` — Lớp service (`homeService.ts`, `aboutService.ts`, `documentService.ts`) tự động chuyển giữa Mock và API thật theo `NEXT_PUBLIC_USE_MOCK`
- `src/mocks/` — Dữ liệu mock (`site.ts`, `home.ts`, `about.ts`, `documents.ts`)
- `src/app/api/` — Next.js Route Handlers (`/api/site`, `/api/home`, `/api/about`, `/api/documents`, `/api/documents/search`) mô phỏng đúng hợp đồng REST API

## Chuyển từ Mock sang Backend API thật

1. Cập nhật `.env.local`:
   ```env
   NEXT_PUBLIC_USE_MOCK=false
   NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com/api
   ```
2. Đảm bảo backend trả JSON theo cấu trúc `ApiResponse<T>`:
   ```json
   {
     "success": true,
     "data": { ... }
   }
   ```
   Các endpoint mặc định khai báo trong `src/lib/api/endpoints.ts`:
   - `GET /site`
   - `GET /home`
   - `GET /about`
   - `GET /documents?path=<slug1/slug2>`
   - `GET /documents/search?q=<keyword>`

## Chạy dự án

```bash
bun install
bun run dev
```
