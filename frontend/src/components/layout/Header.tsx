import { Link } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/95 backdrop-blur-xs">
      {/* Subtle 3-band civic accent bar */}
      <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
        <span className="bg-saffron" />
        <span className="bg-navy-primary" />
        <span className="bg-indian-green" />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
        >
          {/* Original BhashaBridge geometric arch emblem */}
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-primary text-surface shadow-xs"
            aria-hidden="true"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17V12a8 8 0 0 1 16 0v5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M2 17h20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="8" r="2" fill="#F39C32" />
            </svg>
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
