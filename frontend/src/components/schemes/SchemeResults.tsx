import { EmptyState } from "../ui/EmptyState";
import { ErrorState } from "../ui/ErrorState";
import { SchemeCardSkeleton } from "../ui/Skeleton";
import { SchemeCard, type SchemeCardProps } from "./SchemeCard";

interface SchemeResultsProps {
  items: SchemeCardProps[];
  isLoading: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function SchemeResults({
  items,
  isLoading,
  errorMessage,
  onRetry,
  emptyTitle = "No matching schemes found",
  emptyDescription = "Try a different query or browse available categories.",
}: SchemeResultsProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <SchemeCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (errorMessage) {
    return (
      <ErrorState
        title="Unable to load schemes"
        message={errorMessage}
        onRetry={onRetry}
      />
    );
  }

  if (items.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <SchemeCard key={item.id} {...item} />
      ))}
    </div>
  );
}
