import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ScrollTrigger } from "../animations/gsap/gsapSetup";
import { useLandingLenis } from "../animations/scroll/useLandingLenis";
import { CategorySection } from "../components/home/CategorySection";
import { FiveThreadsStory } from "../components/home/FiveThreadsStory";
import { Hero } from "../components/home/Hero";
import { ServicePanel } from "../components/home/ServicePanel";
import { SchemeResults } from "../components/schemes/SchemeResults";
import { LatestUpdates } from "../components/updates/LatestUpdates";
import { useSchemes } from "../hooks/useSchemes";

export function HomePage() {
  // Smooth scroll is intentionally scoped ONLY to the landing page.
  useLandingLenis(true);

  const {
    data: schemesData,
    isLoading: schemesLoading,
    error: schemesError,
    refetch: refetchSchemes,
  } = useSchemes({ page: 1, pageSize: 6 });

  useEffect(() => {
    if (!schemesLoading) {
      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [schemesLoading]);

  const schemeItems = (schemesData?.items ?? []).map((scheme) => ({
    id: scheme.id,
    slug: scheme.slug,
    name: scheme.name,
    description: scheme.description,
    categoryName: scheme.category?.name ?? null,
    state: scheme.state,
    officialUrl: scheme.official_url,
  }));

  return (
    <div>
      <Hero />

      <ServicePanel />

      <CategorySection />

      <section className="border-t border-border-subtle bg-surface-secondary">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy-primary sm:text-3xl">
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

          <div className="mt-7">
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

      <FiveThreadsStory />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-primary sm:text-3xl">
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

      <section className="border-t border-border-subtle bg-surface-secondary">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-navy-primary sm:text-2xl">
              About BhashaBridge
            </h2>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">
              An independent multilingual discovery platform built to bridge
              language barriers between Indian citizens and verified public welfare
              information.
            </p>
          </div>
          <Link
            to="/about"
            className="inline-flex shrink-0 items-center rounded-xl border border-navy-primary bg-surface px-4 py-2.5 text-sm font-semibold text-navy-primary transition-colors hover:bg-navy-primary hover:text-surface"
          >
            Learn how it works →
          </Link>
        </div>
      </section>
    </div>
  );
}
