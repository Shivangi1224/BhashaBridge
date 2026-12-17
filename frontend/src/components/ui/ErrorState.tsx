interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-saffron/40 bg-surface-secondary px-6 py-8 text-center"
    >
      <h3 className="text-base font-semibold text-navy-primary">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm text-text-secondary">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center rounded-lg bg-navy-primary px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
