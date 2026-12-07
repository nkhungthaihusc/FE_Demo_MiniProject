export const API_CONFIG = {
  useMock: process.env.NEXT_PUBLIC_USE_MOCK !== "false",
  baseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/+$/, ""),
  timeoutMs: 10_000,
} as const;
