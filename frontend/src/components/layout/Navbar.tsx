import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/Dialog";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Search" },
  { to: "/categories", label: "Categories" },
  { to: "/updates", label: "Updates" },
  { to: "/about", label: "About" },
] as const;

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary ${
    isActive
      ? "bg-surface-secondary text-navy-primary"
      : "text-text-secondary hover:bg-surface-secondary hover:text-navy-primary"
  }`;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Primary navigation" className="flex items-center">
      {/* Desktop links */}
      <ul className="hidden items-center gap-1 md:flex">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.to === "/"} className={navLinkClass}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Mobile menu drawer */}
      <div className="md:hidden">
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-navy-primary transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </DialogTrigger>

          <DialogContent className="inset-y-0 right-0 w-72 max-w-[85vw] p-6">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <DialogTitle className="text-base font-bold text-navy-primary">
                BhashaBridge
              </DialogTitle>
              <DialogClose asChild>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-secondary hover:text-navy-primary"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </DialogClose>
            </div>

            <DialogDescription className="sr-only">
              Navigate across BhashaBridge pages.
            </DialogDescription>

            <ul className="mt-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-surface-secondary text-navy-primary"
                          : "text-text-secondary hover:bg-surface-secondary hover:text-navy-primary"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
}
