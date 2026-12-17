import { useQuery } from "@tanstack/react-query";
import {
  getCategories,
  getSchemeById,
  getSchemes,
  type ListSchemesParams,
} from "../services/schemeService";

export function useSchemes(params: ListSchemesParams = {}) {
  return useQuery({
    queryKey: [
      "schemes",
      params.page ?? 1,
      params.pageSize ?? 12,
      params.categorySlug ?? null,
      params.state ?? null,
    ],
    queryFn: () => getSchemes(params),
  });
}

export function useSchemeDetail(schemeId: number | null) {
  return useQuery({
    queryKey: ["scheme", schemeId],
    queryFn: () => getSchemeById(schemeId!),
    enabled: schemeId !== null && Number.isInteger(schemeId) && schemeId > 0,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}
