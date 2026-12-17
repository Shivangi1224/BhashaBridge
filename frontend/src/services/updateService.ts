import type { GovernmentUpdate, PaginatedResponse } from "../types/api";
import { apiRequest } from "./api";

export interface ListUpdatesParams {
  page?: number;
  pageSize?: number;
}

export function getUpdates({
  page = 1,
  pageSize = 10,
}: ListUpdatesParams = {}): Promise<PaginatedResponse<GovernmentUpdate>> {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("page_size", String(pageSize));
  return apiRequest<PaginatedResponse<GovernmentUpdate>>(`/updates?${params.toString()}`);
}
