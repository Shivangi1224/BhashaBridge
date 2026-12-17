import { Link } from "react-router-dom";
import { CategorySection } from "../components/home/CategorySection";
import { Hero } from "../components/home/Hero";
import { SchemeResults } from "../components/schemes/SchemeResults";
import { LatestUpdates } from "../components/updates/LatestUpdates";
import { useSchemes } from "../hooks/useSchemes";

export function HomePage() {
  const {
    data: schemesData,
    isLoading: schemesLoading,
    error: schemesError,
    refetch: refetchSchemes,
  } = useSchemes({ page: 1, pageSize: 6 });

  const schemeItems = (schemesData?.items ?? []).map((scheme) => ({
    id: scheme.id,
    name: scheme.name,
    description: scheme.description,
    categoryName: scheme.category?.name ?? null,
    state: scheme.state,
    officialUrl: scheme.official_url,
  }));

  return (
    <div>
      <Hero />

      <CategorySection />

      <section className="border-t border-border-subtle bg-surface-secondary/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy-primary">
                Featured Government Schemes
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Verified scheme records sourced from official Government of India portals.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-sm font-semibold text-navy-primary hover:underline"
            >
              Browse all schemes →
            </Link>
          </div>

          <div className="mt-6">
            <SchemeResults
              items={schemeItems}
              isLoading={schemesLoading}
              errorMessage={schemesError?.message ?? null}
              onRetry={() => refetchSchemes()}
              emptyTitle="No schemes available yet"
              emptyDescription="Verified government schemes will appear here once ingested."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-primary">
              Latest Verified Updates
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Recent announcements verified against official government sources.
            </p>
          </div>
          <Link
            to="/updates"
            className="text-sm font-semibold text-navy-primary hover:underline"
          >
            All updates →
          </Link>
        </div>

        <div className="mt-6">
          <LatestUpdates page={1} pageSize={3} compact />
        </div>
      </section>
    </div>
  );
}
