import { apiClient } from "@/lib/api/client";
import { API_CONFIG } from "@/lib/api/config";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { resolveMockFolder, searchMockDocuments } from "@/mocks/documents";
import type {
  DocumentFolderResponse,
  DocumentSearchResponse,
} from "@/types/document";

export const documentService = {
  async getFolderByPath(
    pathSegments: string[] = []
  ): Promise<DocumentFolderResponse> {
    if (API_CONFIG.useMock) {
      return resolveMockFolder(pathSegments);
    }
    return apiClient.get<DocumentFolderResponse>(API_ENDPOINTS.documents.list, {
      params: { path: pathSegments.join("/") },
    });
  },

  async searchDocuments(query: string): Promise<DocumentSearchResponse> {
    if (API_CONFIG.useMock) {
      return searchMockDocuments(query);
    }
    return apiClient.get<DocumentSearchResponse>(
      API_ENDPOINTS.documents.search,
      {
        params: { q: query },
      }
    );
  },
};
