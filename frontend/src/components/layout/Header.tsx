import { Link } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-primary text-sm font-bold text-surface"
            aria-hidden="true"
          >
            B
          </span>
          <div className="min-w-0">
            <span className="block truncate text-base font-bold tracking-tight text-navy-primary sm:text-lg">
              BhashaBridge
            </span>
            <span className="hidden text-xs text-text-secondary sm:block">
              Breaking Language Barriers, One Search at a Time.
            </span>
          </div>
        </Link>

        <Navbar />
      </div>
    </header>
  );
}
