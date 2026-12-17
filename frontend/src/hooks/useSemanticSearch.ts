import { useQuery } from "@tanstack/react-query";
import { searchSchemes } from "../services/searchService";

export interface UseSemanticSearchParams {
  query: string;
  language?: string | null;
  limit?: number;
}

export function useSemanticSearch({
  query,
  language = null,
  limit = 10,
}: UseSemanticSearchParams) {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: ["semantic-search", normalizedQuery, language || null, limit],
    queryFn: () =>
      searchSchemes({
        query: normalizedQuery,
        language: language || null,
        limit,
      }),
    enabled: normalizedQuery.length > 0,
    retry: false,
  });
}
