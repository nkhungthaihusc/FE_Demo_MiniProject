import { apiClient } from "@/lib/api/client";
import { API_CONFIG } from "@/lib/api/config";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { mockAboutData } from "@/mocks/about";
import type { AboutData } from "@/types/about";

export const aboutService = {
  async getAboutData(): Promise<AboutData> {
    if (API_CONFIG.useMock) {
      return mockAboutData;
    }
    return apiClient.get<AboutData>(API_ENDPOINTS.about);
  },
};
