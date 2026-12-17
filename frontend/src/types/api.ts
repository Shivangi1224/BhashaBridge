export interface HealthResponse {
  status: string;
  service: string;
  version: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface CategoryListResponse {
  items: Category[];
  total: number;
}

export interface DataSource {
  id: number;
  source_name: string;
  source_url: string;
  source_type: string;
  last_checked_at: string | null;
}

export type StructuredField = string[] | Record<string, unknown> | null;

export interface SchemeSummary {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  state: string | null;
  official_url: string | null;
  last_verified_at: string | null;
  category: Category | null;
}

export interface SchemeDetail extends SchemeSummary {
  target_beneficiaries: string[] | null;
  eligibility_criteria: StructuredField;
  benefits: StructuredField;
  application_process: StructuredField;
  required_documents: string[] | null;
  data_source: DataSource | null;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface GovernmentUpdate {
  id: number;
  title: string;
  description: string | null;
  source_url: string;
  scheme_id: number | null;
  published_at: string | null;
  verified_at: string | null;
  created_at: string;
  data_source: DataSource | null;
}

export interface SearchRequestPayload {
  query: string;
  language?: string | null;
  limit?: number;
}

export interface SearchResultItem {
  scheme_id: number;
  name: string;
  slug: string;
  description: string | null;
  category: string | null;
  state: string | null;
  similarity_score: number;
  official_url: string | null;
  last_verified_at: string | null;
}

export interface SearchResponse {
  query: string;
  language: string | null;
  disclaimer: string;
  results: SearchResultItem[];
}
