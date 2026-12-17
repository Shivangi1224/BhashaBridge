import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold text-saffron">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-primary">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-text-secondary">
        The page you requested does not exist or may have moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-navy-primary px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-navy-deep"
        >
          Go to Home
        </Link>
        <Link
          to="/search"
          className="rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-navy-primary transition-colors hover:bg-surface-secondary"
        >
          Search Schemes
        </Link>
      </div>
    </div>
  );
}
