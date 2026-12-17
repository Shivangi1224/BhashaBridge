import { useState } from "react";
import { motion } from "motion/react";
import { NavLink } from "react-router-dom";
import { UI_SPRING_SNAPPY } from "../../animations/motion/transitions";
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

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Primary navigation" className="flex items-center">
      {/* Desktop links with restrained Motion baton underline */}
      <ul className="hidden items-center gap-1 md:flex">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `relative inline-block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary ${
                  isActive
                    ? "text-navy-primary"
                    : "text-text-secondary hover:bg-surface-secondary hover:text-navy-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-baton"
                      transition={UI_SPRING_SNAPPY}
                      className="absolute right-3 bottom-0.5 left-3 h-0.5 rounded-full bg-saffron"
                      aria-hidden="true"
                    />
                  ) : null}
                </>
              )}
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
