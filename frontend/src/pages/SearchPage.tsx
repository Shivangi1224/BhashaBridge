import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageBanner } from "../components/layout/PageBanner";
import { SchemeResults } from "../components/schemes/SchemeResults";
import { SearchBar } from "../components/search/SearchBar";
import { SearchFilters } from "../components/search/SearchFilters";
import { EmptyState } from "../components/ui/EmptyState";
import { useSemanticSearch } from "../hooks/useSemanticSearch";
import { detectInputLanguage } from "../utils/languages";

const EXAMPLE_QUERIES = [
  { label: "किसानों के लिए आर्थिक सहायता", lang: "hi" },
  { label: "शेतकऱ्यांसाठी वार्षिक आर्थिक मदत", lang: "mr" },
  { label: "Cashless hospital treatment insurance", lang: "en" },
  { label: "Collateral-free loan for small business", lang: "en" },
] as const;

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeQuery = searchParams.get("q") ?? "";
  const activeLanguage =
    searchParams.get("lang") || detectInputLanguage(activeQuery);
  const parsedLimit = Number(searchParams.get("limit") ?? "10");
  const activeLimit =
    Number.isInteger(parsedLimit) && parsedLimit >= 1 && parsedLimit <= 50
      ? parsedLimit
      : 10;

  const [draftQuery, setDraftQuery] = useState(activeQuery);
  const [draftLanguage, setDraftLanguage] = useState<string | null>(activeLanguage);

  useEffect(() => {
    setDraftQuery(activeQuery);
    setDraftLanguage(activeLanguage);
  }, [activeQuery, activeLanguage]);

  const { data, isFetching, error, refetch } = useSemanticSearch({
    query: activeQuery,
    language: activeLanguage,
    limit: activeLimit,
  });

  function updateSearchParams(nextQuery: string, nextLang: string | null, nextLimit: number) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }
    if (nextLang) {
      params.set("lang", nextLang);
    }
    if (nextLimit !== 10) {
      params.set("limit", String(nextLimit));
    }
    setSearchParams(params);
  }

  const mappedResults = (data?.results ?? []).map((item) => ({
    id: item.scheme_id,
    slug: item.slug,
    name: item.name,
    description: item.description,
    categoryName: item.category,
    state: item.state,
    officialUrl: item.official_url,
    similarityScore: item.similarity_score,
    lang: data?.language ?? activeLanguage,
  }));

  return (
    <div>
      <PageBanner
        title="Multilingual Semantic Search"
        subtitle="Describe what you need in any supported Indian language. Queries are processed by the backend Param 2 semantic search service."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Search" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="space-y-4">
        <SearchBar
          query={draftQuery}
          language={draftLanguage}
          onQueryChange={setDraftQuery}
          onLanguageChange={setDraftLanguage}
          onSubmit={(q, lang) => updateSearchParams(q, lang, activeLimit)}
          isLoading={isFetching}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-text-secondary">Try:</span>
          {EXAMPLE_QUERIES.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => {
                setDraftQuery(example.label);
                setDraftLanguage(example.lang);
                updateSearchParams(example.label, example.lang, activeLimit);
              }}
              className="rounded-full border border-border-subtle bg-surface-secondary px-3 py-1 text-xs font-medium text-navy-primary transition-colors hover:border-navy-primary/40 hover:bg-surface"
            >
              {example.label}
            </button>
          ))}
        </div>

        <SearchFilters
          limit={activeLimit}
          onLimitChange={(newLimit) =>
            updateSearchParams(activeQuery, activeLanguage, newLimit)
          }
        />
      </div>

      <div className="mt-8">
        {!activeQuery.trim() ? (
          <EmptyState
            title="Enter a search query to begin"
            description="Type a natural-language question in English, Hindi, Marathi, or any supported language above."
          />
        ) : (
          <>
            {data ? (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-text-secondary">
                <p>
                  Showing <strong className="text-navy-primary">{data.results.length}</strong>{" "}
                  result{data.results.length === 1 ? "" : "s"} for{" "}
                  <span className="font-medium text-navy-primary">“{data.query}”</span>
                </p>
              </div>
            ) : null}

            <SchemeResults
              items={mappedResults}
              isLoading={isFetching}
              errorMessage={error?.message ?? null}
              onRetry={() => refetch()}
              emptyTitle="No matching schemes indexed"
              emptyDescription="No indexed schemes matched your query yet, or scheme embeddings have not been generated."
            />

            {data?.disclaimer ? (
              <p className="mt-6 rounded-xl border border-border-subtle bg-surface-secondary px-4 py-3 text-xs text-text-secondary">
                {data.disclaimer}
              </p>
            ) : null}
          </>
        )}
        </div>
      </div>
    </div>
  );
}
