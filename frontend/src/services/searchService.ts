import type { SearchRequestPayload, SearchResponse } from "../types/api";
import { apiRequest } from "./api";

export function searchSchemes(payload: SearchRequestPayload): Promise<SearchResponse> {
  return apiRequest<SearchResponse>("/search", {
    method: "POST",
    body: JSON.stringify({
      query: payload.query.trim(),
      language: payload.language || null,
      limit: payload.limit ?? 10,
    }),
  });
}
