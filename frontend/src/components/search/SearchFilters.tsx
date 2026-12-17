import type { Category } from "../../types/api";

interface SemanticLimitFilterProps {
  limit: number;
  onLimitChange: (limit: number) => void;
}

export function SearchFilters({ limit, onLimitChange }: SemanticLimitFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-secondary px-4 py-3">
      <p className="text-xs text-text-secondary">
        Results are ranked by semantic similarity, not eligibility.
      </p>

      <div className="flex items-center gap-2">
        <label htmlFor="search-limit-select" className="text-xs font-medium text-text-primary">
          Max results:
        </label>
        <select
          id="search-limit-select"
          value={limit}
          onChange={(e) => onLimitChange(Number(e.target.value))}
          className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-navy-primary focus:border-navy-primary focus:outline-none"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>
    </div>
  );
}

interface BrowseFiltersProps {
  categories: Category[];
  selectedCategorySlug: string;
  selectedState: string;
  onCategoryChange: (slug: string) => void;
  onStateChange: (state: string) => void;
}

export function BrowseFilters({
  categories,
  selectedCategorySlug,
  selectedState,
  onCategoryChange,
  onStateChange,
}: BrowseFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-secondary p-4 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label
          htmlFor="browse-category-select"
          className="block text-xs font-semibold text-navy-primary"
        >
          Category
        </label>
        <select
          id="browse-category-select"
          value={selectedCategorySlug}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-text-primary focus:border-navy-primary focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label
          htmlFor="browse-state-input"
          className="block text-xs font-semibold text-navy-primary"
        >
          State / Jurisdiction
        </label>
        <input
          id="browse-state-input"
          type="text"
          value={selectedState}
          onChange={(e) => onStateChange(e.target.value)}
          placeholder="e.g. Central, Maharashtra"
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:border-navy-primary focus:outline-none"
        />
      </div>
    </div>
  );
}
