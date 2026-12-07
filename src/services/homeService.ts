import { apiClient } from "@/lib/api/client";
import { API_CONFIG } from "@/lib/api/config";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { mockHomeData } from "@/mocks/home";
import { mockSiteConfig } from "@/mocks/site";
import type { SiteConfig } from "@/types/common";
import type { HomeData } from "@/types/home";

export const homeService = {
  async getSiteConfig(): Promise<SiteConfig> {
    if (API_CONFIG.useMock) {
      return mockSiteConfig;
    }
    return apiClient.get<SiteConfig>(API_ENDPOINTS.site);
  },

  async getHomeData(): Promise<HomeData> {
    if (API_CONFIG.useMock) {
      return mockHomeData;
    }
    return apiClient.get<HomeData>(API_ENDPOINTS.home);
  },
};
