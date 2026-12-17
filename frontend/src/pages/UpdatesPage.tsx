import { useSearchParams } from "react-router-dom";
import { PageBanner } from "../components/layout/PageBanner";
import { LatestUpdates } from "../components/updates/LatestUpdates";
import { useUpdates } from "../hooks/useUpdates";

export function UpdatesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const parsedPage = Number(searchParams.get("page") ?? "1");
  const currentPage = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const { data } = useUpdates({ page: currentPage, pageSize: 10 });
  const totalPages = data?.total_pages ?? 0;

  function goToPage(page: number) {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    setSearchParams(params);
  }

  return (
    <div>
      <PageBanner
        title="Verified Government Updates"
        subtitle="Official announcements and policy updates verified against government publications such as PIB and myScheme."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Updates" },
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div>
        <LatestUpdates page={currentPage} pageSize={10} />
      </div>

      {totalPages > 1 ? (
        <nav
          aria-label="Updates pagination"
          className="mt-8 flex items-center justify-between border-t border-border-subtle pt-6"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => goToPage(currentPage - 1)}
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
            onClick={() => goToPage(currentPage + 1)}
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
