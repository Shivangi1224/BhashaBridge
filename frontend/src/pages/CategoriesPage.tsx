import { useSearchParams } from "react-router-dom";
import { PageBanner } from "../components/layout/PageBanner";
import { SchemeResults } from "../components/schemes/SchemeResults";
import { BrowseFilters } from "../components/search/SearchFilters";
import { ErrorState } from "../components/ui/ErrorState";
import { useCategories, useSchemes } from "../hooks/useSchemes";

export function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "";
  const selectedState = searchParams.get("state") ?? "";
  const parsedPage = Number(searchParams.get("page") ?? "1");
  const currentPage = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const {
    data: categoriesData,
    error: categoriesError,
    refetch: refetchCategories,
  } = useCategories();

  const {
    data: schemesData,
    isLoading: schemesLoading,
    error: schemesError,
    refetch: refetchSchemes,
  } = useSchemes({
    page: currentPage,
    pageSize: 9,
    categorySlug: selectedCategory || null,
    state: selectedState || null,
  });

  function updateFilters(nextCategory: string, nextState: string, nextPage: number) {
    const params = new URLSearchParams();
    if (nextCategory) params.set("category", nextCategory);
    if (nextState.trim()) params.set("state", nextState);
    if (nextPage > 1) params.set("page", String(nextPage));
    setSearchParams(params);
  }

  const schemeItems = (schemesData?.items ?? []).map((scheme) => ({
    id: scheme.id,
    slug: scheme.slug,
    name: scheme.name,
    description: scheme.description,
    categoryName: scheme.category?.name ?? null,
    state: scheme.state,
    officialUrl: scheme.official_url,
  }));

  const totalPages = schemesData?.total_pages ?? 0;

  return (
    <div>
      <PageBanner
        title="Browse Schemes & Categories"
        subtitle="Filter verified government schemes by category or state jurisdiction."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Categories" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div>
        {categoriesError ? (
          <ErrorState
            title="Unable to load category filters"
            message={categoriesError.message}
            onRetry={() => refetchCategories()}
          />
        ) : (
          <BrowseFilters
            categories={categoriesData?.items ?? []}
            selectedCategorySlug={selectedCategory}
            selectedState={selectedState}
            onCategoryChange={(slug) => updateFilters(slug, selectedState, 1)}
            onStateChange={(state) => updateFilters(selectedCategory, state, 1)}
          />
        )}
      </div>

      <div className="mt-8">
        <SchemeResults
          items={schemeItems}
          isLoading={schemesLoading}
          errorMessage={schemesError?.message ?? null}
          onRetry={() => refetchSchemes()}
          emptyTitle="No schemes match these filters"
          emptyDescription="Try clearing the category or state filter to view all available schemes."
        />
      </div>

      {totalPages > 1 ? (
        <nav
          aria-label="Scheme pagination"
          className="mt-8 flex items-center justify-between border-t border-border-subtle pt-6"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => updateFilters(selectedCategory, selectedState, currentPage - 1)}
            className="rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-navy-primary transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm text-text-secondary">
            Page <strong className="text-navy-primary">{currentPage}</strong> of{" "}
            <strong className="text-navy-primary">{totalPages}</strong>
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => updateFilters(selectedCategory, selectedState, currentPage + 1)}
            className="rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-navy-primary transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      ) : null}
      </div>
    </div>
  );
}
