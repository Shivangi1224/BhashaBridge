import type {
  CategoryListResponse,
  PaginatedResponse,
  SchemeDetail,
  SchemeSummary,
} from "../types/api";
import { apiRequest } from "./api";

export interface ListSchemesParams {
  page?: number;
  pageSize?: number;
  categorySlug?: string | null;
  state?: string | null;
}

export function getSchemes({
  page = 1,
  pageSize = 12,
  categorySlug,
  state,
}: ListSchemesParams = {}): Promise<PaginatedResponse<SchemeSummary>> {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("page_size", String(pageSize));
  if (categorySlug?.trim()) {
    params.set("category_slug", categorySlug.trim());
  }
  if (state?.trim()) {
    params.set("state", state.trim());
  }
  return apiRequest<PaginatedResponse<SchemeSummary>>(`/schemes?${params.toString()}`);
}

export function getSchemeById(schemeId: number, lang?: string | null): Promise<SchemeDetail> {
  const query = lang?.trim() ? `?lang=${encodeURIComponent(lang.trim())}` : "";
  return apiRequest<SchemeDetail>(`/schemes/${schemeId}${query}`);
}

export function getCategories(): Promise<CategoryListResponse> {
  return apiRequest<CategoryListResponse>("/categories");
}
