interface LoadingSpinnerProps {
  label?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES: Record<NonNullable<LoadingSpinnerProps["size"]>, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-9 w-9 border-3",
};

export function LoadingSpinner({
  label = "Loading...",
  size = "md",
}: LoadingSpinnerProps) {
  return (
    <div className="inline-flex items-center gap-2.5 text-sm text-text-secondary" role="status">
      <span
        className={`animate-spin rounded-full border-border-subtle border-t-navy-primary ${SIZE_CLASSES[size]}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
