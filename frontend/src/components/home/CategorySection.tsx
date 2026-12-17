import { Link } from "react-router-dom";
import { useCategories } from "../../hooks/useSchemes";
import { EmptyState } from "../ui/EmptyState";
import { ErrorState } from "../ui/ErrorState";
import { Skeleton } from "../ui/Skeleton";

export function CategorySection() {
  const { data, isLoading, error, refetch } = useCategories();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-primary">
            Browse by Category
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Explore government welfare schemes organized by sector.
          </p>
        </div>
        <Link
          to="/categories"
          className="text-sm font-semibold text-navy-primary hover:underline"
        >
          View all categories →
        </Link>
      </div>

      <div className="mt-6">
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border-subtle bg-surface p-5"
              >
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <ErrorState
            title="Unable to load categories"
            message={error.message}
            onRetry={() => refetch()}
          />
        ) : !data || data.items.length === 0 ? (
          <EmptyState
            title="No categories available yet"
            description="Categories will appear once official government scheme data is ingested."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((category) => (
              <Link
                key={category.id}
                to={`/categories?category=${encodeURIComponent(category.slug)}`}
                className="group rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-navy-primary/40 hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
              >
                <h3 className="text-base font-semibold text-navy-primary group-hover:underline">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {category.description?.trim() || "Browse schemes in this category."}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
