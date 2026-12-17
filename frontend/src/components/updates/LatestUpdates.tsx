import { useUpdates } from "../../hooks/useUpdates";
import { EmptyState } from "../ui/EmptyState";
import { ErrorState } from "../ui/ErrorState";
import { Skeleton } from "../ui/Skeleton";

interface LatestUpdatesProps {
  page?: number;
  pageSize?: number;
  compact?: boolean;
}

export function LatestUpdates({
  page = 1,
  pageSize = 6,
  compact = false,
}: LatestUpdatesProps) {
  const { data, isLoading, error, refetch } = useUpdates({ page, pageSize });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: compact ? 3 : 5 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-border-subtle bg-surface p-5"
          >
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-3 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load verified updates"
        message={error.message}
        onRetry={() => refetch()}
      />
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <EmptyState
        title="No verified government updates yet"
        description="Only verified announcements from official government sources are displayed here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {data.items.map((update) => {
        const publishedLabel = update.published_at
          ? new Date(update.published_at).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : null;

        return (
          <article
            key={update.id}
            className="rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-navy-primary/35"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
              <div className="flex flex-wrap items-center gap-2">
                {update.data_source ? (
                  <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 font-medium text-navy-primary">
                    {update.data_source.source_name}
                  </span>
                ) : null}
                <span className="rounded-full bg-indian-green/10 px-2.5 py-0.5 font-medium text-indian-green">
                  Verified Update
                </span>
              </div>
              {publishedLabel ? <time>{publishedLabel}</time> : null}
            </div>

            <h3 className="mt-3 text-base font-semibold text-navy-primary">
              {update.title}
            </h3>

            {update.description ? (
              <p className="mt-2 text-sm text-text-secondary">{update.description}</p>
            ) : null}

            <div className="mt-4">
              <a
                href={update.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-navy-primary hover:underline"
              >
                Read official announcement ↗
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
