import { API_CONFIG } from "./config";
import type { ApiResponse } from "@/types/common";

export class ApiClientError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.details = details;
  }
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  params?: Record<string, string | number | boolean | undefined | null>;
  body?: unknown;
  timeoutMs?: number;
  baseUrl?: string;
}

function buildUrl(
  path: string,
  params?: RequestOptions["params"],
  baseUrlOverride?: string
): string {
  const base = (baseUrlOverride ?? API_CONFIG.baseUrl) || "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const rawUrl = base ? `${base}${normalizedPath}` : `/api${normalizedPath}`;

  if (!params) return rawUrl;

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `${rawUrl}?${qs}` : rawUrl;
}

async function request<T>(
  method: string,
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    params,
    body,
    timeoutMs = API_CONFIG.timeoutMs,
    baseUrl,
    headers,
    ...rest
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(buildUrl(path, params, baseUrl), {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
      ...rest,
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const msg =
        typeof payload === "object" && payload && "message" in payload
          ? String((payload as { message?: string }).message)
          : `HTTP ${response.status}`;
      throw new ApiClientError(msg, response.status, payload);
    }

    if (
      typeof payload === "object" &&
      payload !== null &&
      "data" in payload &&
      "success" in payload
    ) {
      return (payload as ApiResponse<T>).data;
    }

    return payload as T;
  } finally {
    clearTimeout(timer);
  }
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>("DELETE", path, options),
};
